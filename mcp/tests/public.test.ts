// Le serveur en ligne (--http --public, public.ts) : jeton d'assistant dans l'en-tête de chaque requête, vérifié sans
// appeler l'API quand il est absent ou mal formé ; sessions liées au jeton, expirées après 2 h, plafonnées ; limites
// par jeton et par IP ; IP transmise à l'API ; sonde /health.
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { HEADER_TOKEN_REFUSED } from "../src/api.ts";
import { INIT_BODY_BYTES, ipKey, MISSING_TOKEN, REFUSAL_LIMIT, SESSION_IDLE_MS, SESSIONS_PER_TOKEN, startPublic, TOKEN_LIMIT, type PublicOptions, type PublicServer } from "../src/public.ts";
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

test("30 jetons refusés (401) par minute et par IP, puis 429 pour toute requête de cette IP, sans appel à l'API", async () => {
  const s = await start({ trustProxy: true });
  try {
    const from = (ip: string) => ({ "X-Forwarded-For": ip });
    for (let i = 0; i < REFUSAL_LIMIT; i++) {
      const res = await fetch(s.url + "/mcp", { method: "POST", headers: { ...MCP_HEADERS, ...from("203.0.113.7") }, body: "{}" });
      assert.equal(res.status, 401);
    }
    const blocked = await fetch(s.url + "/mcp", { method: "POST", headers: { ...MCP_HEADERS, ...from("203.0.113.7") }, body: "{}" });
    assert.equal(blocked.status, 429);
    assert.ok(Number(blocked.headers.get("retry-after")) > 0);
    // l'IP est le dernier élément : un premier élément inventé par le client ne change rien
    assert.equal((await fetch(s.url + "/mcp", { headers: from("1.1.1.1, 203.0.113.7") })).status, 429);
    // bloquée : un jeton sans session reçoit 429, sans lecture du corps ni appel à l'API
    const before = api.requests.length;
    assert.equal((await rpc(s.url, INIT, { ...bearer(TOKEN), ...from("203.0.113.7") })).status, 429);
    assert.equal(api.requests.length, before);
    // une autre IP n'est pas touchée ; /health répond toujours
    assert.equal((await rpc(s.url, INIT, { ...bearer(TOKEN), ...from("198.51.100.2") })).status, 200);
    assert.equal((await fetch(s.url + "/health", { headers: from("203.0.113.7") })).status, 200);
  } finally { await s.stop(); }
});

test("les 404 (adresse ou session inconnue) ne comptent pas dans les refus par IP", async () => {
  const s = await start({ trustProxy: true });
  try {
    const headers = { ...bearer(TOKEN), "X-Forwarded-For": "203.0.113.8" };
    for (let i = 0; i < 40; i++) {
      const r = await rpc(s.url, { jsonrpc: "2.0", id: i, method: "ping" }, { ...headers, "mcp-session-id": "00000000-0000-4000-8000-" + String(i).padStart(12, "0") });
      assert.equal(r.status, 404, `session ${i}`);
    }
    for (let i = 0; i < 40; i++) assert.equal((await fetch(s.url + "/ailleurs", { headers })).status, 404);
    assert.equal((await rpc(s.url, INIT, headers)).status, 200);
  } finally { await s.stop(); }
});

test("sans session ouverte, le corps est lu au plus 64 Ko (413 au-delà) ; une session inconnue répond 404 sans lecture", async () => {
  const s = await start();
  try {
    const before = api.requests.length;
    const big = { ...INIT, params: { ...INIT.params, padding: "x".repeat(INIT_BODY_BYTES) } };
    assert.equal((await rpc(s.url, big, bearer(TOKEN))).status, 413);
    assert.equal((await rpc(s.url, big, { ...bearer(TOKEN), "mcp-session-id": "inconnue" })).status, 404);
    assert.equal(api.requests.length, before);
    assert.equal(s.pub.sessions(), 0);
  } finally { await s.stop(); }
});

test("clé des limites par IP : IPv4 entière, IPv4 mappée ramenée à l'IPv4, IPv6 ramenée à son préfixe /64", () => {
  assert.equal(ipKey("203.0.113.7"), "203.0.113.7");
  assert.equal(ipKey("::ffff:203.0.113.7"), "203.0.113.7");
  assert.equal(ipKey("::FFFF:10.0.0.1"), "10.0.0.1");
  assert.equal(ipKey("2001:db8:85a3:8d3:1319:8a2e:370:7348"), "2001:db8:85a3:8d3::/64");
  assert.equal(ipKey("2001:0db8:0000:0042::1"), "2001:db8:0:42::/64");
  assert.equal(ipKey("2001:db8::1"), "2001:db8:0:0::/64");
  assert.equal(ipKey("::1"), "0:0:0:0::/64");
  assert.equal(ipKey("64:ff9b::192.0.2.33"), "64:ff9b:0:0::/64");
  assert.equal(ipKey("inconnue"), "inconnue");
});

