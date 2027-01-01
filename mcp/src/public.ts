// Le serveur MCP en ligne (--http --public) : un connecteur distant (claude.ai) envoie à chaque requête le jeton
// d'assistant de l'adulte, `Authorization: Bearer rq_at_…`, et le serveur appelle l'API avec ce jeton. Adresse /mcp,
// sonde GET /health (et /mcp/health derrière un proxy qui garde le préfixe). Aucun jeton au lancement, aucun jeton
// écrit dans un journal ni dans un message.
//   - Jeton absent ou mal formé : 401 + WWW-Authenticate, sans appeler l'API. Une nouvelle session vérifie le jeton
//     auprès de l'API (GET /courses) : un jeton inconnu, expiré ou révoqué n'ouvre pas de session.
//   - Une session MCP (son brouillon) est liée à l'empreinte SHA-256 du jeton qui l'a ouverte : un autre jeton = 404.
//     Fermée après SESSION_IDLE_MS sans usage ; SESSIONS_PER_TOKEN par jeton et MAX_PUBLIC_SESSIONS en tout, la moins
//     récemment utilisée fermée au-delà.
//   - Limites : TOKEN_LIMIT requêtes par minute et par jeton ; REFUSAL_LIMIT requêtes refusées (401, 404) par minute et
//     par IP, puis 429. IP : dernier élément de X-Forwarded-For si trustProxy (derrière le proxy de l'hébergement),
//     sinon l'adresse de la connexion ; transmise à l'API en X-Forwarded-For.
import { createHash, randomUUID } from "node:crypto";
import { createServer as createHttpServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js";
import { Api, ApiError, HEADER_TOKEN_REFUSED } from "./api.ts";
import { Limiter, MAX_TRACKED_IPS, readJson, rpcError, send } from "./http.ts";
import { createServer } from "./server.ts";
import { Session } from "./session.ts";

/** Une session MCP sans requête depuis 2 h est fermée. */
export const SESSION_IDLE_MS = 2 * 60 * 60 * 1000;
/** Sessions ouvertes au plus par jeton, et en tout. */
export const SESSIONS_PER_TOKEN = 5;
export const MAX_PUBLIC_SESSIONS = 500;
/** Requêtes par minute et par jeton. */
export const TOKEN_LIMIT = 120;
/** Requêtes refusées (401, 404) par minute et par IP, avant 429. */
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

  /** Une requête refusée (401, 404) : comptée pour l'IP, 429 quand elle en a trop. */
  const refuse = (res: ServerResponse, ip: string, status: 401 | 404, message: string): void => {
    const wait = refusals.hit(ip);
    if (wait !== null) return send(res, 429, rpcError("Trop de requêtes refusées : réessayez plus tard."), { "Retry-After": String(wait) });
    send(res, status, rpcError(message), status === 401 ? { "WWW-Authenticate": WWW_AUTHENTICATE } : {});
  };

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
    if (path !== "/mcp") return refuse(res, ip, 404, "Adresse inconnue : le serveur MCP est sur /mcp.");
    const bearer = BEARER_RE.exec(String(req.headers.authorization ?? ""));
    if (!bearer) return refuse(res, ip, 401, MISSING_TOKEN);
    const token = bearer[1] ?? "";
    const tokenHash = sha256(token);
    const wait = perToken.hit(tokenHash);
    if (wait !== null) return send(res, 429, rpcError("Trop de requêtes pour ce jeton (120 par minute au plus) : réessayez plus tard."), { "Retry-After": String(wait) });

    const sessionId = req.headers["mcp-session-id"];
    let entry = typeof sessionId === "string" ? sessions.get(sessionId) : undefined;
    if (entry && typeof sessionId === "string") {
      if (entry.tokenHash !== tokenHash) return refuse(res, ip, 404, "Session MCP inconnue : reconnecte-toi.");
      if (now() - entry.lastUsed >= SESSION_IDLE_MS) {
        close(sessionId);
        entry = undefined;
      } else {
        // la session qui sert passe en fin de liste : l'éviction ferme celle qui a servi il y a le plus longtemps
        entry.lastUsed = now();
        entry.client.ip = ip;
        sessions.delete(sessionId);
        sessions.set(sessionId, entry);
      }
    }
    if (req.method === "GET" || req.method === "DELETE") {
      if (!entry) return refuse(res, ip, 404, "Session MCP inconnue : reconnecte-toi.");
      return entry.transport.handleRequest(req, res);
    }
    if (req.method !== "POST") return send(res, 405, rpcError("Méthode non permise."));
    let body: unknown;
    try {
      body = await readJson(req);
    } catch (e) {
      return send(res, (e as Error).message === "too-large" ? 413 : 400, rpcError("Requête illisible ou trop grande."));
    }
    if (entry) return entry.transport.handleRequest(req, res, body);
    if (sessionId !== undefined || !isInitializeRequest(body)) return refuse(res, ip, 404, "Session MCP inconnue : reconnecte-toi.");

    const client = { ip };
    const api = new Api({ url: options.apiUrl, token, fetch: options.fetch, forwardedFor: () => client.ip, tokenRefused: HEADER_TOKEN_REFUSED });
    // le jeton est vérifié par l'API avant d'ouvrir une session : un jeton inventé n'occupe aucune place
    try {
      await api.listCourses();
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) return refuse(res, ip, 401, HEADER_TOKEN_REFUSED);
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
