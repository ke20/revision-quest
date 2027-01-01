// Le serveur MCP sur HTTP (transport Streamable HTTP), pour un assistant qui se connecte par une adresse web (connecteur
// personnalisé de claude.ai derrière un tunnel). Sans authentification du client : l'adresse porte un secret
// (/mcp/<secret>), toute autre adresse répond 404, puis 429 au-delà de MISS_LIMIT requêtes par minute et par IP client
// (Limiter) : deviner le secret reste hors de portée. Le serveur agit avec RQ_TOKEN, le jeton de l'adulte :
// quiconque a l'adresse complète agit sur ses chapitres. Chaque session MCP a son brouillon.
import { randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { createServer as createHttpServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { isInitializeRequest } from "@modelcontextprotocol/sdk/types.js";
import type { Api } from "./api.ts";
import { createServer } from "./server.ts";
import { Session } from "./session.ts";

/** Taille maximale d'une requête : un chapitre fait au plus 300 000 caractères, encodés en JSON. */
export const MAX_BODY_BYTES = 4 * 1024 * 1024;
/** Sessions MCP gardées en même temps ; au-delà, celle qui a servi il y a le plus longtemps est fermée. */
export const MAX_SESSIONS = 20;

/** Requêtes sur une mauvaise adresse permises par IP client et par fenêtre glissante de MISS_WINDOW_MS ; au-delà, 429. */
export const MISS_LIMIT = 30;
export const MISS_WINDOW_MS = 60_000;
/** IP suivies au plus ; au-delà, celles vues il y a le plus longtemps sont oubliées. */
export const MAX_TRACKED_IPS = 10_000;

export interface HttpOptions {
  api: Api;
  secret: string;
  port: number;
  host?: string;
  /** L'horloge du limiteur, en millisecondes (Date.now par défaut). */
  now?: () => number;
}

/** Des requêtes comptées par clé (une IP, l'empreinte d'un jeton) sur une fenêtre glissante en mémoire : `limit` au plus
    par `windowMs` (par défaut MISS_LIMIT par MISS_WINDOW_MS). Une requête refusée n'est pas comptée : la fenêtre se
    libère quand sa plus ancienne requête sort. Les entrées expirées sont retirées au plus une fois par fenêtre, et
    `maxKeys` clés au plus sont suivies (MAX_TRACKED_IPS par défaut ; au-delà, celles vues il y a le plus longtemps
    sont oubliées). */
export class Limiter {
  private readonly hits = new Map<string, number[]>();
  private readonly now: () => number;
  private readonly limit: number;
  private readonly windowMs: number;
  private readonly maxKeys: number;
  private lastSweep = 0;

  constructor(now: () => number = Date.now, limit = MISS_LIMIT, windowMs = MISS_WINDOW_MS, maxKeys = MAX_TRACKED_IPS) {
    this.now = now;
    this.limit = limit;
    this.windowMs = windowMs;
    this.maxKeys = maxKeys;
  }

  /** Une requête de cette clé : null si elle est permise (et comptée), sinon le délai d'attente en secondes
      (Retry-After). */
  hit(key: string): number | null {
    const now = this.now();
    if (now - this.lastSweep >= this.windowMs) this.sweep(now);
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    this.hits.delete(key);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return Math.max(1, Math.ceil(((recent[0] ?? now) + this.windowMs - now) / 1000));
    }
    recent.push(now);
    // en fin de Map : les clés vues il y a le plus longtemps sont en tête, oubliées d'abord
    this.hits.set(key, recent);
    while (this.hits.size > this.maxKeys) {
      const [oldest] = this.hits.keys();
      if (oldest === undefined) break;
      this.hits.delete(oldest);
    }
    return null;
  }

  /** La clé a déjà sa fenêtre pleine : le délai d'attente en secondes, sinon null. Rien n'est compté. */
  blocked(key: string): number | null {
    const now = this.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    return recent.length >= this.limit ? Math.max(1, Math.ceil(((recent[0] ?? now) + this.windowMs - now) / 1000)) : null;
  }

  /** Le nombre de clés suivies. */
  get size(): number {
    return this.hits.size;
  }

  private sweep(now: number): void {
    this.lastSweep = now;
    for (const [key, times] of this.hits) {
      if (!times.some((t) => now - t < this.windowMs)) this.hits.delete(key);
    }
  }
}

const LOOPBACK = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

/** L'IP du client : derrière un tunnel local (connexion depuis 127.0.0.1 ou ::1), le dernier élément de
    X-Forwarded-For, celui qu'ajoute le tunnel (les éléments d'avant viennent du client, qui peut les inventer) ; sinon
    l'adresse de la connexion. */
export function clientIp(req: IncomingMessage): string {
  const socket = req.socket.remoteAddress ?? "";
  const forwarded = req.headers["x-forwarded-for"];
  const header = Array.isArray(forwarded) ? forwarded[forwarded.length - 1] : forwarded;
  const last = header?.split(",").pop()?.trim();
  return LOOPBACK.has(socket) && last ? last : socket;
}

/** Un secret d'adresse : 32 octets aléatoires en base64url. */
export const newSecret = (): string => randomBytes(32).toString("base64url");

/** Un secret d'adresse donné par RQ_MCP_SECRET : au moins 32 caractères base64url. */
export const SECRET_RE = /^[A-Za-z0-9_-]{32,}$/;

export const BAD_SECRET = "RQ_MCP_SECRET invalide : il faut au moins 32 caractères base64url (lettres, chiffres, - et _). Pour en générer un : node -e \"console.log(require('node:crypto').randomBytes(32).toString('base64url'))\", ou laissez RQ_MCP_SECRET vide pour un secret nouveau à chaque lancement.";

/** Le secret de l'adresse : RQ_MCP_SECRET s'il est valide, un nouveau s'il est absent ou vide, une erreur sinon. */
export function readSecret(env: Record<string, string | undefined>): { secret: string } | { error: string } {
  const given = env.RQ_MCP_SECRET;
  if (!given) return { secret: newSecret() };
  return SECRET_RE.test(given) ? { secret: given } : { error: BAD_SECRET };
}

export function send(res: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}): void {
  res.writeHead(status, { "Content-Type": "application/json", ...headers }).end(JSON.stringify(body));
}

