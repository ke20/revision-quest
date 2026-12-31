// Every real pack of packs/catalog.js accepts its own expected answers, checked with the very functions the game uses
// (window.Exercises from js/exercises/, loaded in the fake browser). Catches a typo in an answer that the validator cannot see,
// in milliseconds instead of playing each pack in a browser. Rendering is covered by tests/e2e/real-packs.spec.js.
"use strict";
const path = require("path");
const test = require("node:test");
const assert = require("node:assert");
const { load, pageScripts } = require("./helpers/env");
const { catalogUnits, loadCatalog, loadPack } = require("../../tools/validate-pack");

const ROOT = path.resolve(__dirname, "..", "..");
const X = load({ scripts: ["js/core/i18n.js", ...pageScripts("voix.html", "js/exercises/")] }).window.Exercises;

/** Problems of one exercise when answered with its own expected answer (empty = the game accepts it). */
function problems(ex, lang) {
  const out = [];
  switch (ex.type) {
    case "mcq":
      if (Array.isArray(ex.answer)) { // several answers: the right boxes are accepted, one box less is not
        if (ex.answer.some((a) => !(a >= 0 && a < ex.options.length))) out.push("answer out of range");
        if (!X.mcqMultiAccepted(ex, ex.answer.slice().reverse())) out.push("right boxes refused");
        if (ex.answer.length > 1 && X.mcqMultiAccepted(ex, ex.answer.slice(1))) out.push("a missing box is accepted");
      } else if (!(ex.answer >= 0 && ex.answer < ex.options.length)) out.push("answer out of range");
      break;
    case "fill":
      if (X.multiFill(ex)) { // several blanks: the first answer of each box, then each accepted answer of each box
        const lists = ex.answers.map((a) => [].concat(a));
        const firsts = lists.map((l) => l[0]);
        if (!X.fillAccepted(ex, firsts)) out.push(`first answers ${JSON.stringify(firsts)} refused`);
        lists.forEach((l, i) => l.slice(1).forEach((a) => {
          const grid = firsts.slice();
          grid[i] = a;
          if (!X.fillAccepted(ex, grid)) out.push(`box ${i + 1}: answer "${a}" refused`);
        }));
        if (!/\S/.test(X.normalize(String(firsts[0] || "")))) out.push("first answer is empty once normalised");
        break;
      }
      ex.answers.forEach((a) => { if (!X.fillAccepted(ex, a)) out.push(`answer "${a}" refused`); });
      if (!/\S/.test(X.normalize(ex.answers[0]))) out.push("first answer is empty once normalised");
      break;
    case "order":
      if (!X.orderAccepted(ex, ex.words.map(X.plain))) out.push("words refused");
      (ex.alternatives || []).forEach((alt, i) => { if (!X.orderAccepted(ex, alt.map(X.plain))) out.push(`alternative ${i} refused`); });
      break;
    case "question": {
      ex.answers.forEach((a) => { if (!X.questionAccepted(ex, a, lang)) out.push(`answer "${a}" refused`); });
      // useless: same key as an earlier answer, which already accepts it (a maths expression also needs the same signs:
      // 5 + (+8) is not 5 + 8). "conseil d'etat" is kept next to "Conseil d'État": a key keeps its accents.
      const keys = ex.answers.map((a) => X.answerKey(a, lang));
      ex.answers.forEach((a, i) => {
        const j = ex.answers.findIndex((b, k) => k < i && keys[k] === keys[i] && X.questionAccepted({ answers: [b] }, a, lang));
        if (j >= 0) out.push(`answer "${a}" is the same as "${ex.answers[j]}" once compared`);
      });
      break;
    }
    case "spot":
      if (!(ex.wrongIndex >= 0 && ex.wrongIndex < ex.tokens.length)) out.push("wrongIndex out of range");
      break;
    case "sort": {
      const cats = new Set(ex.categories.map((c) => c.id));
      ex.items.forEach((it) => { if (!cats.has(it.cat)) out.push(`item "${it.text}" has no box`); });
      break;
    }
    case "match":
      if (new Set(ex.pairs.map((p) => X.plain(p.right))).size !== ex.pairs.length) out.push("two pairs share the same right side");
      break;
    default:
      out.push("unknown type " + ex.type);
  }
  return out;
}

