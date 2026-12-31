// Class post (js/core/sync.js, js/app/screens/profiles.js): a school computer prepared by teachers, where a pupil picks
// its class and its name, then types its own code. Against a mocked API.
"use strict";
const { test, expect } = require("@playwright/test");
const H = require("./helpers");
const { BASE, tap } = H;

const LEO = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
const TOM = "1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71";
const INES = "2d0e7c3a-5f4b-4e8d-9c9a-3f4e5d6c7b82";
const NINA = "3e1f8d4b-6a5c-4f9e-8dab-4a5f6e7d8c93";
const CM2 = {
  id: "5d1e2f3a-4b5c-4d6e-8f70-8192a3b4c5d6", name: "CM2 B",
  pupils: [
    { childId: INES, displayName: "Inès K.", hasPin: true, pinKind: "digits", blocked: true },
    { childId: LEO, displayName: "Léo B.", hasPin: true, pinKind: "digits", blocked: false },
    { childId: NINA, displayName: "Nina P.", hasPin: false, pinKind: "digits", blocked: false }
  ]
};
const CP = {
  id: "6e2f3a4b-5c6d-4e7f-8a81-92a3b4c5d6e7", name: "CP A",
  pupils: [{ childId: TOM, displayName: "Tom M.", hasPin: true, pinKind: "emoji2", blocked: false }]
};
const LEO_CHILD = { id: LEO, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits", classroomId: CM2.id };

/** The mocked API of a class post; state: the classes listed, the locks asked. */
async function mockApi(page, state) {
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "POST /api/devices/class-posts") {
      const code = JSON.parse(req.postData()).postCode;
      state.posts.push(JSON.parse(req.postData()));
      if (code === "K7MP4QXR") { state.rooms = [CM2]; return json(201, { deviceId: LEO, classroom: CM2 }); }
      if (code === "F4MZLYDV") return json(409, { type: "/problems/family-device", title: "Appareil familial.", status: 409 });
      return json(404, { type: "about:blank", title: "Introuvable.", status: 404 });
    }
    if (key === "GET /api/devices/me/classrooms") return json(200, state.rooms);
    // a pupil of a class is listed once linked, locked or not
    if (key === "GET /api/devices/me/children") return json(200, state.linked ? [Object.assign({}, LEO_CHILD, { unlocked: !!state.unlocked })] : []);
    if (key === `POST /api/devices/me/classrooms/${CM2.id}/children/${LEO}/unlock`) {
      const pin = JSON.parse(req.postData()).pin;
      if (pin === "4826") { state.unlocked = true; state.linked = true; return json(200, { deviceId: LEO, shared: true, child: LEO_CHILD, save: null }); }
      if (state.left === 1) { // the last try: blocked, the list says so now
        state.rooms = [Object.assign({}, CM2, { pupils: CM2.pupils.map((p) => (p.childId === LEO ? Object.assign({}, p, { blocked: true }) : p)) })];
        return json(403, { type: "/problems/wrong-pin", title: "Code faux.", status: 403, attemptsLeft: 0 });
      }
      state.left--;
      return json(403, { type: "/problems/wrong-pin", title: "Code faux.", status: 403, attemptsLeft: state.left });
    }
    if (key === "GET /api/sync/" + LEO) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + LEO) return state.failSync ? json(500, { status: 500 }) : json(200, { version: 1, updatedAt: "2026-12-15T10:00:00Z" });
    if (key === "POST /api/devices/me/lock") { state.locks++; state.unlocked = false; return route.fulfill({ status: 204 }); }
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
}

/** A class post already prepared (this browser holds the device key). */
async function preparedPost(page) {
  await page.goto(BASE);
  await page.evaluate(() => localStorage.setItem("revisionQuest.sync", JSON.stringify({ links: {}, paired: true, shared: true })));
  await page.reload();
}

/** No horizontal scroll: nothing overflows the screen. */
const fits = (page) => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);

test("a teacher prepares a computer as a post of the class: the names of the class appear", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[prepare]", { allow: /status of (404|409)/ }); // the wrong codes below on purpose
  const state = { rooms: [], posts: [], locks: 0, left: 4 };
  await mockApi(page, state);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE);
  await expect(page.locator("[data-act=classpost]")).toHaveText("🏫 Poste de classe (pour l'enseignant)");

  // the parent's dialog links a player only: the class post is prepared by its own button
  await tap(page, "[data-act=link]");
  await expect(page.locator(".modal h3")).toHaveText("🪪 Me connecter");
  await expect(page.locator(".modal [data-how]")).toHaveText([/J'ai ma carte/, /Mon parent m'a donné un code/]);
  await tap(page, ".modal [data-act=no]");
  await expect(page.locator(".modal")).toHaveCount(0);

  await tap(page, "[data-act=classpost]");
  await expect(page.locator(".modal h3")).toHaveText("🏫 Poste de classe");
  R.ok(await page.locator(".modal [data-how], .modal #link-code, .modal #link-card").count() === 0, "only the post form: no parent's code nor card");
  await page.fill("#post-code", "AAAA2222");
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".modal .field-error")).toContainText("Code inconnu");
  await page.fill("#post-code", "f4mz-lydv");
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".modal .field-error")).toContainText("appareil familial");
  await page.fill("#post-code", "k7mp-4qxr");
  await page.fill("#post-label", "Salle info 3");
  await tap(page, ".modal [data-act=yes]");

  await expect(page.locator(".class-card h3")).toHaveText("🏫 CM2 B");
  await expect(page.locator(".pupil-pick")).toHaveText(["Inès K.🔒 Demande à ton enseignant", "Léo B.", "Nina P.Pas encore de code : demande à ton enseignant"]);
  R.ok(JSON.stringify(state.posts.at(-1)) === JSON.stringify({ postCode: "K7MP4QXR", label: "Salle info 3" }), "the code is sent as 8 characters, with the name of the post " + JSON.stringify(state.posts));
  R.ok(await page.evaluate(() => [Sync.isPaired(), Sync.isShared()].join()) === "true,true", "a shared post now");
  await expect(page.locator("[data-act=classpost]")).toHaveText("🏫 Ajouter une classe à ce poste");
  await expect(page.locator("[data-act=new], [data-act=save], [data-act=ranking], [data-act=link]")).toHaveCount(0);
  R.ok(await fits(page), "nothing overflows at 390 px");
  R.done();
});