test("deux IPv6 du même /64 partagent leur limite de refus", async () => {
  const s = await start({ trustProxy: true });
  try {
    for (let i = 0; i < REFUSAL_LIMIT; i++) {
      const res = await fetch(s.url + "/mcp", { headers: { "X-Forwarded-For": `2001:db8:1:2::${(i + 1).toString(16)}` } });
      assert.equal(res.status, 401);
    }
    assert.equal((await fetch(s.url + "/mcp", { headers: { "X-Forwarded-For": "2001:db8:1:2:ffff::1" } })).status, 429);
    assert.equal((await fetch(s.url + "/mcp", { headers: { "X-Forwarded-For": "2001:db8:1:3::1" } })).status, 401);
    // l'IP entière est transmise à l'API
    api.requests.length = 0;
    assert.equal((await rpc(s.url, INIT, { ...bearer(TOKEN), "X-Forwarded-For": "2001:db8:1:3::42" })).status, 200);
    assert.equal(api.requests.at(-1)?.forwardedFor, "2001:db8:1:3::42");
  } finally { await s.stop(); }
});

test("API indisponible à l'ouverture (503 ou erreur réseau) : 503, sans « Jeton refusé » ni WWW-Authenticate, IP non comptée", async () => {
  const s = await start({ trustProxy: true });
  const down = await start({ trustProxy: true, fetch: async () => { throw new Error("connexion refusée"); } });
  try {
    api.failWith = 503;
    for (let i = 0; i <= REFUSAL_LIMIT; i++) {
      const r = await rpc(s.url, INIT, { ...bearer(TOKEN), "X-Forwarded-For": "203.0.113.9" });
      assert.equal(r.status, 503);
      assert.equal(r.res.headers.get("www-authenticate"), null);
      assert.ok(!r.text.includes("Jeton refusé"));
    }
    assert.equal(s.pub.sessions(), 0);
    api.failWith = null;
    const thrown = await rpc(down.url, INIT, { ...bearer(TOKEN), "X-Forwarded-For": "203.0.113.9" });
    assert.equal(thrown.status, 503);
    assert.equal(thrown.res.headers.get("www-authenticate"), null);
    assert.ok(!thrown.text.includes("Jeton refusé"));
    assert.ok(!thrown.text.includes(TOKEN));
    assert.equal(down.pub.sessions(), 0);
    assert.equal((await rpc(s.url, INIT, { ...bearer(TOKEN), "X-Forwarded-For": "203.0.113.9" })).status, 200);
  } finally {
    api.failWith = null;
    await s.stop();
    await down.stop();
  }
});

test("un 429 de l'API à l'ouverture est relayé, sans session", async () => {
  const s = await start();
  try {
    api.failWith = 429;
    const r = await rpc(s.url, INIT, bearer(TOKEN));
    assert.equal(r.status, 429);
    assert.ok(Number(r.res.headers.get("retry-after")) > 0);
    assert.equal(s.pub.sessions(), 0);
  } finally {
    api.failWith = null;
    await s.stop();
  }
});

test("DELETE ferme la session ; la requête suivante reçoit 404", async () => {
  const s = await start();
  try {
    const init = await rpc(s.url, INIT, bearer(TOKEN));
    assert.equal(s.pub.sessions(), 1);
    const del = await fetch(s.url + "/mcp", { method: "DELETE", headers: { ...bearer(TOKEN), "mcp-session-id": init.session ?? "" } });
    assert.equal(del.status, 200);
    assert.equal(s.pub.sessions(), 0);
    assert.equal((await rpc(s.url, { jsonrpc: "2.0", id: 2, method: "ping" }, { ...bearer(TOKEN), "mcp-session-id": init.session ?? "" })).status, 404);
  } finally { await s.stop(); }
});

test("IP bloquée : un jeton qui a une session vivante continue (outil, nouvelle session) ; un jeton sans session reçoit 429", async () => {
  const s = await start({ trustProxy: true });
  const from = { "X-Forwarded-For": "203.0.113.20" };
  // une session ouverte avant le blocage, depuis la même IP (un connecteur d'une IP partagée)
  const client = await connect(s.url, TOKEN2, from);
  try {
    for (let i = 0; i < REFUSAL_LIMIT; i++) assert.equal((await fetch(s.url + "/mcp", { headers: { ...from, Authorization: "Bearer faux" } })).status, 401);
    assert.equal((await fetch(s.url + "/mcp", { headers: from })).status, 429);
    // le jeton de la session vivante passe : un outil qui appelle l'API, puis une nouvelle session
    const listed = await client.callTool({ name: "lister_chapitres", arguments: {} });
    assert.notEqual(listed.isError, true);
    const again = await rpc(s.url, INIT, { ...bearer(TOKEN2), ...from });
    assert.equal(again.status, 200);
    // un jeton au bon format sans session : 429, l'API n'est pas appelée
    const before = api.requests.length;
    const other = await rpc(s.url, INIT, { ...bearer(TOKEN), ...from });
    assert.equal(other.status, 429);
    assert.equal(api.requests.length, before);
    // 2 h plus tard, l'IP de nouveau bloquée : les sessions expirées ne protègent plus ce jeton
    s.clock.t += SESSION_IDLE_MS;
    for (let i = 0; i < REFUSAL_LIMIT; i++) assert.equal((await fetch(s.url + "/mcp", { headers: { ...from, Authorization: "Bearer faux" } })).status, 401);
    const expired = await rpc(s.url, INIT, { ...bearer(TOKEN2), ...from });
    assert.equal(expired.status, 429);
  } finally {
    await client.close();
    await s.stop();
  }
});
