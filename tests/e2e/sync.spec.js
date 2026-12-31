// Sync with the server (js/core/sync.js): hidden without a server; linking with a parent's code against a mocked API.
"use strict";
const { test, expect } = require("@playwright/test");
const H = require("./helpers");
const { BASE, wait, tap } = H;

const CHILD = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";

test("without a server, nothing about the sync is shown", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[no server]");
  await page.goto(BASE);
  await page.evaluate(() => { Engine.createProfile("Léa", "🦊"); App.showHome(); });
  await wait(page, 400);
  R.ok(await page.locator(".sync-chip").count() === 0, "no sync status on the home screen");
  await tap(page, "[data-act=switch]"); await wait(page, 300);
  R.ok(await page.locator("[data-act=link]").count() === 0, "no linking button without a server");
  R.done();
});

test("a player is linked with a parent's code and its progress is sent", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[linking]", { allow: /status of 404/ }); // the wrong code below: 404 on purpose
  const puts = [];
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok", database: "ok" });
    if (key === "POST /api/devices/pairings") {
      return JSON.parse(req.postData()).pairingCode === "K7MP4QXR"
        ? json(201, { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits" }, save: null })
        : json(404, { type: "about:blank", title: "Introuvable.", status: 404 });
    }
    if (key === "GET /api/sync/" + CHILD) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + CHILD) { puts.push(JSON.parse(req.postData())); return json(200, { version: 1, updatedAt: "2026-12-08T10:00:00Z" }); }
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
  await page.goto(BASE);
  await page.evaluate(() => { Engine.createProfile("Léa", "🦊"); App.showHome(); });
  await page.waitForFunction(() => Sync.available());
  await tap(page, "[data-act=switch]"); await wait(page, 300);
  await tap(page, "[data-act=link]"); await wait(page, 300);
  await expect(page.locator(".modal [data-who]")).toHaveText(["🦊 Léa", "➕ Je n'ai pas encore de partie ici"]);
  await tap(page, '.modal [data-who]:not([data-who=""])');
  await tap(page, '.modal [data-how="code"]');
  await expect(page.locator(".modal [data-act=no]")).toHaveText("Retour");

  await page.fill("#link-code", "AAAA1111");
  await tap(page, ".modal [data-act=yes]"); await wait(page, 300);
  await expect(page.locator(".modal .field-error")).toContainText("Code inconnu");
  await page.fill("#link-code", "K7MP4QXR");
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".sync-chip")).toHaveText("☁️ Sauvegardé sur le compte");

  const me = await page.evaluate(() => { const p = Engine.currentProfile(); return [p.name, p.avatar, p.settings.grade, Sync.isLinked(p.id)]; });
  R.ok(JSON.stringify(me) === JSON.stringify(["Léo", "🐯", "cm2", true]), "the player takes the child's identity " + JSON.stringify(me));
  R.ok(puts.length === 1 && puts[0].baseVersion === 0 && puts[0].data.settings.grade === "cm2", "the progress is sent once, from version 0");
  R.done();
});

test("shared post: a child unlocks with its pictures, plays, then ends its session", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[shared]", { allow: /status of 403/ }); // the wrong code below: 403 on purpose
  const LEO = { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: false, hasPin: true, pinKind: "digits" };
  const TOM = { id: "1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", pseudo: "Tom", level: "cp", avatar: "🐸", unlocked: false, hasPin: true, pinKind: "emoji2" };
  let locked = 0;
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "GET /api/devices/me/children") return json(200, [LEO, TOM]);
    if (key === "GET /api/devices/me/classrooms") return json(200, []); // a shared post without classes
    if (key === "POST /api/devices/me/children/" + TOM.id + "/unlock") {
      return JSON.parse(req.postData()).pin === "🐶🐰" ? json(200, { ...TOM, unlocked: true }) : json(403, { type: "/problems/wrong-pin", title: "Code faux.", status: 403, attemptsLeft: 4 });
    }
    if (key === "GET /api/sync/" + TOM.id) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + TOM.id) return json(200, { version: 1, updatedAt: "2026-12-08T10:00:00Z" });
    if (key === "POST /api/devices/me/lock") { locked++; return route.fulfill({ status: 204 }); }
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
  // a shared post where a child was already linked once (its local copy was wiped at the end of its session)
  await page.goto(BASE);
  await page.evaluate(([c]) => localStorage.setItem("revisionQuest.sync", JSON.stringify({ links: { pgone: { childId: c, version: 1 } }, paired: true, shared: true })), [CHILD]);
  await page.reload();
  await expect(page.locator(".profile-pick[data-child]")).toHaveCount(2);

  await tap(page, `.profile-pick[data-child="${TOM.id}"]`);
  await expect(page.locator(".pin-grid .pin-key")).toHaveCount(25);
  await tap(page, '.pin-key[data-pin="🐶"]'); await tap(page, '.pin-key[data-pin="🐱"]');
  await expect(page.locator(".modal .field-error")).toContainText("Encore 4 essais");
  await tap(page, '.pin-key[data-pin="🐶"]'); await tap(page, '.pin-key[data-pin="🐰"]');
  await expect(page.locator(".screen.home .who-name")).toHaveText("Tom");
  await expect(page.locator(".session-row")).toContainText("Encore 10 min");

  await tap(page, "[data-act=endsession]");
  await expect(page.locator(".screen.profiles")).toBeVisible();
  R.ok(locked === 1, "the server locks the session");
  R.ok(await page.evaluate(() => Engine.profiles().length) === 0, "the local copy is deleted on a shared post");
  R.done();
});

