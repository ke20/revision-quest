// Unit tests for the server copy of a player (js/core/engine/api/sync.js) and the sync with the server
// (js/core/sync.js, window.Sync), against a fake server (fetch).
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { load, makePack } = require("./helpers/env");

const j = (x) => JSON.parse(JSON.stringify(x)); // objects from the vm realm → plain objects
const PACK = "4e/anglais/test-pack";
const CHILD = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";

/** A fake API: routes "METHOD /path" → list of responses (the last one repeats), and the requests received. */
function fakeServer(routes) {
  const calls = [];
  const fetch = (url, opts) => {
    const key = (opts.method || "GET") + " " + url;
    calls.push({ key, body: opts.body ? JSON.parse(opts.body) : undefined });
    const list = routes[key];
    if (!list) return Promise.resolve({ status: 404, json: () => Promise.resolve({ status: 404 }) });
    const res = list.length > 1 ? list.shift() : list[0];
    if (res === "network") return Promise.reject(new TypeError("Failed to fetch"));
    return Promise.resolve({ status: res.status, json: () => (res.body === undefined ? Promise.reject(new Error("no body")) : Promise.resolve(res.body)) });
  };
  return { fetch, calls, routes };
}

function setup(routes = {}, hostname = "revision-quest.localhost") {
  const server = fakeServer(Object.assign({ "GET /api/health": [{ status: 200, body: { status: "ok" } }] }, routes));
  const env = load({ globals: { fetch: server.fetch, location: { pathname: "/", protocol: "https:", search: "", hostname } } });
  return { env, E: env.window.Engine, Sync: env.window.Sync, server };
}

/** Play a world of the test pack, all right. */
function playWorld(E, id) {
  E.setPack(PACK, makePack());
  const s = E.startWorld(id);
  for (let i = 0; i < s.total; i++) E.answer({ correct: true, attempts: 1 });
  E.finishWorld();
}

/** The server's copy of a player with these worlds of the test pack done. */
function serverCopy(E, worlds, xp) {
  const data = j(E.saveCopy(E.currentProfile().id));
  data.state.xp = xp;
  data.state.packs = { [PACK]: { worlds: Object.fromEntries(worlds.map((w) => [w, { stars: 5, accuracy: 1, completed: true }])), lastPlayed: 1765100000000 } };
  return data;
}

/* ---------- the engine ---------- */

test("saveCopy: the progress of a player without its identity, as the server keeps it", () => {
  const { E } = setup();
  E.createProfile("Léa", "🦊");
  const copy = j(E.saveCopy(E.currentProfile().id));
  assert.deepStrictEqual(Object.keys(copy).sort(), ["createdAt", "epoch", "settings", "settingsAt", "state"]);
  assert.strictEqual(E.saveCopy("p-unknown"), null);
});

test("mergeCopy: the server's copy merged as between two tabs; never during a world", () => {
  const { E } = setup();
  E.createProfile("Léa", "🦊");
  const id = E.currentProfile().id;
  playWorld(E, 1);
  const remote = serverCopy(E, [2], 500);

  assert.ok(E.mergeCopy(id, remote));
  assert.deepStrictEqual(Object.keys(E.state.packs[PACK].worlds).sort(), ["1", "2"]);
  assert.strictEqual(E.state.xp, 500);
  assert.ok(E.sameCopy(id, j(E.saveCopy(id))));
  assert.ok(!E.sameCopy(id, remote));

  E.startWorld(3);
  assert.strictEqual(E.mergeCopy(id, serverCopy(E, [4], 900)), false);
  assert.strictEqual(E.mergeCopy(id, "not a save"), false);
});

test("mergeCopy: a copy reset on another device (newer epoch) replaces the progress", () => {
  const { E } = setup();
  E.createProfile("Léa", "🦊");
  const id = E.currentProfile().id;
  playWorld(E, 1);
  const remote = serverCopy(E, [], 0);
  remote.epoch = Date.now() + 1000;
  remote.state.packs = {};

  E.mergeCopy(id, remote);

  assert.deepStrictEqual(j(E.state.packs), {});
});

test("setIdentity: the parent's pseudo (made unique here), a known avatar and the class", () => {
  const { E } = setup();
  E.createProfile("Zoé", "🐼");
  E.createProfile("Léa", "🦊");
  const id = E.currentProfile().id;

  E.setIdentity(id, "zoé", "🦄", "cm2");
  const p = E.currentProfile();
  assert.deepStrictEqual([p.name, p.avatar, p.settings.grade], ["zoé (2)", "🦄", "cm2"]);
  E.setIdentity(id, "Léo", "<img>", "CM2 <b>");
  assert.deepStrictEqual([E.currentProfile().name, E.currentProfile().avatar, E.currentProfile().settings.grade], ["Léo", "🦄", "cm2"]);
});

/* ---------- window.Sync ---------- */

test("detect: never on GitHub Pages; on the game's server, /api/health must answer", async () => {
  const pages = setup({}, "ke20.github.io");
  assert.strictEqual(await pages.Sync.detect(), false);
  assert.strictEqual(pages.server.calls.length, 0);

  const down = setup({ "GET /api/health": [{ status: 503, body: { status: "down" } }] });
  assert.strictEqual(await down.Sync.detect(), false);

  const up = setup();
  assert.strictEqual(await up.Sync.detect(), true);
  assert.ok(up.Sync.available());
});

