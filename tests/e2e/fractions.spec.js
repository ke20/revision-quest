// Fractions: fraction(a/b) drawn on two lines in a lesson example, and a fill whose blank is a fraction to complete
// (one box per part, Enter goes to the next empty box, two tries, the answer shown as a fraction).
"use strict";
const { test, expect } = require("@playwright/test");
const H = require("./helpers");

const BOTH = { type: "fill", prompt: "Write the fraction.", sentence: "Three quarters = fraction(___/___)",
  answers: ["fraction(3/4)", "fraction(6/8)"], explanation: "Three parts out of four: fraction(3/4)." };
const NUM = { type: "fill", prompt: "Write the numerator.", sentence: "73 hundredths = fraction(___/100)",
  answers: ["fraction(73/100)"], explanation: "fraction(73/100)" };
const EXAMPLE = "fraction(3/4) of the cake (les trois quarts du gâteau), not 20/100";

async function openPack(page, exercises) {
  await H.withTestPacks(page, { body: (p, src) => H.editPack(src, (pack) => {
    pack.worlds[0].lesson.examples = [EXAMPLE].concat(pack.worlds[0].lesson.examples || []);
    pack.worlds[0].exercises.unshift(...exercises);
  }) });
  await page.goto(H.BASE);
  await H.newPlayer(page, "Fraction");
  await H.gotoPack(page, H.SAMPLE);
}

/** Boxes of the numerator and denominator of the first fraction under sel, and their text. */
const layout = (page, sel) => page.locator(sel).first().evaluate((f) => {
  const box = (e) => { const r = e.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height }; };
  return { num: box(f.querySelector(".frac-num")), den: box(f.querySelector(".frac-den")), sep: box(f.querySelector(".frac-sep")), text: f.textContent };
});

test("fraction(a/b) in a lesson example: numerator over denominator, the bare 20/100 left as written", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "example");
  await page.setViewportSize({ width: 390, height: 844 });
  await openPack(page, []);
  await H.openLesson(page, 0);
  const example = page.locator(".example").first();
  await expect(example.locator(".frac")).toHaveCount(1);
  await H.settle(page); // the lesson card zooms in: measure once it is in place
  const f = await layout(page, ".example .frac");
  ok(f.num.bottom <= f.den.top + 1, "numerator above denominator: " + JSON.stringify(f));
  ok(Math.abs((f.num.left + f.num.right) / 2 - (f.den.left + f.den.right) / 2) < 2, "both centred on the same line");
  ok(f.sep.width <= 1.5 && f.sep.height <= 1.5, "the / is hidden on screen: " + JSON.stringify(f.sep));
  ok(f.text === "3/4", "the / stays in the text (screen readers, copy): " + f.text);
  ok((await example.innerText()).includes("20/100"), "a bare 20/100 is not changed");
  ok(await example.locator(".tr-fr").count() === 1, "the French gloss is still small and grey");
  ok(await H.hscroll(page) <= 0, "no horizontal scroll on a phone");
  R.done();
});

test("fill: a fraction to complete, Enter between the boxes, a wrong answer then the right one", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "fill-frac");
  await openPack(page, [BOTH]);
  await H.startWorld(page, 0);
  const num = page.locator(".frac-fill .frac-num input.fill-input"), den = page.locator(".frac-fill .frac-den input.fill-input");
  const check = page.locator("[data-act=check]");
  await expect(num).toBeVisible();
  ok(await num.getAttribute("aria-label") === "Numerator (numérateur)" && await den.getAttribute("aria-label") === "Denominator (dénominateur)", "explicit labels");
  ok(await num.getAttribute("inputmode") === "numeric", "number keyboard on phones");
  const f = await layout(page, ".frac-fill");
  ok(f.num.bottom <= f.den.top + 1, "the boxes are stacked: " + JSON.stringify(f));
  await expect(num).toBeFocused();
  await expect(check).toBeDisabled();

  await num.fill("3");
  await expect(check).toBeDisabled(); // the denominator is still empty
  await num.press("Enter");
  await expect(den).toBeFocused();
  await den.fill("5");
  await expect(check).toBeEnabled();
  await den.press("Enter"); // everything filled: Enter checks
  await expect(page.locator(".checkbar.retry")).toBeVisible();
  ok(await num.evaluate((e) => e.classList.contains("wrong")) && await den.evaluate((e) => e.classList.contains("wrong")), "both boxes marked wrong");

  await den.fill("4");
  await H.tap(page, "[data-act=check]");
  await expect(page.locator(".checkbar.ok")).toBeVisible();
  ok(await num.isDisabled() && await den.isDisabled(), "locked after the answer");
  R.done();
});

