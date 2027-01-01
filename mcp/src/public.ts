// Le serveur MCP en ligne (--http --public) : un connecteur distant (claude.ai) envoie à chaque requête le jeton
// d'assistant de l'adulte, `Authorization: Bearer rq_at_…`, et le serveur appelle l'API avec ce jeton. Adresse /mcp,
// sonde GET /health (et /mcp/health derrière un proxy qui garde le préfixe). Aucun jeton au lancement, aucun jeton
// écrit dans un journal ni dans un message.
//   - Jeton absent ou mal formé : 401 + WWW-Authenticate, sans appeler l'API. Une nouvelle session vérifie le jeton
//     auprès de l'API (GET /courses) : un jeton inconnu, expiré ou révoqué n'ouvre pas de session.
//   - Une session MCP (son brouillon) est liée à l'empreinte SHA-256 du jeton qui l'a ouverte : un autre jeton, ou une
//     session inconnue (un redéploiement les perd toutes), reçoit 404 avant la lecture du corps : le client se
//     reconnecte. Fermée après SESSION_IDLE_MS sans usage ; SESSIONS_PER_TOKEN par jeton et MAX_PUBLIC_SESSIONS en
//     tout, la moins récemment utilisée fermée au-delà.
//   - Corps lu au plus INIT_BODY_BYTES sans session ouverte, MAX_BODY_BYTES dans une session du jeton.
//   - Limites : TOKEN_LIMIT requêtes par minute et par jeton ; REFUSAL_LIMIT 401 par minute et par IP (les 404 ne
//     comptent pas : des connecteurs partagent leurs IP), puis 429 pour les requêtes de cette IP, avant la lecture du
//     corps et tout appel à l'API, sauf celles d'un jeton qui a une session vivante (déjà validé par l'API). IP : dernier élément de X-Forwarded-For si trustProxy (derrière le proxy de
//     l'hébergement), sinon l'adresse de la connexion ; comptée par ipKey (IPv4, préfixe /64 d'une IPv6, comme
//     RateLimit::clientKey de l'API) et transmise entière à l'API en X-Forwarded-For.
import { createHash, randomUUID } from "node:crypto";
import { createServer as createHttpServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { isIPv6 } from "node:net";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js";
import { Api, ApiError, HEADER_TOKEN_REFUSED } from "./api.ts";
import { Limiter, MAX_BODY_BYTES, MAX_TRACKED_IPS, readJson, rpcError, send } from "./http.ts";
import { createServer } from "./server.ts";
import { Session } from "./session.ts";

/** Une session MCP sans requête depuis 2 h est fermée. */
export const SESSION_IDLE_MS = 2 * 60 * 60 * 1000;
/** Sessions ouvertes au plus par jeton, et en tout. */
export const SESSIONS_PER_TOKEN = 5;
export const MAX_PUBLIC_SESSIONS = 500;
/** Requêtes par minute et par jeton. */
export const TOKEN_LIMIT = 120;
/** Corps lu au plus tant qu'aucune session n'est ouverte (l'initialisation). */
export const INIT_BODY_BYTES = 64 * 1024;
/** Requêtes refusées en 401 par minute et par IP, avant 429. */
export const REFUSAL_LIMIT = 30;
export const LIMIT_WINDOW_MS = 60_000;
/** Le nettoyage des sessions expirées passe toutes les minutes. */
export const SWEEP_MS = 60_000;
/** Un jeton d'assistant : rq_at_ suivi de 43 caractères base64url (schéma assistantToken du contrat). */
export const BEARER_RE = /^Bearer (rq_at_[A-Za-z0-9_-]{43})$/;

export const MISSING_TOKEN = "Jeton d'assistant manquant ou mal formé : le connecteur doit envoyer l'en-tête Authorization: Bearer rq_at_… (jeton créé dans /suivi, Mon compte → Assistant IA).";
const WWW_AUTHENTICATE = 'Bearer realm="revision-quest"';

export interface PublicOptions {
  /** L'adresse de l'API, par exemple https://app.revisionquest.fr/api. */
  apiUrl: string;
  /** L'adresse publique de l'espace parents pour les liens (RQ_APP_URL) ; par défaut, l'origine de apiUrl. */
  appUrl?: string;
  port: number;
  host?: string;
  /** L'IP du client est le dernier élément de X-Forwarded-For (RQ_MCP_TRUST_PROXY=1). */
  trustProxy?: boolean;
  /** L'horloge, en millisecondes (Date.now par défaut). */
  now?: () => number;
  /** Les appels à l'API (fetch par défaut). */
  fetch?: typeof fetch;
  /** Sessions ouvertes au plus en tout (MAX_PUBLIC_SESSIONS par défaut). */
  maxSessions?: number;
}

export interface PublicServer {
  server: Server;
  /** Ferme les sessions expirées (appelé toutes les SWEEP_MS). */
  sweep(): void;
  /** Le nombre de sessions ouvertes. */
  sessions(): number;
}

interface Entry {
  transport: StreamableHTTPServerTransport;
  tokenHash: string;
  lastUsed: number;
  /** L'IP de la dernière requête de la session, transmise à l'API. */
  client: { ip: string };
}

const sha256 = (s: string): string => createHash("sha256").update(s).digest("hex");

/** L'IP du client : le dernier élément de X-Forwarded-For, ajouté par le proxy de confiance, si trustProxy ; sinon
    l'adresse de la connexion. */
export function publicClientIp(req: IncomingMessage, trustProxy: boolean): string {
  const socket = req.socket.remoteAddress ?? "";
  if (!trustProxy) return socket;
  const forwarded = req.headers["x-forwarded-for"];
  const header = Array.isArray(forwarded) ? forwarded[forwarded.length - 1] : forwarded;
  return header?.split(",").pop()?.trim() || socket;
}

/** La clé d'une IP pour les limites, comme RateLimit::clientKey de l'API : une IPv4 entière, une IPv4 mappée
    (::ffff:a.b.c.d) ramenée à l'IPv4, une IPv6 ramenée à son préfixe /64 (un client en a souvent plusieurs). */
export function ipKey(ip: string): string {
  const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/i.exec(ip);
  if (mapped) return mapped[1] ?? ip;
  if (!isIPv6(ip)) return ip;
  const [head = "", tail = ""] = ip.toLowerCase().split("::");
  const parts = (h: string): string[] => (h ? h.split(":") : []).flatMap((p) => {
    // une IPv4 à la fin (::1.2.3.4) : deux groupes de 16 bits
    if (!p.includes(".")) return [p];
    const [a = 0, b = 0, c = 0, d = 0] = p.split(".").map(Number);
    return [((a << 8) | b).toString(16), ((c << 8) | d).toString(16)];
  });
  const left = parts(head);
  const right = ip.includes("::") ? parts(tail) : [];
  const groups = [...left, ...Array<string>(8 - left.length - right.length).fill("0"), ...right];
  return groups.slice(0, 4).map((g) => parseInt(g, 16).toString(16)).join(":") + "::/64";
}

export function startPublic(options: PublicOptions): Promise<PublicServer> {
  const now = options.now ?? Date.now;
  const trustProxy = options.trustProxy ?? false;
  const sessions = new Map<string, Entry>();
  const refusals = new Limiter(now, REFUSAL_LIMIT, LIMIT_WINDOW_MS, MAX_TRACKED_IPS);
  const perToken = new Limiter(now, TOKEN_LIMIT, LIMIT_WINDOW_MS, MAX_TRACKED_IPS);

  const close = (id: string): void => {
    const entry = sessions.get(id);
    sessions.delete(id);
    void entry?.transport.close();
  };

  const sweep = (): void => {
    const t = now();
    for (const [id, entry] of sessions) if (t - entry.lastUsed >= SESSION_IDLE_MS) close(id);
  };

  /** Ce jeton a une session ouverte et vivante (il a été validé par l'API à son ouverture). */
  const hasLiveSession = (tokenHash: string): boolean => {
    const t = now();
    for (const entry of sessions.values()) if (entry.tokenHash === tokenHash && t - entry.lastUsed < SESSION_IDLE_MS) return true;
    return false;
  };

  const tooMany = (res: ServerResponse, wait: number): void => send(res, 429, rpcError("Trop de requêtes refusées : réessayez plus tard."), { "Retry-After": String(wait) });

  /** Un jeton absent, mal formé ou refusé par l'API : 401, compté pour l'IP, 429 quand elle en a trop. */
  const unauthorized = (res: ServerResponse, ip: string, message: string): void => {
    const wait = refusals.hit(ipKey(ip));
    if (wait !== null) return tooMany(res, wait);
    send(res, 401, rpcError(message), { "WWW-Authenticate": WWW_AUTHENTICATE });
  };

  /** Une adresse ou une session inconnue : 404, non compté (le client se reconnecte après un redéploiement). */
  const notFound = (res: ServerResponse, message = "Session MCP inconnue : reconnecte-toi."): void => send(res, 404, rpcError(message));

  /** Une nouvelle session pour ce jeton : au plus SESSIONS_PER_TOKEN par jeton et MAX_PUBLIC_SESSIONS en tout. */
  const admit = (id: string, entry: Entry): void => {
    sessions.set(id, entry);
    const mine = [...sessions].filter(([, e]) => e.tokenHash === entry.tokenHash);
    for (const [old] of mine.slice(0, Math.max(0, mine.length - SESSIONS_PER_TOKEN))) close(old);
    while (sessions.size > (options.maxSessions ?? MAX_PUBLIC_SESSIONS)) {
      const [oldest] = sessions.keys();
      if (oldest === undefined) break;
      close(oldest);
    }
  };

  const handler = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    const ip = publicClientIp(req, trustProxy);
    const path = (req.url || "").split("?")[0];
    if (req.method === "GET" && (path === "/health" || path === "/mcp/health")) return send(res, 200, { status: "ok" });
    // le format du jeton se vérifie sans coût, avant le blocage de l'IP
    const bearer = BEARER_RE.exec(String(req.headers.authorization ?? ""));
    const token = bearer?.[1] ?? "";
    const tokenHash = bearer ? sha256(token) : "";
    const blocked = refusals.blocked(ipKey(ip));
    // IP bloquée (des connecteurs partagent leurs IP) : seul passe un jeton qui a une session vivante, donc déjà
    // validé par l'API ; les autres reçoivent 429 sans lecture du corps ni appel à l'API
    if (blocked !== null && !(bearer && hasLiveSession(tokenHash))) return tooMany(res, blocked);
    if (path !== "/mcp") return notFound(res, "Adresse inconnue : le serveur MCP est sur /mcp.");
    if (!bearer) return unauthorized(res, ip, MISSING_TOKEN);
    const wait = perToken.hit(tokenHash);
    if (wait !== null) return send(res, 429, rpcError("Trop de requêtes pour ce jeton (120 par minute au plus) : réessayez plus tard."), { "Retry-After": String(wait) });

    const sessionId = req.headers["mcp-session-id"];
    let entry: Entry | undefined;
    if (sessionId !== undefined) {
      // session inconnue, d'un autre jeton ou expirée : 404 tout de suite, sans lire le corps
      entry = typeof sessionId === "string" ? sessions.get(sessionId) : undefined;
      if (!entry || typeof sessionId !== "string" || entry.tokenHash !== tokenHash) return notFound(res);
      if (now() - entry.lastUsed >= SESSION_IDLE_MS) {
        close(sessionId);
        return notFound(res);
      }
      // la session qui sert passe en fin de liste : l'éviction ferme celle qui a servi il y a le plus longtemps
      entry.lastUsed = now();
      entry.client.ip = ip;
      sessions.delete(sessionId);
      sessions.set(sessionId, entry);
    }
    if (req.method === "GET" || req.method === "DELETE") {
      if (!entry) return notFound(res);
      return entry.transport.handleRequest(req, res);
    }
    if (req.method !== "POST") return send(res, 405, rpcError("Méthode non permise."));
    let body: unknown;
    try {
      body = await readJson(req, entry ? MAX_BODY_BYTES : INIT_BODY_BYTES);
    } catch (e) {
      return send(res, (e as Error).message === "too-large" ? 413 : 400, rpcError("Requête illisible ou trop grande."));
    }
    if (entry) return entry.transport.handleRequest(req, res, body);
    if (!isInitializeRequest(body)) return notFound(res);

    const client = { ip };
    const api = new Api({ url: options.apiUrl, appUrl: options.appUrl, token, fetch: options.fetch, forwardedFor: () => client.ip, tokenRefused: HEADER_TOKEN_REFUSED });
    // le jeton est vérifié par l'API avant d'ouvrir une session : un jeton inventé n'occupe aucune place
    try {
      await api.listCourses();
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return unauthorized(res, ip, HEADER_TOKEN_REFUSED);
      if (e instanceof ApiError && e.status === 429) return send(res, 429, rpcError(e.message), { "Retry-After": "60" });
      return send(res, 503, rpcError(e instanceof ApiError ? e.message : "Révision Quest ne répond pas : réessayez plus tard."));
    }
    const transport: StreamableHTTPServerTransport = new StreamableHTTPServerTransport({
      sessionIdGenerator: () => randomUUID(),
      onsessioninitialized: (id) => admit(id, { transport, tokenHash, lastUsed: now(), client }),
    });
    transport.onclose = () => {
      const id = transport.sessionId;
      if (id && sessions.get(id)?.transport === transport) sessions.delete(id);
    };
    await createServer(new Session(api)).connect(transport);
    await transport.handleRequest(req, res, body);
  };

  const server = createHttpServer((req, res) => {
    handler(req, res).catch(() => { if (!res.headersSent) send(res, 500, rpcError("Erreur du serveur MCP.")); });
  });
  const timer = setInterval(sweep, SWEEP_MS);
  timer.unref();
  server.on("close", () => clearInterval(timer));
  return new Promise((resolve) => server.listen(options.port, options.host ?? "127.0.0.1", () => resolve({ server, sweep, sessions: () => sessions.size })));
}
