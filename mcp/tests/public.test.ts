// Le serveur en ligne (--http --public, public.ts) : jeton d'assistant dans l'en-tête de chaque requête, vérifié sans
// appeler l'API quand il est absent ou mal formé ; sessions liées au jeton, expirées après 2 h, plafonnées ; limites
// par jeton et par IP ; IP transmise à l'API ; sonde /health.
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { HEADER_TOKEN_REFUSED } from "../src/api.ts";
import { MISSING_TOKEN, REFUSAL_LIMIT, SESSION_IDLE_MS, SESSIONS_PER_TOKEN, startPublic, TOKEN_LIMIT, type PublicOptions, type PublicServer } from "../src/public.ts";
import { startFakeApi, TOKEN, TOKEN2, type FakeApi } from "./fake-api.ts";
import { mcq, META, world } from "./helpers.ts";

let api: FakeApi;
before(async () => { api = await startFakeApi(); });
after(async () => { await api.close(); });

/** Un serveur en ligne sur un port libre ; `clock` est son horloge. */
async function start(options: Partial<PublicOptions> = {}): Promise<{ pub: PublicServer; url: string; clock: { t: number }; stop: () => Promise<void> }> {
  const clock = { t: 1_000_000 };
  const pub = await startPublic({ apiUrl: api.url, port: 0, now: () => clock.t, ...options });
  const url = `http://127.0.0.1:${(pub.server.address() as AddressInfo).port}`;
  const stop = async () => { pub.server.closeAllConnections(); await new Promise((r) => pub.server.close(r)); };
  return { pub, url, clock, stop };
}

const INIT = { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } } };
const MCP_HEADERS = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };

/** Une requête JSON-RPC brute sur /mcp ; le corps de la réponse est lu (flux SSE compris). */
async function rpc(url: string, body: unknown, headers: Record<string, string> = {}): Promise<{ status: number; session: string | null; text: string; res: Response }> {
  const res = await fetch(url + "/mcp", { method: "POST", headers: { ...MCP_HEADERS, ...headers }, body: JSON.stringify(body) });
  return { status: res.status, session: res.headers.get("mcp-session-id"), text: await res.text(), res };
}

const bearer = (token: string) => ({ Authorization: "Bearer " + token });

