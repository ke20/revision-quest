// Course editor (js/editor/model/): draft operations, course id, sentence labels, export, messages → plan nodes.
// The editor files are ES modules (js/editor/package.json: "type": "module"), imported here without a browser.
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const path = require("path");
const { pathToFileURL } = require("url");
const Rules = require("../../js/core/pack-rules.js");

const ROOT = path.resolve(__dirname, "..", "..");
const load = (rel) => import(pathToFileURL(path.join(ROOT, "js", "editor", "model", rel)).href);

/** Errors of one exercise checked alone by the shared rules. */
function exerciseErrors(ex) {
  const errors = [];
  Rules.validateExercise(ex, "ex", { err: (m) => errors.push(m), warn: () => {} });
  return errors;
}

/** What an author types in each form, field by field. */
const FILL = {
  mcq(e) { e.prompt = "Quelle est la capitale ?"; e.options = ["Paris", "Lyon", "Nice"]; e.answer = 0; },
  sort(e) {
    e.prompt = "Range les mots."; e.categories[0].label = "Noms"; e.categories[1].label = "Verbes";
    e.items = [{ text: "chat", cat: "c1" }, { text: "courir", cat: "c2" }, { text: "table", cat: "c1" }, { text: "manger", cat: "c2" }];
  },
  match(e) { e.prompt = "Relie."; e.pairs = [{ left: "cat", right: "chat" }, { left: "dog", right: "chien" }, { left: "bird", right: "oiseau" }]; },
  order(e, T) { e.prompt = "Remets dans l'ordre."; e.words = T.splitWords("Le chat dort."); e.translation = "The cat sleeps."; },
  fill(e) { e.prompt = "Complète."; e.sentence = "Le chat ___ sur le lit."; e.answers = ["dort", ""]; },
  spot(e, T) { e.prompt = "Touche le mot faux."; e.tokens = T.splitWords("Les élèves écoute la maîtresse."); e.wrongIndex = 2; e.correction = "écoutent"; },
  question(e) { e.prompt = "Qui signe l'Édit de Nantes ?"; e.answers = ["Henri IV", "Henri 4", ""]; }
};

test("every exercise type: the empty template is refused, the filled one passes the pack rules once exported", async () => {
  const { TYPE_LABELS, emptyExercise, typeLabel } = await load("templates.js");
  const T = await load("text.js");
  const D = await load("draft.js");
  const X = await load("export.js");
  assert.deepStrictEqual(TYPE_LABELS.map((t) => t[0]), Rules.TYPES, "the 7 types of the rules, in the same order");
  assert.strictEqual(typeLabel("spot"), "Trouver l'erreur");
  for (const [type] of TYPE_LABELS) {
    const ex = emptyExercise(type);
    assert.strictEqual(ex.type, type);
    assert.ok(exerciseErrors(ex).length > 0, type + ": an empty exercise is not valid yet");
    FILL[type](ex, T);
    ex.explanation = "Parce que.";
    const draft = D.newDraft(Rules.FORMAT);
    draft.pack.worlds[0].exercises.push(ex);
    const out = X.exportPack(draft).worlds[0].exercises[0];
    assert.deepStrictEqual(exerciseErrors(out), [], type + " filled");
    assert.ok(!("hint" in out), type + ": the empty hint is not written");
  }
});

test("slugify: course id from a title", async () => {
  const { slugify } = await load("text.js");
  assert.strictEqual(slugify("Les Fractions : moitiés & tiers !"), "les-fractions-moities-tiers");
  assert.strictEqual(slugify("  Œuvre d'été  "), "oeuvre-d-ete");
  assert.strictEqual(slugify("😀"), "");
  assert.ok(slugify("a".repeat(80)).length === 60);
  assert.strictEqual(slugify("a b ".repeat(40)).slice(-1) !== "-", true, "no dash at the end after cutting");
});

test("splitWords: labels like the packs (punctuation alone, apostrophes and decimals kept)", async () => {
  const { splitWords, joinWords } = await load("text.js");
  assert.deepStrictEqual(splitWords("Les élèves écoute la maîtresse."), ["Les", "élèves", "écoute", "la", "maîtresse", "."]);
  assert.deepStrictEqual(splitWords("Qu'elle est belle, l'arbre ?"), ["Qu'elle", "est", "belle", ",", "l'arbre", "?"]);
  assert.deepStrictEqual(splitWords("« Bonjour », dit-il : 0,75 kg."), ["«", "Bonjour", "»", ",", "dit-il", ":", "0,75", "kg", "."]);
  assert.deepStrictEqual(splitWords("   "), []);
  const words = ["Le", "chat", "dort", "."];
  assert.deepStrictEqual(splitWords(joinWords(words)), words, "join then split gives the same labels");
});

