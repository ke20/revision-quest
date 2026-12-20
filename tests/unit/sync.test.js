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

/** Every Sync made by a test, reset after it: no timer keeps the test process alive. */
const made = [];
test.afterEach(() => { made.splice(0).forEach((Sync) => Sync._reset()); });

function setup(routes = {}, hostname = "app.revision-quest.localhost", globals = {}) {
  const server = fakeServer(Object.assign({ "GET /api/health": [{ status: 200, body: { status: "ok" } }] }, routes));
  const env = load({ globals: Object.assign({ fetch: server.fetch, crypto: require("crypto").webcrypto, location: { pathname: "/", protocol: "https:", search: "", hostname } }, globals) });
  made.push(env.window.Sync);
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

test("cardPinKind: the kind of code of a card, an unknown card, an answer it cannot read", async () => {
  const { Sync, server } = setup({
    "POST /api/devices/card-lookups": [{ status: 200, body: { pinKind: "emoji3" } }, { status: 404, body: {} }, { status: 200, body: { pinKind: "<b>" } }, "network"]
  });
  assert.match((await Sync.cardPinKind("B4WT9KHE")).error, /pas disponible/);
  await Sync.detect();

  const known = await Sync.cardPinKind("b4wt-9khe");
  assert.deepStrictEqual([known.ok, known.pinKind], [true, "emoji3"]);
  assert.deepStrictEqual(server.calls.find((c) => c.key === "POST /api/devices/card-lookups").body, { card: "b4wt-9khe" });
  const unknown = await Sync.cardPinKind("B4WT9KHE");
  assert.deepStrictEqual([unknown.ok, unknown.unknown], [false, true]);
  assert.match(unknown.error, /Cette carte ne marche pas/);
  assert.match((await Sync.cardPinKind("B4WT9KHE")).error, /ne répond pas comme prévu/);
  assert.match((await Sync.cardPinKind("B4WT9KHE")).error, /Pas de connexion/);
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

/* ---------- several children on a device, shared post (step 5b) ---------- */

const LEO = { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits" };
const TOM = { id: "1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", pseudo: "Tom", level: "cp", avatar: "🐸", unlocked: false, hasPin: true, pinKind: "emoji2" };

/** A clock the test moves: Date.now() of the game and of the engine. */
function clock(start) {
  let now = start;
  class FakeDate extends Date {
    constructor(...a) { super(...(a.length ? a : [now])); }
    static now() { return now; }
  }
  return { Date: FakeDate, move(ms) { now += ms; } };
}

function sharedPost(extra = {}, globals = {}) {
  const server = fakeServer(Object.assign({
    "GET /api/health": [{ status: 200, body: {} }],
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared: true, child: LEO, save: null } }],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }],
    "GET /api/devices/me/children": [{ status: 200, body: [LEO, TOM] }],
    "POST /api/devices/me/lock": [{ status: 204 }]
  }, extra));
  const env = load({ globals: Object.assign({ fetch: server.fetch, crypto: require("crypto").webcrypto, location: { pathname: "/", protocol: "https:", search: "", hostname: "ecole.example" } }, globals) });
  made.push(env.window.Sync);
  return { E: env.window.Engine, Sync: env.window.Sync, server };
}

test("shared post: the code is asked, and ending the session writes, locks and deletes the local copy", async () => {
  const { E, Sync, server } = sharedPost();
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  await Sync.refreshDevice();

  assert.ok(Sync.isShared());
  assert.ok(Sync.asksPin(profileId));
  assert.strictEqual(Sync.minutesLeft(), 10);
  await Sync.endSession();

  assert.ok(server.calls.some((c) => c.key === "POST /api/devices/me/lock"));
  assert.deepStrictEqual(j(E.profiles()), []);
  assert.strictEqual(Sync.playerOf(CHILD), null);
});

