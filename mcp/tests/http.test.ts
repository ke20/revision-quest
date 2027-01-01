// Le serveur sur HTTP (--http, http.ts) : l'adresse /mcp/<secret> seule répond ; chaque session MCP a son brouillon ;
// un chapitre s'écrit et s'enregistre comme en stdio.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { Api } from "../src/api.ts";
import { BAD_SECRET, MAX_SESSIONS, newSecret, readSecret, SECRET_RE, startHttp } from "../src/http.ts";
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