test("fill: the numerator to find, two wrong answers show the right one as a fraction", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "fill-frac-ko");
  await openPack(page, [NUM]);
  await H.startWorld(page, 0);
  const num = page.locator(".frac-fill .frac-num input");
  await expect(num).toBeVisible();
  ok(await page.locator(".frac-fill .frac-den input").count() === 0, "the denominator is written, not a box");
  ok((await page.locator(".frac-fill .frac-den").innerText()).trim() === "100", "known denominator shown");
  await num.fill("70");
  await num.press("Enter");
  await expect(page.locator(".checkbar.retry")).toBeVisible();
  await num.fill("37");
  await num.press("Enter");
  await expect(page.locator(".checkbar.ko")).toBeVisible();
  const reveal = page.locator(".reveal.ko .reveal-text .frac");
  await expect(reveal).toBeVisible();
  ok(await reveal.textContent() === "73/100", "the right answer drawn as a fraction");
  ok(await page.locator(".checkbar .fb-answer .frac").textContent() === "73/100", "and drawn as a fraction in the check bar");
  R.done();
});

const QFRAC = { type: "question", prompt: "Write 73 hundredths as a fraction.", answers: ["fraction(73/100)"], explanation: "fraction(73/100)" };
const QMIX = { type: "question", prompt: "How much juice is left?", answers: ["fraction(3/4) de litre"], explanation: "fraction(3/4) de litre" };

test("question: answers all fraction(a/b) → two stacked boxes; right, then wrong with the answer shown as a fraction", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "question-frac");
  await openPack(page, [QFRAC, QFRAC]);
  await H.startWorld(page, 0);
  const num = page.locator(".question-frac .frac-num input"), den = page.locator(".question-frac .frac-den input");
  const check = page.locator("[data-act=check]");
  await expect(num).toBeVisible();
  ok(await page.locator(".question-input").count() === 0, "no text box");
  ok(await num.getAttribute("inputmode") === "numeric", "number keyboard");
  const f = await layout(page, ".question-frac .frac");
  ok(f.num.bottom <= f.den.top + 1, "stacked boxes: " + JSON.stringify(f));
  await expect(num).toBeFocused();
  await num.fill("73");
  await expect(check).toBeDisabled();
  await num.press("Enter");
  await expect(den).toBeFocused();
  await den.fill("100");
  await den.press("Enter");
  await expect(page.locator(".checkbar.ok")).toBeVisible();

  await H.tap(page, "[data-act=check]"); // next
  await expect(num).toBeEnabled();
  await num.fill("37");
  await den.fill("100");
  await H.tap(page, "[data-act=check]");
  await expect(page.locator(".checkbar.ko")).toBeVisible();
  ok(await page.locator(".reveal.ko .reveal-text .frac").textContent() === "73/100", "the right answer drawn as a fraction");
  R.done();
});

test("question: mixed answer in the text box, the typed 3/4 drawn as a fraction under it", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "question-mix");
  await openPack(page, [QMIX]);
  await H.startWorld(page, 0);
  const input = page.locator(".question-input");
  await expect(input).toBeVisible();
  const preview = page.locator(".question-preview");
  await input.fill("trois quarts");
  await expect(preview).toBeHidden();
  await input.fill("3/4 de litre");
  await expect(preview.locator(".frac")).toBeVisible();
  ok(await preview.getAttribute("aria-hidden") === "true", "a visual help only");
  ok((await preview.textContent()) === "3/4 de litre", "the typed text, its fraction stacked");
  await input.press("Enter");
  await expect(page.locator(".checkbar.ok")).toBeVisible();
  R.done();
});

const MULTI = { type: "fill", prompt: "Same denominator, then add.", sentence: "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)",
  answers: ["3", "2", "5"], explanation: "fraction(3/12) + fraction(2/12) = fraction(5/12)" };

test("fill with several blanks: a wrong box marked red, the right ones kept green, right at the 2nd try", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "fill-multi");
  await openPack(page, [MULTI]);
  await H.startWorld(page, 0);
  const boxes = page.locator(".fill-multi input.fill-input");
  await expect(boxes).toHaveCount(3);
  await expect(boxes.nth(0)).toBeFocused();
  ok(await page.locator(".fill-multi .frac").count() === 5, "every fraction drawn, 3 of them with a box");
  await boxes.nth(0).fill("3");
  await boxes.nth(0).press("Enter");
  await expect(boxes.nth(1)).toBeFocused();
  await boxes.nth(1).fill("4");
  await boxes.nth(1).press("Enter");
  await boxes.nth(2).fill("5");
  await boxes.nth(2).press("Enter");
  await expect(page.locator(".checkbar.retry")).toBeVisible();
  const cls = async (k) => boxes.nth(k).getAttribute("class");
  ok(/correct/.test(await cls(0)) && /wrong/.test(await cls(1)) && /correct/.test(await cls(2)), "box 2 red, boxes 1 and 3 green");
  await expect(boxes.nth(1)).toBeFocused();
  ok(await boxes.nth(0).inputValue() === "3" && await boxes.nth(2).inputValue() === "5", "the right boxes stay filled");
  await boxes.nth(1).fill("2");
  await boxes.nth(1).press("Enter");
  await expect(page.locator(".checkbar.ok")).toBeVisible();
  R.done();
});

