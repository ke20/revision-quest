// Unit tests for js/exercises/figures.js (pure layout of geometry figures) and the figure checks of tools/validate-pack.js.
// The SVG itself (build) is covered by the e2e specs; the map layer of build() also here, with a tiny fake DOM.
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { load } = require("./helpers/env");
const { validateFigure, validateTable } = require("../../tools/validate-pack");
const Rules = require("../../js/core/pack-rules.js");

const FIGURE_SCRIPTS = ["js/exercises/world-map.js", "js/exercises/figures.js"];
const F = load({ scripts: FIGURE_SCRIPTS }).window.Figures;
// Course diagrams are neat by default (player setting "figureStyle": "classic"); the sketch tests switch with
// withStyle("sketch", …).
/** @param {string} style @param {() => unknown} f */
function withStyle(style, f) { F.setStyle(style); try { return f(); } finally { F.setStyle("classic"); } }
const j = (x) => JSON.parse(JSON.stringify(x)); // objects from the vm realm → plain objects

function check(fig) {
  const errors = [], warnings = [];
  validateFigure(fig, "ex", (m) => errors.push(m), (m) => warnings.push(m));
  return { errors, warnings };
}

const BASE = { w: 10, h: 6, alt: "Un segment", points: { A: [1, 3], B: [9, 3, "se"] }, draw: [{ segment: ["A", "B"], label: "8 cm" }] };

test("layout: a segment, its label above, the 2 points (× = 2 strokes) and their names", () => {
  const L = j(F.layout(BASE));
  assert.deepStrictEqual([L.w, L.h, L.alt], [10, 6, "Un segment"]);
  assert.deepStrictEqual(L.shapes[0], { kind: "line", x1: 1, y1: 3, x2: 9, y2: 3, cls: "fig-stroke" });
  const texts = L.shapes.filter((s) => s.kind === "text");
  assert.deepStrictEqual(texts.map((t) => t.text), ["8 cm", "A", "B"]);
  assert.ok(texts[0].y < 3, "segment label above the segment");
  assert.strictEqual(texts[2].anchor, "start", "B is labelled bottom right (se)");
  assert.ok(texts[2].y > 3);
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-point").length, 4);
});

test("clip: a line goes from border to border, a ray starts at its origin", () => {
  assert.deepStrictEqual(j(F.clip([2, 3], [4, 3], 10, 6, -Infinity)), [[0, 3], [10, 3]]);
  assert.deepStrictEqual(j(F.clip([2, 3], [4, 3], 10, 6, 0)), [[2, 3], [10, 3]]);
  assert.deepStrictEqual(j(F.clip([0, 0], [1, 1], 10, 6, -Infinity)), [[0, 0], [6, 6]]);
  assert.deepStrictEqual(j(F.clip([5, 0], [5, 1], 10, 6, -Infinity)), [[5, 0], [5, 6]], "vertical line");
  assert.strictEqual(F.clip([9, 7], [11, 5], 10, 6, -Infinity), null, "a line touching only a corner draws nothing");
  const L = j(F.layout({ w: 10, h: 6, points: { A: [2, 3], B: [4, 3] }, draw: [{ line: ["A", "B"], label: "(d)" }, { ray: ["B", "A"] }] }));
  assert.deepStrictEqual(L.shapes.slice(0, 2).map((s) => [s.x1, s.y1, s.x2, s.y2]), [[0, 3, 10, 3], [4, 3, 0, 3]]);
  assert.ok(L.shapes.some((s) => s.kind === "text" && s.text === "(d)" && s.cls.includes("fig-name")));
});

test("layout: right angle square, angle arc and equal-length ticks", () => {
  const L = j(F.layout({ w: 8, h: 8, points: { A: [4, 1], T: [4, 4], C: [7, 4], M: [2, 4] },
    draw: [{ rightAngle: ["A", "T", "C"] }, { angle: ["A", "T", "C"] }, { ticks: ["T", "C"], n: 2 }, { ticks: ["M", "T"], n: 5 }] }));
  const sq = L.shapes.find((s) => s.kind === "poly");
  assert.deepStrictEqual(sq.points, [[4, 3.58], [4.42, 3.58], [4.42, 4]], "square in the corner between TA and TC");
  assert.ok(/^M4 3\.4 A0\.6 0\.6 0 0 1 4\.6 4$/.test(L.shapes.find((s) => s.kind === "path").d));
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-tick").length, 5, "2 ticks + n clamped to 3");
});

test("layout: bad data never throws, unknown points / items are skipped, sizes are clamped", () => {
  for (const bad of [null, undefined, 42, "x", [], { points: 3 }, { points: { A: "x" }, draw: "y" }]) {
    assert.doesNotThrow(() => F.layout(bad));
  }
  const L = j(F.layout({ w: 999, h: -5, points: { A: [1, 1], B: [1, 1], C: [NaN, 2], D: [50, 50], LONGNAME: [1, 2] },
    draw: [{ segment: ["A", "Z"] }, { segment: ["A", "B"] }, { foo: ["A", "D"] }, { line: ["A"] }, { segment: ["A", "D"], hl: true }] }));
  assert.deepStrictEqual([L.w, L.h], [24, 1]);
  assert.deepStrictEqual(L.shapes.filter((s) => s.cls && s.cls.startsWith("fig-stroke")).map((s) => s.cls), ["fig-stroke fig-hl"], "only A–D is drawn (D clamped into the box)");
  assert.ok(!L.shapes.some((s) => s.text === "C" || s.text === "LONGNAME"));
});

test("layout: hidden points are not drawn; names and captions stay plain text (no markup interpreted)", () => {
  const L = j(F.layout({ w: 6, h: 4, caption: "<b>x</b>", points: { A: [1, 1, "hidden"], "<i>": [2, 2], B: [5, 3] }, draw: [{ segment: ["A", "B"], label: "<script>" }] }));
  assert.ok(!L.shapes.some((s) => s.text === "A"));
  assert.strictEqual(L.caption, "<b>x</b>", "kept as text: build() uses textContent");
  assert.ok(L.shapes.some((s) => s.text === "<script>"));
  assert.ok(L.shapes.some((s) => s.text === "<i>"), "a point name is plain text too");
});

test("validateFigure: a correct figure passes; missing alt is only a tip", () => {
  assert.deepStrictEqual(check(BASE), { errors: [], warnings: [] });
  const r = check({ ...BASE, alt: undefined });
  assert.deepStrictEqual(r.errors, []);
  assert.strictEqual(r.warnings.length, 1);
});

test("validateFigure: reports bad sizes, points, items and options", () => {
  const errs = (fig) => check(fig).errors.join(" | ");
  assert.match(errs({ ...BASE, w: 0 }), /w et h/);
  assert.match(errs({ ...BASE, points: { A: [1, 3], B: [11, 3] } }), /hors de la figure/);
  assert.match(errs({ ...BASE, points: { A: [1, 3], B: [9, 3, "up"] } }), /position "up" inconnue/);
  assert.match(errs({ ...BASE, points: { "1A": [1, 3], B: [9, 3] }, draw: [] }), /nom invalide/);
  assert.match(errs({ ...BASE, draw: [{ segment: ["A", "C"] }] }), /point "C" absent/);
  assert.match(errs({ ...BASE, draw: [{ segment: ["A", "B"], line: ["A", "B"] }] }), /un seul tracé/);
  assert.match(errs({ ...BASE, draw: [{ rightAngle: ["A", "B"] }] }), /rightAngle attend 3/);
  assert.match(errs({ ...BASE, draw: [{ segment: ["A", "A"] }] }), /points identiques/);
  assert.match(errs({ ...BASE, points: { A: [1, 3], B: [1, 3] } }), /même endroit/);
  assert.match(errs({ ...BASE, draw: [{ segment: ["A", "B"], n: 2 }] }), /seulement pour ticks/);
  assert.match(errs({ ...BASE, draw: [{ segment: ["A", "B"], labelAt: "start" }] }), /seulement pour line et ray/);
  assert.match(errs({ ...BASE, draw: [{ segment: ["A", "B"], color: "red" }] }), /champ "color" inconnu/);
  assert.match(errs({ ...BASE, svg: "<svg/>" }), /champ "svg" inconnu/);
});

test("128 points at most: the validator reports more, layout skips the extra ones (a map needs about 90)", () => {
  const pts = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => ["P" + i, [i % 10, Math.floor(i / 10), "hidden"]]));
  const fig = (n) => ({ w: 10, h: 13, alt: "Points", points: pts(n), draw: [{ segment: ["P0", "P127"] }] });
  assert.deepStrictEqual(check(fig(128)).errors, []);
  assert.match(check(fig(129)).errors.join(" | "), /128 points maximum/);
  const L = j(F.layout({ ...fig(129), draw: [{ segment: ["P0", "P127"] }, { segment: ["P0", "P128"] }] }));
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-stroke").length, 1, "the 129th point is skipped, so is its segment");
});

/* ---------- circle and dashed strokes ---------- */

test("layout: a circle of centre O through A, dashed strokes for segments, lines, rays and circles only", () => {
  const L = j(F.layout({ w: 10, h: 8, points: { O: [5, 4], A: [8, 4], B: [5, 1, "hidden"] }, draw: [
    { circle: ["O", "A"] }, { circle: ["O", "B"], dashed: true, hl: true }, { segment: ["O", "A"], dashed: true },
    { ray: ["O", "B"], dashed: "yes" }, { rightAngle: ["A", "O", "B"], dashed: true }, { circle: ["O", "O"] }] }));
  const circles = L.shapes.filter((s) => s.kind === "circle");
  assert.deepStrictEqual(circles, [
    { kind: "circle", cx: 5, cy: 4, r: 3, cls: "fig-stroke fig-circle" },
    { kind: "circle", cx: 5, cy: 4, r: 3, cls: "fig-stroke fig-circle fig-hl fig-dashed" }], "a circle of radius 0 is skipped");
  const lines = L.shapes.filter((s) => s.kind === "line" && s.cls.startsWith("fig-stroke"));
  assert.deepStrictEqual(lines.map((s) => s.cls), ["fig-stroke fig-dashed", "fig-stroke"], "dashed must be true");
  assert.ok(!JSON.stringify(L).includes("fig-mark fig-dashed"), "no dashed right angle");
});