for (const unit of catalogUnits(loadCatalog())) {
  test(`real pack ${unit.path}: every exercise accepts its own answer`, () => {
    const pack = loadPack(path.join(ROOT, "packs", unit.path + ".js"));
    const bad = [];
    pack.worlds.forEach((w, wi) => w.exercises.forEach((ex, ei) => {
      problems(ex, pack.lang).forEach((p) => bad.push(`world ${wi + 1} exercise ${ei + 1} (${ex.type}): ${p}`));
    }));
    assert.deepStrictEqual(bad, []);
  });
}

// The boss of an English or Spanish chapter asks only for words taught in its other worlds (a word never seen makes the
// final test hard and discouraging). The validator shows it as advice; here it is required for the real packs.
const Rules = require("../../js/core/pack-rules.js");
for (const unit of catalogUnits(loadCatalog())) {
  const pack = loadPack(path.join(ROOT, "packs", unit.path + ".js"));
  if (pack.lang !== "en" && pack.lang !== "es") continue;
  test(`real pack ${unit.path}: the boss uses only words taught in the chapter`, () => {
    const boss = pack.worlds[pack.worlds.length - 1].exercises;
    assert.deepStrictEqual(Rules.bossVocabulary(pack).map((u) => `boss ex ${u.index + 1} « ${boss[u.index].answers[0]} » : ${u.words.join(", ")}`), []);
  });
}

test("bossVocabulary(): a word never taught is reported, a taught or basic word is not", () => {
  const pack = { lang: "en", worlds: [
    { id: 1, lesson: { points: ["**a cat** = un chat"] }, exercises: [{ type: "fill", sentence: "The cats ___ on the shelves.", answers: ["sleep"], explanation: "✅ **tea**" }] },
    { id: 2, exercises: [
      { type: "question", prompt: "Traduis", answers: ["The cat is sleeping."] },
      { type: "question", prompt: "Traduis", answers: ["I drink tea."] },
      { type: "question", prompt: "Traduis", answers: ["There is a shelf."] },
      { type: "question", prompt: "Traduis", answers: ["A dog.", "A cat."] }] }] };
  assert.deepStrictEqual(Rules.bossVocabulary(pack), [{ index: 1, words: ["drink", "tea"] }], "tea is only in an explanation: not taught");
  assert.deepStrictEqual(Rules.bossVocabulary({ ...pack, lang: "fr" }), [], "only language packs");
});

test("problems(): a wrong expected answer is reported (the check is not a no-op)", () => {
  assert.deepStrictEqual(problems({ type: "fill", answers: ["?"] }), ["first answer is empty once normalised"]);
  // several blanks
  assert.deepStrictEqual(problems({ type: "fill", sentence: "fraction(1/4) = fraction(___/12) = fraction(___/24)", answers: ["3", ["6", "six"]] }), []);
  assert.deepStrictEqual(problems({ type: "fill", sentence: "Le ___ et le ___.", answers: ["chat"] }), ['first answers ["chat"] refused'], "a box without answer");
  assert.deepStrictEqual(problems({ type: "fill", sentence: "___ et ___", answers: ["?", "b"] }), ["first answer is empty once normalised"]);
  assert.match(problems({ type: "question", answers: ["I am 12.", "I'm 12"] }, "en")[0], /is the same as "I am 12\." once compared/);
  assert.match(problems({ type: "question", answers: ["   "] }, "fr")[0], /refused/);
  assert.deepStrictEqual(problems({ type: "sort", categories: [{ id: "a" }], items: [{ text: "x", cat: "b" }] }), ['item "x" has no box']);
});
