// Le serveur MCP sur HTTP (transport Streamable HTTP), pour un assistant qui se connecte par une adresse web (connecteur
// personnalisé de claude.ai derrière un tunnel). Sans authentification du client : l'adresse porte un secret
// (/mcp/<secret>), toute autre adresse répond 404. Le serveur agit avec RQ_TOKEN, le jeton de l'adulte : quiconque a
// l'adresse complète agit sur ses chapitres. Chaque session MCP a son brouillon.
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

export interface HttpOptions {
  api: Api;
  secret: string;
  port: number;
  host?: string;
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

function send(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json" }).end(JSON.stringify(body));
}

const rpcError = (message: string) => ({ jsonrpc: "2.0", error: { code: -32000, message }, id: null });

/** Le corps JSON d'une requête, ou undefined s'il est vide ; une erreur au-delà de MAX_BODY_BYTES ou si le JSON est invalide. */
async function readJson(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += (chunk as Buffer).length;
    if (size > MAX_BODY_BYTES) throw new Error("too-large");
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

  const handler = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    if (!matchesSecret(req.url, options.secret)) return send(res, 404, { error: "not found" });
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