test("draft: plan operations (add, duplicate, delete, move) keep unique world ids", async () => {
  const D = await load("draft.js");
  const d = D.newDraft(Rules.FORMAT);
  const p = d.pack;
  assert.strictEqual(p.worlds.length, 1);
  assert.strictEqual(D.addWorld(p), 1);
  assert.strictEqual(D.duplicateWorld(p, 0), 1);
  assert.deepStrictEqual(p.worlds.map((w) => w.id), [1, 3, 2]);
  assert.match(p.worlds[1].title, /\(copie\)$/);
  assert.strictEqual(D.move(p.worlds, 2, -1), 1);
  assert.deepStrictEqual(p.worlds.map((w) => w.id), [1, 2, 3]);
  assert.strictEqual(D.move(p.worlds, 0, -1), 0, "first world cannot go up");
  assert.strictEqual(D.move(p.worlds, 2, 1), 2, "last world cannot go down");
  assert.strictEqual(D.deleteWorld(p, 2), 1);
  assert.strictEqual(p.worlds.length, 2);
  p.worlds[1].id = "fin";
  assert.strictEqual(D.nextWorldId(p.worlds), 2, "text ids are kept, numbers go on");

  const w = p.worlds[0];
  assert.strictEqual(D.addExercise(w, "mcq"), 0);
  assert.strictEqual(D.addExercise(w, "fill"), 1);
  w.exercises[0].prompt = "Q1";
  assert.strictEqual(D.duplicateExercise(w, 0), 1);
  assert.deepStrictEqual(w.exercises.map((e) => e.type), ["mcq", "mcq", "fill"]);
  w.exercises[1].prompt = "Q2";
  assert.strictEqual(w.exercises[0].prompt, "Q1", "a duplicate is a copy, not the same object");
  assert.strictEqual(D.move(w.exercises, 2, -1), 1);
  assert.deepStrictEqual(w.exercises.map((e) => e.type), ["mcq", "fill", "mcq"]);
  assert.strictEqual(D.deleteExercise(w, 2), 1);
  assert.strictEqual(D.deleteExercise(w, 0), 0);
  assert.strictEqual(D.deleteExercise(w, 0), -1, "nothing left to select");
});

test("draft: the id follows the title until it is changed or downloaded; restore and open are defensive", async () => {
  const D = await load("draft.js");
  const d = D.newDraft(Rules.FORMAT);
  assert.ok(D.isBlank(d));
  d.pack.worlds[0].lesson.points[0] = "Un point déjà écrit";
  assert.ok(!D.isBlank(d), "a written lesson is worth keeping");
  d.pack.worlds[0].lesson.points[0] = "";
  d.level = "cm1"; d.subject = "maths";
  D.setTitle(d, "Les fractions");
  assert.strictEqual(d.pack.path, "cm1/maths/les-fractions");
  assert.ok(!D.isBlank(d));
  d.locked = true;
  D.setTitle(d, "Autre titre");
  assert.strictEqual(d.slug, "les-fractions", "locked once downloaded");

  const back = D.restoreDraft(JSON.parse(JSON.stringify(d)));
  assert.strictEqual(back.pack.path, "cm1/maths/les-fractions");
  assert.strictEqual(back.locked, true);
  assert.strictEqual(D.restoreDraft({ v: 2 }), null);
  assert.strictEqual(D.restoreDraft("x"), null);

  const opened = D.draftFromPack({ path: "6e/histoire/rome", worlds: [{ id: 1, exercises: "x" }, 5] });
  assert.strictEqual(opened.locked, true, "an existing id is kept");
  assert.strictEqual(opened.slug, "rome");
  assert.deepStrictEqual(opened.pack.worlds[0].exercises, []);
  assert.deepStrictEqual(opened.pack.worlds[1].exercises, []);
  assert.strictEqual(opened.pack.meta.title, "");
  const noPath = D.draftFromPack({});
  assert.strictEqual(noPath.locked, false);
  assert.strictEqual(noPath.autoSlug, true);
});