test("a pupil picks its class and its name, types its code, plays, then ends its session", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[pupil]", { allow: /status of 403/ }); // the wrong code below on purpose
  const state = { rooms: [CM2, CP], posts: [], locks: 0, left: 4 };
  await mockApi(page, state);
  await preparedPost(page);

  await expect(page.locator(".class-pick [data-room]")).toHaveCount(2);
  R.ok(await page.locator(".pupil-pick").count() === 0, "no names before the class is picked");
  await tap(page, `[data-room="${CM2.id}"]`);
  await expect(page.locator(".class-card h3")).toHaveText("🏫 CM2 B");
  R.ok(await page.locator(`.pupil-pick[data-pupil="${INES}"]`).isDisabled(), "a blocked pupil cannot try");
  R.ok(await page.locator(`.pupil-pick[data-pupil="${NINA}"]`).isDisabled(), "a pupil without a code cannot try");
  R.ok(!(await page.locator(".pupil-pick").allInnerTexts()).some((t) => t.includes("Léo B.") && t.includes("🐯")), "the list shows the names of the class, never a pseudo or an avatar");

  await tap(page, `.pupil-pick[data-pupil="${LEO}"]`);
  await expect(page.locator(".modal h3")).toHaveText("🏫 Léo B.");
  for (const d of "1111") await tap(page, `.pin-key[data-pin="${d}"]`);
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".modal .field-error")).toContainText("Encore 3 essais");
  for (const d of "4826") await tap(page, `.pin-key[data-pin="${d}"]`);
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".screen.home .who-name")).toHaveText("Léo");
  await expect(page.locator(".session-row")).toContainText("Encore 10 min");

  await tap(page, "[data-act=endsession]");
  await expect(page.locator(".screen.profiles")).toBeVisible();
  R.ok(state.locks === 1, "the server locks the session");
  R.ok(await page.evaluate(() => Engine.profiles().length) === 0, "the local copy is deleted on a class post");
  await expect(page.locator(".class-card h3")).toHaveText("🏫 CM2 B"); // the class stays picked for the next pupil
  R.ok(await page.locator(".profile-pick").count() === 0, "the pupil does not come back as a locked player: only through the class");
  R.done();
});

test("a pupil blocked after too many wrong codes asks its teacher", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[blocked]", { allow: /status of 403/ });
  const state = { rooms: [CM2], posts: [], locks: 0, left: 1 };
  await mockApi(page, state);
  await preparedPost(page);

  await tap(page, `.pupil-pick[data-pupil="${LEO}"]`);
  for (const d of "1111") await tap(page, `.pin-key[data-pin="${d}"]`);
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".toast").last()).toContainText("tu es bloqué");
  await expect(page.locator(".modal")).toHaveCount(0); // the code dialog closes
  await expect(page.locator(`.pupil-pick[data-pupil="${LEO}"]`)).toContainText("Demande à ton enseignant");
  R.ok(await page.locator(`.pupil-pick[data-pupil="${LEO}"]`).isDisabled(), "Léo is blocked in the list now");
  R.done();
});

test("a pupil whose copy could not be sent comes back locked, and opens again through its class", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[kept]", { allow: /status of 500/ }); // the copy that cannot be sent, on purpose
  const state = { rooms: [CM2], posts: [], locks: 0, left: 4, failSync: true };
  await mockApi(page, state);
  await preparedPost(page);

  await tap(page, `.pupil-pick[data-pupil="${LEO}"]`);
  for (const d of "4826") await tap(page, `.pin-key[data-pin="${d}"]`);
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".screen.home .who-name")).toHaveText("Léo");
  await page.evaluate(() => Engine.setSettings({ grade: "cm2" })); // a save while playing: a copy the server does not have yet
  await tap(page, "[data-act=endsession]");
  await expect(page.locator(".screen.profiles")).toBeVisible();
  // the copy that could not be sent stays here, locked
  await expect(page.locator(".profile-pick")).toHaveCount(1);
  await expect(page.locator(".profile-pick .linked")).toHaveText("🔒");
  R.ok(await page.evaluate(() => Engine.profiles().length) === 1, "the copy that was not sent is kept");

  state.failSync = false;
  await tap(page, ".profile-pick");
  await expect(page.locator(".modal h3")).toHaveText("🏫 Léo B."); // through the list of its class
  for (const d of "4826") await tap(page, `.pin-key[data-pin="${d}"]`);
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".screen.home .who-name")).toHaveText("Léo");
  R.done();
});
