// « Mes notes » (js/app/screens/grades.js) against a mocked API: the button on a family device from 6e, the general
// average and one card per subject, the empty book, a server that does not answer, and the cases without the button.
"use strict";
const { test, expect } = require("@playwright/test");
const H = require("./helpers");
const { BASE, tap } = H;

const CHILD = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
const PERIODS = { kind: "trimester", ends: ["2026-11-30", "2027-03-15", "2027-06-30"], custom: false };
const grade = (id, subject, date, value, classAverage, label) => ({ id, subject, date, value, outOf: 20, coefficient: 1, classAverage, label, period: date <= "2026-11-30" ? 1 : 2 });
const BOOK = {
  year: 2026, years: [2026], periods: PERIODS,
  grades: [
    grade("a1b2c3d4-0000-4000-8000-000000000001", "maths", "2026-09-09", 9, 10.5, "Nombres relatifs"),
    grade("a1b2c3d4-0000-4000-8000-000000000002", "maths", "2026-10-14", 11.5, 11, "Contrôle des fractions"),
    grade("a1b2c3d4-0000-4000-8000-000000000003", "maths", "2026-12-10", 15.5, 12, null),
    grade("a1b2c3d4-0000-4000-8000-000000000004", "eps", "2026-11-05", 17, null, "Demi-fond")],
  subjects: [
    { subject: "maths", yearAverage: 13.38, trend: "up", periods: [
      { period: 1, average: 11.25, classAverage: 11.5, comparableAverage: 11.25, source: "report" }, { period: 2, average: 15.5, classAverage: 12, comparableAverage: 15.5, source: "grades" }, { period: 3, average: null, classAverage: null, comparableAverage: null, source: null }] },
    { subject: "eps", yearAverage: 17, trend: null, periods: [
      { period: 1, average: 17, classAverage: null, comparableAverage: null, source: "grades" }, { period: 2, average: null, classAverage: null, comparableAverage: null, source: null }, { period: 3, average: null, classAverage: null, comparableAverage: null, source: null }] }],
  overall: [
    { month: "2026-09", average: 9, classAverage: 10.5, comparableAverage: 9, runningAverage: 9, runningClassAverage: 10.5, runningComparableAverage: 9 },
    { month: "2026-10", average: 11.5, classAverage: 11, comparableAverage: 11.5, runningAverage: 10.25, runningClassAverage: 10.75, runningComparableAverage: 10.25 },
    { month: "2026-11", average: 17, classAverage: null, comparableAverage: null, runningAverage: 13.63, runningClassAverage: 10.75, runningComparableAverage: 10.25 },
    { month: "2026-12", average: 15.5, classAverage: 12, comparableAverage: 15.5, runningAverage: 14.5, runningClassAverage: 11.17, runningComparableAverage: 12 }]
};

/** A family device linked to a child of this level; grades(): the answer of the grade book (status, body).
    @returns {Promise<{ asked: () => number }>} */
async function familyDevice(page, { level = "4e", shared = false, grades = () => ({ status: 200, body: BOOK }) } = {}) {
  let asked = 0;
  const kid = { id: CHILD, pseudo: "Maëlle", level, avatar: "🦊", unlocked: true, hasPin: true, pinKind: "mixed" };
  await page.route((url) => url.pathname.startsWith("/api/"), async (route) => {
    const req = route.request(), url = new URL(req.url()), key = req.method() + " " + url.pathname;
    const json = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) });
    if (key === "GET /api/health") return json(200, { status: "ok" });
    if (key === "POST /api/devices/pairings") return json(201, { deviceId: CHILD, shared, child: kid, save: null });
    if (key === "GET /api/devices/me/children") return json(200, [kid]);
    if (key === "GET /api/devices/me/classrooms") return json(200, []);
    if (key === "GET /api/sync/" + CHILD) return route.fulfill({ status: 204 });
    if (key === "PUT /api/sync/" + CHILD) return json(200, { version: 1, updatedAt: "2026-12-08T10:00:00Z" });
    if (key === "GET /api/devices/me/children/" + CHILD + "/grades") {
      asked++;
      const r = grades();
      if (r === "network") return route.abort("internetdisconnected");
      return json(r.status, r.body);
    }
    if (/^GET \/api\/devices\/me\/children\/[^/]+\/courses$/.test(key)) return json(200, []); // no chapter given by an adult
    return json(404, { status: 404 });
  });
  await page.goto(BASE);
  await page.waitForFunction(() => Sync.available());
  const linked = await page.evaluate((s) => Sync.pair({ pairingCode: "K7MP4QXR", shared: s }, null), shared);
  expect(linked.ok, "linked").toBe(true);
  await page.evaluate(() => Sync.refreshDevice());
  await page.evaluate(() => { Engine.setSound(false); App.showHome(); });
  return { asked: () => asked };
}