test("export: optional empty fields removed, other keys kept in the usual order", async () => {
  const D = await load("draft.js");
  const X = await load("export.js");
  const d = D.draftFromPack({
    lang: "fr", path: "cm2/histoire/x", worlds: [{ id: 1, title: "A", subtitle: "", lesson: { title: "", points: ["p", ""], examples: [""] },
      exercises: [{ type: "order", prompt: "p", words: ["a", "b"], distractors: [""], alternatives: [[]], hint: " ", docId: "" }] }],
    meta: { title: "T", description: "D", icon: "📘", author: "" }, documents: [{ id: "d", text: "x" }], figures: 1
  });
  const out = X.exportPack(d);
  assert.deepStrictEqual(Object.keys(out), ["path", "format", "lang", "meta", "documents", "figures", "worlds"]);
  assert.strictEqual(out.format, 1, "added to an opened file without it");
  assert.strictEqual(D.restoreDraft({ v: 1, pack: {} }).pack.format, 1, "a draft saved without it");
  assert.strictEqual(D.draftFromPack({ format: 2 }).pack.format, 2, "never replaced");
  assert.strictEqual(X.exportPack(D.newDraft(2)).format, 2, "a new course: the current format");
  assert.ok(!("author" in out.meta));
  const w = out.worlds[0];
  assert.ok(!("subtitle" in w));
  assert.deepStrictEqual(w.lesson, { points: ["p"] });
  assert.deepStrictEqual(Object.keys(w.exercises[0]), ["id", "type", "prompt", "words"], "an exercise without id gets one, first");
  assert.match(w.exercises[0].id, Rules.UUID_RE);
  assert.strictEqual(d.pack.worlds[0].subtitle, "", "the draft itself is not changed");
});

test("report: every message of the rules goes to its plan node", async () => {
  const D = await load("draft.js");
  const X = await load("export.js");
  const d = D.newDraft(Rules.FORMAT);
  d.level = "cm2"; d.subject = "histoire";
  D.setTitle(d, "Mon cours");
  d.pack.meta.description = "Un cours.";
  D.addWorld(d.pack);
  d.pack.worlds[1].title = "Monde (2) ex 9 piège";
  D.addExercise(d.pack.worlds[1], "mcq");
  D.addExercise(d.pack.worlds[1], "fill");
  d.pack.worlds[1].color = "rouge";
  const pack = X.exportPack(d);
  const r = X.buildReport(pack, Rules);
  const keys = new Set(r.list.map((m) => m.key));
  assert.ok(keys.has("w:0"), "world 1 has no exercise");
  assert.ok(keys.has("l:0"), "world 1: empty lesson");
  assert.ok(keys.has("w:1"), "world 2: bad colour");
  assert.ok(keys.has("e:1:0") && keys.has("e:1:1"), "both exercises of world 2, despite its title");
  assert.ok(!keys.has("course"), "the course itself is fine: " + r.list.filter((m) => m.key === "course").map((m) => m.msg));
  assert.strictEqual(r.errors + r.warnings, r.list.length);
  const t = X.worldTotals(r, 1);
  assert.strictEqual(t.err, r.byKey["w:1"].err + r.byKey["e:1:0"].err + r.byKey["e:1:1"].err);

  assert.strictEqual(X.locate("meta.title manquant", pack), "course");
  assert.strictEqual(X.locate("documents[0] : text manquant", pack), "d:0", "a text to read has its own node");
  assert.strictEqual(X.locate("monde 1 leçon : ** (gras) non fermé", pack), "l:0");
  assert.strictEqual(X.locate("monde 1 : 7 points dans la leçon (5 max conseillé, reste court)", pack), "l:0");
  assert.strictEqual(X.locate("monde 1 : exercises doit être un tableau non vide", pack), "w:0");
  assert.strictEqual(X.locate("monde 2 (Monde (2) ex 9 piège) ex 2 [fill] : answers…", pack), "e:1:1");

  const noPath = X.buildReport(pack, Rules, { path: false, extra: [{ level: "err", msg: "Choisis un niveau", key: "course" }] });
  assert.strictEqual(noPath.byKey.course.err, 1);

  const newer = X.buildReport(Object.assign({}, pack, { format: 2 }), Rules);
  assert.strictEqual(newer.byKey.course.err, 1);
  assert.match(newer.byKey.course.msgs[0].msg, /^format 2 /);
});