test("shared post: a child with no player here unlocks with its code; its player is made and its copy merged", async () => {
  const { E, Sync } = sharedPost({
    ["POST /api/devices/me/children/" + TOM.id + "/unlock"]: [
      { status: 403, body: { type: "/problems/wrong-pin", attemptsLeft: 4 } },
      { status: 200, body: Object.assign({}, TOM, { unlocked: true }) }
    ],
    ["GET /api/sync/" + TOM.id]: [{ status: 204 }],
    ["PUT /api/sync/" + TOM.id]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }]
  });
  await Sync.detect();
  await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  await Sync.refreshDevice();

  const wrong = await Sync.unlock(TOM.id, "🐶🐱");
  assert.deepStrictEqual([wrong.ok, wrong.attemptsLeft], [false, 4]);
  const res = await Sync.unlock(TOM.id, "🐶🐰");
  assert.ok(res.ok, res.error);
  assert.deepStrictEqual([E.currentProfile().name, E.currentProfile().avatar], ["Tom", "🐸"]);
  assert.strictEqual(Sync.playerOf(TOM.id), res.profileId);
  // Léo is locked now: his local copy goes at the next look at the device
  assert.deepStrictEqual(j(Sync.deviceChildren().map((c) => [c.pseudo, c.unlocked])), [["Léo", false], ["Tom", true]]);
});

test("shared post: blocked by a class of this post, the child keeps its link and its copy, and is told to ask its teacher", async () => {
  const { Sync } = sharedPost({
    ["POST /api/devices/me/children/" + CHILD + "/unlock"]: [{ status: 403, body: { type: "/problems/pupil-blocked" } }]
  });
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);

  const res = await Sync.unlock(CHILD, "1111");
  assert.deepStrictEqual([res.ok, res.blocked, res.attemptsLeft], [false, true, 0]);
  assert.match(res.error, /bloqué/);
  assert.strictEqual(Sync.playerOf(CHILD), profileId);
});

test("shared post: 5 wrong codes and no longer on the device, the child's copy here goes", async () => {
  const { Sync } = sharedPost({
    ["POST /api/devices/me/children/" + CHILD + "/unlock"]: [{ status: 403, body: { type: "/problems/wrong-pin", attemptsLeft: 0 } }],
    "GET /api/devices/me/children": [{ status: 200, body: [TOM] }]
  });
  await Sync.detect();
  await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);

  const res = await Sync.unlock(CHILD, "1111");
  assert.deepStrictEqual([res.ok, res.blocked, res.attemptsLeft], [false, undefined, 0]);
  assert.match(res.error, /retiré/);
  assert.strictEqual(Sync.playerOf(CHILD), null);
});

test("shared post: 10 min without a write end the session here too", async () => {
  const time = clock(Date.UTC(2026, 11, 8, 10));
  const { E, Sync } = sharedPost({}, { Date: time.Date });
  await Sync.detect();
  await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);

  time.move(9 * 60000);
  assert.strictEqual(Sync.checkExpiry(), false);
  time.move(61000);
  assert.strictEqual(Sync.checkExpiry(), true);
  assert.deepStrictEqual(j(E.profiles()), []);
  assert.strictEqual(Sync.status(), "locked");
});

test("family device: removing my profile keeps the player here; forgetting the device unlinks everyone", async () => {
  const family = { status: 201, body: { deviceId: CHILD, shared: false, child: LEO, save: null } };
  const { E, Sync, server } = setup({
    "POST /api/devices/pairings": [family],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }],
    ["DELETE /api/devices/me/children/" + CHILD]: [{ status: 204 }],
    "GET /api/devices/me/children": [{ status: 200, body: [] }],
    "DELETE /api/devices/me": [{ status: 204 }]
  });
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);

  assert.ok(!Sync.asksPin(profileId));
  assert.ok(await Sync.removeChild(profileId));
  assert.ok(!Sync.isLinked(profileId));
  assert.strictEqual(E.currentProfile().name, "Léo");

  await Sync.pair({ pairingCode: "K7MP4QXR" }, profileId);
  assert.ok(await Sync.forgetDevice());
  assert.ok(!Sync.isLinked(profileId));
  assert.ok(server.calls.some((c) => c.key === "DELETE /api/devices/me"));
});

/* ---------- events: mistakes and sessions (step 5c) ---------- */

const EXERCISE = "37794234-b758-49b2-b60c-2d1647bb6425";

function linkedFamily(events) {
  return setup({
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared: false, child: LEO, save: null } }],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }],
    ["POST /api/children/" + CHILD + "/events"]: events
  });
}

test("events: nothing is kept for a player that is not linked", async () => {
  const { E, Sync } = setup();
  await Sync.detect();
  E.createProfile("Léa", "🦊");
  Sync.recordMistake(E.currentProfile().id, PACK, EXERCISE, "3/4");
  assert.strictEqual(Sync.pendingEvents(E.currentProfile().id), 0);
});

