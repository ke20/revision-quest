// Unit tests for tools/validate-pack.js (node:test, no dependency).
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const path = require("path");
const fs = require("fs");
const { validatePack, validateCatalog, catalogUnits, loadCatalog } = require("../../tools/validate-pack.js");

const ROOT = path.resolve(__dirname, "..", "..");
const FIX = path.join(ROOT, "tests", "fixtures", "unit");
const REL = "packs/4e/anglais/unit-valid.js"; // where the fixture pack would live in the repo

/** Small catalogue matching the fixture packs. */
const catalog = (over = {}) => ({
  subjects: [{ id: "anglais", label: "Anglais" }],
  levels: [{ id: "4e", label: "4e", order: 8 }],
  packs: [Object.assign({ path: "4e/anglais/unit-valid", title: "Test", description: "Pack de test des contrôles.", icon: "🧪", lang: "fr", worldCount: 2 }, over)]
});
const run = (name, opts = {}) => validatePack(path.join(FIX, name + ".js"), opts.catalog || catalog(), { rel: opts.rel || REL });

test("the real catalogue and every real pack are valid", () => {
  const cat = loadCatalog();
  assert.deepStrictEqual(validateCatalog(cat), []);
  for (const p of catalogUnits(cat)) {
    const r = validatePack(path.join(ROOT, "packs", p.path + ".js"), cat);
    assert.deepStrictEqual(r.errors, [], p.path + ": " + r.errors.join(" | "));
  }
});

test("a valid fixture pack passes (all 7 exercise types, a boss of 10 questions)", () => {
  const r = run("valid");
  assert.deepStrictEqual(r.errors, []);
  assert.deepStrictEqual(Object.keys(r.stats.types).sort(), ["fill", "match", "mcq", "order", "question", "sort", "spot"]);
});

const BROKEN = {
  "bad-path": /path "Anglais 4e" invalide|path .*invalide/,
  "bad-lang": /lang doit être "fr", "en" ou "es"/,
  "missing-format": /format manquant : ajoute "format": 1, juste après "path"/,
  "newer-format": /format 2 : ce cours est écrit pour une version plus récente du jeu/,
  "mcq-answer-out-of-range": /answer 5 hors limites/,
  "mcq-duplicate-options": /options en double/,
  "mcq-translation-in-options": /options : \[\[\.\.\.\]\] interdit/,
  "sort-unknown-category": /cat "zz" n'existe pas dans categories/,
  "order-alternative-unknown-word": /alternatives\[0\] utilise des mots absents des étiquettes : chien/,
  "fill-two-blanks": /answers : 2 trous dans la phrase, il faut une réponse par trou/,
  "spot-index-out-of-range": /wrongIndex 9 hors limites/,
  "question-no-answer": /answers doit contenir au moins une réponse/,
  "question-unknown-document": /document nope introuvable/,
  "boss-too-short": /monde 2 \(boss\) : 4 exercices, il en faut 10 à 20/,
  "boss-not-only-questions": /le boss ne contient que des exercices question \(reçu : "mcq"\)/,
  "duplicate-world-id": /monde 2 : id 1 en double/,
  "unknown-exercise-type": /type "boom" inconnu/,
  "broken-markup": /\[\[mot\|traduction\]\] mal formée/,
  "bad-color": /color "red" invalide/,
  "registers-twice": /format strict/
};
for (const [name, re] of Object.entries(BROKEN)) {
  test(`broken pack is reported: ${name}`, () => {
    const r = run(name);
    assert.ok(r.errors.some((e) => re.test(e)), `expected ${re} in:\n${r.errors.join("\n")}`);
  });
}

test("every broken fixture has an expectation", () => {
  const files = fs.readdirSync(FIX).map((f) => f.replace(/\.js$/, "")).filter((f) => f !== "valid");
  assert.deepStrictEqual(files.sort(), Object.keys(BROKEN).sort());
});

test("pack file must be at packs/<path>.js", () => {
  const r = run("valid", { rel: "packs/5e/anglais/elsewhere.js" });
  assert.ok(r.errors.some((e) => /le fichier doit être packs\/4e\/anglais\/unit-valid\.js/.test(e)), r.errors.join("\n"));
});

test("pack must be listed in the catalogue, with the same lang and worldCount", () => {
  assert.ok(run("valid", { catalog: catalog({ path: "4e/anglais/other" }) }).errors.some((e) => /absent du catalogue/.test(e)));
  assert.ok(run("valid", { catalog: catalog({ lang: "en" }) }).errors.some((e) => /lang "en" ≠ lang du pack "fr"/.test(e)));
  assert.ok(run("valid", { catalog: catalog({ worldCount: 3 }) }).errors.some((e) => /worldCount 3 ≠ 2/.test(e)));
});

