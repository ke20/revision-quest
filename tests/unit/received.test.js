// Unit tests for the chapters an adult gave to a child (js/core/received.js, window.Received), received by the game
// at the sync of a linked player (js/core/sync.js), against a fake server (fetch).
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { load, storage, ROOT } = require("./helpers/env");
const Rules = require("../../js/core/pack-rules.js");

const j = (x) => JSON.parse(JSON.stringify(x)); // objects from the vm realm → plain objects
const CHILD = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
const OTHER = "7d6c5b4a-3e2f-4a1b-9c8d-7e6f5a4b3c2d";
const A = "1c3e5a7b-2d4f-4a6b-8c9d-0e1f2a3b4c5d";
const B = "2d4f6a8b-3e5a-4b7c-9d0e-1f2a3b4c5d6e";
const C = "3e5a7b9c-4f6a-4c8d-8e1f-2a3b4c5d6e7f";
const KEY = "revisionQuest.received";
const LIST = "GET /api/devices/me/children/" + CHILD + "/courses";
const ONE = (id) => LIST + "/" + id;
const pathOf = (id) => "cm2/francais/perso-" + id;
/** The pattern of a pack id in the save and the events (oas/schemas/common.yaml, PackPath). */
const PACK_PATH = new RegExp(/PackPath:[\s\S]*?pattern: '([^']+)'/.exec(fs.readFileSync(path.join(ROOT, "oas/schemas/common.yaml"), "utf8"))[1]);

/** A chapter's content (oas CourseContent), made from a real chapter. */
function content(title, over) {
  const real = Rules.parseStrict(fs.readFileSync(path.join(ROOT, "packs/cm2/francais/mots-invariables.js"), "utf8"));
  delete real.path;
  return Object.assign(real, { meta: { title, description: "Donné à la maison.", icon: "🎁" } }, over);
}
const FAMILY = { kind: "family", classroomName: null };
const CLASS = { kind: "classroom", classroomName: "CM2 B" };
/** A chapter of the list (oas DeviceCourse). */
const listed = (id, version, from = FAMILY) => ({ id, path: pathOf(id), version, updatedAt: "2026-12-30T10:00:00Z", from });
/** A chapter with its content (oas DeviceCourseDetail). */
const detail = (id, version, title, from, over) => Object.assign(listed(id, version, from), { content: content(title, over) });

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

const made = [];
test.afterEach(() => { made.splice(0).forEach((w) => { w.Sync._reset(); w.Received._reset(); }); });