test("events: a linked player's mistakes and sessions are sent with the next sync, then leave the queue", async () => {
  const { E, Sync, server } = linkedFamily([{ status: 202, body: { accepted: 2, duplicates: 0 } }]);
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);

  Sync.recordMistake(profileId, PACK, EXERCISE, "é".repeat(400));
  Sync.recordMistake(profileId, PACK, "not-a-uuid", "x"); // an exercise without its UUID: not kept
  Sync.recordSession(profileId, PACK, "1", Date.now() - 125400, Date.now(), 12, 15); // never more right than answered
  Sync.recordSession(profileId, PACK, "2", Date.now(), Date.now(), 1, 1); // under a second: not kept
  assert.strictEqual(Sync.pendingEvents(profileId), 2);
  await Sync.sync(profileId);

  const sent = server.calls.find((c) => c.key === "POST /api/children/" + CHILD + "/events").body.events;
  assert.deepStrictEqual(sent.map((e) => e.type), ["mistake", "session"]);
  assert.strictEqual([...sent[0].given].length, 300);
  assert.deepStrictEqual([sent[0].exercise, sent[1].world, sent[1].seconds, sent[1].answered, sent[1].correct], [EXERCISE, "1", 125, 12, 12]);
  assert.match(sent[0].id, /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  assert.strictEqual(Sync.pendingEvents(profileId), 0);
  assert.ok(E);
});

test("events: kept when the server cannot take them (locked, offline), dropped when it refuses them (400)", async () => {
  const { Sync } = linkedFamily([{ status: 429, body: {} }, { status: 400, body: { type: "/problems/validation" } }]);
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  Sync.recordSession(profileId, PACK, "1", Date.now() - 60000, Date.now(), 0, 0);

  await Sync.sync(profileId);
  assert.strictEqual(Sync.pendingEvents(profileId), 1);
  await Sync.sync(profileId);
  assert.strictEqual(Sync.pendingEvents(profileId), 0);
});

/* ---------- review fixes (2026-12-08) ---------- */

test("sameCopy: the key order of the server's copy (jsonb sorts them) does not count", () => {
  const { E } = setup();
  E.createProfile("Léa", "🦊");
  const id = E.currentProfile().id;
  E.setPack(PACK, makePack());
  E.setPack("4e/maths/autre", makePack());
  playWorld(E, 1);
  const copy = j(E.saveCopy(id));
  const sorted = (x) => Array.isArray(x) ? x.map(sorted) : x && typeof x === "object"
    ? Object.fromEntries(Object.keys(x).sort((a, b) => a.length - b.length || (a < b ? 1 : -1)).map((k) => [k, sorted(x[k])])) : x;

  assert.ok(E.sameCopy(id, sorted(copy)));
});

test("switching player: the sync waiting for the one before is sent, not dropped", async () => {
  const { E, Sync, server } = linkedFamily([{ status: 202, body: { accepted: 0, duplicates: 0 } }]);
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  playWorld(E, 1); // a save: a sync is waiting for Léo
  assert.strictEqual(Sync.status(), "pending");
  const before = server.calls.filter((c) => c.key.startsWith("PUT")).length;

  E.createProfile("Zoé", "🐼"); // another player: Léo's sync goes now
  await new Promise((r) => setTimeout(r, 0));

  assert.strictEqual(server.calls.filter((c) => c.key.startsWith("PUT")).length, before + 1);
  assert.ok(Sync.isLinked(profileId));
});

test("shared post: a copy not sent yet is never wiped, and nobody plays it without its code", async () => {
  const time = clock(Date.UTC(2026, 11, 8, 10));
  const { E, Sync } = sharedPost({ ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }, "network"] }, { Date: time.Date });
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  playWorld(E, 1);
  await Sync.sync(profileId); // offline: the world is not on the server

  time.move(11 * 60000);
  assert.strictEqual(Sync.checkExpiry(), true);
  assert.deepStrictEqual(j(E.profiles().map((p) => p.name)), ["Léo"]);
  assert.ok(Sync.isLinked(profileId));
  assert.strictEqual(E.currentProfile(), null); // kept, locked: back to the players, where it types its code
});

