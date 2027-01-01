// Une fausse API de Révision Quest pour les tests : les quatre routes des chapitres ouvertes au jeton d'assistant
// (oas/paths/courses.yaml, schéma assistantToken de oas/openapi.yaml), en mémoire, sur un port local. Comme l'API :
// toute autre route répond 401 au jeton, `childId` est refusé (400), `recipients` doit être vide (400 sinon), et
// `children` et `classrooms` sont vides. Elle garde chaque requête reçue.
import { randomUUID } from "node:crypto";
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";

export const TOKEN = "rq_at_" + "a".repeat(43);
/** Un second jeton accepté (un autre adulte, ou un autre jeton du même). */
export const TOKEN2 = "rq_at_" + "d".repeat(43);

export interface StoredCourse {
  id: string;
  path: string;
  level: string;
  subject: string;
  version: number;
  editable: boolean;
  content: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export interface Received {
  method: string;
  path: string;
  auth: string | undefined;
  forwardedFor: string | undefined;
  body: unknown;
}

export interface FakeApi {
  /** L'adresse de l'API, par exemple http://127.0.0.1:1234/api. */
  url: string;
  courses: Map<string, StoredCourse>;
  requests: Received[];
  /** Les jetons acceptés (TOKEN et TOKEN2) : en retirer un le révoque. */
  accepted: Set<string>;
  /** Un statut renvoyé à toute requête (503, 429…), tant qu'il n'est pas remis à null. */
  failWith: number | null;
  /** Un chapitre déjà en base, écrit par l'adulte (editable) ou reçu en lecture seule. */
  add(content: Record<string, unknown>, options?: { level?: string; subject?: string; editable?: boolean }): StoredCourse;
  close(): Promise<void>;
}

const meta = (c: StoredCourse) => {
  const m = c.content.meta as { title: string; icon: string };
  return { id: c.id, path: c.path, level: c.level, subject: c.subject, title: m.title, icon: m.icon, version: c.version, createdAt: c.createdAt, updatedAt: c.updatedAt, authorHint: "p•••@example.org", editable: c.editable, children: [], classrooms: [] };
};
const detail = (c: StoredCourse) => ({ ...meta(c), content: c.content });

function send(res: ServerResponse, status: number, body?: unknown): void {
  const problem = status >= 400;
  res.writeHead(status, body === undefined ? {} : { "Content-Type": problem ? "application/problem+json" : "application/json" });
  res.end(body === undefined ? undefined : JSON.stringify(body));
}

async function read(req: IncomingMessage): Promise<unknown> {
  let text = "";
  for await (const chunk of req) text += String(chunk);
  return text ? JSON.parse(text) : undefined;
}

export async function startFakeApi(): Promise<FakeApi> {
  const courses = new Map<string, StoredCourse>();
  const requests: Received[] = [];
  const accepted = new Set([TOKEN, TOKEN2]);
  const now = () => new Date().toISOString();
  const add: FakeApi["add"] = (content, options = {}) => {
    const id = randomUUID();
    const level = options.level ?? "cm1", subject = options.subject ?? "sciences";
    const c: StoredCourse = { id, path: `${level}/${subject}/perso-${id}`, level, subject, version: 1, editable: options.editable ?? true, content: structuredClone(content), createdAt: now(), updatedAt: now() };
    courses.set(id, c);
    return c;
  };

  const fake: FakeApi = { url: "", courses, requests, accepted, failWith: null, add, close: async () => {} };

  const server: Server = createServer((req, res) => {
    void (async () => {
      const url = new URL(req.url ?? "/", "http://localhost");
      const body = await read(req);
      if (fake.failWith !== null) {
        requests.push({ method: req.method ?? "", path: url.pathname, auth: req.headers.authorization, forwardedFor: req.headers["x-forwarded-for"] as string | undefined, body });
        return send(res, fake.failWith, { type: "about:blank", title: "Indisponible.", status: fake.failWith });
      }
      requests.push({ method: req.method ?? "", path: url.pathname, auth: req.headers.authorization, forwardedFor: req.headers["x-forwarded-for"] as string | undefined, body });
      if (![...accepted].some((t) => req.headers.authorization === "Bearer " + t)) return send(res, 401, { type: "about:blank", title: "Identification requise.", status: 401 });
      const one = /^\/api\/courses\/([0-9a-f-]+)$/.exec(url.pathname);
      const unauthorized = () => send(res, 401, { type: "about:blank", title: "Identification requise.", status: 401 });
      if (!(url.pathname === "/api/courses" && ["GET", "POST"].includes(req.method ?? "")) && !(one && ["GET", "PUT"].includes(req.method ?? ""))) return unauthorized();
      if (url.pathname === "/api/courses" && req.method === "GET") {
        if (url.searchParams.has("childId")) return send(res, 400, { type: "/problems/validation", title: "Données invalides.", status: 400, violations: [{ field: "childId", message: "pas avec un jeton d'assistant" }] });
        return send(res, 200, [...courses.values()].reverse().map(meta));
      }
      if (url.pathname === "/api/courses" && req.method === "POST") {
        const b = body as { level: string; subject: string; content: Record<string, unknown>; recipients: { childIds?: unknown[]; classroomIds?: unknown[] } };
        if (!b?.level || !b.subject || !b.content) return send(res, 400, { type: "/problems/validation", title: "Données invalides.", status: 400, violations: [{ field: "content", message: "manquant" }] });
        if (!Array.isArray(b.recipients?.childIds) || !Array.isArray(b.recipients.classroomIds) || b.recipients.childIds.length || b.recipients.classroomIds.length) {
          return send(res, 400, { type: "/problems/validation", title: "Données invalides.", status: 400, violations: [{ field: "recipients", message: "vide avec un jeton d'assistant" }] });
        }
        return send(res, 201, detail(add(b.content, { level: b.level, subject: b.subject })));
      }
      if (one) {
        const c = courses.get(one[1] ?? "");
        if (!c) return send(res, 404, { type: "about:blank", title: "Introuvable.", status: 404 });
        if (req.method === "GET") return send(res, 200, detail(c));
        if (req.method === "PUT") {
          if (!c.editable) return send(res, 403, { type: "about:blank", title: "Vous ne pouvez pas modifier ce chapitre.", status: 403 });
          const b = body as { baseVersion: number; content: Record<string, unknown> };
          if (b.baseVersion !== c.version) return send(res, 409, { type: "/problems/course-conflict", title: "Le chapitre a changé depuis sa lecture.", status: 409, current: detail(c) });
          c.content = b.content;
          c.version++;
          c.updatedAt = now();
          return send(res, 200, detail(c));
        }
      }
      return send(res, 404, { type: "about:blank", title: "Introuvable.", status: 404 });
    })();
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  fake.url = `http://127.0.0.1:${port}/api`;
  fake.close = () => new Promise<void>((resolve, reject) => server.close((e) => (e ? reject(e) : resolve())));
  return fake;
}
