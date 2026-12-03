// Documentation checks: the pack guide keeps the code-review rule, and its world map example and sizes are right.
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { validateFigure, mapHeight, WORLD_VIEW } = require("../../js/core/pack-rules.js");
const ROOT = path.resolve(__dirname, "..", "..");
const GUIDE = fs.readFileSync(path.join(ROOT, "packs", "README.md"), "utf8");

test("packs/README.md: every pack must be code-reviewed", () => {
  assert.match(GUIDE, /revue de code/i);
});

test("packs/README.md: the world map example passes the validator, and the heights it gives are right", () => {
  const block = GUIDE.match(/```js\n(figure: \{\n {2}map: "world"[\s\S]*?\n\})\n```/);
  assert.ok(block, "world map example found");
  // our own documentation: line comments removed, then read as a JavaScript object
  const { figure } = vm.runInNewContext("({" + block[1].replace(/\s*\/\/[^\n]*/g, "") + "})");
  const errors = [], warnings = [];
  validateFigure(figure, "README", (m) => errors.push(m), (m) => warnings.push(m));
  assert.deepStrictEqual({ errors, warnings }, { errors: [], warnings: [] });
  const h = (view, w) => String(Math.round(mapHeight(view, w) * 10) / 10).replace(".", ",");
  const text = GUIDE.replace(/\s+/g, " "); // the guide is wrapped at 120 characters
  assert.ok(text.includes("monde en `w: 24` → " + h(WORLD_VIEW, 24) + " carreaux"));
  assert.ok(text.includes("`view` de l'exemple en `w: " + figure.w + "` → " + h(figure.view, figure.w)));
  assert.ok(text.includes("Caraïbes `[-90, 8, -58, 28]` en `w: 15` → " + h([-90, 8, -58, 28], 15)));
});
