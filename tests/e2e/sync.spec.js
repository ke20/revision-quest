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
    return json(404, { status: 404 });
  });
  await page.goto(BASE);
  await page.evaluate(() => { Engine.createProfile("Léa", "🦊"); App.showHome(); });
  await page.waitForFunction(() => Sync.available());
  await tap(page, "[data-act=switch]"); await wait(page, 300);
  await tap(page, "[data-act=link]"); await wait(page, 300);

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
