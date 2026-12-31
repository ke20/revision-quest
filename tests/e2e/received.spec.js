// Chapters given by an adult (js/core/received.js), received by a linked player at its sync, against a mocked API:
// shown with « Donné par … », played like a chapter, progress sent; taken back, updated, unseen by another player.
"use strict";
const fs = require("fs");
const path = require("path");
const { test, expect } = require("@playwright/test");
const H = require("./helpers");
const Rules = require("../../js/core/pack-rules.js");
const { BASE, tap } = H;

const CHILD = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
const A = "1c3e5a7b-2d4f-4a6b-8c9d-0e1f2a3b4c5d";
const B = "2d4f6a8b-3e5a-4b7c-9d0e-1f2a3b4c5d6e";
const PATH_A = "cm2/francais/perso-" + A, PATH_B = "cm2/francais/perso-" + B;
const LEO = { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits" };
const FAMILY = { kind: "family", classroomName: null }, CLASS = { kind: "classroom", classroomName: "CM2 B" };

/** A chapter's content (oas CourseContent): the first world of a real chapter, three exercises. */
function content(title) {
  const real = Rules.parseStrict(fs.readFileSync(path.join(H.ROOT, "packs/cm2/francais/mots-invariables.js"), "utf8"));
  delete real.path;
  real.worlds = [Object.assign({}, real.worlds[0], { exercises: real.worlds[0].exercises.slice(0, 3) })];
  return Object.assign(real, { meta: { title, description: "Donné par un adulte.", icon: "🎁" } });
}
const listed = (id, version, from) => ({ id, path: "cm2/francais/perso-" + id, version, updatedAt: "2026-12-30T10:00:00Z", from });

/** The API of a family device where Léo is linked: api.list and api.content say what was given to him. */
function mockApi(page, api) {
  return page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    const courses = "/api/devices/me/children/" + CHILD + "/courses";
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "POST /api/devices/pairings") return json(201, { deviceId: CHILD, shared: false, child: LEO, save: null });
    if (key === "GET /api/devices/me/children") return json(200, [LEO]);
    if (key === "GET /api/sync/" + CHILD) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + CHILD) { api.puts.push(JSON.parse(req.postData())); return json(200, { version: api.puts.length, updatedAt: "2026-12-30T10:00:00Z" }); }
    if (key === "POST /api/children/" + CHILD + "/events") { const b = JSON.parse(req.postData()); api.events.push(...b.events); return json(202, { accepted: b.events.length, duplicates: 0 }); }
    if (key === "GET " + courses) { api.reads.push("list"); return json(200, api.list); }
    const one = api.list.find((c) => key === "GET " + courses + "/" + c.id);
    if (one) { api.reads.push(one.id); return json(200, Object.assign({}, one, { content: api.content[one.id] })); }
    return json(404, { status: 404 });
  });
}