test("ending the session: locked here even offline; « kept » when the copy could not be sent", async () => {
  const offlineLock = sharedPost({ "POST /api/devices/me/lock": ["network"] });
  await offlineLock.Sync.detect();
  await offlineLock.Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  assert.strictEqual(await offlineLock.Sync.endSession(), "ended");
  assert.strictEqual(offlineLock.E.profiles().length, 0); // sent before: wiped
  assert.ok(!offlineLock.Sync.deviceChildren() || offlineLock.Sync.deviceChildren().every((c) => !c.unlocked));

  const offline = sharedPost({ ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }, "network"] });
  await offline.Sync.detect();
  await offline.Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  playWorld(offline.E, 1);
  assert.strictEqual(await offline.Sync.endSession(), "kept");
  assert.strictEqual(offline.E.profiles().length, 1);
  assert.strictEqual(offline.E.currentProfile(), null);
});

test("pair: the linked player stays protected until its first write", async () => {
  const { E, Sync } = sharedPost({ ["GET /api/sync/" + CHILD]: ["network"] });
  await Sync.detect();
  E.createProfile("Léa", "🦊");
  playWorld(E, 1); // progress made before linking
  await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, E.currentProfile().id);

  assert.strictEqual(await Sync.endSession(), "kept");
  assert.deepStrictEqual(j(E.profiles().map((p) => p.name)), ["Léo"]);
});

test("events: they leave with the link (child removed from a family device, device forgotten)", async () => {
  const { Sync } = setup({
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared: false, child: LEO, save: null } }],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }],
    ["POST /api/children/" + CHILD + "/events"]: [{ status: 429, body: {} }],
    ["DELETE /api/devices/me/children/" + CHILD]: [{ status: 204 }],
    "GET /api/devices/me/children": [{ status: 200, body: [] }],
    "DELETE /api/devices/me": [{ status: 204 }]
  });
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  Sync.recordMistake(profileId, PACK, EXERCISE, "3/4");
  assert.ok(await Sync.removeChild(profileId));
  assert.strictEqual(Sync.pendingEvents(profileId), 0);

  await Sync.pair({ pairingCode: "K7MP4QXR" }, profileId);
  Sync.recordMistake(profileId, PACK, EXERCISE, "3/4");
  assert.ok(await Sync.forgetDevice());
  assert.strictEqual(Sync.pendingEvents(profileId), 0);
});

test("unlock: the player before is synced first while unlocked here; a locked one never closes the code dialog", async () => {
  const unlockTom = { ["POST /api/devices/me/children/" + TOM.id + "/unlock"]: [{ status: 200, body: Object.assign({}, TOM, { unlocked: true }) }], ["GET /api/sync/" + TOM.id]: [{ status: 204 }], ["PUT /api/sync/" + TOM.id]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }] };
  const a = sharedPost(unlockTom);
  await a.Sync.detect();
  await a.Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  playWorld(a.E, 1); // Léo's sync waits
  await a.Sync.unlock(TOM.id, "🐶🐰");
  const keys = a.server.calls.map((c) => c.key);
  assert.ok(keys.lastIndexOf("PUT /api/sync/" + CHILD) < keys.indexOf("POST /api/devices/me/children/" + TOM.id + "/unlock"));

  const time = clock(Date.UTC(2026, 11, 8, 10));
  const b = sharedPost(Object.assign({ ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-08T10:00:00Z" } }, "network"] }, unlockTom), { Date: time.Date });
  await b.Sync.detect();
  await b.Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  playWorld(b.E, 1);
  time.move(11 * 60000);
  b.Sync.checkExpiry(); // Léo locked, kept
  const statuses = [];
  b.Sync.onStatus((st) => statuses.push(st));
  const before = b.server.calls.length;
  assert.ok((await b.Sync.unlock(TOM.id, "🐶🐰")).ok);
  assert.ok(!b.server.calls.slice(before).some((c) => c.key.endsWith("/sync/" + CHILD)));
  assert.ok(!statuses.includes("locked"));
});

test("a 429, or 3 conflicts in a row: a new try is scheduled", async () => {
  const delays = [];
  const spy = { setTimeout: (fn, ms) => { delays.push(ms); return setTimeout(() => {}, 0); } };
  const busy = setup({
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared: false, child: LEO, save: null } }],
    ["GET /api/sync/" + CHILD]: [{ status: 429, body: {} }]
  }, undefined, spy);
  await busy.Sync.detect();
  await busy.Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  assert.ok(delays.includes(120000));
  assert.strictEqual(busy.Sync.status(), "pending");

  delays.length = 0;
  const conflict = { status: 409, body: { type: "/problems/save-conflict", current: { version: 4, data: null, updatedAt: "2026-12-08T10:01:00Z" } } };
  const racing = setup({
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared: false, child: LEO, save: null } }],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [conflict]
  }, undefined, spy);
  await racing.Sync.detect();
  const { profileId } = await racing.Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  racing.server.routes["PUT /api/sync/" + CHILD] = [Object.assign({}, conflict, { body: Object.assign({}, conflict.body, { current: { version: 4, data: j(racing.E.saveCopy(profileId)), updatedAt: "2026-12-08T10:01:00Z" } }) })];
  delays.length = 0;
  const before = racing.server.calls.length;
  await racing.Sync.sync(profileId);
  assert.strictEqual(racing.server.calls.slice(before).filter((c) => c.key.startsWith("PUT")).length, 3);
  assert.deepStrictEqual(delays, [15000]);
});

