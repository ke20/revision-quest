// De bout en bout : le serveur lancé comme le lance un assistant (node src/index.ts, stdio), piloté par le client du
// SDK MCP, contre la fausse API : lister les outils, lire le guide, écrire un chapitre et l'enregistrer.
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { getDefaultEnvironment, StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { startFakeApi, TOKEN, type FakeApi } from "./fake-api.ts";
import { mcq, META, UUID_RE, world } from "./helpers.ts";

let api: FakeApi;
before(async () => { api = await startFakeApi(); });
after(async () => { await api.close(); });

const text = (r: Awaited<ReturnType<Client["callTool"]>>): string => (r.content as { text: string }[]).map((c) => c.text).join("\n");

test("stdio : outils, guide, puis nouveau_chapitre → ajouter_monde → ajouter_exercice → enregistrer", async () => {
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("../src/index.ts", import.meta.url))],
    env: { ...getDefaultEnvironment(), RQ_API_URL: api.url, RQ_TOKEN: TOKEN },
    stderr: "pipe",
  });
  const client = new Client({ name: "e2e", version: "1.0.0" });
  await client.connect(transport);
  try {
    const { tools } = await client.listTools();
    assert.equal(tools.length, 21);
    assert.ok(tools.some((t) => t.name === "enregistrer"));

    const guide = await client.callTool({ name: "guide", arguments: {} });
    assert.match(text(guide), /^# Écrire un chapitre/);

    const created = await client.callTool({ name: "nouveau_chapitre", arguments: { niveau: "cm1", matiere: "sciences", meta: META } });
    assert.notEqual(created.isError, true, text(created));
    const w = await client.callTool({ name: "ajouter_monde", arguments: { monde: world(1) } });
    assert.notEqual(w.isError, true, text(w));
    const e = await client.callTool({ name: "ajouter_exercice", arguments: { monde: 1, exercice: mcq() } });
    assert.notEqual(e.isError, true, text(e));
    const saved = await client.callTool({ name: "enregistrer", arguments: {} });
    assert.notEqual(saved.isError, true, text(saved));

    const [course] = [...api.courses.values()];
    assert.ok(course);
    assert.match(text(saved), new RegExp(`/suivi/chapitres/${course.id}`));
    const exercise = (course.content.worlds as { exercises: { id: string; type: string }[] }[])[0]?.exercises[0];
    assert.equal(exercise?.type, "mcq");
    assert.match(exercise?.id ?? "", UUID_RE);
    assert.ok(api.requests.every((r) => r.auth === "Bearer " + TOKEN));
  } finally {
    await client.close();
  }
});
