// Le serveur sur HTTP (--http, http.ts) : l'adresse /mcp/<secret> seule répond ; chaque session MCP a son brouillon ;
// un chapitre s'écrit et s'enregistre comme en stdio.
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import type { Server } from "node:http";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { Api } from "../src/api.ts";
import { newSecret, startHttp } from "../src/http.ts";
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
