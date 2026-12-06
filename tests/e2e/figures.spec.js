// Geometry figures (js/exercises/figures.js): drawn from pack data in the lesson and above an exercise prompt,
// readable at 390 px (no horizontal scroll), built with DOM nodes only (pack text never becomes markup).
"use strict";
const { test, expect } = require("@playwright/test");
const H = require("./helpers");

const PACK = "cm2/maths/droites-et-segments";

for (const width of [390, 1280]) {
  test(`figures at ${width} px: lesson figures, exercise figure, no scroll, plain text labels`, async ({ browser }) => {
    const R = H.makeReporter(); const ok = R.ok;
    const ctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 800 } });
    const page = await ctx.newPage(); R.watch(page, "figures " + width);
    await page.goto(H.BASE);
    await H.newPlayer(page, "Euclide");
    await H.gotoPack(page, PACK);

    await H.openLesson(page, 0);
    const lessonFigs = page.locator(".lesson-figs svg.fig-svg");
    await expect(lessonFigs).toHaveCount(4);
    ok((await page.locator(".lesson-figs figcaption").allInnerTexts()).join() === "Le segment [AB],La droite (AB),La demi-droite [AB),O est le milieu de [AB]", "lesson captions");
    ok(await H.hscroll(page) <= 0, "no horizontal scroll on the lesson");

    await H.tap(page, ".screen.lesson [data-act=go]");
    await expect(page.locator(".screen.play")).toBeVisible();
    const fig = page.locator(".ex-head svg.fig-svg");
    await expect(fig).toHaveCount(1);
    ok(await fig.getAttribute("role") === "img" && /A et B/.test(await fig.getAttribute("aria-label")), "exercise figure has role img + description");
    ok((await page.locator(".ex-head svg text").allTextContents()).join() === "A,B", "point names drawn as text");
    const box = await fig.boundingBox();
    ok(box.width > 150 && box.width <= width, "figure fits the screen: " + box.width);
    ok(await H.hscroll(page) <= 0, "no horizontal scroll on the exercise");

    // hostile labels stay text: no element is created from a pack string
    const injected = await page.evaluate(() => {
      const f = Figures.build({ w: 4, h: 2, caption: "<img src=x onerror=alert(1)>", points: { "<b>": [1, 1] }, draw: [{ segment: ["<b>", "<b>"] }] });
      return { img: f.querySelectorAll("img, b, script, foreignObject").length, cap: f.querySelector("figcaption").textContent };
    });
    ok(injected.img === 0 && injected.cap === "<img src=x onerror=alert(1)>", "captions and names are never parsed as HTML");
    await ctx.close();
  });
}

test("animated figure: the steps follow one another, ⏸ stops them, ▶ starts them again", async ({ page }) => {
  await page.goto(H.BASE);
  const fig = { w: 10, h: 4, alt: "Un triangle avance", points: { A: [1, 3, "hidden"], B: [3, 3, "hidden"], C: [2, 1, "hidden"] },
    draw: [{ area: ["A", "B", "C"], fill: "red" }], frames: [{ caption: "Au départ" }, { caption: "Il avance", points: { A: [6, 3], B: [8, 3], C: [7, 1] } }] };
  await page.evaluate((f) => { const box = document.createElement("div"); box.id = "anim"; box.appendChild(Figures.build(f)); document.getElementById("app").appendChild(box); }, fig);
  const step = page.locator("#anim .fig-step");
  await expect(step).toHaveText("1/2 Au départ");
  await expect(step).toHaveText("2/2 Il avance", { timeout: 5000 });
  const x = async () => page.locator("#anim svg polyline, #anim svg path").first().getAttribute("points");
  await page.locator("#anim .fig-play-btn").click();
  await expect(page.locator("#anim .fig-play-btn")).toHaveAttribute("aria-label", "Lancer l'animation");
  const paused = await step.textContent();
  await page.waitForTimeout(3300);
  expect(await step.textContent()).toBe(paused);
  await page.locator("#anim .fig-play-btn").click();
  await expect(step).not.toHaveText(paused, { timeout: 5000 });
  expect(await x()).not.toBeNull();

  // a lesson animation helps to understand: it plays even when the device asks for less motion
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate((f) => { const box = document.createElement("div"); box.id = "calm"; box.appendChild(Figures.build(f)); document.getElementById("app").appendChild(box); }, fig);
  const calm = page.locator("#calm .fig-step");
  await expect(calm).toHaveText("1/2 Au départ");
  await expect(calm).toHaveText("2/2 Il avance", { timeout: 5000 });
  await expect(page.locator("#calm .fig-play-btn")).toHaveAttribute("aria-label", "Mettre l'animation en pause");
});

for (const width of [390, 1280]) {
  test(`figure zoom at ${width} px: a tap shows the figure full screen, ✕ / Escape / a tap close it`, async ({ browser }) => {
    const R = H.makeReporter(); const ok = R.ok;
    const ctx = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 800 } });
    const page = await ctx.newPage(); R.watch(page, "zoom " + width);
    await page.goto(H.BASE);
    await H.newPlayer(page, "Euclide");
    await H.gotoPack(page, PACK);
    await H.openLesson(page, 0);
    const small = page.locator(".lesson-figs svg.fig-svg").first();
    const smallBox = await small.boundingBox();

    await small.click();
    const layer = page.locator(".fig-zoom");
    await expect(layer).toBeVisible();
    ok(await layer.getAttribute("role") === "dialog" && await layer.getAttribute("aria-modal") === "true", "zoom is a modal dialog");
    const bigBox = await layer.locator("svg.fig-svg-big").boundingBox();
    // longest side: a lesson figure already takes the card width, and a wide one turns a quarter on a portrait phone
    const long = (b) => Math.max(b.width, b.height);
    ok(long(bigBox) > long(smallBox) * 1.3, `figure is bigger: ${Math.round(long(smallBox))} → ${Math.round(long(bigBox))} px`);
    ok(bigBox.width <= width && bigBox.y + bigBox.height <= (width === 390 ? 844 : 800), "zoomed figure fits the screen");
    ok(await layer.locator(".fig-zoom-caption").innerText() === "Le segment [AB]", "caption repeated");
    ok(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains("fig-zoom-close")), "focus on ✕");
    await H.shot(page, "fig-zoom-" + width);
    ok(await H.hscroll(page) <= 0, "no horizontal scroll with the zoom open");

    await page.keyboard.press("Escape");
    await expect(layer).toHaveCount(0);
    ok(await page.locator(".screen.lesson").isVisible(), "Escape closes the zoom, the lesson stays");

    await page.locator(".lesson-figs .fig-zoom-btn").first().click();
    await expect(layer).toBeVisible();
    await page.locator(".fig-zoom-close").click();
    await expect(layer).toHaveCount(0);
    ok(await page.evaluate(() => document.activeElement && document.activeElement.classList.contains("fig-zoom-btn")), "focus back on 🔍");

    await H.tap(page, ".screen.lesson [data-act=go]");
    await expect(page.locator(".screen.play")).toBeVisible();
    await page.locator(".ex-head svg.fig-svg").click();
    await expect(layer).toBeVisible();
    await layer.click({ position: { x: 20, y: 200 } });
    await expect(layer).toHaveCount(0);
    ok(await page.locator(".screen.play").isVisible(), "a tap closes the zoom during an exercise");
    await ctx.close();
  });
}