test("texts to read: add with a free id, count and delete (the exercises lose the link), export and plan node", async () => {
  const D = await load("draft.js");
  const X = await load("export.js");
  const d = D.newDraft(Rules.FORMAT);
  const pack = d.pack;
  assert.strictEqual(D.addDocument(pack), 0);
  assert.strictEqual(pack.documents[0].id, "texte-1");
  pack.documents.push({ id: "texte-2", text: "x" });
  assert.strictEqual(D.addDocument(pack), 2);
  assert.strictEqual(pack.documents[2].id, "texte-3", "an id not used yet");
  pack.worlds[0].exercises.push({ type: "fill", docId: "texte-1" }, { type: "fill", docId: "texte-3" });
  assert.strictEqual(D.docUses(pack, "texte-1"), 1);
  assert.strictEqual(D.deleteDocument(pack, 0), 0);
  assert.ok(!("docId" in pack.worlds[0].exercises[0]), "the exercise no longer points to a deleted text");
  assert.strictEqual(pack.worlds[0].exercises[1].docId, "texte-3");
  pack.documents[1].title = "Titre";
  pack.documents[1].from = " ";
  pack.documents[1].screen = false;
  const out = X.exportPack(d);
  assert.deepStrictEqual(out.documents[1], { id: "texte-3", title: "Titre", text: "" }, "empty from and screen: false not written");
  assert.strictEqual(X.locate("documents[1] : text manquant", pack), "d:1");
  const letters = { worlds: [], letters: [{ id: 1, text: "Dear…" }] };
  assert.strictEqual(D.docsOf(letters), letters.letters, "an old file keeps its letters");
});

test("privacy: e-mail addresses, phone numbers and web links are found in every text of a course, with their place", async () => {
  const { findContacts } = await load("privacy.js");
  const found = (s) => findContacts({ meta: { title: s } }).map((c) => c.kind + ":" + c.found);
  assert.deepStrictEqual(found("écris à jean.dupont@gmail.com"), ["email:jean.dupont@gmail.com"]);
  for (const p of ["06 12 34 56 78", "06.12.34.56.78", "+33 6 12 34 56 78", "+44 20 7946 0958"]) assert.deepStrictEqual(found("appelle le " + p), ["phone:" + p]);
  for (const l of ["https://exemple.org/x", "www.monecole.fr", "monecole.fr/page", "ecole.ac-lyon.fr"]) assert.deepStrictEqual(found("va sur " + l), ["link:" + l]);
  // school texts are not contacts
  for (const s of ["3.5 + 2.25 = 5.75", "le nombre 1 234 567", "p.ex. un chat", "0,5 et 0.25", "Paris est en France.Lyon aussi", "le 14 juillet 1789"]) assert.deepStrictEqual(found(s), [], s);
  // the place, for the author
  const pack = { path: "cm2/francais/x", meta: { title: "T", basedOn: "cm2/francais/y" }, documents: [{ id: "d", text: "écrire à a@b.fr" }],
    worlds: [{ id: "w", lesson: { points: ["voir www.site.com"] }, exercises: [{ type: "mcq", prompt: "Q", explanation: "appelle 0612345678" }] }] };
  assert.deepStrictEqual(findContacts(pack).map((c) => c.kind + " @ " + c.where), ["email @ texte à lire 1", "link @ monde 1, leçon", "phone @ monde 1, exercice 1"]);
});

test("drag and drop in the plan: a world or an exercise goes before the node it is dropped on, also in another world", async () => {
  const { moveTo, moveExercise } = await load("draft.js");
  const l = ["a", "b", "c", "d"];
  assert.strictEqual(moveTo(l, 0, 2), 1); assert.deepStrictEqual(l, ["b", "a", "c", "d"]);
  assert.strictEqual(moveTo(l, 3, 0), 0); assert.deepStrictEqual(l, ["d", "b", "a", "c"]);
  assert.strictEqual(moveTo(l, 1, 4), 3); assert.deepStrictEqual(l, ["d", "a", "c", "b"]);
  assert.strictEqual(moveTo(l, 1, 1), 1); assert.strictEqual(moveTo(l, 1, 2), 1, "dropped on its own place: unchanged");
  assert.strictEqual(moveTo(l, 7, 0), 7); assert.deepStrictEqual(l, ["d", "a", "c", "b"], "out of range: unchanged");
  const pack = { worlds: [{ exercises: ["x1", "x2", "x3"] }, { exercises: ["y1"] }] };
  assert.deepStrictEqual(moveExercise(pack, 0, 0, 0, 3), { w: 0, e: 2 });
  assert.deepStrictEqual(pack.worlds[0].exercises, ["x2", "x3", "x1"]);
  assert.deepStrictEqual(moveExercise(pack, 0, 1, 1, 0), { w: 1, e: 0 });
  assert.deepStrictEqual(pack.worlds.map((w) => w.exercises), [["x2", "x1"], ["x3", "y1"]]);
  assert.deepStrictEqual(moveExercise(pack, 1, 1, 0, 2), { w: 0, e: 2 });
  assert.deepStrictEqual(pack.worlds.map((w) => w.exercises), [["x2", "x1", "y1"], ["x3"]]);
  assert.deepStrictEqual(moveExercise(pack, 0, 0, 5, 0), { w: 0, e: 0 }, "unknown world: unchanged");
});

