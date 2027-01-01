// Le serveur sur HTTP (--http, http.ts) : l'adresse /mcp/<secret> seule répond ; chaque session MCP a son brouillon ;
// un chapitre s'écrit et s'enregistre comme en stdio.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import type { AddressInfo } from "node:net";
import type { IncomingMessage, Server } from "node:http";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { Api } from "../src/api.ts";
import { BAD_SECRET, MAX_SESSIONS, MAX_TRACKED_IPS, MISS_LIMIT, MISS_WINDOW_MS, MissLimiter, clientIp, newSecret, readSecret, SECRET_RE, startHttp } from "../src/http.ts";
import { startFakeApi, TOKEN, type FakeApi } from "./fake-api.ts";
import { mcq, META, world } from "./helpers.ts";

let api: FakeApi;
let server: Server;
let base: string;
const secret = newSecret();

before(async () => {
  api = await startFakeApi();
  server = await startHttp({ api: new Api({ url: api.url, token: TOKEN }), secret, port: 0 });
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(async () => { server.closeAllConnections(); await new Promise((r) => server.close(r)); await api.close(); });

const text = (r: Awaited<ReturnType<Client["callTool"]>>): string => (r.content as { text: string }[]).map((c) => c.text).join("\n");

async function connect(): Promise<Client> {
  const client = new Client({ name: "http", version: "1.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp/${secret}`)));
  return client;
}

test("http : une autre adresse que /mcp/<secret> répond 404", async () => {
  for (const path of ["/mcp", `/mcp/${secret}x`, `/mcp/${secret.slice(1)}`, "/", `/${secret}`]) {
    const res = await fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
    assert.equal(res.status, 404, path);
  }
});

test("http : une requête sans session qui n'ouvre pas de session est refusée", async () => {
  const res = await fetch(`${base}/mcp/${secret}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  });
  assert.equal(res.status, 404);
});

test("http : écrire et enregistrer un chapitre ; chaque session a son brouillon", async () => {
  const a = await connect();
  const b = await connect();
  try {
    assert.equal((await a.listTools()).tools.length, 21);
    assert.notEqual((await a.callTool({ name: "nouveau_chapitre", arguments: { niveau: "cm1", matiere: "sciences", meta: META } })).isError, true);
    const other = await b.callTool({ name: "voir_brouillon", arguments: {} });
    assert.doesNotMatch(text(other), /Les trois états|cm1\/sciences/);
    assert.notEqual((await a.callTool({ name: "ajouter_monde", arguments: { monde: world(1) } })).isError, true);
    assert.notEqual((await a.callTool({ name: "ajouter_exercice", arguments: { monde: 1, exercice: mcq() } })).isError, true);
    const saved = await a.callTool({ name: "enregistrer", arguments: {} });
    assert.notEqual(saved.isError, true, text(saved));
    assert.equal(api.courses.size, 1);
  } finally {
    await a.close();
    await b.close();
  }
});

test("RQ_MCP_SECRET : au moins 32 caractères base64url ; absent ou vide, un nouveau secret", () => {
  const good = "A".repeat(30) + "-_";
  assert.deepEqual(readSecret({ RQ_MCP_SECRET: good }), { secret: good });
  for (const env of [{}, { RQ_MCP_SECRET: "" }]) {
    const r = readSecret(env);
    assert.ok("secret" in r && SECRET_RE.test(r.secret));
  }
  for (const bad of ["court", "A".repeat(31), "A".repeat(40) + "/", "A".repeat(40) + "="]) {
    assert.deepEqual(readSecret({ RQ_MCP_SECRET: bad }), { error: BAD_SECRET }, bad);
  }
  assert.match(BAD_SECRET, /randomBytes\(32\)\.toString\('base64url'\)/);
});

test("--http avec un RQ_MCP_SECRET invalide : message sur stderr et sortie 1", () => {
  const r = spawnSync(process.execPath, [fileURLToPath(new URL("../src/index.ts", import.meta.url)), "--http"], {
    env: { PATH: process.env.PATH, RQ_MCP_SECRET: "trop-court", RQ_MCP_PORT: "0", RQ_TOKEN: TOKEN },
    encoding: "utf8",
    timeout: 10000,
  });
  assert.equal(r.status, 1);
  assert.ok(r.stderr.includes(BAD_SECRET), r.stderr);
});

test("http : au-delà de MAX_SESSIONS, la session qui a servi il y a le plus longtemps est fermée", async () => {
  const first = await connect();
  const clients: Client[] = [first];
  try {
    for (let i = 1; i <= MAX_SESSIONS; i++) {
      clients.push(await connect());
      await first.listTools(); // la première sert à chaque tour : elle reste la plus récente
    }
    assert.equal(clients.length, MAX_SESSIONS + 1);
    assert.equal((await first.listTools()).tools.length, 21);
    await assert.rejects(clients[1]?.listTools() ?? Promise.resolve(), /Session MCP inconnue|404/);
  } finally {
    await Promise.allSettled(clients.map((c) => c.close()));
  }
});

test("http : au-delà de MISS_LIMIT mauvaises adresses par minute et par IP, 429 avec Retry-After ; la bonne adresse passe", async () => {
  let clock = 1_000_000;
  const limited = await startHttp({ api: new Api({ url: api.url, token: TOKEN }), secret, port: 0, now: () => clock });
  const root = `http://127.0.0.1:${(limited.address() as AddressInfo).port}`;
  const wrong = (ip: string) => fetch(`${root}/mcp/mauvais`, { headers: { "X-Forwarded-For": `198.51.100.200, ${ip}` } });
  try {
    for (let i = 0; i < MISS_LIMIT; i++) {
      assert.equal((await wrong("203.0.113.7")).status, 404, `requête ${i + 1}`);
      clock += 100;
    }
    const refused = await wrong("203.0.113.7");
    assert.equal(refused.status, 429);
    assert.equal(refused.headers.get("content-type"), "application/json");
    assert.equal(refused.headers.get("retry-after"), String(Math.ceil((MISS_WINDOW_MS - MISS_LIMIT * 100) / 1000)));
    assert.deepEqual(await refused.json(), { error: "too many requests" });
    // la bonne adresse, depuis la même IP : toujours servie
    const client = new Client({ name: "limite", version: "1.0.0" });
    await client.connect(new StreamableHTTPClientTransport(new URL(`${root}/mcp/${secret}`), { requestInit: { headers: { "X-Forwarded-For": "203.0.113.7" } } }));
    assert.equal((await client.listTools()).tools.length, 21);
    await client.close();
    // une autre IP n'est pas touchée
    assert.equal((await wrong("198.51.100.2")).status, 404);
    // la fenêtre se libère quand la plus ancienne requête en sort
    clock = 1_000_000 + MISS_WINDOW_MS;
    assert.equal((await wrong("203.0.113.7")).status, 404);
    assert.equal((await wrong("203.0.113.7")).status, 429);
  } finally {
    limited.closeAllConnections();
    await new Promise((r) => limited.close(r));
  }
});

test("MissLimiter : entrées expirées retirées, MAX_TRACKED_IPS IP au plus, les plus anciennes oubliées", () => {
  let clock = 0;
  const limiter = new MissLimiter(() => clock);
  for (let i = 0; i < MAX_TRACKED_IPS + 5; i++) limiter.miss(`ip-${i}`);
  assert.equal(limiter.size, MAX_TRACKED_IPS);
  for (let i = 0; i < MISS_LIMIT; i++) assert.equal(limiter.miss("ip-0"), null); // ip-0 oubliée : elle repart de zéro
  assert.notEqual(limiter.miss("ip-0"), null);
  clock = MISS_WINDOW_MS * 2;
  assert.equal(limiter.miss("autre"), null);
  assert.equal(limiter.size, 1);
});

test("IP client : X-Forwarded-For seulement pour une connexion locale (tunnel), sinon l'adresse de la connexion", () => {
  const req = (remoteAddress: string, xff?: string) => ({ socket: { remoteAddress }, headers: xff === undefined ? {} : { "x-forwarded-for": xff } }) as unknown as IncomingMessage;
  assert.equal(clientIp(req("127.0.0.1", " 198.51.100.9 , 203.0.113.7 ")), "203.0.113.7"); // the first one comes from the client: ignored
  assert.equal(clientIp(req("::1", "2001:db8::1")), "2001:db8::1");
  assert.equal(clientIp(req("127.0.0.1")), "127.0.0.1");
  assert.equal(clientIp(req("127.0.0.1", "")), "127.0.0.1");
  assert.equal(clientIp(req("192.0.2.1", "203.0.113.7")), "192.0.2.1");
});