test("a linked player receives a chapter, plays it like a chapter; updated, taken back, unseen by another player", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[received]");
  const api = {
    list: [listed(A, 1, FAMILY), listed(B, 1, CLASS)],
    content: { [A]: content("Les mots du jardin"), [B]: content("Les mots de la classe") },
    reads: [], puts: [], events: []
  };
  await mockApi(page, api);

  await page.goto(BASE);
  const zoe = await page.evaluate(() => { Engine.createProfile("Zoé", "🐼"); return Engine.currentProfile().id; });
  await page.waitForFunction(() => Sync.available());
  const linked = await page.evaluate(() => Sync.pair({ pairingCode: "K7MP4QXR" }, null));
  R.ok(linked.ok, "linked");
  R.ok(JSON.stringify(api.reads) === JSON.stringify(["list", A, B]), "the list, then each content " + JSON.stringify(api.reads));
  await page.evaluate(() => { Engine.setSound(false); App.showHome(); });

  // the catalogue: both chapters, with who gave them, read only, under the filters
  await tap(page, "[data-act=catalog]");
  const cardA = page.locator(`.pack-card[data-pack="${PATH_A}"]`), cardB = page.locator(`.pack-card[data-pack="${PATH_B}"]`);
  await expect(cardA).toContainText("Les mots du jardin");
  await expect(cardA.locator(".tag-given")).toHaveText("🎁 Donné par ta famille");
  await expect(cardB.locator(".tag-given")).toHaveText("🎁 Donné par ta classe CM2 B");
  const first = await page.locator(".pack-list .pack-card").evaluateAll((cards) => cards.slice(0, 2).map((c) => c.getAttribute("data-pack")).sort());
  R.ok(JSON.stringify(first) === JSON.stringify([PATH_A, PATH_B].sort()), "the given chapters come first " + JSON.stringify(first));
  R.ok(await page.locator(".mine-item, .mine-del").count() === 0, "neither in « Mes cours » nor deletable");
  const other = await page.evaluate(() => [...document.querySelectorAll("[data-subject]")].map((b) => b.getAttribute("data-subject")).find((s) => s && s !== "francais"));
  await tap(page, `[data-subject="${other}"]`);
  await expect(cardA).toHaveCount(0);
  await tap(page, '[data-subject="francais"]');
  await expect(cardA).toBeVisible();

  // played like a chapter: stars, then the progress and the session go to the server under the chapter's path
  await tap(page, `.pack-card[data-pack="${PATH_A}"]`);
  await H.startWorld(page, 0);
  await H.playWorld(page, 0);
  await expect(page.locator(".screen.complete")).toBeVisible();
  await H.closeModals(page);
  await page.evaluate(() => Sync.sync(Engine.currentProfile().id));
  const put = api.puts[api.puts.length - 1];
  const world = put && put.data.state.packs[PATH_A] && put.data.state.packs[PATH_A].worlds["liste-1"];
  R.ok(!!world && world.completed && world.stars > 0, "the progress is sent " + JSON.stringify(world));
  const session = api.events.find((e) => e.type === "session");
  R.ok(!!session && session.pack === PATH_A && session.world === "liste-1", "the session is sent " + JSON.stringify(session));

  // the adult updates A and takes B back: at the next page, A is read again (not B), B leaves, the stars stay
  api.list = [listed(A, 2, FAMILY)];
  api.content[A] = content("Les mots du jardin (nouvelle version)");
  api.reads = [];
  await page.reload();
  await page.waitForFunction(() => Sync.available() && Sync.status() === "ok");
  await page.evaluate(() => App.showCatalog());
  await expect(cardA).toContainText("Les mots du jardin (nouvelle version)");
  await expect(cardB).toHaveCount(0);
  await expect(cardA.locator(".pack-stars")).not.toHaveText(/⭐ 0\//);
  R.ok(JSON.stringify(api.reads) === JSON.stringify(["list", A]), "only the new version is read " + JSON.stringify(api.reads));

  // another player of this device does not see it
  await page.evaluate((id) => { Engine.selectProfile(id); App.showCatalog(); }, zoe);
  await expect(page.locator(".pack-card[data-pack^='cm2/francais/perso-']")).toHaveCount(0);
  R.ok(await page.evaluate((p) => Packs.get(p), PATH_A) === null, "nor finds it by its id");
  R.done();
});

test("« Seulement ma classe » keeps the chapters given to the player, whatever their level; a chosen level filters them", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[received]");
  await mockApi(page, { list: [listed(A, 1, FAMILY)], content: { [A]: content("Les mots du jardin") }, reads: [], puts: [], events: [] });
  await page.goto(BASE);
  await page.waitForFunction(() => Sync.available());
  R.ok((await page.evaluate(() => Sync.pair({ pairingCode: "K7MP4QXR" }, null))).ok, "linked");
  await page.evaluate(() => { Engine.setSettings({ grade: "6e" }); Engine.setSound(false); App.showCatalog(); });

  const cardA = page.locator(`.pack-card[data-pack="${PATH_A}"]`);
  await expect(page.locator(".grade-pill")).toContainText("6e");
  await expect(cardA).toBeVisible();
  R.ok(await page.locator(".pack-list .pack-card[data-pack^='cm2/']:not([data-pack*='/perso-'])").count() === 0, "the official CM2 chapters stay hidden");

  await tap(page, "[data-act=all-grades]");
  await expect(cardA).toBeVisible();
  const level = await page.evaluate(() => [...document.querySelectorAll("[data-level]")].map((b) => b.getAttribute("data-level")).find((l) => l && l !== "cm2"));
  await tap(page, `[data-level="${level}"]`);
  await expect(cardA).toHaveCount(0);
  await tap(page, '[data-level="cm2"]');
  await expect(cardA).toBeVisible();
  R.done();
});