test("events: a refused event (400) leaves the queue alone; the valid ones of its batch are sent", async () => {
  const { Sync, server } = linkedFamily([
    { status: 400, body: { type: "/problems/validation", violations: [{ field: "events[1].given", message: "Trop long." }] } },
    { status: 202, body: { accepted: 2, duplicates: 0 } }
  ]);
  await Sync.detect();
  const { profileId } = await Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  ["a", "b", "c"].forEach((g) => Sync.recordMistake(profileId, PACK, EXERCISE, g));

  await Sync.sync(profileId);

  const posts = server.calls.filter((c) => c.key.endsWith("/events"));
  assert.deepStrictEqual(posts.map((c) => c.body.events.map((e) => e.given)), [["a", "b", "c"], ["a", "c"]]);
  assert.strictEqual(Sync.pendingEvents(profileId), 0);
});

test("a long world where the code is asked: the copy is written before the unlock ends, never for a world left open", async () => {
  const time = clock(Date.UTC(2026, 11, 8, 10));
  const { E, Sync, server } = sharedPost({}, { Date: time.Date });
  await Sync.detect();
  await Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  E.setPack(PACK, makePack());
  E.startWorld(1);
  E.answer({ correct: true, attempts: 1 }); // a save during the world
  const puts = () => server.calls.filter((c) => c.key.startsWith("PUT")).length;
  const before = puts();

  time.move(5 * 60000);
  Sync._keepAlive();
  assert.strictEqual(puts(), before); // 5 min left: nothing yet
  time.move(3 * 60000);
  Sync._keepAlive();
  await new Promise((r) => setTimeout(r, 0));
  assert.strictEqual(puts(), before + 1);
  assert.strictEqual(Sync.minutesLeft(), 10);

  time.move(8 * 60000); // nothing played since: the unlock ends
  Sync._keepAlive();
  await new Promise((r) => setTimeout(r, 0));
  assert.strictEqual(puts(), before + 1);
});

/* ---------- class post (step 8c): a school computer prepared by teachers ---------- */

const CLASS = "5d1e2f3a-4b5c-4d6e-8f70-8192a3b4c5d6";
const ROOM = {
  id: CLASS, name: "CM2 B",
  pupils: [
    { childId: CHILD, displayName: "Léo B.", hasPin: true, pinKind: "digits", blocked: false },
    { childId: TOM.id, displayName: "Tom M.", hasPin: true, pinKind: "emoji2", blocked: false }
  ]
};

function classPost(extra = {}) {
  const server = fakeServer(Object.assign({
    "GET /api/health": [{ status: 200, body: {} }],
    "POST /api/devices/class-posts": [{ status: 201, body: { deviceId: CHILD, classroom: ROOM } }],
    "GET /api/devices/me/classrooms": [{ status: 200, body: [ROOM] }],
    "GET /api/devices/me/children": [{ status: 200, body: [] }],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-15T10:00:00Z" } }],
    "POST /api/devices/me/lock": [{ status: 204 }]
  }, extra));
  const env = load({ globals: { fetch: server.fetch, crypto: require("crypto").webcrypto, location: { pathname: "/", protocol: "https:", search: "", hostname: "ecole.example" } } });
  made.push(env.window.Sync);
  return { E: env.window.Engine, Sync: env.window.Sync, server };
}

test("typedCode: a post code as typed (lower case, dash, spaces), or null", () => {
  const { Sync } = classPost();
  assert.deepStrictEqual(["k7mp-4qxr", " K7MP 4QXR ", "K7MP4QX", "K7MP4QX0"].map((c) => Sync.typedCode(c)), ["K7MP4QXR", "K7MP4QXR", null, null]);
});