test("exercise ids: a new, duplicated or copied exercise gets its own UUID; an opened one keeps its id", async () => {
  const D = await load("draft.js");
  const T = await load("templates.js");
  const ex = T.emptyExercise("mcq");
  assert.match(ex.id, Rules.UUID_RE);
  assert.strictEqual(Object.keys(ex)[0], "id");
  const kept = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
  const d = D.draftFromPack({ path: "cm2/histoire/x", lang: "fr", meta: {}, worlds: [{ id: 1, exercises: [{ id: kept, type: "question" }, { type: "mcq" }] }] });
  const w = d.pack.worlds[0];
  assert.strictEqual(w.exercises[0].id, kept, "an id is never changed");
  assert.match(w.exercises[1].id, Rules.UUID_RE, "an exercise without id gets one");
  const j = D.duplicateExercise(w, 0);
  assert.notStrictEqual(w.exercises[j].id, kept);
  assert.match(w.exercises[j].id, Rules.UUID_RE);
  const wj = D.duplicateWorld(d.pack, 0);
  const before = new Set(w.exercises.map((e) => e.id));
  assert.ok(d.pack.worlds[wj].exercises.every((e) => Rules.UUID_RE.test(e.id) && !before.has(e.id)), "a copied world has new exercise ids");
  const i = D.addExercise(w, "fill");
  assert.match(w.exercises[i].id, Rules.UUID_RE);
});

test("export: a fill with several blanks keeps its answers per box (texts and lists) and passes the rules", async () => {
  const D = await load("draft.js");
  const X = await load("export.js");
  const ex = { type: "fill", prompt: "Mets au même dénominateur.", explanation: "e",
    sentence: "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)", answers: ["3", ["2", "deux"], "5"] };
  const d = D.draftFromPack({ lang: "fr", path: "cm2/maths/x", meta: { title: "T", description: "D", icon: "📘" },
    worlds: [{ id: 1, title: "A", exercises: [ex] }] });
  const out = X.exportPack(d).worlds[0].exercises[0];
  assert.deepStrictEqual(out.answers, ["3", ["2", "deux"], "5"]);
  assert.deepStrictEqual(exerciseErrors(out), []);
});

test("fill answers: « | » separates the answers of one blank and never reaches the pack, whatever the order of typing", async () => {
  const T = await load("text.js");
  const D = await load("draft.js");
  const X = await load("export.js");
  const one = "fraction(1/4) = fraction(___/12)", two = one + " = fraction(___/24)";
  assert.strictEqual(T.severalBlanks(one), false);
  assert.strictEqual(T.severalBlanks(two), true);
  // typed with one blank, then a second blank added: « 3 | trois » becomes the list of box 1
  let answers = T.fillAnswers(two, ["3 | trois"]);
  assert.deepStrictEqual(answers, [["3", "trois"]]);
  answers = answers.concat(["6"]);
  // a blank removed: the answers spread over lines, no « | »
  assert.deepStrictEqual(T.fillAnswers(one, answers), ["3", "trois", "6"]);
  assert.deepStrictEqual(T.fillAnswers(one, ["chat | matou", "minou"]), ["chat", "matou", "minou"], "one blank: « | » makes lines");
  assert.deepStrictEqual(T.fillAnswers(two, ["3 |", " 6 "]), ["3", " 6 "], "a lone answer stays a text, as typed");
  // the export applies it: the file has lists, never a « | »
  const d = D.draftFromPack({ lang: "fr", path: "cm2/maths/x", meta: { title: "T", description: "D", icon: "📘" },
    worlds: [{ id: 1, title: "A", exercises: [{ type: "fill", prompt: "p", explanation: "e", sentence: two, answers: ["3 | trois", "6"] }] }] });
  const out = X.exportPack(d).worlds[0].exercises[0];
  assert.deepStrictEqual(out.answers, [["3", "trois"], "6"]);
  assert.deepStrictEqual(exerciseErrors(out), []);
  assert.ok(exerciseErrors({ type: "fill", prompt: "p", explanation: "e", sentence: one, answers: ["fraction(3/12) | fraction(6/24)"] }).some((m) => /« \| » interdit/.test(m)),
    "the rules refuse a « | » left in a pack");
});