test("validateFigure: circle inside the figure, dashed on segment / line / ray / circle, no label on a circle", () => {
  const fig = (draw, points = { O: [5, 3], A: [7, 3] }) => ({ w: 10, h: 6, alt: "x", points, draw });
  assert.deepStrictEqual(check(fig([{ circle: ["O", "A"], dashed: true }, { segment: ["O", "A"], dashed: false }])), { errors: [], warnings: [] });
  assert.match(check(fig([{ circle: ["O", "A"] }], { O: [5, 3], A: [9, 3] })).errors.join(), /sort de la figure/);
  assert.match(check(fig([{ circle: ["O"] }])).errors.join(), /circle attend 2/);
  assert.match(check(fig([{ rightAngle: ["A", "O", "A"], dashed: true }])).errors.join(), /dashed .* seulement pour segment, line, ray, circle et arrow/);
  assert.match(check(fig([{ segment: ["O", "A"], dashed: "yes" }])).errors.join(), /dashed/);
  assert.match(check(fig([{ circle: ["O", "A"], label: "C" }])).warnings.join(), /label ignoré pour circle/);
});

/* ---------- arrow and note (cross-sections in sciences) ---------- */

test("layout arrow: shaft from A stops before the filled head at B; label above; dashed and hl", () => {
  const L = j(F.layout({ w: 10, h: 4, points: { A: [1, 2, "hidden"], B: [9, 2, "hidden"] },
    draw: [{ arrow: ["A", "B"], label: "divergence", dashed: true, hl: true }] }));
  const shaft = L.shapes.find((s) => s.kind === "line");
  assert.deepStrictEqual(shaft, { kind: "line", x1: 1, y1: 2, x2: 8.62, y2: 2, cls: "fig-stroke fig-hl fig-dashed" });
  const head = L.shapes.find((s) => s.kind === "poly");
  assert.deepStrictEqual(head, { kind: "poly", points: [[8.62, 1.78], [9, 2], [8.62, 2.22]], cls: "fig-arrow fig-hl" });
  const lab = L.shapes.find((s) => s.kind === "text");
  assert.strictEqual(lab.text, "divergence");
  assert.ok(lab.y < 2, "label above the arrow");
});

test("layout note: the word centred on its point, no cross for a hidden point; bad notes skipped", () => {
  const L = j(F.layout({ w: 10, h: 4, points: { L: [5, 1, "hidden"], M: [5, 3, "hidden"] },
    draw: [{ note: ["L"], label: "Lithosphère océanique", hl: true }, { note: ["L", "M"], label: "x" }, { note: ["Z"], label: "y" }] }));
  assert.deepStrictEqual(L.shapes, [{ kind: "text", x: 5, y: 1.2, text: "Lithosphère océanique", anchor: "middle", cls: "fig-label fig-name" }]);
});

test("validateFigure arrow and note: correct items pass; note needs one point and a word of 24 characters max", () => {
  const fig = (draw) => ({ w: 10, h: 6, alt: "x", points: { A: [1, 3, "hidden"], B: [9, 3, "hidden"] }, draw });
  assert.deepStrictEqual(check(fig([{ arrow: ["A", "B"], label: "convergence", dashed: true, hl: true },
    { note: ["A"], label: "Asthénosphère" }])), { errors: [], warnings: [] });
  assert.match(check(fig([{ note: ["A", "B"], label: "x" }])).errors.join(), /note attend 1/);
  assert.match(check(fig([{ note: ["A"] }])).errors.join(), /note attend un label/);
  assert.match(check(fig([{ note: ["A"], label: "x".repeat(25) }])).errors.join(), /24 caractères max/);
  assert.match(check(fig([{ arrow: ["A", "B"], label: "x".repeat(17) }])).errors.join(), /16 caractères max/);
  assert.match(check(fig([{ arrow: ["A", "A"] }])).errors.join(), /points identiques/);
});

test("layout area: a filled polygon drawn before every stroke; unknown colour → grey; too few points skipped", () => {
  const L = j(F.layout({ w: 10, h: 6, points: { A: [0, 0, "hidden"], B: [10, 0, "hidden"], C: [10, 3, "hidden"], D: [0, 3, "hidden"] },
    draw: [{ segment: ["A", "B"] }, { area: ["A", "B", "C", "D"], fill: "blue" }, { area: ["A", "B", "C"], fill: "pink" },
      { area: ["A", "B"], fill: "red" }] }));
  assert.deepStrictEqual(L.shapes.slice(0, 2), [
    { kind: "poly", points: [[0, 0], [10, 0], [10, 3], [0, 3]], cls: "fig-area fig-fill-blue" },
    { kind: "poly", points: [[0, 0], [10, 0], [10, 3]], cls: "fig-area fig-fill-grey" }]);
  assert.strictEqual(L.shapes[2].kind, "line", "strokes after the areas");
  assert.strictEqual(L.shapes.filter((s) => s.cls.includes("fig-area")).length, 2);
});

test("validateFigure area: 3 to 20 points and a fill of the palette; fill only on an area", () => {
  const fig = (draw) => ({ w: 10, h: 6, alt: "x", points: { A: [0, 0], B: [10, 0], C: [10, 3] }, draw });
  assert.deepStrictEqual(check(fig([{ area: ["A", "B", "C"], fill: "sand" }])), { errors: [], warnings: [] });
  assert.match(check(fig([{ area: ["A", "B"], fill: "sand" }])).errors.join(), /area attend 3 à 20/);
  assert.match(check(fig([{ area: ["A", "B", "C"] }])).errors.join(), /area attend fill/);
  assert.match(check(fig([{ area: ["A", "B", "C"], fill: "pink" }])).errors.join(), /area attend fill/);
  assert.match(check(fig([{ segment: ["A", "B"], fill: "blue" }])).errors.join(), /fill seulement pour area/);
  assert.match(check(fig([{ area: ["A", "B", "C"], fill: "blue", label: "x" }])).warnings.join(), /ignorés pour area/);
});

test("layout legend: checked lines { key, value, label }; bad lines skipped, 8 at most", () => {
  const L = j(F.layout({ w: 4, h: 4, points: { A: [1, 1] }, draw: [], legend: [
    { fill: "red", label: "chambre magmatique" }, { arrow: "dashed", label: "remontée du magma" },
    { symbol: "✱", label: "foyer de séisme" }, { line: "hl", label: "base de la lithosphère" },
    { fill: "pink", label: "x" }, { line: "bold", label: "x" }, { symbol: "abc", label: "x" }, { arrow: "plain" },
    { fill: "red", line: "hl", label: "x" }, "x"] }));
  assert.deepStrictEqual(L.legend, [
    { key: "fill", value: "red", label: "chambre magmatique" }, { key: "arrow", value: "dashed", label: "remontée du magma" },
    { key: "symbol", value: "✱", label: "foyer de séisme" }, { key: "line", value: "hl", label: "base de la lithosphère" }]);
  assert.deepStrictEqual(j(F.layout({ w: 4, h: 4, points: {}, draw: [] })).legend, []);
});

test("validateFigure legend: 1 to 8 lines, one key each, known colours and styles, short labels", () => {
  const fig = (legend) => ({ w: 4, h: 4, alt: "x", points: { A: [1, 1] }, draw: [], legend });
  assert.deepStrictEqual(check(fig([{ fill: "red", label: "magma" }, { arrow: "hl", label: "mouvement" },
    { line: "dashed", label: "faille" }, { symbol: "✱", label: "séisme" }])), { errors: [], warnings: [] });
  assert.match(check(fig([])).errors.join(), /1 à 8 lignes/);
  assert.match(check(fig([{ fill: "pink", label: "x" }])).errors.join(), /fill parmi/);
  assert.match(check(fig([{ arrow: "bold", label: "x" }])).errors.join(), /arrow parmi/);
  assert.match(check(fig([{ symbol: "abc", label: "x" }])).errors.join(), /symbol = 1 ou 2/);
  assert.match(check(fig([{ fill: "red", line: "hl", label: "x" }])).errors.join(), /une seule clé/);
  assert.match(check(fig([{ fill: "red" }])).errors.join(), /label/);
  assert.match(check(fig([{ fill: "red", label: "x", color: 1 }])).errors.join(), /"color" inconnu/);
});