test("family device in 4e: « Mes notes » shows the general average and one card per subject", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[grades]");
  await familyDevice(page);
  await tap(page, "[data-act=grades]");
  await expect(page.locator(".screen.grades h2")).toHaveText("📈 Mes notes");
  await expect(page.locator(".screen.grades .head-right")).toHaveText("2026-2027");
  const cards = page.locator(".grades-card");
  await expect(cards).toHaveCount(3);
  await expect(cards.nth(0)).toContainText("Ma moyenne générale");
  await expect(cards.nth(0).locator(".grades-big b")).toHaveText("14,5");
  await expect(cards.nth(0).locator(".grades-compared")).toHaveText("Sur les devoirs notés aussi pour la classe : toi 12, la classe 11,17.");
  await expect(cards.nth(0).locator(".grades-where")).toHaveText(/Au-dessus de la moyenne de la classe/);
  await expect(cards.nth(1)).toContainText("Maths");
  await expect(cards.nth(1).locator(".grades-trend")).toHaveText(/Ça monte, bravo/);
  await expect(cards.nth(1).locator(".grades-periods")).toContainText("T1 11,25 (bulletin)");
  await expect(cards.nth(1).locator(".grades-point")).toHaveCount(3);
  await expect(cards.nth(2)).toContainText("EPS");
  await expect(cards.nth(2).locator(".grades-trend")).toHaveText(/Encore quelques notes/);
  R.ok(await cards.nth(2).locator(".grades-where").count() === 0, "no class comparison without a class average");

  // a point read by keyboard or touch: its test in words
  await cards.nth(1).locator(".grades-point").nth(1).focus();
  await expect(cards.nth(1).locator(".grades-tip")).toHaveText("Contrôle des fractions · 14 octobre : 11,5/20, classe 11/20");
  await cards.nth(0).locator(".grades-month").nth(2).click();
  await expect(cards.nth(0).locator(".grades-tip")).toHaveText("Novembre 2026 : ce mois-ci 17, depuis septembre 13,63 (classe 10,75)");
  R.ok(await page.evaluate(() => location.hash) === "#/notes", "the address follows the screen");
  // a reload comes back to « Mes notes » once the server has listed the children of the device
  await page.reload();
  await expect(page.locator(".grades-card")).toHaveCount(3);
  R.ok(await page.evaluate(() => location.hash) === "#/notes", "the address is kept after a reload");
  await page.evaluate(() => Engine.setSound(false));

  await tap(page, "[data-act=back]");
  await expect(page.locator(".screen.home")).toBeVisible();
  R.ok(await page.evaluate(() => !Object.keys(localStorage).some((k) => /grade|note/i.test(k) && localStorage.getItem(k).includes("Contrôle"))), "grades never kept in this browser");
  R.done();
});

test("« Mes notes » fits a phone", async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const R = H.makeReporter();
  R.watch(page, "[grades 390]");
  await familyDevice(page);
  await tap(page, "[data-act=grades]");
  await expect(page.locator(".grades-card")).toHaveCount(3);
  R.ok(await H.hscroll(page) <= 0, "nothing overflows at 390 px");
  const widths = await page.locator(".grades-svg").evaluateAll((svgs) => svgs.map((s) => s.getBoundingClientRect().right <= innerWidth));
  R.ok(widths.every(Boolean), "every chart fits the screen");
  R.done();
  await ctx.close();
});

test("an empty grade book: a friendly message", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[grades empty]");
  await familyDevice(page, { grades: () => ({ status: 200, body: Object.assign({}, BOOK, { grades: [], overall: [], subjects: [] }) }) });
  await tap(page, "[data-act=grades]");
  await expect(page.locator(".screen.grades .empty-card")).toContainText("Tes parents n'ont pas encore ajouté de notes");
  R.done();
});

test("no answer from the server: a message and « Réessayer »", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[grades offline]", { allow: /Failed to load resource|ERR_INTERNET_DISCONNECTED/ });
  let fail = true;
  const device = await familyDevice(page, { grades: () => (fail ? "network" : { status: 200, body: BOOK }) });
  await tap(page, "[data-act=grades]");
  await expect(page.locator(".screen.grades [role=alert]")).toContainText("Pas de connexion");
  fail = false;
  await tap(page, "[data-act=retry]");
  await expect(page.locator(".grades-card")).toHaveCount(3);
  R.ok(device.asked() === 2, "asked again once");
  R.done();
});

test("the server refuses (409 before 6e for the server): back home, and the button is gone", async ({ page }) => {
  const R = H.makeReporter();
  R.watch(page, "[grades refused]", { allow: /status of 409/ });
  await familyDevice(page, { grades: () => ({ status: 409, body: { type: "/problems/grades-unavailable", title: "Les notes commencent en 6e.", status: 409 } }) });
  await tap(page, "[data-act=grades]");
  await expect(page.locator(".screen.home")).toBeVisible();
  await expect(page.locator("[data-act=grades]")).toHaveCount(0);
  R.done();
});

test("no « Mes notes » in primary school, on a shared post or without a server", async ({ page, browser }) => {
  const R = H.makeReporter();
  R.watch(page, "[grades cm2]");
  const device = await familyDevice(page, { level: "cm2" });
  await expect(page.locator(".screen.home")).toBeVisible();
  await expect(page.locator("[data-act=grades]")).toHaveCount(0);
  R.ok(device.asked() === 0, "nothing asked to the server");
  R.done();

  const shared = await browser.newPage();
  const R2 = H.makeReporter();
  R2.watch(shared, "[grades shared]");
  await familyDevice(shared, { shared: true });
  await expect(shared.locator("[data-act=grades]")).toHaveCount(0);
  R2.done();
  await shared.close();

  const plain = await browser.newPage();
  await plain.goto(BASE);
  await plain.evaluate(() => { Engine.createProfile("Léa", "🦊"); App.showHome(); });
  await expect(plain.locator(".screen.home")).toBeVisible();
  await expect(plain.locator("[data-act=grades]")).toHaveCount(0);
  await plain.close();
});