export const rpcError = (message: string) => ({ jsonrpc: "2.0", error: { code: -32000, message }, id: null });

/** Le corps JSON d'une requête, ou undefined s'il est vide ; une erreur au-delà de `max` octets (MAX_BODY_BYTES par
    défaut) ou si le JSON est invalide. */
export async function readJson(req: IncomingMessage, max = MAX_BODY_BYTES): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > max) throw new Error("too-large");
    chunks.push(chunk as Buffer);
  }
  const text = Buffer.concat(chunks).toString("utf8");
  return text ? JSON.parse(text) : undefined;
}

/** Le chemin est-il /mcp/<secret> ? Comparaison en temps constant. */
function matchesSecret(url: string | undefined, secret: string): boolean {
  const path = (url || "").split("?")[0] || "";
  const want = Buffer.from(`/mcp/${secret}`);
  const got = Buffer.from(path);
  return got.length === want.length && timingSafeEqual(got, want);
}

export function startHttp(options: HttpOptions): Promise<Server> {
  const transports = new Map<string, StreamableHTTPServerTransport>();
  const limiter = new Limiter(options.now);

  const handler = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    if (!matchesSecret(req.url, options.secret)) {
      const wait = limiter.hit(clientIp(req));
      if (wait !== null) return send(res, 429, { error: "too many requests" }, { "Retry-After": String(wait) });
      return send(res, 404, { error: "not found" });
    }
    const sessionId = req.headers["mcp-session-id"];
    const existing = typeof sessionId === "string" ? transports.get(sessionId) : undefined;
    if (existing && typeof sessionId === "string") {
      // la session qui sert passe en fin de liste : l'éviction ferme celle qui a servi il y a le plus longtemps
      transports.delete(sessionId);
      transports.set(sessionId, existing);
    }
    if (req.method === "GET" || req.method === "DELETE") {
      if (!existing) return send(res, 404, rpcError("Session MCP inconnue."));
      return existing.handleRequest(req, res);
    }
    if (req.method !== "POST") return send(res, 405, rpcError("Méthode non permise."));
    let body: unknown;
    try {
      body = await readJson(req);
    } catch (e) {
      return send(res, (e as Error).message === "too-large" ? 413 : 400, rpcError("Requête illisible ou trop grande."));
    }
    if (existing) return existing.handleRequest(req, res, body);
    if (sessionId !== undefined || !isInitializeRequest(body)) return send(res, 404, rpcError("Session MCP inconnue : reconnecte-toi."));
    const transport: StreamableHTTPServerTransport = new StreamableHTTPServerTransport({
      sessionIdGenerator: () => randomUUID(),
      onsessioninitialized: (id) => {
        transports.set(id, transport);
        while (transports.size > MAX_SESSIONS) {
          const [oldest] = transports.keys();
          if (oldest === undefined) break;
          void transports.get(oldest)?.close();
          transports.delete(oldest);
        }
      },
    });
    transport.onclose = () => { if (transport.sessionId) transports.delete(transport.sessionId); };
    await createServer(new Session(options.api)).connect(transport);
    await transport.handleRequest(req, res, body);
  };

  const server = createHttpServer((req, res) => {
    handler(req, res).catch(() => { if (!res.headersSent) send(res, 500, rpcError("Erreur du serveur MCP.")); });
  });
  return new Promise((resolve) => server.listen(options.port, options.host ?? "127.0.0.1", () => resolve(server)));
}