test("pair with a parent's code: a new player takes the child's identity and the server's copy", async () => {
  const { E, Sync, server } = setup({
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits" }, save: null } }],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }]
  });
  await Sync.detect();

  const res = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);

  assert.ok(res.ok, res.error);
  const p = E.currentProfile();
  assert.deepStrictEqual([p.id, p.name, p.avatar, p.settings.grade], [res.profileId, "Léo", "🐯", "cm2"]);
  assert.ok(Sync.isLinked(p.id));
  assert.deepStrictEqual(server.calls.find((c) => c.key === "POST /api/devices/pairings").body, { pairingCode: "K7MP4QXR" });
  const put = server.calls.find((c) => c.key === "PUT /api/sync/" + CHILD);
  assert.strictEqual(put.body.baseVersion, 0);
  assert.deepStrictEqual(Object.keys(put.body.data).sort(), ["createdAt", "epoch", "settings", "settingsAt", "state"]);
  assert.strictEqual(Sync.status(), "ok");
});

test("pair with the card: a wrong child's code tells the attempts left; a shared post is asked once", async () => {
  const { E, Sync, server } = setup({
    "POST /api/devices/pairings": [{ status: 403, body: { type: "/problems/wrong-pin", attemptsLeft: 4 } }, { status: 404, body: {} }]
  });
  await Sync.detect();
  E.createProfile("Léa", "🦊");

  const wrong = await Sync.pair({ card: "B4WT9KHE", pin: "1357", shared: true }, E.currentProfile().id);
  assert.deepStrictEqual([wrong.ok, wrong.attemptsLeft], [false, 4]);
  assert.match(wrong.error, /Encore 4 essais/);
  assert.deepStrictEqual(server.calls[1].body, { card: "B4WT9KHE", pin: "1357", shared: true });
  const unknown = await Sync.pair({ card: "B4WT9KHE", pin: "2580" }, null);
  assert.match(unknown.error, /inconnu/);
  assert.ok(!Sync.isLinked(E.currentProfile().id));
});

const PAIRED = (pseudo, save) => [{ status: 201, body: { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo, level: "cm2", avatar: "🦊" }, save } }];

test("sync: the server's newer copy is merged, then written; a 409 is merged and written again", async () => {
  const { E, Sync, server } = setup();
  E.createProfile("Léa", "🦊");
  playWorld(E, 1);
  Object.assign(server.routes, {
    "POST /api/devices/pairings": PAIRED("Léa", null),
    ["GET /api/sync/" + CHILD]: [{ status: 200, body: { version: 3, data: serverCopy(E, [2], 200), updatedAt: "2026-12-08T10:00:00Z" } }],
    ["PUT /api/sync/" + CHILD]: [
      { status: 409, body: { type: "/problems/save-conflict", current: { version: 4, data: serverCopy(E, [3], 300), updatedAt: "2026-12-08T10:01:00Z" } } },
      { status: 200, body: { version: 5, updatedAt: "2026-12-08T10:02:00Z" } }
    ]
  });
  await Sync.detect();
  await Sync.pair({ pairingCode: "K7MP4QXR" }, E.currentProfile().id);

  assert.deepStrictEqual(Object.keys(E.state.packs[PACK].worlds).sort(), ["1", "2", "3"]);
  const puts = server.calls.filter((c) => c.key === "PUT /api/sync/" + CHILD);
  assert.deepStrictEqual(puts.map((c) => c.body.baseVersion), [3, 4]);
  assert.deepStrictEqual(Object.keys(puts[1].body.data.state.packs[PACK].worlds).sort(), ["1", "2", "3"]);
  assert.strictEqual(Sync.status(), "ok");
});

test("sync: nothing written when the server already has the same copy", async () => {
  const { E, Sync, server } = setup();
  E.createProfile("Léa", "🦊");
  const id = E.currentProfile().id;
  E.setIdentity(id, "Léa", "🦊", "cm2");
  const same = j(E.saveCopy(id));
  Object.assign(server.routes, {
    "POST /api/devices/pairings": PAIRED("Léa", { version: 2, data: same, updatedAt: "2026-12-08T10:00:00Z" }),
    ["GET /api/sync/" + CHILD]: [{ status: 200, body: { version: 2, data: same, updatedAt: "2026-12-08T10:00:00Z" } }]
  });
  await Sync.detect();
  await Sync.pair({ pairingCode: "K7MP4QXR" }, id);

  assert.strictEqual(server.calls.filter((c) => c.key.startsWith("PUT")).length, 0);
  assert.strictEqual(Sync.status(), "ok");
});

test("sync: a device unknown to the server (401) forgets every link; a child no longer linked (403) forgets its own", async () => {
  const pair = { status: 201, body: { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯" }, save: null } };
  const gone = setup({
    "POST /api/devices/pairings": [pair],
    ["GET /api/sync/" + CHILD]: [{ status: 401, body: {} }]
  });
  await gone.Sync.detect();
  const res = await gone.Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  assert.ok(!gone.Sync.isLinked(res.profileId));
  assert.strictEqual(gone.Sync.status(), "unlinked");

  const removed = setup({
    "POST /api/devices/pairings": [pair],
    ["GET /api/sync/" + CHILD]: [{ status: 403, body: {} }],
    "GET /api/devices/me/children": [{ status: 200, body: [] }]
  });
  await removed.Sync.detect();
  const res2 = await removed.Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  assert.ok(!removed.Sync.isLinked(res2.profileId));
  // the player stays, with its progress
  assert.strictEqual(removed.E.currentProfile().name, "Léo");
});

test("sync: offline, the status says so and nothing is lost", async () => {
  const { E, Sync } = setup({
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯" }, save: null } }],
    ["GET /api/sync/" + CHILD]: ["network"]
  });
  await Sync.detect();
  const res = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);

  assert.ok(Sync.isLinked(res.profileId));
  assert.strictEqual(Sync.status(), "offline");
  assert.ok(E.currentProfile());
});