test("layout: rounded boxes, discs (lit or not), rays of light and pills", () => {
  const L = j(F.layout({ w: 14, h: 5, points: { a: [1, 1], b: [4, 1], c: [4, 4], d: [1, 4], l: [4, 2.5], l2: [4.3, 2.5], m: [10, 2.5], m2: [10.3, 2.5],
    n: [2.5, 0.5, "hidden"], k: [7, 4.5, "hidden"] },
  draw: [{ area: ["a", "b", "c", "d"], fill: "dark", round: true }, { circle: ["l", "l2"], fill: "red", light: true }, { circle: ["m", "m2"], fill: "grey" },
    { arrow: ["l", "m"], light: true }, { segment: ["a", "b"], light: true }, { note: ["n"], label: "Émetteur", pill: true }, { note: ["k"], label: "2", pill: true }] }));
  const box = L.shapes.find((s) => s.cls.includes("fig-round"));
  assert.strictEqual(box.cls, "fig-area fig-round fig-fill-dark");
  assert.strictEqual((box.d.match(/Q/g) || []).length, 4, "4 rounded corners");
  assert.deepStrictEqual(L.shapes.filter((s) => s.kind === "circle" && !s.cls.startsWith("fig-stroke")).map((s) => s.cls).slice(0, 3),
    ["fig-light-halo", "fig-disc fig-fill-red fig-lit", "fig-disc fig-fill-grey"], "a lit disc has a halo");
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-light-glow").length, 2, "a glow under each ray");
  assert.ok(L.shapes.some((s) => s.cls === "fig-stroke fig-light") && L.shapes.some((s) => s.cls === "fig-arrow fig-light"));
  const pills = L.shapes.filter((s) => s.cls === "fig-pill");
  assert.strictEqual(pills.length, 2);
  assert.deepStrictEqual(L.shapes.filter((s) => s.cls === "fig-pill-text").map((t) => t.text), ["Émetteur", "2"]);
  const width = (d) => { const xs = d.match(/[MH](-?[\d.]+)/g).map((t) => +t.slice(1)); return Math.max(...xs) - Math.min(...xs); };
  assert.ok(width(pills[0].d) > 1.5 && width(pills[1].d) < 0.01, "a word in a long pill, one character in a circle (two half circles)");
});

test("validateFigure: round, light, pill and fill only where they mean something", () => {
  const one = (it, pts) => check({ w: 10, h: 6, alt: "x", points: pts || { A: [1, 1], B: [5, 1], C: [5, 4] }, draw: [it] });
  assert.deepStrictEqual(one({ area: ["A", "B", "C"], fill: "yellow", round: true }).errors, []);
  assert.deepStrictEqual(one({ circle: ["A", "B"], fill: "red", light: true }, { A: [5, 3], B: [5.5, 3] }).errors, []);
  assert.match(one({ segment: ["A", "B"], round: true }).errors.join(), /round: true seulement pour area/);
  assert.match(one({ note: ["A"], label: "x", light: true }).errors.join(), /light: true seulement/);
  assert.match(one({ segment: ["A", "B"], pill: true }).errors.join(), /pill: true seulement pour note/);
  assert.match(one({ circle: ["A", "B"], fill: "pink" }, { A: [5, 3], B: [5.5, 3] }).errors.join(), /fill parmi/);
  assert.match(one({ circle: ["A", "B"], light: true }, { A: [5, 3], B: [5.5, 3] }).errors.join(), /light sur un circle demande fill/);
  assert.match(one({ segment: ["A", "B"], fill: "red" }).errors.join(), /fill seulement pour area et circle/);
});

/* ---------- sketch figures (sketch: true) ---------- */

test("layout sketch: wobbly pencil lines, a coloured area as wash + hatching + outline, open arrow heads, always the same", () => withStyle("sketch", () => {
  const fig = { w: 10, h: 6, alt: "Algorigramme", sketch: true, points: { A: [1, 1], B: [5, 1], C: [5, 3], D: [1, 3], E: [3, 3], F: [3, 5] },
    draw: [{ area: ["A", "B", "C", "D"], fill: "blue" }, { arrow: ["E", "F"] }, { note: ["A"], label: "Action" }] };
  const L = j(F.layout(fig));
  assert.strictEqual(L.sketch, true);
  assert.deepStrictEqual(L.shapes.filter((s) => s.kind !== "text").map((s) => s.cls).filter((c) => !c.startsWith("fig-point")),
    ["fig-area fig-fill-blue fig-wash", "fig-hatch fig-hatch-blue", "fig-stroke fig-rough", "fig-stroke fig-rough", "fig-stroke fig-rough fig-rough-head"]);
  const hatch = L.shapes.find((s) => s.cls.startsWith("fig-hatch")).d;
  assert.ok((hatch.match(/M/g) || []).length > 8, "many pencil strokes in the area");
  const shaft = L.shapes.filter((s) => s.cls === "fig-stroke fig-rough")[1].d;
  assert.match(shaft, /^M[\d.]+ [\d.]+Q.*M[\d.]+ [\d.]+Q/, "a line: two slightly bowed strokes");
  assert.deepStrictEqual(j(F.layout(fig)), L, "the same figure is drawn the same way every time");
  const oval = j(F.layout({ ...fig, draw: [{ area: Array.from({ length: 12 }, (_, k) => k < 6 ? "ABCDEF"[k] : "ABCDEF"[k - 6]).slice(0, 6), fill: "green" }] }));
  assert.ok(oval.shapes.some((s) => s.cls === "fig-stroke fig-rough"));
  assert.strictEqual(j(F.layout({ ...fig, sketch: false })).sketch, false);
  assert.match(check({ ...fig, sketch: "yes" }).errors.join(), /sketch: true/);
  assert.deepStrictEqual(check(fig).errors, []);
}));