test("class post: a teacher's code makes this computer a shared post with the class; a family device is refused", async () => {
  const { Sync, server } = classPost();
  await Sync.detect();
  const res = await Sync.prepareClassPost("K7MP4QXR", "Salle info 3");
  assert.ok(res.ok, res.error);
  assert.deepStrictEqual([Sync.isPaired(), Sync.isShared(), j(Sync.classrooms()).map((c) => c.name)], [true, true, ["CM2 B"]]);
  assert.deepStrictEqual(j(server.calls.find((c) => c.key === "POST /api/devices/class-posts").body), { postCode: "K7MP4QXR", label: "Salle info 3" });

  const family = classPost({ "POST /api/devices/class-posts": [{ status: 409, body: { type: "/problems/family-device" } }] });
  await family.Sync.detect();
  const refused = await family.Sync.prepareClassPost("K7MP4QXR", "");
  assert.ok(!refused.ok && /appareil familial/.test(refused.error));
  assert.ok(!family.Sync.isPaired());
});

test("class post: the classes are only asked on a shared post", async () => {
  const { Sync, server } = classPost();
  await Sync.detect();
  assert.strictEqual(await Sync.refreshClassrooms(), null);
  assert.ok(!server.calls.some((c) => c.key === "GET /api/devices/me/classrooms"));
  await Sync.prepareClassPost("K7MP4QXR", "");
  assert.deepStrictEqual(j(await Sync.refreshClassrooms()).map((c) => c.pupils.map((p) => p.displayName)), [["Léo B.", "Tom M."]]);
});

test("class post: a pupil opens its game with its code, as its own player; the session ends as on a shared post", async () => {
  const { E, Sync } = classPost({
    ["POST /api/devices/me/classrooms/" + CLASS + "/children/" + CHILD + "/unlock"]: [
      { status: 403, body: { type: "/problems/wrong-pin", attemptsLeft: 3 } },
      { status: 200, body: { deviceId: CHILD, shared: true, child: Object.assign({}, LEO, { unlocked: true, classroomId: CLASS }), save: null } }
    ]
  });
  await Sync.detect();
  await Sync.prepareClassPost("K7MP4QXR", "");

  const wrong = await Sync.unlockPupil(CLASS, CHILD, "1111");
  assert.deepStrictEqual([wrong.ok, wrong.attemptsLeft, wrong.error], [false, 3, "Code faux. Encore 3 essais."]);
  const res = await Sync.unlockPupil(CLASS, CHILD, "4826");
  assert.ok(res.ok, res.error);
  assert.deepStrictEqual([E.currentProfile().name, E.currentProfile().avatar], ["Léo", "🐯"]);
  assert.strictEqual(Sync.playerOf(CHILD), res.profileId);
  assert.ok(Sync.asksPin(res.profileId));
  assert.strictEqual(Sync.minutesLeft(), 10);
  assert.deepStrictEqual(j(Sync.deviceChildren().map((c) => [c.id, c.classroomId, c.unlocked])), [[CHILD, CLASS, true]]);

  await Sync.endSession();
  assert.deepStrictEqual(j(E.profiles()), []); // a shared post keeps no copy
});

test("class post: blocked after too many wrong codes, or without a code yet, the pupil asks its teacher", async () => {
  const path = "POST /api/devices/me/classrooms/" + CLASS + "/children/";
  const { Sync, server } = classPost({
    [path + CHILD + "/unlock"]: [{ status: 403, body: { type: "/problems/wrong-pin", attemptsLeft: 0 } }],
    [path + TOM.id + "/unlock"]: [{ status: 409, body: { type: "/problems/pin-not-set" } }]
  });
  await Sync.detect();
  await Sync.prepareClassPost("K7MP4QXR", "");
  const asked = () => server.calls.filter((c) => c.key === "GET /api/devices/me/classrooms").length;
  const before = asked();

  const blocked = await Sync.unlockPupil(CLASS, CHILD, "1111");
  assert.deepStrictEqual([blocked.ok, blocked.attemptsLeft, blocked.blocked], [false, 0, true]);
  assert.match(blocked.error, /enseignant/);
  assert.strictEqual(asked(), before + 1); // the list is asked again: the pupil shows as blocked
  const noPin = await Sync.unlockPupil(CLASS, TOM.id, "🐶🐰");
  assert.ok(!noPin.ok && /pas encore de code/.test(noPin.error));
});