async function connect(url: string, token: string, headers: Record<string, string> = {}): Promise<Client> {
  const client = new Client({ name: "public", version: "1.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(url + "/mcp"), { requestInit: { headers: { ...bearer(token), ...headers } } }));
  return client;
}

test("/health et /mcp/health répondent sans jeton", async () => {
  const s = await start();
  try {
    for (const path of ["/health", "/mcp/health"]) {
      const res = await fetch(s.url + path);
      assert.equal(res.status, 200, path);
      assert.deepEqual(await res.json(), { status: "ok" });
    }
  } finally { await s.stop(); }
});

test("sans en-tête ou avec un jeton mal formé : 401 + WWW-Authenticate, l'API n'est pas appelée", async () => {
  const s = await start();
  try {
    const before = api.requests.length;
    const cases: Record<string, string>[] = [{}, { Authorization: "Bearer abc" }, { Authorization: "Basic " + TOKEN }, { Authorization: "Bearer " + TOKEN + "x" }, { Authorization: "bearer " + TOKEN }];
    for (const headers of cases) {
      const r = await rpc(s.url, INIT, headers);
      assert.equal(r.status, 401, JSON.stringify(headers));
      assert.equal(r.res.headers.get("www-authenticate"), 'Bearer realm="revision-quest"');
      assert.ok(r.text.includes(MISSING_TOKEN.slice(0, 40)));
      assert.ok(!r.text.includes(TOKEN));
    }
    const get = await fetch(s.url + "/mcp");
    assert.equal(get.status, 401);
    assert.equal(api.requests.length, before);
  } finally { await s.stop(); }
});

test("un jeton bien formé mais refusé par l'API n'ouvre pas de session", async () => {
  const s = await start();
  try {
    const unknown = "rq_at_" + "z".repeat(43);
    const r = await rpc(s.url, INIT, bearer(unknown));
    assert.equal(r.status, 401);
    assert.ok(r.text.includes("Jeton refusé : recréez-en un dans /suivi"));
    assert.ok(!r.text.includes(unknown));
    assert.equal(s.pub.sessions(), 0);
    assert.equal(api.requests.at(-1)?.auth, "Bearer " + unknown);
  } finally { await s.stop(); }
});

test("parcours complet avec le jeton de l'en-tête, envoyé tel quel à l'API, IP transmise en X-Forwarded-For", async () => {
  const s = await start({ trustProxy: true });
  const client = await connect(s.url, TOKEN2, { "X-Forwarded-For": "198.51.100.1, 203.0.113.9" });
  try {
    api.requests.length = 0;
    assert.equal((await client.listTools()).tools.length, 21);
    assert.notEqual((await client.callTool({ name: "nouveau_chapitre", arguments: { niveau: "cm1", matiere: "sciences", meta: META } })).isError, true);
    assert.notEqual((await client.callTool({ name: "ajouter_monde", arguments: { monde: world(1, [mcq()]) } })).isError, true);
    const saved = await client.callTool({ name: "enregistrer", arguments: {} });
    assert.notEqual(saved.isError, true);
    const post = api.requests.find((q) => q.method === "POST");
    assert.equal(post?.auth, "Bearer " + TOKEN2);
    assert.equal(post?.forwardedFor, "203.0.113.9");
  } finally {
    await client.close();
    await s.stop();
  }
});

test("sans proxy de confiance, l'IP transmise est celle de la connexion", async () => {
  const s = await start();
  try {
    api.requests.length = 0;
    const r = await rpc(s.url, INIT, { ...bearer(TOKEN), "X-Forwarded-For": "203.0.113.9" });
    assert.equal(r.status, 200);
    assert.match(api.requests.at(-1)?.forwardedFor ?? "", /127\.0\.0\.1$/);
  } finally { await s.stop(); }
});

test("un jeton refusé par l'API pendant un outil (révoqué) : message « jeton refusé » du connecteur", async () => {
  const s = await start();
  const client = await connect(s.url, TOKEN2);
  try {
    api.accepted.delete(TOKEN2);
    const res = await client.callTool({ name: "lister_chapitres", arguments: {} });
    assert.equal(res.isError, true);
    assert.equal((res.content as { text: string }[])[0]?.text, HEADER_TOKEN_REFUSED);
  } finally {
    api.accepted.add(TOKEN2);
    await client.close();
    await s.stop();
  }
});

test("une session ouverte par un jeton n'accepte pas un autre jeton (404)", async () => {
  const s = await start();
  try {
    const init = await rpc(s.url, INIT, bearer(TOKEN));
    assert.equal(init.status, 200);
    assert.ok(init.session);
    const other = await rpc(s.url, { jsonrpc: "2.0", id: 2, method: "tools/list" }, { ...bearer(TOKEN2), "mcp-session-id": init.session ?? "" });
    assert.equal(other.status, 404);
    const mine = await rpc(s.url, { jsonrpc: "2.0", id: 2, method: "tools/list" }, { ...bearer(TOKEN), "mcp-session-id": init.session ?? "" });
    assert.equal(mine.status, 200);
  } finally { await s.stop(); }
});

test("une session sans usage depuis 2 h est fermée", async () => {
  const s = await start();
  try {
    const a = await rpc(s.url, INIT, bearer(TOKEN));
    const b = await rpc(s.url, INIT, bearer(TOKEN));
    assert.equal(s.pub.sessions(), 2);
    s.clock.t += SESSION_IDLE_MS - 1;
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 2, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": b.session ?? "" })).status, 200);
    s.clock.t += 1;
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 3, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": a.session ?? "" })).status, 404);
    s.clock.t += SESSION_IDLE_MS;
    s.pub.sweep();
    assert.equal(s.pub.sessions(), 0);
  } finally { await s.stop(); }
});

test("5 sessions au plus par jeton et un plafond total : la moins récemment utilisée est fermée", async () => {
  const s = await start({ maxSessions: 7 });
  try {
    const mine: string[] = [];
    for (let i = 0; i <= SESSIONS_PER_TOKEN; i++) mine.push((await rpc(s.url, INIT, bearer(TOKEN))).session ?? "");
    assert.equal(s.pub.sessions(), SESSIONS_PER_TOKEN);
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 2, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": mine[0] ?? "" })).status, 404);
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 2, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": mine[1] ?? "" })).status, 200);
    // plafond total de 7 : deux sessions de TOKEN2 de plus, puis une troisième ferme la moins récente (mine[2])
    await rpc(s.url, INIT, bearer(TOKEN2));
    await rpc(s.url, INIT, bearer(TOKEN2));
    assert.equal(s.pub.sessions(), 7);
    await rpc(s.url, INIT, bearer(TOKEN2));
    assert.equal(s.pub.sessions(), 7);
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 3, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": mine[2] ?? "" })).status, 404);
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 3, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": mine[1] ?? "" })).status, 200);
  } finally { await s.stop(); }
});

test("120 requêtes par minute et par jeton, puis 429 avec Retry-After ; un autre jeton n'est pas touché", async () => {
  const s = await start();
  try {
    const init = await rpc(s.url, INIT, bearer(TOKEN));
    let served = 1;
    let refused: Awaited<ReturnType<typeof rpc>> | null = null;
    while (served <= TOKEN_LIMIT) {
      const r = await rpc(s.url, { jsonrpc: "2.0", id: served, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": init.session ?? "" });
      if (r.status === 429) { refused = r; break; }
      assert.equal(r.status, 200);
      served++;
    }
    assert.equal(served, TOKEN_LIMIT);
    assert.ok(refused);
    assert.equal(refused.res.headers.get("retry-after"), "60");
    assert.equal((await rpc(s.url, INIT, bearer(TOKEN2))).status, 200);
    s.clock.t += 60_000;
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 999, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": init.session ?? "" })).status, 200);
  } finally { await s.stop(); }
});

test("30 refus (401, 404) par minute et par IP, puis 429 ; une autre IP et un bon jeton passent", async () => {
  const s = await start({ trustProxy: true });
  try {
    const from = (ip: string) => ({ "X-Forwarded-For": ip });
    for (let i = 0; i < REFUSAL_LIMIT; i++) {
      const path = i % 2 ? "/mcp" : "/ailleurs";
      const res = await fetch(s.url + path, { method: "POST", headers: { ...MCP_HEADERS, ...from("203.0.113.7") }, body: "{}" });
      assert.equal(res.status, i % 2 ? 401 : 404);
    }
    const blocked = await fetch(s.url + "/mcp", { method: "POST", headers: { ...MCP_HEADERS, ...from("203.0.113.7") }, body: "{}" });
    assert.equal(blocked.status, 429);
    assert.ok(Number(blocked.headers.get("retry-after")) > 0);
    // l'IP est le dernier élément : un premier élément inventé par le client ne change rien
    assert.equal((await fetch(s.url + "/x", { headers: from("1.1.1.1, 203.0.113.7") })).status, 429);
    assert.equal((await fetch(s.url + "/x", { headers: from("198.51.100.2") })).status, 404);
    assert.equal((await rpc(s.url, INIT, { ...bearer(TOKEN), ...from("203.0.113.7") })).status, 200);
  } finally { await s.stop(); }
});