test("a linked player's wrong answer and time played are sent to the parents", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[events]");
  const batches = [];
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "POST /api/devices/pairings") return json(201, { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo: "Léo", level: "4e", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "mixed" }, save: null });
    if (key === "GET /api/devices/me/children") return json(200, [{ id: CHILD, pseudo: "Léo", level: "4e", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "mixed" }]);
    if (key === "GET /api/sync/" + CHILD) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + CHILD) return json(200, { version: 1, updatedAt: "2026-12-08T10:00:00Z" });
    if (key === "POST /api/children/" + CHILD + "/events") { const b = JSON.parse(req.postData()); batches.push(b.events); return json(202, { accepted: b.events.length, duplicates: 0 }); }
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
  await page.goto(BASE);
  await page.waitForFunction(() => Sync.available());
  const linked = await page.evaluate(() => Sync.pair({ pairingCode: "K7MP4QXR" }, null));
  R.ok(linked.ok, "linked");
  await page.evaluate(() => { Engine.setSound(false); App.showHome(); });

  await H.gotoPack(page, H.EN);
  await H.startWorld(page, 0);
  let wrong = null;
  for (let k = 0; k < 10 && !wrong; k++) {
    const ex = await H.curEx(page, 0);
    if (ex.type === "mcq" && !Array.isArray(ex.answer)) {
      const pick = ex.answer === 0 ? 1 : 0;
      wrong = await page.locator(`.option[data-i="${pick}"]`).innerText();
      await page.locator(`.option[data-i="${pick}"]`).click();
      await tap(page, "[data-act=check]");
    } else await H.solve(page, ex);
    await wait(page, 200);
    await tap(page, "[data-act=check]"); await wait(page, 300); // « Suivant »
  }
  R.ok(!!wrong, "a single-answer question was found in the first world");
  await wait(page, 1100); // a session lasts at least a second
  await tap(page, "[data-act=quit]"); await wait(page, 200);
  await tap(page, ".modal [data-act=yes]"); await wait(page, 300);
  await page.evaluate(() => Sync.sync(Engine.currentProfile().id));

  const events = batches.flat();
  const mistake = events.find((e) => e.type === "mistake"), session = events.find((e) => e.type === "session");
  R.ok(mistake && mistake.pack === H.EN && wrong.trim().endsWith(mistake.given) && /^[0-9a-f-]{36}$/.test(mistake.exercise), "the wrong answer is sent " + JSON.stringify(mistake));
  R.ok(session && session.world === "1" && session.seconds >= 1, "the time played is sent " + JSON.stringify(session));
  // the answers counted: all right at the first try but the wrong one
  R.ok(session && session.answered >= 1 && session.correct === session.answered - 1, "the answers are counted " + JSON.stringify(session));
  R.ok(await page.evaluate(() => Sync.pendingEvents(Engine.currentProfile().id)) === 0, "the queue is empty once sent");
  R.done();
});

test("a child's card scanned (#carte=…): only its code is typed, on the keypad of its kind", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[card]", { allow: /status of 403/ }); // the wrong code below: 403 on purpose
  const SECRET = "Zx8_kP3-mQ7vT2nW9yB4cD6fH1jL5sR0";
  const pairings = [];
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "POST /api/devices/card-lookups") return json(200, { pinKind: "emoji2" });
    if (key === "POST /api/devices/pairings") {
      const body = JSON.parse(req.postData());
      pairings.push(body);
      return body.card === SECRET && body.pin === "🐶🐰"
        ? json(201, { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo: "Tom", level: "cp", avatar: "🐸", unlocked: true, hasPin: true, pinKind: "emoji2" }, save: null })
        : json(403, { type: "/problems/wrong-pin", title: "Code faux.", status: 403, attemptsLeft: 4 });
    }
    if (key === "GET /api/sync/" + CHILD) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + CHILD) return json(200, { version: 1, updatedAt: "2026-12-08T10:00:00Z" });
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
  await page.goto(BASE + "#carte=" + SECRET);
  await expect(page.locator(".modal .link-scanned")).toHaveText("🪪 Carte scannée");
  R.ok(!(await page.evaluate(() => location.hash)), "the secret leaves the address");

  await expect(page.locator(".modal .pin-grid .pin-key")).toHaveCount(25);
  await expect(page.locator(".modal .pin-slot")).toHaveCount(2);
  await tap(page, '.pin-key[data-pin="🐶"]'); await tap(page, '.pin-key[data-pin="🐱"]');
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".modal .field-error")).toContainText("Encore 4 essais");
  await tap(page, '.pin-key[data-pin="🐶"]'); await tap(page, '.pin-key[data-pin="🐰"]');
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".screen.home .who-name")).toHaveText("Tom");
  R.ok(pairings.length === 2 && pairings[1].card === SECRET && pairings[1].pin === "🐶🐰", "the card and the code are sent " + JSON.stringify(pairings));
  R.done();
});