test("catalogue: path segments must be a known level and subject, no duplicates, valid fields", () => {
  const errs = validateCatalog({
    subjects: [{ id: "anglais", label: "Anglais" }], levels: [{ id: "4e", label: "4e", order: 8 }],
    packs: [
      { path: "zz/anglais/a", title: "t", lang: "fr", worldCount: 1 },
      { path: "4e/maths/a", title: "t", lang: "fr", worldCount: 1 },
      { path: "../js/app", title: "t", lang: "fr", worldCount: 1 },
      { path: "4e/anglais/giving-advice", title: "t", lang: "fr", worldCount: 1 },
      { path: "4e/anglais/giving-advice", title: "", lang: "de", worldCount: 0, color: "red" },
      { path: "4e/anglais/perso-chapitre", title: "t", lang: "fr", worldCount: 1 }
    ]
  });
  const has = (re) => assert.ok(errs.some((e) => re.test(e)), `${re} in:\n${errs.join("\n")}`);
  has(/niveau "zz" inconnu/);
  has(/matière "maths" inconnue/);
  has(/\(\.\.\/js\/app\) : path invalide/);
  has(/path en double/);
  has(/perso-chapitre\) : un cours en "perso-…" est réservé/);
  has(/title manquant/);
  has(/lang doit être fr, en ou es/);
  has(/color invalide/);
  has(/worldCount/);
  has(/fichier packs\/4e\/maths\/a\.js introuvable/);
});

test("catalogue: a chapter par groupes has groups (id, label, difficulty, worldCount) and no file / worldCount of its own", () => {
  const base = { subjects: [{ id: "anglais", label: "Anglais" }], levels: [{ id: "4e", label: "4e", order: 8 }] };
  const errs = validateCatalog(Object.assign({}, base, { packs: [
    { path: "4e/anglais/g-empty", title: "t", lang: "fr", groups: [] },
    { path: "4e/anglais/g-bad", title: "t", lang: "fr", worldCount: 3, groups: [
      { id: "G 1", label: "Groupe 1", worldCount: 1 },
      { id: "g2", label: "", difficulty: 9, worldCount: 0 },
      { id: "g2", label: "Groupe 2 bis", worldCount: 1 }
    ] }
  ] }));
  const has = (re) => assert.ok(errs.some((e) => re.test(e)), `${re} in:\n${errs.join("\n")}`);
  has(/g-empty\) : groups doit être un tableau non vide/);
  has(/pas de worldCount sur un chapitre par groupes/);
  has(/groups\[0\] : id "G 1" invalide/);
  has(/groups\[1\] : label manquant/);
  has(/groups\[1\] : difficulty doit être un entier de 1 à 5/);
  has(/groups\[1\] : worldCount/);
  has(/groups\[2\] : id "g2" en double/);
  has(/fichier packs\/4e\/anglais\/g-bad\/g2\.js introuvable/);
  assert.ok(!errs.some((e) => /packs\/4e\/anglais\/g-bad\.js introuvable/.test(e)), "no file expected for the chapter itself");
});

test("a group pack: path <cours>/<groupe>, found through the groups of its catalogue entry", () => {
  const cat = { subjects: [{ id: "anglais", label: "Anglais" }], levels: [{ id: "4e", label: "4e", order: 8 }],
    packs: [{ path: "4e/anglais/unit", title: "t", lang: "fr", groups: [{ id: "valid", label: "Groupe", worldCount: 2 }] }] };
  assert.deepStrictEqual(catalogUnits(cat).map((u) => u.path), ["4e/anglais/unit/valid"]);
  const src = fs.readFileSync(path.join(FIX, "valid.js"), "utf8").replace(/"path": "[^"]+"/, '"path": "4e/anglais/unit/valid"');
  const tmp = path.join(require("os").tmpdir(), "rq-group-valid-" + process.pid + ".js");
  fs.writeFileSync(tmp, src);
  try {
    assert.deepStrictEqual(validatePack(tmp, cat, { rel: "packs/4e/anglais/unit/valid.js" }).errors, []);
    assert.ok(validatePack(tmp, cat, { rel: "packs/4e/anglais/unit-valid.js" }).errors.some((e) => /le fichier doit être packs\/4e\/anglais\/unit\/valid\.js/.test(e)));
    const wrongCount = JSON.parse(JSON.stringify(cat)); wrongCount.packs[0].groups[0].worldCount = 4;
    assert.ok(validatePack(tmp, wrongCount, { rel: "packs/4e/anglais/unit/valid.js" }).errors.some((e) => /worldCount 4 ≠ 2 mondes dans le pack \(groupe\)/.test(e)));
  } finally { fs.unlinkSync(tmp); }
});