/** A page of the game on a family device (ls: the same storage = the same browser, opened again). */
function page(routes, ls = storage(), shared = false) {
  const server = fakeServer(Object.assign({
    "GET /api/health": [{ status: 200, body: { status: "ok" } }],
    "POST /api/devices/pairings": [{ status: 201, body: { deviceId: CHILD, shared, child: { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits" }, save: null } }],
    ["GET /api/sync/" + CHILD]: [{ status: 204 }],
    ["PUT /api/sync/" + CHILD]: [{ status: 200, body: { version: 1, updatedAt: "2026-12-30T10:00:00Z" } }]
  }, routes));
  const env = load({ localStorage: ls, globals: { fetch: server.fetch, crypto: require("crypto").webcrypto, location: { pathname: "/", protocol: "https:", search: "", hostname: "app.revision-quest.localhost" } } });
  made.push(env.window);
  return { w: env.window, E: env.window.Engine, Sync: env.window.Sync, R: env.window.Received, server, ls };
}

/** A family device where Léo is linked and has received chapters A (family) and B (class). */
async function linked() {
  const p = page({
    [LIST]: [{ status: 200, body: [listed(A, 1), listed(B, 1, CLASS)] }],
    [ONE(A)]: [{ status: 200, body: detail(A, 1, "Cours A") }],
    [ONE(B)]: [{ status: 200, body: detail(B, 1, "Cours B", CLASS) }]
  });
  await p.Sync.detect();
  const res = await p.Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  assert.ok(res.ok, res.error);
  return Object.assign(p, { profileId: res.profileId });
}

/** Load a pack through Packs.load. */
const loadPack = (w, id) => new Promise((resolve, reject) => w.Packs.load(id, (e, d) => (e ? reject(e) : resolve(d))));

/** Play a world of a loaded pack, all right. */
function playWorld(E, id, data, worldId) {
  E.setPack(id, data);
  const s = E.startWorld(worldId);
  for (let i = 0; i < s.total; i++) E.answer({ correct: true, attempts: 1 });
  E.finishWorld();
}

test("the game page loads the received chapters after the sync", () => {
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const at = (s) => html.indexOf('<script src="' + s + '"></script>');
  assert.ok(at("js/core/sync.js") > 0 && at("js/core/sync.js") < at("js/core/received.js"));
});

test("a linked player receives its chapters at the sync: list, then each content, kept outside the save", async () => {
  const { w, R, server, ls } = await linked();

  assert.deepStrictEqual(server.calls.filter((c) => c.key.startsWith(LIST)).map((c) => c.key), [LIST, ONE(A), ONE(B)]);
  const cards = j(R.list());
  assert.deepStrictEqual(cards.map((c) => [c.id, c.title, c.level, c.subject, c.given]), [
    [pathOf(A), "Cours A", "cm2", "francais", FAMILY],
    [pathOf(B), "Cours B", "cm2", "francais", CLASS]
  ]);
  assert.strictEqual(cards[0].file, null, "never loaded with <script>");
  assert.strictEqual(cards[0].worldCount, content("x").worlds.length);
  assert.deepStrictEqual(j(w.Packs.get(pathOf(A))), cards[0], "Packs.get finds it");
  assert.ok(!j(w.Packs.list()).some((p) => p.given), "the official list stays official");

  const data = await loadPack(w, pathOf(A));
  assert.strictEqual(data.id, pathOf(A));
  assert.deepStrictEqual(j(data.worlds), content("x").worlds);

  assert.ok(ls.getItem(KEY).includes("Cours A"));
  const elsewhere = [...ls.map.keys()].filter((k) => k !== KEY && String(ls.getItem(k)).includes("Cours A"));
  assert.deepStrictEqual(elsewhere, [], "neither in the save nor anywhere else");
});

test("another page: new and changed chapters only are read, a chapter taken back leaves, a refused content is left out", async () => {
  const first = await linked();
  const again = page({
    [LIST]: [{ status: 200, body: [listed(A, 2), listed(C, 1, CLASS)] }],
    [ONE(A)]: [{ status: 200, body: detail(A, 2, "Cours A, version 2") }],
    [ONE(C)]: [{ status: 200, body: detail(C, 1, "Cours C", CLASS, { format: 99 }) }]
  }, first.ls);
  await again.Sync.detect();
  await again.Sync.sync(first.profileId);

  assert.deepStrictEqual(again.server.calls.filter((c) => c.key.startsWith(LIST)).map((c) => c.key), [LIST, ONE(A), ONE(C)]);
  assert.deepStrictEqual(j(again.R.list()).map((c) => [c.id, c.title]), [[pathOf(A), "Cours A, version 2"]]);
  assert.strictEqual(again.w.Packs.get(pathOf(B)), null, "B taken back");

  // the same version is not read again; C refused stays out until its version changes
  const third = page({ [LIST]: [{ status: 200, body: [listed(A, 2), listed(C, 1, CLASS)] }] }, first.ls);
  await third.Sync.detect();
  await third.Sync.sync(first.profileId);
  assert.deepStrictEqual(third.server.calls.filter((c) => c.key.startsWith(LIST)).map((c) => c.key), [LIST, ONE(C)]);
  assert.deepStrictEqual(j(third.R.list()).map((c) => c.title), ["Cours A, version 2"]);
});

test("rate limits: the list is read once per few minutes; a 429 loses nothing and the next page goes on", async () => {
  const first = await linked();
  await first.Sync.sync(first.profileId); // a second sync in the same page
  assert.strictEqual(first.server.calls.filter((c) => c.key === LIST).length, 1);

  const limited = page({
    [LIST]: [{ status: 200, body: [listed(A, 2), listed(B, 2, CLASS), listed(C, 1)] }],
    [ONE(A)]: [{ status: 429, body: { status: 429 } }]
  }, first.ls);
  await limited.Sync.detect();
  await limited.Sync.sync(first.profileId);
  assert.deepStrictEqual(limited.server.calls.filter((c) => c.key.startsWith(LIST)).map((c) => c.key), [LIST, ONE(A)], "stops at the first 429");
  assert.deepStrictEqual(j(limited.R.list()).map((c) => c.title), ["Cours A", "Cours B"], "the copies stay");

  const listLimited = page({ [LIST]: [{ status: 429, body: { status: 429 } }] }, first.ls);
  await listLimited.Sync.detect();
  await listLimited.Sync.sync(first.profileId);
  assert.deepStrictEqual(j(listLimited.R.list()).map((c) => c.title), ["Cours A", "Cours B"]);
});

test("only the linked player sees them; unlinking the child takes them away", async () => {
  const { w, E, R, Sync, server, profileId } = await linked();
  E.createProfile("Zoé", "🐼");
  assert.deepStrictEqual(j(R.list()), []);
  assert.strictEqual(w.Packs.get(pathOf(A)), null);
  assert.strictEqual(w.MyCourses.data(pathOf(A)), null);
  await assert.rejects(loadPack(w, pathOf(A)));

  E.selectProfile(profileId);
  assert.strictEqual(j(R.list()).length, 2);
  Object.assign(server.routes, {
    ["DELETE /api/devices/me/children/" + CHILD]: [{ status: 204 }],
    "GET /api/devices/me/children": [{ status: 200, body: [] }]
  });
  assert.ok(await Sync.removeChild(profileId));
  assert.deepStrictEqual(j(R.list()), []);
});

test("shared post: the child's chapters leave with its copy at the end of the session", async () => {
  const p = page({
    [LIST]: [{ status: 200, body: [listed(A, 1)] }],
    [ONE(A)]: [{ status: 200, body: detail(A, 1, "Cours A") }],
    "GET /api/devices/me/children": [{ status: 200, body: [{ id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits" }, { id: OTHER, pseudo: "Tom", level: "cm2", avatar: "🐼", unlocked: false, hasPin: true, pinKind: "digits" }] }],
    "POST /api/devices/me/lock": [{ status: 204 }]
  }, storage(), true);
  await p.Sync.detect();
  await p.Sync.pair({ pairingCode: "K7MP4QXR", shared: true }, null);
  assert.ok(p.ls.getItem(KEY));
  await p.Sync.endSession();
  assert.strictEqual(p.ls.getItem(KEY), null);
});

test("progress key: the chapter's path, valid in the save and the events, kept when the chapter changes", async () => {
  const first = await linked();
  const { w, E, Sync, server, profileId } = first;
  const id = pathOf(A);
  assert.match(id, PACK_PATH);
  const data = await loadPack(w, id);
  playWorld(E, id, data, data.worlds[0].id);
  Sync.recordMistake(profileId, id, data.worlds[0].exercises[0].id, "faux");
  assert.strictEqual(E.packSummary(id, data.worlds.length).worldsDone, 1);
  assert.ok(Object.keys(j(E.saveCopy(profileId)).state.packs).includes(id), "the save keeps it");

  // the adult adds an exercise: same world ids, same exercise ids, the progress stays
  const more = content("Cours A, version 2");
  more.worlds[0].exercises.push(Object.assign({}, more.worlds[0].exercises[0], { id: "9f8e7d6c-5b4a-4f3e-8d2c-1b0a9f8e7d6c" }));
  Object.assign(server.routes, {
    [LIST]: [{ status: 200, body: [listed(A, 2)] }],
    [ONE(A)]: [{ status: 200, body: Object.assign(listed(A, 2), { content: more }) }],
    ["POST /api/children/" + CHILD + "/events"]: [{ status: 202, body: {} }]
  });
  const again = page(server.routes, first.ls);
  await again.Sync.detect();
  again.E.selectProfile(profileId);
  await again.Sync.sync(profileId);
  const v2 = j(again.R.get(id));
  assert.strictEqual(v2.title, "Cours A, version 2");
  assert.strictEqual(again.E.packSummary(id, v2.worldCount).worldsDone, 1, "the stars stay");
  assert.ok(again.E.trophy(id).next, "the trophy knows the chapter's worlds from its card, without loading it");

  const sent = again.server.calls.find((c) => c.key === "POST /api/children/" + CHILD + "/events");
  assert.ok(sent && sent.body.events.some((e) => e.type === "mistake" && e.pack === id));
  sent.body.events.forEach((e) => assert.match(e.pack, PACK_PATH));
});

test("« Mes cours » refuses the paths of the received chapters", () => {
  const { w } = page({});
  const r = j(w.MyCourses.save(Object.assign(content("Copie"), { path: pathOf(A) })));
  assert.strictEqual(r.ok, false);
  assert.match(r.errors[0], /réservés aux chapitres donnés par un adulte/);
  assert.ok(j(w.MyCourses.save(Object.assign(content("Le mien"), { path: "cm2/francais/mon-perso" }))).ok);
  // only the exact form of a received chapter: a course of « Mes cours » named "perso-…" stays
  const mine = j(w.MyCourses.save(Object.assign(content("Mes tables"), { path: "cm2/francais/perso-tables" })));
  assert.ok(mine.ok, JSON.stringify(mine));
  const again = page({}, w.localStorage);
  assert.deepStrictEqual(j(again.w.MyCourses.list()).map((c) => c.id).sort(), ["cm2/francais/mon-perso", "cm2/francais/perso-tables"]);
  assert.strictEqual(j(w.MyCourses.save(Object.assign(content("Presque"), { path: "cm2/francais/perso-" + A.slice(0, 35) }))).ok, true);
});

test("a list or a content that does not match its id is left out", async () => {
  const p = page({
    [LIST]: [{ status: 200, body: [listed(A, 1), Object.assign(listed(B, 1), { path: pathOf(C) }), { id: C }, listed(C, 1, { kind: "classroom", classroomName: null })] }],
    [ONE(A)]: [{ status: 200, body: Object.assign(detail(B, 1, "Autre"), { id: B }) }]
  });
  await p.Sync.detect();
  await p.Sync.pair({ pairingCode: "K7MP4QXR" }, null);
  assert.deepStrictEqual(p.server.calls.filter((c) => c.key.startsWith(LIST)).map((c) => c.key), [LIST, ONE(A)]);
  assert.deepStrictEqual(j(p.R.list()), []);
});

/** A content whose JSON (without path) is `chars` code points long, as the server measures it (mb_strlen): a long
    point in the first lesson, made of `pad` (one code point). */
function sized(title, chars, pad = "a") {
  const c = content(title);
  c.worlds[0].lesson.points.push("");
  const base = [...JSON.stringify(c)].length;
  c.worlds[0].lesson.points[c.worlds[0].lesson.points.length - 1] = pad.repeat(chars - base);
  return c;
}
const BIG = ["4f6a8b0c-5a7b-4d9e-8f2a-3b4c5d6e7f80", "5a7b9c1d-6b8c-4e0f-9a3b-4c5d6e7f8091", "6b8c0d2e-7c9d-4f1a-8b4c-5d6e7f8091a2",
  "7c9d1e3f-8d0e-4a2b-9c5d-6e7f8091a2b3", "8d0e2f4a-9e1f-4b3c-8d6e-7f8091a2b3c4", "9e1f3a5b-0f2a-4c4d-9e7f-8091a2b3c4d5"];
/** A GET on the API answering from a list and contents (id → content), for Received.refresh. */
const getter = (list, contents) => (p) => {
  if (p === "/devices/me/children/" + CHILD + "/courses") return Promise.resolve({ status: 200, body: list });
  const l = list.find((c) => p.endsWith("/" + c.id));
  return Promise.resolve(l ? { status: 200, body: Object.assign({}, l, { content: contents[l.id] }) } : { status: 404, body: null });
};
const storedIds = (ls) => (ls.getItem(KEY) ? Object.values(JSON.parse(ls.getItem(KEY)).children).flat().map((c) => c.id) : []);

test("storage: 1 500 000 characters at most, the first chapters of the list; the others stay in the page only", async () => {
  const { R, ls } = await linked();
  R._reset();
  const list = BIG.map((id) => listed(id, 1));
  const contents = {};
  BIG.forEach((id, i) => { contents[id] = sized("Gros " + i, 280000); });
  assert.strictEqual(await R.refresh(CHILD, getter(list, contents)), true);

  assert.ok(ls.getItem(KEY).length <= 1500000, "under the limit: " + ls.getItem(KEY).length);
  assert.deepStrictEqual(storedIds(ls), BIG.slice(0, 5));
  assert.deepStrictEqual(j(R.list()).map((c) => c.title), BIG.map((id, i) => "Gros " + i), "all of them in this page");
});

test("storage full: the old value leaves, the chapters stay in the page", async () => {
  const { R, ls } = await linked();
  assert.ok(ls.getItem(KEY));
  R._reset();
  const set = ls.setItem;
  ls.setItem = (k, v) => { if (k === KEY) throw new Error("QuotaExceededError"); set(k, v); };
  const list = [listed(A, 2), listed(C, 1)];
  assert.strictEqual(await R.refresh(CHILD, getter(list, { [A]: content("Cours A, version 2"), [C]: content("Cours C") })), true);
  assert.strictEqual(ls.getItem(KEY), null, "the old chapters no longer take the room");
  assert.deepStrictEqual(j(R.list()).map((c) => c.title), ["Cours A, version 2", "Cours C"]);
});

test("forget or clear during a reception: the reception writes nothing", async () => {
  for (const drop of [(R) => R.forget(CHILD), (R) => R.clear()]) {
    const { R, ls } = await linked();
    R._reset();
    let release;
    const gate = new Promise((resolve) => { release = resolve; });
    const list = [listed(A, 2), listed(C, 1)];
    const get = getter(list, { [A]: content("Cours A, version 2"), [C]: content("Cours C") });
    const running = R.refresh(CHILD, (p) => (p.endsWith("/courses") ? get(p) : gate.then(() => get(p))));
    await new Promise((resolve) => setImmediate(resolve));
    drop(R);
    release();
    assert.strictEqual(await running, false);
    assert.strictEqual(ls.getItem(KEY), null);
    assert.deepStrictEqual(j(R.list()), []);
    made.splice(0).forEach((w) => { w.Sync._reset(); w.Received._reset(); });
  }
});

test("size: a chapter the server accepts (300 000 code points of JSON without its path) is accepted by the game", async () => {
  const { R } = await linked();
  R._reset();
  const exact = sized("Juste à la limite", 300000);
  assert.strictEqual([...JSON.stringify(exact)].length, 300000);
  const emoji = sized("Des emojis", 300000, "🌱"); // 2 UTF-16 units each, 1 code point for the server
  assert.ok([...JSON.stringify(emoji)].length === 300000 && JSON.stringify(emoji).length > 300000);
  const list = [listed(A, 2), listed(C, 1)];
  await R.refresh(CHILD, getter(list, { [A]: exact, [C]: emoji }));
  assert.deepStrictEqual(j(R.list()).map((c) => c.title), ["Juste à la limite", "Des emojis"]);

  // « Mes cours » keeps its limit, path included
  const { w } = page({});
  const r = j(w.MyCourses.save(Object.assign(sized("Trop gros", 300000), { path: "cm2/francais/trop-gros" })));
  assert.strictEqual(r.ok, false);
  assert.match(r.errors[0], /cours trop gros/);
});