test("figure style: course diagrams neat by default, drawn by hand with the sketch style (sketch: true, frise, chain); never a map", () => {
  const fresh = load({ scripts: FIGURE_SCRIPTS }).window.Figures;
  const sketchy = { w: 10, h: 6, alt: "x", sketch: true, points: { A: [1, 1], B: [5, 3] }, draw: [{ segment: ["A", "B"] }] };
  const frise = { alt: "x", frise: { from: 5, to: 8, periods: [{ from: 5, to: 6, label: "mai" }] } };
  const chain = { alt: "x", chain: { blocks: [{ label: "Alimenter" }, { label: "Convertir" }] } };
  const map = { map: "world", w: 12, sketch: true, alt: "x", points: { A: [0, 0, "hidden"], B: [20, 20, "hidden"] }, draw: [{ segment: ["A", "B"] }] };
  assert.deepStrictEqual([sketchy, frise, chain].map((f) => !!fresh.layout(f).sketch), [false, false, false], "classic by default");
  fresh.setStyle("sketch");
  assert.deepStrictEqual([sketchy, frise, chain].map((f) => fresh.layout(f).sketch), [true, true, true], "the sketch style");
  assert.ok(!fresh.layout({ ...sketchy, sketch: undefined }).sketch, "a figure without sketch: true (geometry) stays neat");
  assert.ok(!fresh.layout(map).sketch, "never a map");
  fresh.setStyle("anything");
  assert.deepStrictEqual(j(fresh.layout(chain)), j(F.layout(chain)), "an unknown style: classic, the neat drawing");
  assert.match(check({ ...frise, sketch: true }).errors.join(), /sketch n'existe pas sur une frise/, "a frise or a chain follows the setting, nothing to write");
});

test("layout sketch: each item of draw keeps its strokes when another one appears, moves or is added (seed: its rank and kind)", () => withStyle("sketch", () => {
  const pts = { A: [1, 1, "hidden"], B: [4, 1, "hidden"], C: [4, 3, "hidden"], D: [1, 3, "hidden"], E: [6, 2, "hidden"], G: [8, 4, "hidden"], P: [5, 5, "hidden"], Q: [9, 5, "hidden"] };
  const fig = (E, extra) => ({ w: 10, h: 6, alt: "x", sketch: true, points: { ...pts, E: E.concat("hidden") },
    draw: [{ area: ["A", "B", "C", "D"], fill: "blue" }, { arrow: ["E", "G"] }, { segment: ["P", "Q"], hl: true }].concat(extra || []) });
  const kept = (L) => j(L.shapes.filter((s) => !/fig-rough-head|^fig-stroke fig-rough$/.test(s.cls)));
  const hidden = F.layout(fig([8, 4])), shown = F.layout(fig([6, 2])), moved = F.layout(fig([7, 1]));
  assert.ok(shown.shapes.length > hidden.shapes.length, "the arrow appears (both its points together: nothing drawn)");
  assert.deepStrictEqual(kept(shown), kept(hidden), "the area and the segment do not tremble when the arrow appears");
  assert.deepStrictEqual(kept(moved), kept(shown), "nor when it moves");
  const more = F.layout(fig([6, 2], [{ note: ["P"], label: "mot" }]));
  assert.deepStrictEqual(j(more.shapes.filter((s) => s.kind !== "text")), j(shown.shapes.filter((s) => s.kind !== "text")), "an item added at the end changes nothing before it");
}));

test("layout sketch: rounded boxes, discs, pills, circles and rays of light by hand; a lit disc keeps its colour and halo", () => withStyle("sketch", () => {
  const L = j(F.layout({ w: 14, h: 6, alt: "x", sketch: true,
    points: { a: [1, 1, "hidden"], b: [4, 1, "hidden"], c: [4, 4, "hidden"], d: [1, 4, "hidden"], O: [6, 2, "hidden"], R: [6.3, 2, "hidden"],
      L: [8, 2, "hidden"], M: [8.2, 2, "hidden"], T: [10, 1, "hidden"], K: [12, 4, "hidden"], N: [12, 5, "hidden"], U: [5, 5, "hidden"], V: [9, 5, "hidden"] },
    draw: [{ area: ["a", "b", "c", "d"], fill: "dark", round: true }, { circle: ["O", "R"], fill: "orange" }, { circle: ["L", "M"], fill: "red", light: true },
      { note: ["T"], label: "Émetteur", pill: true }, { circle: ["K", "N"], dashed: true }, { arrow: ["U", "V"], light: true }] }));
  const cls = L.shapes.filter((s) => s.kind !== "text").map((s) => s.kind + " " + s.cls);
  assert.deepStrictEqual(cls, [
    "path fig-area fig-round fig-fill-dark fig-wash", "path fig-hatch fig-hatch-dark", "path fig-stroke fig-rough",
    "circle fig-disc fig-fill-orange", "path fig-hatch fig-hatch-orange", "path fig-stroke fig-rough",
    "circle fig-light-halo", "circle fig-disc fig-fill-red fig-lit", "path fig-stroke fig-rough",
    "path fig-stroke fig-circle fig-dashed fig-rough",
    "line fig-light-glow", "path fig-stroke fig-light fig-rough",
    "path fig-pill", "path fig-stroke fig-rough", "path fig-stroke fig-rough fig-rough-head fig-light"]);
  assert.ok(L.shapes.every((s) => s.outline === undefined), "the polygons used to draw by hand are not drawn");
  const dashed = L.shapes.find((s) => s.cls.includes("fig-circle")).d;
  assert.strictEqual((dashed.match(/M/g) || []).length, 1, "a dashed circle: one stroke (two would blur the dashes)");
}));

test("layout sketch: an outline follows the sides of a layer (no loop past its corners), curves only where the points do", () => withStyle("sketch", () => {
  // a layer of a cross-section: 10 points, sharp corners, sides of very different lengths
  const layer = [[1, 2], [6, 2], [7, 1], [7.5, 1.2], [8, 1], [9, 2], [15, 2], [15, 6], [8, 6], [1, 6]];
  const points = {}; layer.forEach((p, k) => { points["p" + k] = [p[0], p[1], "hidden"]; });
  const L = j(F.layout({ w: 16, h: 8, alt: "x", sketch: true, points, draw: [{ area: Object.keys(points), fill: "sand" }] }));
  const nums = (d) => (d.match(/-?[\d.]+/g) || []).map(Number);
  const xy = nums(L.shapes.find((s) => s.cls === "fig-stroke fig-rough").d);
  const xs = xy.filter((_, k) => k % 2 === 0), ys = xy.filter((_, k) => k % 2 === 1);
  assert.ok(Math.min(...xs) > 0.85 && Math.max(...xs) < 15.15 && Math.min(...ys) > 0.85 && Math.max(...ys) < 6.15, "the outline stays on the layer");
  // a layer whose long sides turn a little at each point (the base of the lithosphere under a ridge): straight sides
  const ridge = [[0, 2], [3, 2.6], [6, 3.4], [8, 1.5], [10, 3.4], [13, 2.6], [16, 2], [16, 0], [0, 0]];
  const rp = {}; ridge.forEach((p, k) => { rp["r" + k] = [p[0], p[1], "hidden"]; });
  const R = j(F.layout({ w: 16, h: 4, alt: "x", sketch: true, points: rp, draw: [{ area: Object.keys(rp), fill: "brown" }] }));
  assert.ok(!/C/.test(R.shapes.find((s) => s.cls === "fig-stroke fig-rough").d), "long sides: no curve away from them");
  // the top of a block diagram: 4 points, corners that turn by less than 50°: still corners, no curve
  const top = j(F.layout({ w: 18, h: 4, alt: "x", sketch: true, points: { a: [0.3, 2.6], b: [14.6, 2.6], c: [17.2, 0.6], d: [2.9, 0.6] }, draw: [{ area: ["a", "b", "c", "d"], fill: "green" }] }));
  assert.ok(!/C/.test(top.shapes.find((s) => s.cls === "fig-stroke fig-rough").d), "a parallelogram: straight sides");
  // a rounded box: straight sides (Q), its corners as curves (C), nothing past the corners
  const box = j(F.layout({ w: 10, h: 6, alt: "x", sketch: true, points: { a: [1, 1], b: [5, 1], c: [5, 3], d: [1, 3] }, draw: [{ area: ["a", "b", "c", "d"], fill: "grey", round: true }] }));
  const out = box.shapes.find((s) => s.cls === "fig-stroke fig-rough").d;
  assert.ok(/C/.test(out) && /Q/.test(out), "a rounded box: curved corners, straight sides");
  const bx = nums(out), bxs = bx.filter((_, k) => k % 2 === 0), bys = bx.filter((_, k) => k % 2 === 1);
  assert.ok(Math.min(...bxs) > 0.9 && Math.max(...bxs) < 5.1 && Math.min(...bys) > 0.9 && Math.max(...bys) < 3.1, "no loop past the corners");
}));

test("layout sketch: a frise and a chain by hand: hatched heads and cells, pencil arrows, pins as they are", () => withStyle("sketch", () => {
  const C = j(F.layout(CHAIN));
  assert.strictEqual(C.sketch, true);
  const cls = C.shapes.map((s) => s.cls);
  assert.ok(cls.includes("fig-chain-head fig-wash") && cls.includes("fig-hatch fig-hatch-world"), "a head: world colour hatching");
  assert.ok(cls.includes("fig-chain-head fig-chain-ask fig-wash") && cls.includes("fig-hatch fig-hatch-ask"), "a « ? » head: pink hatching");
  assert.ok(cls.includes("fig-chain-body"), "a body keeps its light colour, outlined in pencil");
  assert.ok(cls.includes("fig-chain-arrow fig-rough") && cls.includes("fig-stroke fig-rough fig-rough-head fig-chain-tip"), "pencil arrows, open heads");
  const R = j(F.layout(FRISE));
  const rc = R.shapes.map((s) => s.cls);
  assert.ok(rc.includes("fig-band-cell fig-fill-blue fig-wash") && rc.includes("fig-hatch fig-hatch-blue"), "a period of a colour: hatched");
  assert.ok(rc.includes("fig-band-cell fig-band-a fig-wash"), "the light tone: a wash only");
  assert.ok(rc.includes("fig-band") && rc.includes("fig-stroke fig-rough"), "the band outlined in pencil");
  const pins = R.shapes.map((s, k) => [s, R.shapes[k + 1]]).filter(([s]) => s.kind === "circle" && /^fig-pin( |$)/.test(s.cls));
  assert.strictEqual(pins.length, 3);
  assert.ok(pins.every(([, next]) => next.cls !== "fig-stroke fig-rough"), "a pin keeps its colour, no pencil ring");
}));

test("build sketch: the legend of a sketched figure has hatched colours and open arrow heads", () => withStyle("sketch", () => {
  const fig = { w: 10, h: 6, alt: "x", sketch: true, points: { A: [1, 1], B: [5, 3] }, draw: [{ segment: ["A", "B"] }],
    legend: [{ fill: "red", label: "magma" }, { arrow: "plain", label: "mouvement" }] };
  const tags = (li) => li.children[0].children.map((n) => n.tag + " " + n.attrs.class);
  const sk = F.build(fig, fakeDoc()).children[1];
  assert.deepStrictEqual(tags(sk.children[0]), ["rect fig-area fig-legend-swatch fig-fill-red fig-wash", "path fig-hatch fig-hatch-red"]);
  assert.deepStrictEqual(tags(sk.children[1]), ["line fig-stroke", "path fig-stroke fig-rough fig-rough-head"]);
  F.setStyle("classic");
  const neat = F.build(fig, fakeDoc()).children[1];
  assert.deepStrictEqual(tags(neat.children[0]), ["rect fig-area fig-legend-swatch fig-fill-red"]);
  assert.deepStrictEqual(tags(neat.children[1]), ["line fig-stroke", "polyline fig-arrow"]);
}));

/* ---------- animated figures (frames) ---------- */

const ANIM = { w: 10, h: 6, alt: "Un bateau avance", points: { A: [1, 3, "hidden"], B: [3, 3, "hidden"], C: [2, 1, "hidden"] },
  draw: [{ area: ["A", "B", "C"], fill: "red" }],
  frames: [{ caption: "Au départ" }, { caption: "Il avance", points: { A: [5, 3], B: [7, 3], C: [6, 1] } }, { caption: "Il monte", points: { C: [6, 0.5], Z: [1, 1] } }] };

test("frameStates: each frame moves points from the frame before; lerpPoints glides between two states", () => {
  const st = j(F.frameStates(ANIM));
  assert.deepStrictEqual(st.map((s) => s.caption), ["Au départ", "Il avance", "Il monte"]);
  assert.deepStrictEqual(st[0].points.A, [1, 3, "hidden"], "frame 0: the figure's points");
  assert.deepStrictEqual(st[1].points.A, [5, 3, "hidden"], "a moved point keeps its position word");
  assert.deepStrictEqual([st[2].points.A, st[2].points.C], [[5, 3, "hidden"], [6, 0.5, "hidden"]], "frames add up; an unknown point is skipped");
  assert.ok(!("Z" in st[2].points));
  assert.deepStrictEqual(j(F.lerpPoints(st[0].points, st[1].points, 0.5)).A, [3, 3, "hidden"]);
  assert.deepStrictEqual(j(F.frameStates({ ...ANIM, frames: [ANIM.frames[0]] })), [], "one frame: not animated");
  assert.deepStrictEqual(j(F.frameStates({ ...ANIM, map: "world" })), [], "not on a map");
  const flat = j(F.layout({ ...ANIM, points: { A: [1, 3], B: [3, 3], C: [2, 3] } }));
  assert.ok(!flat.shapes.some((s) => s.cls && s.cls.includes("fig-area")), "a flat polygon (a door folded away) draws nothing");
});

test("validateFigure frames: a correct animation passes; reports captions, unknown points and points out of the figure", () => {
  const good = { ...ANIM, frames: ANIM.frames.slice(0, 2) };
  assert.deepStrictEqual(check(good), { errors: [], warnings: [] });
  const errs = (frames) => check({ ...ANIM, frames }).errors.join(" | ");
  assert.match(errs([{ caption: "x" }]), /2 à 20 étapes/);
  assert.match(errs([{ caption: "x" }, { points: { A: [1, 1] } }]), /caption \(ce qui se passe/);
  assert.match(errs([{ caption: "x" }, { caption: "y", points: { Z: [1, 1] } }]), /point "Z" absent/);
  assert.match(errs([{ caption: "x" }, { caption: "y", points: { A: [11, 1] } }]), /hors de la figure/);
  assert.match(errs([{ caption: "x" }, { caption: "y", points: { A: [1] } }]), /attendu \[x, y\]/);
  assert.match(errs([{ caption: "x" }, { caption: "y", speed: 2 }]), /"speed" inconnu/);
});

/* ---------- number line (axis) ---------- */

const AXIS = { w: 12, h: 3, alt: "Droite graduée", points: { A: [1, 1.5, "hidden"], B: [11, 1.5, "hidden"] },
  draw: [{ axis: ["A", "B"], from: 1100, to: 1500, step: 100, marks: [{ at: 1250 }, { at: 1400, label: "?" }] }] };

test("frNumber: groups of 3 digits with a non-breaking space, decimal comma, minus sign", () => {
  assert.deepStrictEqual([F.frNumber(1250), F.frNumber(150000000), F.frNumber(0.5), F.frNumber(-12000), F.frNumber(999)],
    ["1\u00a0250", "150\u00a0000\u00a0000", "0,5", "\u221212\u00a0000", "999"]);
});

test("layout axis: graduations every step, numbers under them, arrows above pointing at a value", () => {
  const L = j(F.layout(AXIS));
  const texts = L.shapes.filter((s) => s.kind === "text");
  assert.deepStrictEqual(texts.map((t) => t.text), ["1\u00a0100", "1\u00a0200", "1\u00a0300", "1\u00a0400", "1\u00a0500", "1\u00a0250", "?"]);
  const n1200 = texts[1], n1250 = texts[5];
  assert.strictEqual(n1200.x, 3.5);
  assert.ok(n1200.y > 1.5, "numbers under the line");
  assert.strictEqual(n1250.x, 4.75, "1 250 is halfway between 1 200 and 1 300");
  assert.ok(n1250.y < 1.5, "arrow label above the line");
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-arrow fig-hl").length, 2);
  const every2 = j(F.layout({ ...AXIS, draw: [{ ...AXIS.draw[0], every: 2, marks: [] }] }));
  assert.deepStrictEqual(every2.shapes.filter((s) => s.kind === "text").map((t) => t.text), ["1\u00a0100", "1\u00a0300", "1\u00a0500"]);
  const bad = [{ ...AXIS.draw[0], step: 0 }, { ...AXIS.draw[0], to: 1000 }, { ...AXIS.draw[0], step: 1 }, { ...AXIS.draw[0], from: "1" }];
  bad.forEach((d) => assert.deepStrictEqual(j(F.layout({ ...AXIS, draw: [d] })).shapes, [], JSON.stringify(d)));
  const outside = j(F.layout({ ...AXIS, draw: [{ ...AXIS.draw[0], marks: [{ at: 2000 }, { at: "1250" }] }] }));
  assert.strictEqual(outside.shapes.filter((s) => s.kind === "text").length, 5, "marks off the line are skipped");
});

test("validateFigure axis: correct line passes; reports bad bounds, step, marks and axis-only fields", () => {
  assert.deepStrictEqual(check(AXIS), { errors: [], warnings: [] });
  const errs = (d) => check({ ...AXIS, draw: [{ ...AXIS.draw[0], ...d }] }).errors.join(" | ");
  assert.match(errs({ to: 1100 }), /from < to/);
  assert.match(errs({ step: 30 }), /multiple de step/);
  assert.match(errs({ step: 1 }), /40 graduations/);
  assert.match(errs({ from: undefined }), /from, to et step/);
  assert.match(errs({ every: -1 }), /every/);
  assert.match(errs({ marks: [{ at: 99 }] }), /at doit être un nombre de 1100 à 1500/);
  assert.match(errs({ marks: [{ at: 1200, color: "red" }] }), /champ "color" inconnu/);
  assert.match(errs({ marks: Array(7).fill({ at: 1200 }) }), /6 flèches/);
  assert.match(check({ ...BASE, draw: [{ segment: ["A", "B"], step: 2 }] }).errors.join(), /step seulement pour axis/);
  assert.strictEqual(check({ ...AXIS, draw: [{ ...AXIS.draw[0], label: "x" }] }).warnings.length, 1);
});

/* ---------- frises (figure.frise) ---------- */

const FRISE = { alt: "Frise de mai à juillet 1789", caption: "1789", frise: { from: 5, to: 8,
  periods: [{ from: 5, to: 6, label: "mai" }, { from: 6, to: 7, label: "juin", fill: "blue" }, { from: 7, to: 8, label: "juil." }],
  events: [{ at: 5.13, date: "5 mai", text: "ouverture des États généraux" }, { at: 7.42, label: "?" }, { at: 6.63, date: "20 juin", hl: true }] } };

test("layout frise: a band, its periods with their names inside, numbered pins above, the events listed under", () => {
  const L = j(F.layout(FRISE));
  assert.deepStrictEqual([L.w, L.caption, L.legend], [14, "1789", []]);
  assert.deepStrictEqual(L.shapes.filter((s) => s.cls.startsWith("fig-band-cell")).map((s) => s.cls),
    ["fig-band-cell fig-band-a", "fig-band-cell fig-fill-blue", "fig-band-cell fig-band-a"], "alternate tones, or the fill of the period");
  const texts = L.shapes.filter((s) => s.kind === "text");
  assert.deepStrictEqual(texts.map((t) => t.text), ["mai", "juin", "juil.", "1", "?", "2"], "a pin without label is numbered");
  const x = (t) => 0.3 + F.FRISE_BAND * (t - 5) / 3;
  assert.ok(Math.abs(texts[0].x - x(5.5)) < 1e-3, "the name in the middle of its period");
  const pins = L.shapes.filter((s) => s.kind === "circle" && /^fig-pin( |$)/.test(s.cls));
  assert.deepStrictEqual(pins.map((p) => p.cls), ["fig-pin", "fig-pin fig-pin-ask", "fig-pin fig-pin-key"], "the « ? » stands out, a date to remember too");
  assert.ok(pins[2].r > pins[0].r, "a date to remember has a bigger pin");
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-pin-halo").length, 1);
  assert.ok(Math.abs(pins[1].cx - x(7.42)) < 1e-3);
  const band = L.shapes.find((s) => s.cls === "fig-band");
  assert.ok(pins.every((p) => p.cy < texts[0].y), "pins above the band");
  assert.ok(band.d.includes("L" + (F.FRISE_BAND + 0.3 + 0.6)), "a tip at the end of the band");
  assert.deepStrictEqual(L.events, [{ label: "1", date: "5 mai", text: "ouverture des États généraux", key: false, ask: false },
    { label: "2", date: "20 juin", text: "", key: true, ask: false }], "the « ? » is not listed");
});

test("layout frise: years without a group space, one every `every` graduation, stripes without periods, close pins on rows", () => {
  const L = j(F.layout({ frise: { from: 1788, to: 1816, step: 1, every: 4, events: [{ at: 1789.5 }, { at: 1789.6 }, { at: 1800 }] } }));
  const texts = L.shapes.filter((s) => s.kind === "text").map((t) => t.text);
  assert.deepStrictEqual(texts, ["1788", "1792", "1796", "1800", "1804", "1808", "1812", "1816", "1", "2", "3"]);
  assert.strictEqual(L.shapes.filter((s) => s.cls.startsWith("fig-band-cell")).length, 28, "one stripe per year");
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-frise-tick").length, 29);
  const pins = L.shapes.filter((s) => s.kind === "circle" && s.cls === "fig-pin");
  assert.ok(pins[1].cy < pins[0].cy, "1789.6 is too close to 1789.5: one row higher");
  assert.strictEqual(pins[2].cy, pins[0].cy, "1800 back on the first row");
  assert.deepStrictEqual(L.events, [], "no date and no text: nothing listed");
  const none = j(F.layout({ frise: { from: -52, to: 0, step: 13, every: 2 } }));
  assert.deepStrictEqual(none.shapes.filter((s) => s.kind === "text").map((t) => t.text), ["−52", "−26", "0"]);
});

test("build frise: the events listed under the drawing, in rows of half the list (read down, then across)", () => {
  const figure = F.build({ ...FRISE, frise: { ...FRISE.frise, events: [5.1, 5.5, 6.2, 6.8, 7.4].map((at) => ({ at, date: "d" + at, text: "t" })) } }, fakeDoc());
  const ol = figure.children[1];
  assert.strictEqual(ol.className, "fig-events fig-ev-r3", "5 events: 3 rows, 2 columns");
  assert.strictEqual(ol.children.length, 5);
  assert.strictEqual(ol.children[0].children[0].className, "fig-ev-pin");
  assert.strictEqual(ol.children[0].children[0].textContent, "1");
  const key = F.build({ ...FRISE }, fakeDoc()).children[1];
  assert.deepStrictEqual(key.children.map((li) => li.className), ["", "fig-ev-key"], "a date to remember is underlined");
  const ask = F.build({ alt: "x", frise: { from: 5, to: 8, events: [{ at: 7.42, label: "?", date: "14 juillet 1789" }] } }, fakeDoc()).children[1];
  const line = ask.children[0];
  assert.strictEqual(line.children[0].className, "fig-ev-pin fig-ev-pin-ask");
  assert.deepStrictEqual(line.children[1].children.map((n) => n.tag), ["strong", "#text", "span"], "the date, then a blank for the event");
  assert.strictEqual(line.children[1].children[2].className, "fig-ev-blank");
  assert.strictEqual(line.children[1].children[0].textContent, "14 juillet 1789");
});

test("layout frise: bad data never throws and draws nothing out of the band", () => {
  for (const bad of [{ from: 5, to: 2 }, { from: "1", to: 3 }, { from: 0, to: Infinity }]) {
    assert.deepStrictEqual(j(F.layout({ frise: bad })).shapes, [], JSON.stringify(bad));
  }
  const L = j(F.layout({ frise: { from: 0, to: 10, step: 0.001, periods: [{ from: 2, to: 1 }, null, { from: -5, to: 3 }], events: [{ at: 11 }, { at: "2" }, 4] } }));
  assert.deepStrictEqual(L.shapes.map((s) => s.cls), ["fig-band"], "too many graduations, periods and events out of the frise: skipped");
});

test("validateFigure frise: a correct frise passes; reports bounds, overlaps, names too long, answers shown and figure fields", () => {
  assert.deepStrictEqual(check(FRISE), { errors: [], warnings: [] });
  assert.deepStrictEqual([Rules.FRISE.BAND, Rules.FRISE.PIN_GAP, Rules.FRISE.MAX_PIN_ROWS, Rules.FRISE.MAX_PERIODS, Rules.FRISE.MAX_EVENTS, Rules.FRISE.MAX_TICKS],
    [F.FRISE_BAND, F.PIN_GAP, F.MAX_PIN_ROWS, F.MAX_PERIODS, F.MAX_EVENTS, F.MAX_FRISE_TICKS], "the checks measure the frise like the game draws it");
  const errs = (fr, extra) => check({ ...FRISE, ...extra, frise: { ...FRISE.frise, ...fr } }).errors.join(" | ");
  assert.match(errs({ to: 4 }), /from < to/);
  assert.match(errs({ step: 0.7 }), /multiple de step/);
  assert.match(errs({ every: 2 }), /every seulement avec step/);
  assert.match(errs({ periods: [{ from: 5, to: 7 }, { from: 6, to: 8 }] }), /se chevauchent/);
  assert.match(errs({ periods: [{ from: 5, to: 6, fill: "pink" }] }), /fill parmi/);
  assert.match(errs({ events: [{ at: 12 }] }), /at doit être un nombre de 5 à 8/);
  assert.match(errs({ events: [{ at: 6, label: "?", date: "20 juin", text: "serment du Jeu de paume" }] }), /pas les deux/);
  assert.deepStrictEqual(check({ ...FRISE, frise: { ...FRISE.frise, events: [{ at: 6.63, label: "?", date: "20 juin 1789" }] } }).errors, [], "the date of a « ? » can be shown");
  assert.match(errs({ events: [{ at: 6, label: "123" }] }), /1 ou 2 caractères/);
  assert.match(errs({ events: [{ at: 6, label: "?", hl: true }] }), /hl \(date à retenir\)/);
  assert.match(errs({ events: [{ at: 6, color: 1 }] }), /"color" inconnu/);
  assert.match(errs({}, { w: 10, points: { A: [1, 1] } }), /w n'existe pas sur une frise.*points n'existe pas/);
  assert.match(check({ alt: "x", frise: { from: 1, to: 2 } }).errors.join(), /rien à dessiner/);
  const warns = (fr) => check({ ...FRISE, frise: { ...FRISE.frise, ...fr } }).warnings.join(" | ");
  assert.match(warns({ periods: [{ from: 5, to: 5.3, label: "Monarchie constit." }] }), /ne tient pas dans sa période/);
  assert.match(warns({ events: [5, 5.05, 5.1, 5.15].map((at) => ({ at })) }), /trop proches/);
  assert.match(warns({ events: [5, 6, 7, 8].map((at) => ({ at, hl: true })) }), /4 dates mises en avant/);
  assert.match(check({ alt: "x", frise: { from: 1788, to: 1816, step: 1 } }).warnings.join(), /années trop serrées/);
  assert.deepStrictEqual(check({ alt: "x", frise: { from: 1788, to: 1816, step: 1, every: 4 } }).warnings, []);
});

/* ---------- chains (figure.chain) ---------- */

const CHAIN = { alt: "Chaîne d'énergie", caption: "La chaîne d'énergie", chain: { blocks: [
  { label: "Alimenter", detail: "batterie, prise", icon: "🔋" }, { label: "?", detail: "relais" }, { label: "Convertir" }] } };

test("layout chain: blocks one under the other, a coloured head with the name, examples in small under it, arrows down", () => {
  const L = j(F.layout(CHAIN));
  assert.deepStrictEqual([L.w, L.caption, L.events], [12, "La chaîne d'énergie", []]);
  assert.deepStrictEqual(L.shapes.filter((s) => s.kind === "path").map((s) => s.cls),
    ["fig-chain-head", "fig-chain-body", "fig-chain-head fig-chain-ask", "fig-chain-body", "fig-chain-head"], "a block without detail has no body");
  const texts = L.shapes.filter((s) => s.kind === "text");
  assert.deepStrictEqual(texts.map((t) => [t.text, t.cls]), [["batterie, prise", "fig-chain-detail"], ["Alimenter", "fig-chain-label"], ["🔋", "fig-chain-icon"],
    ["relais", "fig-chain-detail"], ["?", "fig-chain-label"], ["Convertir", "fig-chain-label"]]);
  assert.ok(texts[0].y > texts[1].y, "the examples under the name");
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-chain-arrow").length, 2, "an arrow between two blocks");
  assert.ok(L.shapes.filter((s) => s.cls === "fig-chain-arrow").every((a) => a.y2 > a.y1), "pointing down");
  assert.ok(L.h > 5 && L.h < 7);
});

test("layout chain: links both ways (down on the left, up on the right), words outside, numbers in badges; parts side by side", () => {
  const L = j(F.layout({ alt: "x", chain: { blocks: [{ label: "Opérateur" }, { label: "Partie opérative", parts: ["Actionneur", "Capteur"] }, { label: "Phénomène" }],
    links: [{ down: "consigne", up: "signal" }, { down: "3", up: "4" }] } }));
  const arrows = L.shapes.filter((s) => s.cls === "fig-chain-arrow");
  assert.strictEqual(arrows.length, 4);
  assert.ok(arrows[0].y2 > arrows[0].y1 && arrows[1].y2 < arrows[1].y1, "down, then up");
  assert.ok(arrows[0].x1 < 6 && arrows[1].x1 > 6, "down on the left, up on the right");
  const links = L.shapes.filter((s) => s.cls === "fig-chain-link");
  assert.deepStrictEqual(links.map((t) => [t.text, t.anchor]), [["consigne", "end"], ["signal", "start"]], "the words outside the arrows");
  assert.deepStrictEqual(L.shapes.filter((s) => s.cls === "fig-chain-badge-text").map((t) => t.text), ["3", "4"]);
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-chain-badge").length, 2);
  const parts = L.shapes.filter((s) => s.cls === "fig-chain-part");
  assert.deepStrictEqual(parts.map((t) => t.text), ["Actionneur", "Capteur"]);
  assert.ok(Math.abs(parts[0].x - arrows[2].x1) < 1e-3, "the arrow under the left half");
  assert.strictEqual(L.shapes.filter((s) => s.cls === "fig-chain-sep").length, 1);
  const upOnly = j(F.layout({ chain: { blocks: [{ label: "A" }, { label: "B" }], links: [{ up: true }] } }));
  const a = upOnly.shapes.find((s) => s.cls === "fig-chain-arrow");
  assert.ok(a.y2 < a.y1 && a.x1 === 6, "one arrow up, in the middle");
});

test("layout chain: bad data never throws; blocks without a name are skipped", () => {
  for (const bad of [{ blocks: "x" }, { blocks: [null, 3, { detail: "x" }] }, {}]) assert.deepStrictEqual(j(F.layout({ chain: bad })).shapes, [], JSON.stringify(bad));
  assert.strictEqual(j(F.layout({ chain: { blocks: Array(9).fill({ label: "A" }) } })).shapes.filter((s) => s.cls === "fig-chain-head").length, F.MAX_BLOCKS);
});

test("validateFigure chain: a correct chain passes; reports blocks, long texts, icons and figure fields", () => {
  assert.deepStrictEqual(check(CHAIN), { errors: [], warnings: [] });
  assert.strictEqual(Rules.MAX_BLOCKS, F.MAX_BLOCKS);
  const errs = (c, extra) => check({ ...CHAIN, ...extra, chain: { ...CHAIN.chain, ...c } }).errors.join(" | ");
  assert.match(errs({ blocks: [{ label: "A" }] }), /2 à 6 blocs/);
  assert.match(errs({ blocks: [{ label: "A" }, { detail: "x" }] }), /label \(le nom du bloc/);
  assert.match(errs({ blocks: [{ label: "A", detail: "x".repeat(37) }, { label: "B" }] }), /36 caractères/);
  assert.match(errs({ blocks: [{ label: "A", icon: "ab" }, { label: "B" }] }), /icon = un emoji/);
  assert.match(errs({ blocks: [{ label: "?", icon: "🔀" }, { label: "B" }] }), /pas d'icon sur un bloc « \? »/);
  assert.match(errs({ blocks: [{ label: "A", color: 1 }, { label: "B" }] }), /"color" inconnu/);
  assert.match(errs({ dir: "right" }), /"dir" inconnu/);
  assert.match(errs({}, { w: 12 }), /w n'existe pas sur une chaîne/);
  assert.match(errs({}, { frise: { from: 1, to: 2, step: 1 } }), /frise ou chain, pas les deux/);
  assert.deepStrictEqual(check({ alt: "x", chain: { blocks: [{ label: "A", parts: ["B", "C"] }, { label: "D" }], links: [{ down: "ordre", up: true }] } }).errors, []);
  assert.match(errs({ links: [{ down: true }] }), /une liaison par intervalle entre deux blocs \(2\)/);
  assert.match(errs({ links: [{}, { down: true }] }), /down ou up attendu/);
  assert.match(errs({ links: [{ down: 3 }, { up: true }] }), /down = true ou le mot/);
  assert.match(errs({ links: [{ left: true }, { up: true }] }), /"left" inconnu/);
  assert.match(errs({ blocks: [{ label: "A", parts: ["B"] }, { label: "C" }] }), /parts = 2 à 3 noms/);
  assert.match(errs({ blocks: [{ label: "A", parts: ["B", "C"], detail: "x" }, { label: "C" }] }), /detail ou parts/);
});

/* ---------- maps (figure.map: "world") ---------- */

/** Polygons of an SVG path "M x yL x y…Z…" (the land layer). */
const polygons = (d) => d.split("Z").filter(Boolean).map((s) => s.slice(1).split("L").map((p) => p.split(" ").map(Number)));
/** Even-odd rule, like the land layer (the Caspian Sea is a hole in Eurasia). */
function onLand(pt, polys) {
  let n = 0;
  for (const poly of polys) {
    for (let i = 0, k = poly.length - 1; i < poly.length; k = i++) {
      const [xi, yi] = poly[i], [xk, yk] = poly[k];
      if ((yi > pt[1]) !== (yk > pt[1]) && pt[0] < (xk - xi) * (pt[1] - yi) / (yk - yi) + xi) n++;
    }
  }
  return n % 2 === 1;
}
const CARIBBEAN = [-90, 8, -58, 28];

test("mapFrame: the world by default, h computed from w and the view, [lon, lat] projected to grid units", () => {
  const m = F.mapFrame({ map: "world", w: 24 });
  assert.deepStrictEqual([j(m.view), m.w, m.h], [[-180, -58, 180, 84], 24, 9.716]);
  assert.deepStrictEqual(j(m.project(-180, 84)), [0, 0], "top left corner: lonMin, latMax");
  assert.deepStrictEqual(j(m.project(180, -58)), [24, 9.716]);
  const mid = m.project(0, 13); // 13° N is halfway between 84° N and 58° S
  assert.ok(mid[0] === 12 && Math.abs(mid[1] - 9.716 / 2) < 1e-9);
  const c = F.mapFrame({ map: "world", w: 15, view: CARIBBEAN });
  assert.strictEqual(c.h, 9.857);
  const [cx, cy] = c.project(-74, 18);
  assert.ok(cx === 7.5 && Math.abs(cy - 9.857 / 2) < 1e-9, "18° N is halfway between 8° N and 28° N");
  // true shapes on the middle parallel: 1° of longitude = cos(middle latitude) × 1° of latitude
  const e = F.mapFrame({ map: "world", w: 11, view: [-25, 34, 45, 72] });
  assert.ok(Math.abs((e.w / 70) / (e.h / 38) - Math.cos(53 * Math.PI / 180)) < 1e-3);
});

test("mapFrame: null for a figure that is not a map; a bad view gives the world; the height stays within 1 to 24", () => {
  assert.strictEqual(F.mapFrame({ w: 10, h: 6 }), null);
  assert.strictEqual(F.mapFrame({ map: "moon", w: 10 }), null);
  for (const view of [[10, 0, -10, 20], [-200, 0, 0, 10], [0, 0, 10], ["a", 0, 10, 10], "x"]) {
    assert.deepStrictEqual(j(F.mapFrame({ map: "world", w: 24, view }).view), j(F.WORLD_VIEW), JSON.stringify(view));
  }
  assert.strictEqual(F.mapFrame({ map: "world", w: 24, view: [-10, 30, 10, 70] }).h, 24, "too tall: clamped (the validator refuses it)");
  assert.strictEqual(F.mapFrame({ map: "world", w: 1, view: [-180, 0, 180, 1] }).h, 1);
});

test("mapFrame and the validator compute the same height (js/core/pack-rules.js mapHeight)", () => {
  assert.deepStrictEqual(Rules.WORLD_VIEW, j(F.WORLD_VIEW));
  for (const [view, w] of [[Rules.WORLD_VIEW, 24], [CARIBBEAN, 15], [[-100, -40, 30, 65], 12], [[-25, 34, 45, 72], 11], [[100, -50, 180, 10], 7]]) {
    assert.ok(Math.abs(Rules.mapHeight(view, w) - F.mapFrame({ map: "world", w, view }).h) < 1e-3, JSON.stringify(view));
  }
});

const MAP = { map: "world", w: 24, alt: "Carte", points: { Isl: [-19, 65, "n"], A: [-30, 30, "hidden"], B: [-10, 30, "hidden"], C: [-20, 20, "hidden"] },
  draw: [{ arrow: ["A", "B"], label: "flux" }, { area: ["A", "B", "C"], fill: "red" }, { note: ["C"], label: "✱" }] };

test("layout map: sea, land and frame first, then the pack's drawings; a point lands where it is projected", () => {
  const L = j(F.layout({ ...MAP, grid: true }));
  assert.deepStrictEqual([L.w, L.h, L.grid], [24, 9.716, false], "no grid on a map");
  assert.deepStrictEqual(L.shapes.slice(0, 4).map((s) => s.cls), ["fig-sea", "fig-land", "fig-map-frame", "fig-area fig-fill-red"]);
  assert.strictEqual(L.shapes[0].d, "M0 0H24V9.716H0Z");
  const [ix, iy] = F.mapFrame(MAP).project(-19, 65);
  const cross = L.shapes.find((s) => s.cls === "fig-point");
  assert.ok(Math.abs((cross.x1 + cross.x2) / 2 - ix) < 1e-3 && Math.abs((cross.y1 + cross.y2) / 2 - iy) < 1e-3, "the × of Isl");
  const name = L.shapes.find((s) => s.text === "Isl");
  assert.ok(Math.abs(name.x - ix) < 1e-3 && name.y < iy, "name above (n)");
  assert.ok(onLand([ix, iy], polygons(L.shapes[1].d)), "Iceland is on the land layer");
  const shaft = L.shapes.find((s) => s.cls === "fig-stroke");
  assert.deepStrictEqual([shaft.x1, shaft.y1], j(F.mapFrame(MAP).project(-30, 30)).map((n) => Math.round(n * 1000) / 1000), "the arrow starts at A");
  assert.ok(L.shapes.some((s) => s.text === "✱"));
});

test("layout map: the land is where places are (islands on land, oceans and the Caspian Sea at sea), also in a zoom", () => {
  const world = F.mapFrame({ map: "world", w: 24 }), worldD = F.layout({ map: "world", w: 24 }).shapes[1].d, land = polygons(worldD);
  const at = (m, polys, lon, lat) => onLand(m.project(lon, lat), polys);
  for (const [lon, lat, where] of [[-19, 64.8, "Islande"], [138, 36, "Japon"], [46.5, -19, "Madagascar"], [2.35, 48.85, "Paris"], [-155.5, 19.6, "Hawaï"]]) {
    assert.ok(at(world, land, lon, lat), where + " on land");
  }
  for (const [lon, lat, where] of [[-30, 30, "Atlantique"], [-150, 0, "Pacifique"], [80, -30, "océan Indien"], [51, 42, "mer Caspienne"]]) {
    assert.ok(!at(world, land, lon, lat), where + " at sea");
  }
  const zoom = F.mapFrame({ map: "world", w: 15, view: CARIBBEAN }), d = F.layout({ map: "world", w: 15, view: CARIBBEAN }).shapes[1].d;
  const caribbean = polygons(d);
  for (const [lon, lat, where] of [[-72.3, 19, "Haïti"], [-79, 21.8, "Cuba"], [-77.3, 18.1, "Jamaïque"]]) assert.ok(at(zoom, caribbean, lon, lat), where);
  assert.ok(!at(zoom, caribbean, -75, 15), "mer des Caraïbes");
  const e = 0.005; // the path is written with 2 decimals
  assert.ok(caribbean.flat().every(([x, y]) => x >= -e && x <= 15 + e && y >= -e && y <= 9.857 + e), "the land is cut at the frame");
  assert.ok(d.length < worldD.length / 5, "only the land seen in the view is drawn");
});

test("layout map: without the land data, sea and frame only; bad map data never throws; points outside stay in the frame", () => {
  const bare = load({ scripts: ["js/exercises/figures.js"] }).window.Figures;
  assert.deepStrictEqual(j(bare.layout(MAP)).shapes.slice(0, 3).map((s) => s.cls), ["fig-sea", "fig-map-frame", "fig-area fig-fill-red"]);
  for (const bad of [{ map: "world" }, { map: "world", w: "x", view: "y", points: { A: ["a", 1] }, draw: 3 }, { map: 3, w: 4, h: 4 }]) {
    assert.doesNotThrow(() => F.layout(bad));
  }
  const L = j(F.layout({ map: "world", w: 24, points: { Z: [999, -999] }, draw: [] }));
  const cross = L.shapes.find((s) => s.cls === "fig-point");
  assert.ok(Math.abs((cross.x1 + cross.x2) / 2 - 24) < 1e-9 && Math.abs((cross.y1 + cross.y2) / 2 - 9.716) < 1e-9, "clamped to the corner");
});

test("clipPolygon: keeps the part of a polygon inside the box, nothing when it is outside", () => {
  assert.deepStrictEqual(j(F.clipPolygon([[-1, 1], [2, 1], [2, 3], [-1, 3]], 4, 2)), [[0, 1], [2, 1], [2, 2], [0, 2]]);
  assert.deepStrictEqual(j(F.clipPolygon([[5, 5], [6, 5], [6, 6]], 4, 2)), []);
  const all = j(F.clipPolygon([[-1, -1], [5, -1], [5, 3], [-1, 3]], 4, 2)).map(String).sort();
  assert.deepStrictEqual(all, ["0,0", "0,2", "4,0", "4,2"], "a land around the whole view fills it");
});

/** Just enough DOM for build(): elements with attributes and children. */
function fakeDoc() {
  const make = (tag) => ({ tag, attrs: {}, children: [], style: {}, className: "", textContent: "",
    setAttribute(k, v) { this.attrs[k] = String(v); }, appendChild(c) { this.children.push(c); return c; }, addEventListener() {} });
  return { createElement: make, createElementNS: (_ns, tag) => make(tag), createTextNode: (text) => ({ tag: "#text", textContent: text }) };
}

test("build map: the SVG draws the sea, the land and the frame before the pack's drawings", () => {
  const figure = F.build({ ...MAP, legend: [{ symbol: "✱", label: "séisme" }] }, fakeDoc());
  const svg = figure.children[0].children[0];
  assert.strictEqual(svg.tag, "svg");
  assert.strictEqual(svg.attrs.viewBox, "-0.8 -0.8 25.6 11.316");
  assert.deepStrictEqual(svg.children.slice(0, 4).map((n) => [n.tag, n.attrs.class]),
    [["path", "fig-sea"], ["path", "fig-land"], ["path", "fig-map-frame"], ["polyline", "fig-area fig-fill-red"]]);
  assert.ok(svg.children[1].attrs.d.length > 10000, "the land outlines");
  assert.ok(!svg.children.some((n) => n.attrs.class === "fig-grid"));
  assert.strictEqual(figure.children[1].className, "fig-legend");
});

function mapErrors(fig) { return check(fig).errors.join(" | "); }

test("validateFigure map: correct maps pass (world, zoom); the land does not count in the 128 points and 60 items", () => {
  const good = { map: "world", w: 24, alt: "Carte", points: { Isl: [-19, 64.5, "hidden"], P: [-14, 64.5, "hidden"], Sen: [-15, 14.5, "hidden"],
    Esp: [-3.7, 40.4, "hidden"], Mex: [-99.1, 19.4, "s"] },
  draw: [{ note: ["Isl"], label: "✱" }, { arrow: ["Sen", "Esp"], hl: true, label: "migrants" }, { circle: ["Isl", "P"], dashed: true },
    { area: ["Mex", "Sen", "Esp"], fill: "orange" }],
  legend: [{ symbol: "✱", label: "séisme" }, { arrow: "hl", label: "flux de migrants" }] };
  assert.deepStrictEqual(check(good), { errors: [], warnings: [] });
  assert.deepStrictEqual(check({ map: "world", w: 15, view: CARIBBEAN, alt: "Caraïbes", points: { PaP: [-72.3, 18.5, "s"] }, draw: [] }),
    { errors: [], warnings: [] });
  const pts = Object.fromEntries(Array.from({ length: 128 }, (_, i) => ["P" + i, [-170 + i * 2.5, (i % 50) - 20, "hidden"]]));
  const draw = Array.from({ length: 60 }, (_, i) => ({ segment: ["P" + i, "P" + (i + 1)] }));
  assert.deepStrictEqual(check({ map: "world", w: 24, alt: "x", points: pts, draw }), { errors: [], warnings: [] });
});

test("validateFigure map: reports a bad map, view, size, coordinates and fields", () => {
  const base = { map: "world", w: 24, alt: "x", points: { A: [2, 48] }, draw: [] };
  assert.match(mapErrors({ ...base, map: "moon" }), /map "moon" inconnue \(world\)/);
  assert.match(mapErrors({ ...base, h: 10 }), /h se calcule sur une carte/);
  assert.match(mapErrors({ ...base, grid: true }), /grid n'existe pas sur une carte/);
  assert.match(mapErrors({ ...base, view: [1, 2, 3] }), /view attend \[lonMin, latMin, lonMax, latMax\]/);
  assert.match(mapErrors({ ...base, view: [10, 0, -10, 20] }), /view \[10,0,-10,20\] invalide/);
  assert.match(mapErrors({ ...base, view: [-200, 0, 0, 10] }), /invalide \(longitudes de -180 à 180/);
  assert.match(mapErrors({ ...BASE, view: [0, 0, 10, 10] }), /view seulement sur une carte/);
  assert.match(mapErrors({ ...base, w: 0 }), /w \(largeur de la carte en carreaux\)/);
  assert.match(mapErrors({ ...base, w: undefined }), /w \(largeur de la carte/);
  assert.match(mapErrors({ ...base, view: [-10, 30, 10, 70] }), /carte de 24 × 74.7 carreaux, sa hauteur doit aller de 1 à 24/);
  assert.match(mapErrors({ ...base, points: { A: [200, 48] } }), /point A : longitude 200 hors de -180 à 180/);
  assert.match(mapErrors({ ...base, points: { A: [2, -95] } }), /point A : latitude -95 hors de -90 à 90/);
  assert.match(mapErrors({ ...base, view: CARIBBEAN, points: { A: [2.35, 48.85] } }), /\[2.35, 48.85\] hors de la carte \(longitudes de -90 à -58, latitudes de 8 à 28\)/);
  assert.match(mapErrors({ ...base, points: { A: [0, -70] } }), /hors de la carte \(longitudes de -180 à 180, latitudes de -58 à 84\)/);
  assert.match(mapErrors({ ...base, points: { A: "Paris" } }), /attendu \[longitude, latitude\]/);
  assert.match(mapErrors({ ...base, points: { A: [2, 48], B: [2, 48] }, draw: [{ segment: ["A", "B"] }] }), /même endroit/);
  assert.match(mapErrors({ ...base, points: { O: [0, 0], A: [100, 0] }, draw: [{ circle: ["O", "A"] }] }), /le cercle \(centre O, rayon 6.67\) sort de la carte/);
  assert.match(mapErrors({ ...base, scale: 2 }), /champ "scale" inconnu/);
  assert.match(check({ ...base, w: 12, view: [-30, 30, 40, 70], points: { A: [2, 48] } }).warnings.join(), /carte haute \(12 × 10.7 carreaux\)/);
});

/* ---------- tables ---------- */

const TAB = {
  rows: [[{ text: "m³", span: 3 }, { text: "dm³", span: 3, hl: true }], ["", "", "kL", "hL", "daL", { text: "L", hl: true }]],
  head: 2, groups: 3, caption: "Volumes", alt: "Tableau des volumes"
};
function checkTable(t) {
  const errors = [], warnings = [];
  validateTable(t, "ex", (m) => errors.push(m), (m) => warnings.push(m));
  return { errors, warnings };
}

test("tableLayout: spans give each cell its column; header rows, highlight and group borders", () => {
  const L = j(F.tableLayout(TAB));
  assert.deepStrictEqual(L.rows[0].map((c) => [c.text, c.span, c.col, c.th, c.hl, c.groupStart]),
    [["m³", 3, 0, true, false, false], ["dm³", 3, 3, true, true, true]]);
  assert.deepStrictEqual(L.rows[1].map((c) => c.col), [0, 1, 2, 3, 4, 5]);
  assert.deepStrictEqual(L.rows[1].filter((c) => c.groupStart).map((c) => c.text), ["hL"], "thick border before the dm³ group only");
  assert.strictEqual(L.rows[1][5].hl, true);
  assert.strictEqual(L.rows[1][5].th, true, "head: 2 → both rows are headers");
});

test("tableLayout: bad data never throws (bad cells skipped, too many columns cut, long text cut)", () => {
  const L = j(F.tableLayout({ rows: [[null, 3, { text: "x".repeat(50) }, { text: "big", span: 99 }]], head: 0 }));
  assert.deepStrictEqual(L.rows[0].map((c) => [c.text.length, c.span, c.th]), [[F.MAX_CELL, 1, false]], "a cell past column 12 is dropped");
  const fit = j(F.tableLayout({ rows: [["a", { text: "b", span: 99 }, "c"]] }));
  assert.deepStrictEqual(fit.rows[0].map((c) => c.text), ["a", "c"], "span clamped to 12, too wide after column 1: only that cell is dropped");
  assert.deepStrictEqual(j(F.tableLayout(null)).rows, []);
});

test("validateTable: a correct table passes; reports bad rows, cells and options", () => {
  assert.deepStrictEqual(checkTable(TAB), { errors: [], warnings: [] });
  assert.strictEqual(checkTable({ ...TAB, alt: undefined }).warnings.length, 1);
  const errs = (t) => checkTable(t).errors.join(" | ");
  assert.match(errs({ ...TAB, rows: [] }), /rows/);
  assert.match(errs({ ...TAB, rows: [["a", "b"], ["c"]] }), /même nombre de colonnes/);
  assert.match(errs({ ...TAB, rows: [["a", { text: "b", span: 0 }]] }), /span/);
  assert.match(errs({ ...TAB, rows: [["**a**"]] }), /texte simple/);
  assert.match(errs({ ...TAB, rows: [[{ text: "a", color: "red" }]] }), /champ "color" inconnu/);
  assert.match(errs({ ...TAB, rows: [[{ text: "a", span: 13 }]] }), /12 colonnes|span/);
  assert.match(errs({ ...TAB, head: 5 }), /head/);
  assert.match(errs({ ...TAB, html: "<table>" }), /champ "html" inconnu/);
});