test("fill listen: plain text read aloud, 300 characters max, a hint advised", () => {
  const src = fs.readFileSync(path.join(FIX, "valid.js"), "utf8");
  const check = (listen, hint) => {
    const tmp = path.join(require("os").tmpdir(), "rq-listen-" + process.pid + ".js");
    const extra = JSON.stringify({ listen, hint }).slice(1, -1);
    fs.writeFileSync(tmp, src.replace('"sentence": "Le ___ dort.",', '"sentence": "Le ___ dort.", ' + extra + ","));
    try { return validatePack(tmp, catalog(), { rel: REL }); } finally { fs.unlinkSync(tmp); }
  };
  const ok = check("Le chat dort.", "Un animal.");
  assert.deepStrictEqual(ok.errors, []);
  assert.ok(!ok.warnings.some((w) => /listen|hint conseillé/.test(w)), ok.warnings.join(" | "));
  assert.ok(check("Le **chat** dort.", "x").errors.some((e) => /listen est lu à voix haute/.test(e)));
  assert.ok(check("Le [[chat|cat]] dort.", "x").errors.some((e) => /listen est lu à voix haute/.test(e)));
  assert.ok(check("a".repeat(301), "x").errors.some((e) => /listen trop long \(301 caractères/.test(e)));
  assert.ok(check("  ", "x").errors.some((e) => /listen doit être un texte non vide/.test(e)));
  assert.ok(check("Le chat dort.").warnings.some((w) => /hint conseillé/.test(w)));
});

test("mcq with several answers and docId on any exercise (reading comprehension)", () => {
  const src = fs.readFileSync(path.join(FIX, "valid.js"), "utf8");
  const check = (mcq, doc) => {
    const tmp = path.join(require("os").tmpdir(), "rq-multi-" + process.pid + ".js");
    let out = src.replace('"answer": 0,\n          "explanation": "C\'est a."', mcq + ',\n          "explanation": "C\'est a."');
    if (doc) out = out.replace('"title": "Un document",', '"title": "Un document", ' + doc + ",");
    fs.writeFileSync(tmp, out);
    try { return validatePack(tmp, catalog(), { rel: REL }); } finally { fs.unlinkSync(tmp); }
  };
  assert.deepStrictEqual(check('"answer": [0, 2]').errors, []);
  assert.deepStrictEqual(check('"answer": [1], "showCount": false, "docId": "d1"', '"screen": true').errors, []);
  assert.ok(check('"answer": []').errors.some((e) => /answer \[\] vide/.test(e)));
  assert.ok(check('"answer": [0, 3]').errors.some((e) => /hors limites/.test(e)));
  assert.ok(check('"answer": [1, 1]').errors.some((e) => /en double/.test(e)));
  assert.ok(check('"answer": [0, 1, 2]').errors.some((e) => /au moins une mauvaise/.test(e)));
  assert.ok(check('"answer": 0, "showCount": false').errors.some((e) => /showCount seulement/.test(e)));
  assert.ok(check('"answer": [0], "showCount": "non"').errors.some((e) => /showCount doit être/.test(e)));
  assert.ok(check('"answer": 0, "docId": "nope"').errors.some((e) => /document nope introuvable/.test(e)));
  assert.ok(check('"answer": 0, "letterId": "d1"').errors.some((e) => /letterId n'existe plus/.test(e)));
  assert.ok(check('"answer": 0', '"screen": "oui"').errors.some((e) => /screen doit être/.test(e)));
});

test("js/core/pack-rules.js: the same rules run in the browser (window.PackRules) and in Node", () => {
  const { load } = require("./helpers/env");
  const Browser = load({ scripts: ["js/core/pack-rules.js"] }).window.PackRules;
  const NodeRules = require("../../js/core/pack-rules.js");
  assert.ok(Browser && typeof Browser.validateContent === "function", "window.PackRules is defined by a classic <script>");
  const check = (Rules, pack) => {
    const errors = [], warnings = [];
    const stats = Rules.validateContent(JSON.parse(JSON.stringify(pack)), (m) => errors.push(m), (m) => warnings.push(m));
    return JSON.parse(JSON.stringify({ errors, warnings, stats }));
  };
  const cat = loadCatalog();
  const packs = catalogUnits(cat).slice(0, 3).map((u) => require("../../tools/validate-pack.js").loadPack(path.join(ROOT, "packs", u.path + ".js")));
  const broken = { documents: [{ id: 1, text: "**x" }, { id: 1, text: "y" }], worlds: [{ id: "A B", title: "", exercises: [
    { type: "mcq", prompt: "p", explanation: "e", options: ["a", "A"], answer: 3 },
    { type: "sort", prompt: "p", explanation: "e", categories: [{ id: "c", label: "C" }, { id: "c", label: "D" }], items: [{ text: "t", cat: "z" }, { text: "u", cat: "c" }] },
    { type: "question", prompt: "p", explanation: "e", answers: ["a", "a"] },
    { type: "nope" }
  ] }] };
  for (const pack of packs.concat([broken])) assert.deepStrictEqual(check(Browser, pack), check(NodeRules, pack));
  const r = check(NodeRules, broken);
  for (const re of [/id 1 en double/, /\*\* \(gras\) non fermé/, /id "A B" invalide/, /title manquant/, /answer 3 hors limites/, /options en double/,
    /catégorie "c" en double/, /cat "z" n'existe pas/, /answers en double/, /type "nope" inconnu/]) {
    assert.ok(r.errors.some((e) => re.test(e)), re + " — " + r.errors.join(" | "));
  }
  const errs = [];
  assert.strictEqual(NodeRules.checkPath("cm1/maths/les-fractions", (m) => errs.push(m)), true);
  assert.strictEqual(NodeRules.checkPath("CM1/maths", (m) => errs.push(m)), false);
  assert.match(errs.join(" | "), /path "CM1\/maths" invalide/);
});

test("format: missing or 1 accepted, a newer one asks to reload the page, anything else is refused", () => {
  const Rules = require("../../js/core/pack-rules.js");
  const check = (format) => { const errors = []; Rules.checkFormat(format, (m) => errors.push(m)); return errors; };
  assert.deepStrictEqual(check(undefined), []);
  assert.deepStrictEqual(check(1), []);
  assert.match(check(2).join(" | "), /^format 2 : .*version plus récente du jeu, recharge la page$/);
  for (const bad of [null, 0, -1, 1.5, 2.5, "1", true, [1]]) assert.match(check(bad).join(" | "), /^format doit être 1, ou absent/, String(bad));
});

test("boss: no hint; write and letterId no longer exist", () => {
  const r = run("boss-not-only-questions");
  assert.ok(r.errors.some((e) => /monde 2 \(boss\) ex 2 : pas d'indice dans le boss/.test(e)), r.errors.join(" | "));
  const Rules = require("../../js/core/pack-rules.js");
  const errors = [];
  Rules.validateExercise({ type: "write", prompt: "p", explanation: "e" }, "ex", { err: (m) => errors.push(m), warn: () => {} });
  Rules.validateExercise({ type: "question", prompt: "p", explanation: "e", answers: ["a"], letterId: 1, multiline: "yes" }, "ex2", { err: (m) => errors.push(m), warn: () => {} });
  assert.match(errors.join(" | "), /type "write" inconnu/);
  assert.match(errors.join(" | "), /letterId n'existe plus/);
  assert.match(errors.join(" | "), /multiline doit être true ou false/);
});

test("boss draw: 10 to 20 drawn from a pool of 40 at most, the pool twice as big advised, only on the boss", () => {
  const Rules = require("../../js/core/pack-rules.js");
  const q = (i) => ({ type: "question", prompt: "q" + i, answers: ["a" + i], explanation: "e" });
  const run = (pool, draw, onFirst) => {
    const errors = [], warnings = [];
    const worlds = [{ id: 1, title: "W", icon: "⭐", color: "#123456", exercises: [q(0)] }, { id: 2, title: "Boss", icon: "👑", color: "#123456", exercises: Array.from({ length: pool }, (_, i) => q(i)) }];
    if (draw !== undefined) worlds[1].draw = draw;
    if (onFirst) worlds[0].draw = 12;
    Rules.validateContent({ worlds }, (m) => errors.push(m), (m) => warnings.push(m));
    return { errors: errors.join(" | "), warnings: warnings.filter((w) => !/lesson/.test(w)).join(" | ") };
  };
  assert.deepStrictEqual(run(24, 12), { errors: "", warnings: "" });
  assert.match(run(30, undefined).errors, /30 exercices, il en faut 10 à 20/);
  assert.match(run(15, 12).warnings, /vise au moins 24/);
  assert.match(run(10, 12).errors, /10 questions dans la réserve, il en faut au moins draw \(12\)/);
  assert.match(run(41, 12).errors, /40 au plus/);
  assert.match(run(24, 9).errors, /draw 9 doit être un nombre entier de 10 à 20/);
  assert.match(run(24, 12, true).errors, /monde 1 : draw seulement sur le boss/);
});

test("strict format: read as text, JSON only, never run", () => {
  const { parseStrict, formatStrict, MAX_PACK_SIZE } = require("../../js/core/pack-rules.js");
  const body = '{ "path": "cm1/maths/x", "lang": "fr", "worlds": [] }';
  assert.deepStrictEqual(parseStrict("window.registerPack(" + body + ");"), { path: "cm1/maths/x", lang: "fr", worlds: [] });
  assert.ok(parseStrict("\uFEFF/* Source : cahier */\n/* deux */\nwindow.registerPack(" + body + ");\n\n"), "BOM, comments, final blank lines");
  const fails = (text, re) => assert.throws(() => parseStrict(text), re, JSON.stringify(text.slice(0, 80)));
  fails("window.registerPack({ path: \"x\" });", /JSON pur/);
  fails('window.registerPack({ "a": 1, });', /JSON pur/);
  fails("window.registerPack(" + body + "); alert(1);", /format strict/);
  fails("alert(1); window.registerPack(" + body + ");", /format strict attendu/);
  fails("/* a */ alert(1); /* b */ window.registerPack(" + body + ");", /format strict attendu/, "no code hidden between two comments");
  fails("// note\nwindow.registerPack(" + body + ");", /format strict attendu/);
  fails("window.registerPack(" + body + ", alert(1));", /JSON pur/);
  fails("window.registerPack([1]);", /un objet/);
  fails("window.registerPack(" + body + ");" + " ".repeat(MAX_PACK_SIZE), /trop gros/);
  fails("window.GAME_DATA = {};", /format strict attendu/);
  const text = formatStrict({ path: "cm1/maths/x", t: "*/ alert(1) /*" }, "Créé avec l'éditeur */ alert(2) /*");
  assert.deepStrictEqual(parseStrict(text), { path: "cm1/maths/x", t: "*/ alert(1) /*" });
  assert.ok(!/\*\/ alert\(2\)/.test(text), "a header cannot close its comment");
});

test("strict format: every pack and fixture pack file of the repo", () => {
  const { parseStrict } = require("../../js/core/pack-rules.js");
  const list = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => d.isDirectory() ? list(path.join(dir, d.name)) : d.name.endsWith(".js") ? [path.join(dir, d.name)] : []);
  const files = list(path.join(ROOT, "packs")).filter((f) => f !== path.join(ROOT, "packs", "catalog.js")).concat(list(path.join(ROOT, "tests", "fixtures", "packs")), list(FIX).filter((f) => !f.endsWith("registers-twice.js")));
  assert.ok(files.length > 20);
  for (const f of files) assert.doesNotThrow(() => parseStrict(fs.readFileSync(f, "utf8")), path.relative(ROOT, f));
});

test("inlineList: an enumeration left in a sentence is a tip; a bullet list or plain prose is not", () => {
  const { inlineList } = require("../../js/core/pack-rules.js");
  assert.ok(inlineList("Des **noms** : but, navigateur, côte, ile."));
  assert.ok(inlineList("On convertit d'abord : 1 m = 100 cm ; 1 km = 1 000 m."));
  assert.ok(inlineList("Noms : but, ile · adjectifs : géant, isolé."));
  assert.ok(inlineList("Deux formes : [[a|verbe avoir]] ; à."), "2 items between « ; »");
  assert.ok(!inlineList("On peut dire « avait » : c'est le verbe avoir, **a**."), "a reasoning is prose");
  assert.ok(!inlineList("La capitale : Washington, D.C. (pas New York)."), "2 items between commas: too unsure");
  assert.ok(!inlineList("Des **noms** :\n- but\n- côte"), "already a bullet list");
  assert.ok(!inlineList("Le résultat est 3,7 L : on divise par 10."), "a decimal comma is not a separator");
  assert.ok(!inlineList("Astuce : remplace par « avait », si ça marche, c'est le verbe avoir qui convient ici sans doute."), "long parts are prose");
  assert.ok(!inlineList("Pas de liste ici, juste une phrase."));
  assert.ok(!inlineList("Table de 7 : 7, 14, 21, 28…"), "a sequence of numbers stays in line");
});

const Rules = require("../../js/core/pack-rules.js");

test("exercise ids: UUID v4, unique in the pack, required in the repo packs only", () => {
  const A = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60", B = "6f1e2d3c-4b5a-4968-8776-5a4b3c2d1e0f";
  const q = (id) => (id === undefined ? { type: "question", prompt: "p", explanation: "e", answers: ["a"] } : { id, type: "question", prompt: "p", explanation: "e", answers: ["a"] });
  const run = (exercises, opts) => {
    const errors = [];
    Rules.validateContent({ worlds: [{ id: 1, title: "A", icon: "x", color: "#123456", lesson: { points: ["p"] }, exercises }] }, (m) => errors.push(m), () => {}, opts);
    return errors;
  };
  assert.deepStrictEqual(run([q(A), q(B)]), []);
  assert.deepStrictEqual(run([q(), q()]), [], "a private course may have no id");
  assert.ok(run([q(A), q()], { requireIds: true }).some((m) => /id manquant/.test(m)));
  assert.ok(run([q(A), q(A)]).some((m) => /en double dans le pack/.test(m)));
  assert.ok(run([q("phases-03")]).some((m) => /UUID v4/.test(m)));
  assert.ok(run([q(A.toUpperCase())]).some((m) => /UUID v4/.test(m)), "lower case only");
  assert.ok(run([q(42)]).some((m) => /UUID v4/.test(m)));
});

test("exercise ids: an id used in two packs is reported", () => {
  const fs = require("fs");
  const os = require("os");
  const { duplicateIds } = require("../../tools/validate-pack.js");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rq-ids-"));
  const A = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
  const write = (name, id) => {
    const f = path.join(dir, name);
    fs.writeFileSync(f, Rules.formatStrict({ path: "cm2/histoire/" + name.replace(".js", ""), lang: "fr", worlds: [{ id: 1, exercises: [{ id, type: "question" }] }] }));
    return f;
  };
  const a = write("a.js", A), b = write("b.js", A), c = write("c.js", "6f1e2d3c-4b5a-4968-8776-5a4b3c2d1e0f");
  assert.strictEqual(duplicateIds([a, b, c]).length, 1);
  assert.deepStrictEqual(duplicateIds([a, c]), []);
  fs.rmSync(dir, { recursive: true });
});

test("pack:ids adds missing ids, keeps the existing ones and the header, reuses the ids of the git version", () => {
  const { addIds, processText } = require("../../tools/pack-ids.js");
  const A = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60", B = "6f1e2d3c-4b5a-4968-8776-5a4b3c2d1e0f";
  const ex = (prompt, extra = {}) => ({ type: "question", prompt, explanation: "e", answers: ["a"], ...extra });
  // header kept, id first, an existing id never changed
  const src = "/* Source : cahier */\n" + Rules.formatStrict({ path: "cm2/histoire/x", lang: "fr", worlds: [{ id: 1, exercises: [ex("p1", { id: A }), ex("p2")] }] });
  const r = processText(src, null);
  assert.ok(r.text.startsWith("/* Source : cahier */\nwindow.registerPack("));
  const pack = Rules.parseStrict(r.text);
  assert.strictEqual(pack.worlds[0].exercises[0].id, A);
  assert.match(pack.worlds[0].exercises[1].id, Rules.UUID_RE);
  assert.strictEqual(Object.keys(pack.worlds[0].exercises[1])[0], "id");
  assert.deepStrictEqual([r.reused, r.created], [0, 1]);
  assert.strictEqual(processText(r.text, null).text, r.text, "nothing to add: the file is not rewritten");
  // a generator wrote the pack again without ids: same content → same id; same unique prompt → same id
  const old = { worlds: [{ id: 1, exercises: [ex("p1", { id: A }), ex("p2", { id: B }), ex("twice", { id: "11111111-1111-4111-8111-111111111111" }), ex("twice", { id: "22222222-2222-4222-8222-222222222222" })] }] };
  const regen = { worlds: [{ id: 1, exercises: [ex("p1"), ex("p2", { explanation: "corrigée" }), ex("twice"), ex("new")] }] };
  const counts = addIds(regen, old);
  const ids = regen.worlds[0].exercises.map((e) => e.id);
  assert.strictEqual(ids[0], A, "same content");
  assert.strictEqual(ids[1], B, "same prompt, used once");
  assert.ok(![A, B].includes(ids[3]) && Rules.UUID_RE.test(ids[3]), "a new exercise gets a new id");
  assert.strictEqual(new Set(ids).size, 4);
  assert.deepStrictEqual(counts, { reused: 3, created: 1 }, "the first « twice » matches by content");
  // an exercise moved to another world is a new one there
  const moved = { worlds: [{ id: 2, exercises: [ex("p1")] }] };
  addIds(moved, old);
  assert.notStrictEqual(moved.worlds[0].exercises[0].id, A);
});

test("calculator on a world: true (allowed) or false (not allowed), nothing else", () => {
  const run = (calculator) => {
    const errors = [];
    Rules.validateContent({ worlds: [{ id: 1, title: "A", icon: "x", color: "#123456", lesson: { points: ["p"] }, calculator,
      exercises: [{ type: "question", prompt: "p", explanation: "e", answers: ["a"] }] }] }, (m) => errors.push(m), () => {});
    return errors;
  };
  assert.deepStrictEqual(run(true), []);
  assert.deepStrictEqual(run(false), []);
  assert.deepStrictEqual(run(undefined), []);
  assert.ok(run("oui").some((m) => /calculator doit être true/.test(m)));
});

test("fraction(a/b): well formed in every text shown; a fill with a fraction to complete, answers written fraction(a/b)", () => {
  const Rules = require("../../js/core/pack-rules.js");
  const check = (ex) => {
    const errors = [], warnings = [];
    Rules.validateExercise(Object.assign({ prompt: "p", explanation: "e" }, ex), "ex", { err: (m) => errors.push(m), warn: (m) => warnings.push(m) });
    return { errors, warnings };
  };
  const fill = (sentence, answers) => check({ type: "fill", sentence, answers });
  // syntax, in any field of an exercise
  assert.deepStrictEqual(check({ type: "mcq", prompt: "Prends fraction( 3 / 4 ).", options: ["fraction(1/2)", "fraction(x/2)", "20/100"], answer: 0 }).errors, []);
  for (const bad of ["fraction(3/)", "fraction(3/4", "fraction(/4)", "fraction(1/2/3)", "fraction((1)/2)", "fraction(1\n/2)"]) {
    assert.match(check({ type: "mcq", options: ["a", bad], answer: 0 }).errors.join(" | "), /syntaxe fraction\(a\/b\) mal formée/, bad);
  }
  assert.match(check({ type: "mcq", options: ["a", "b"], answer: 0, explanation: "fraction(1/" }).errors.join(" | "), /mal formée/);
  // blanks
  for (const [s, a] of [["73 centièmes = fraction(___/100)", ["fraction(73/100)"]], ["fraction(73/___)", ["fraction( 73 / 100 )"]],
    ["fraction(___/___)", ["fraction(1/2)", "fraction(2/4)"]], ["fraction(1/2) + fraction(1/4) = fraction(___/4)", ["fraction(3/4)"]]]) {
    assert.deepStrictEqual(fill(s, a), { errors: [], warnings: [] }, s);
  }
  assert.match(fill("___ et fraction(___/2)", ["fraction(1/2)"]).errors.join(" | "), /2 trous dans la phrase, il faut une réponse par trou/);
  assert.match(fill("fraction(___/2) et fraction(___/3)", ["fraction(1/2)"]).errors.join(" | "), /une réponse par trou/);
  assert.match(fill("Rien à compléter.", ["x"]).errors.join(" | "), /sentence doit contenir au moins un trou ___/);
  assert.match(fill("fraction(1___/4)", ["fraction(1/4)"]).errors.join(" | "), /le trou ___ remplace tout le numérateur ou tout le dénominateur/);
  assert.match(fill("fraction(___/100)", ["73/100"]).errors.join(" | "), /answers\[0\] "73\/100" : la phrase a une fraction à compléter, chaque réponse s'écrit fraction\(a\/b\)/);
  assert.match(fill("fraction(___/100)", ["fraction(73/10)"]).errors.join(" | "), /dénominateur "10" différent de celui écrit dans la phrase \("100"\)/);
  assert.match(fill("fraction(73/___)", ["fraction(7/100)"]).errors.join(" | "), /numérateur "7" différent/);
  assert.match(fill("fraction(1/2) + fraction(1/4) = ___", ["fraction(3/4)"]).warnings.join(" | "), /mets le trou dans la fraction/);
  assert.strictEqual(Rules.plain("**fraction( 3 / 4 )**"), "3/4");
  // documents and lessons too
  const errors = [];
  Rules.validateContent({ documents: [{ id: 1, title: "T", text: "fraction(1/" }], worlds: [{ id: 1, title: "M", icon: "x", color: "#123456",
    lesson: { title: "L", points: ["fraction(1/2", "fraction(1/2)"], examples: [] },
    exercises: [{ type: "mcq", prompt: "p", explanation: "e", options: ["a", "b"], answer: 0 }] }] }, (m) => errors.push(m), () => {});
  assert.match(errors.join(" | "), /documents\[0\] : syntaxe fraction/);
  assert.match(errors.join(" | "), /monde 1 leçon : syntaxe fraction/);
});

test("question with fraction answers: all fraction(a/b) gives two boxes, a mix or multiline is a tip", () => {
  const Rules = require("../../js/core/pack-rules.js");
  const check = (ex) => {
    const errors = [], warnings = [];
    Rules.validateExercise(Object.assign({ type: "question", prompt: "p", explanation: "e" }, ex), "ex", { err: (m) => errors.push(m), warn: (m) => warnings.push(m) });
    return { errors, warnings };
  };
  assert.deepStrictEqual(check({ answers: ["fraction(73/100)", "fraction(146/200)"] }), { errors: [], warnings: [] });
  assert.deepStrictEqual(check({ answers: ["fraction(3/4) de litre", "0,75 L"] }), { errors: [], warnings: [] }, "a fraction inside a sentence: the text box");
  assert.match(check({ answers: ["fraction(3/4)", "0,75"] }).warnings.join(" | "), /certaines réponses sont fraction\(a\/b\) seules, d'autres non/);
  assert.match(check({ answers: ["fraction(3/4)"], multiline: true }).warnings.join(" | "), /réponses fraction\(a\/b\) avec multiline/);
  assert.match(check({ answers: ["fraction(3/"] }).errors.join(" | "), /syntaxe fraction\(a\/b\) mal formée/);
});

test("fill with several blanks: one answer per ___ (text or list), no fraction( in a box, 6 boxes at most", () => {
  const Rules = require("../../js/core/pack-rules.js");
  const fill = (sentence, answers) => {
    const errors = [], warnings = [];
    Rules.validateExercise({ type: "fill", prompt: "p", explanation: "e", sentence, answers }, "ex", { err: (m) => errors.push(m), warn: (m) => warnings.push(m) });
    return { errors, warnings };
  };
  const calc = "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)";
  assert.deepStrictEqual(fill(calc, ["3", "2", ["5", "cinq"]]), { errors: [], warnings: [] });
  assert.deepStrictEqual(fill("Le ___ et le ___.", ["chat", "chien"]), { errors: [], warnings: [] });
  assert.deepStrictEqual(fill("fraction(___/___) = ___", ["1", "2", "0,5"]), { errors: [], warnings: [] });
  assert.match(fill(calc, ["3", "2"]).errors.join(" | "), /answers : 3 trous dans la phrase, il faut une réponse par trou, dans l'ordre \(reçu 2\)/);
  assert.match(fill(calc, ["3", [], "5"]).errors.join(" | "), /answers\[1\] : la réponse du trou 2/);
  assert.match(fill(calc, ["3", ["2", ""], "5"]).errors.join(" | "), /answers\[1\] : la réponse du trou 2/);
  assert.match(fill(calc, ["3", "2", "fraction(5/12)"]).errors.join(" | "), /answers\[2\] : un trou attend un nombre ou un mot, pas fraction/);
  assert.match(fill(calc, ["3", "[[2|deux]]", "5"]).errors.join(" | "), /\[\[\.\.\.\]\] interdit/);
  assert.match(fill("___ ___ ___ ___ ___ ___ ___", ["1", "2", "3", "4", "5", "6", "7"]).errors.join(" | "), /7 trous dans la phrase, 6 au plus/);
  assert.match(fill("fraction(1___/4) et ___", ["1", "2"]).errors.join(" | "), /le trou ___ remplace tout le numérateur/);
  // one blank: unchanged
  assert.deepStrictEqual(fill("fraction(___/100)", ["fraction(73/100)"]), { errors: [], warnings: [] });
  assert.deepStrictEqual(fill("Le ___ dort.", ["chat", "matou"]), { errors: [], warnings: [] });
});