test("a card's code typed: an unknown card stays on its step, a known one shows the keypad of its kind", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[typed card]", { allow: /status of 404/ }); // the wrong card below: 404 on purpose
  const lookups = [];
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "POST /api/devices/card-lookups") {
      const body = JSON.parse(req.postData());
      lookups.push(body.card);
      return body.card === "b4wt-9khe" ? json(200, { pinKind: "digits" }) : json(404, { type: "about:blank", title: "Introuvable.", status: 404 });
    }
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
  await page.goto(BASE);
  await page.evaluate(() => { Engine.createProfile("Léa", "🦊"); App.showHome(); });
  await page.waitForFunction(() => Sync.available());
  await tap(page, "[data-act=switch]"); await wait(page, 300);
  await tap(page, "[data-act=link]");
  await tap(page, '.modal [data-who]:not([data-who=""])');
  await tap(page, '.modal [data-how="card"]');
  await page.fill("#link-card", "AAAA-2222");
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".modal .field-error")).toContainText("Cette carte ne marche pas");
  await expect(page.locator("#link-card")).toBeVisible();

  await page.fill("#link-card", " b4wt-9khe ");
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".modal .pin-digits .pin-key")).toHaveCount(10);
  await expect(page.locator(".modal [data-act=yes]")).toHaveText("Me connecter");
  await tap(page, ".modal [data-act=no]");
  await expect(page.locator("#link-card")).toBeVisible();
  R.ok(JSON.stringify(lookups) === JSON.stringify(["AAAA-2222", "b4wt-9khe"]), "the card is asked as typed " + JSON.stringify(lookups));
  R.done();
});

test("a card link opened in the game's tab opens the card, without going back", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[card in the tab]", { allow: /status of 404/ }); // the card is not known to this mocked API
  const SECRET = "Zx8_kP3-mQ7vT2nW9yB4cD6fH1jL5sR0";
  await page.route((url) => url.pathname.startsWith("/api/"), (route) =>
    route.fulfill({ status: route.request().url().endsWith("/api/health") ? 200 : 404, contentType: "application/json", body: JSON.stringify({ status: "ok" }) }));
  await page.goto(BASE);
  await page.evaluate(() => { Engine.createProfile("Léa", "🦊"); App.showHome(); });
  await page.waitForFunction(() => Sync.available());
  await page.evaluate(() => App.showCatalog()); // « retour » ramène à l'accueil
  await expect(page.locator(".screen.catalog")).toHaveCount(1);
  await page.evaluate((s) => { location.hash = "#carte=" + s; }, SECRET);
  await tap(page, '.modal [data-who]:not([data-who=""])'); // « Qui es-tu ? » : Léa
  await expect(page.locator(".modal .link-scanned")).toBeVisible();
  await expect(page.locator(".modal .link-scanned")).toHaveText("🪪 Carte scannée");
  await expect(page.locator(".modal .field-error")).toContainText("Cette carte ne marche plus");
  await expect(page.locator(".modal [data-act=yes]")).toBeHidden(); // « Réessayer » ne servirait à rien
  R.ok(await page.locator(".screen.catalog").count() === 1, "still on the catalog behind the dialog: no « back »");
  R.ok(!(await page.evaluate(() => location.hash)), "the secret leaves the address");
  R.done();
});

test("« Relier cet appareil-ci » (#relier=…): the parent's code is already typed, one tap links the player", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[link here]");
  const pairings = [];
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "POST /api/devices/pairings") {
      pairings.push(JSON.parse(req.postData()));
      return json(201, { deviceId: CHILD, shared: false, child: { id: CHILD, pseudo: "Léo", level: "cm2", avatar: "🐯", unlocked: true, hasPin: true, pinKind: "digits" }, save: null });
    }
    if (key === "GET /api/sync/" + CHILD) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + CHILD) return json(200, { version: 1, updatedAt: "2026-12-08T10:00:00Z" });
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
  await page.goto(BASE);
  await page.evaluate(() => { Engine.createProfile("Léa", "🦊"); App.showHome(); });
  await page.goto(BASE + "#relier=K7MP4QXR");
  await tap(page, '.modal [data-who]:not([data-who=""])'); // « Qui es-tu ? » : Léa
  await expect(page.locator("#link-code")).toHaveValue("K7MP-4QXR");
  R.ok(!(await page.evaluate(() => location.hash)), "the code leaves the address");
  await tap(page, ".modal [data-act=yes]");
  await expect(page.locator(".sync-chip")).toHaveText("☁️ Sauvegardé sur le compte");
  R.ok(pairings.length === 1 && pairings[0].pairingCode === "K7MP-4QXR", "the parent's code is sent " + JSON.stringify(pairings));
  R.done();
});