test("fill with several blanks: two wrong tries show the whole sentence completed, fractions drawn", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "fill-multi-ko");
  await openPack(page, [MULTI]);
  await H.startWorld(page, 0);
  const boxes = page.locator(".fill-multi input.fill-input");
  for (let k = 0; k < 3; k++) await boxes.nth(k).fill("1");
  await H.tap(page, "[data-act=check]");
  await expect(page.locator(".checkbar.retry")).toBeVisible();
  await boxes.nth(0).fill("3");
  await H.tap(page, "[data-act=check]");
  await expect(page.locator(".checkbar.ko")).toBeVisible();
  const reveal = page.locator(".reveal.ko .reveal-text");
  ok(await reveal.locator(".frac").count() === 5, "the completed sentence, its 5 fractions drawn");
  ok((await reveal.textContent()).replace(/\s+/g, " ") === "1/4 + 1/6 = 3/12 + 2/12 = 5/12", "with the right answers: " + await reveal.textContent());
  ok(await page.locator(".checkbar .fb-answer .frac").count() === 5, "the correction bar draws them too");
  R.done();
});

test("mcq with several answers and fraction options: the given answer sent as plain a/b, the right ones drawn", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "mcq-multi");
  const MULTI_MCQ = { id: "9c2d7f9a-3b1e-4c5d-8e6f-1a2b3c4d5e6f", type: "mcq", prompt: "Which fractions equal one half?",
    options: ["fraction(1/2)", "fraction(2/4)", "fraction(1/3)", "fraction(3/4)"], answer: [0, 1], explanation: "fraction(2/4) = fraction(1/2)" };
  await openPack(page, [MULTI_MCQ]);
  await H.startWorld(page, 0);
  await page.evaluate(() => { window.__mistakes = []; Sync.recordMistake = function () { window.__mistakes.push([].slice.call(arguments)); }; });
  await page.locator('.option[data-i="0"]').click();
  await page.locator('.option[data-i="2"]').click();
  await H.tap(page, "[data-act=check]");
  await expect(page.locator(".checkbar.ko")).toBeVisible();
  const given = await page.evaluate(() => window.__mistakes.map((m) => m[3]));
  ok(JSON.stringify(given) === JSON.stringify(["1/2 · 1/3"]), "given in plain text: " + JSON.stringify(given));
  ok(await page.locator(".checkbar .fb-answer .frac").count() === 2, "the right answers drawn as fractions");
  R.done();
});

test("order with fraction words: chips and the right order drawn as fractions, the given answer sent as plain a/b", async ({ page }) => {
  const R = H.makeReporter(); const ok = R.ok;
  R.watch(page, "order-frac");
  const ORDER = { id: "frac-order", type: "order", prompt: "Put the equality in order.", words: ["fraction(1/2)", "=", "fraction(2/4)"],
    explanation: "fraction(1/2) = fraction(2/4)" };
  await openPack(page, [ORDER]);
  await H.startWorld(page, 0);
  await page.evaluate(() => { window.__mistakes = []; Sync.recordMistake = function () { window.__mistakes.push([].slice.call(arguments)); }; });
  ok(await page.locator(".chip.word .frac").count() === 2, "the fraction chips drawn as fractions");
  for (const w of ["2/4", "=", "1/2"]) await page.locator(".chip.word", { hasText: w }).first().click();
  await H.tap(page, "[data-act=check]");
  await expect(page.locator(".checkbar.ko")).toBeVisible();
  ok(await page.locator(".reveal.ko .reveal-text .frac").count() === 2, "the right order drawn with fractions");
  ok(!(await page.locator(".reveal.ko .reveal-text").textContent()).includes("fraction("), "no raw fraction( in the reveal");
  const given = await page.evaluate(() => window.__mistakes.map((m) => m[3]));
  ok(JSON.stringify(given) === JSON.stringify(["2/4 = 1/2"]), "given in plain text: " + JSON.stringify(given));
  R.done();
});
