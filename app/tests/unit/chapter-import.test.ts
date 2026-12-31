import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { expect, test } from "vitest";
import { analyze, analyzeAll, CONTENT_KEYS, download, failedAnalysis, GAME_CODE_REFUSED, knownCourse, MAX_CHAPTERS, normalize, slug, stripFence, worldsSummary, type CourseContent } from "../../src/chapter-import";
import { CREATE_EXAMPLE } from "../../src/llm-prompts";
import type { PackRulesLib } from "../../src/pack-rules";

const rules = createRequire(import.meta.url)("../../../js/core/pack-rules.js") as PackRulesLib;

/** Un chapitre d'un monde, sans format ni id d'exercice, avec son chemin. */
const pack = (extra: object = {}) => ({
  path: "cm1/sciences/etats-eau",
  lang: "fr",
  meta: { title: "L'eau", description: "Les états de l'eau.", icon: "💧" },
  worlds: [{ id: 1, title: "États", icon: "🧊", color: "#0284C7", lesson: { title: "Trois états", points: ["Solide, liquide, gazeux."] }, exercises: [
    { type: "mcq", prompt: "La glace est…", options: ["solide", "liquide"], answer: 0, explanation: "Solide." },
    { id: "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60", type: "fill", prompt: "Complète.", sentence: "L'eau bout à ___ °C.", answers: ["100"], explanation: "100 °C." },
  ] }],
  ...extra,
});
let n = 0;
const uuid = () => "11111111-1111-4111-8111-" + String(++n).padStart(12, "0");

test("a JSON text: format added, ids given to exercises without one, path kept for the analysis only", () => {
  n = 0;
  const r = analyze(JSON.stringify(pack()), rules, uuid);
  expect(r.errors).toEqual([]);
  expect(r.path).toBe("cm1/sciences/etats-eau");
  expect(r.addedFormat).toBe(true);
  expect(r.addedIds).toBe(1);
  expect(r.level).toBe("cm1");
  expect(r.subject).toBe("sciences");
  expect(r.worlds).toBe(1);
  expect(r.exercises).toBe(2);
  expect(Object.keys(r.content ?? {})).toEqual(["format", "lang", "meta", "worlds"]);
  expect(r.content?.format).toBe(1);
  const exercises = r.content?.worlds[0]?.exercises as { id?: string }[];
  expect(exercises.map((e) => e.id)).toEqual(["11111111-1111-4111-8111-000000000001", "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60"]);
  // l'id en premier
  expect(Object.keys(exercises[0] ?? {})[0]).toBe("id");
});

test("keys in the order format, lang, meta, documents, worlds; unknown keys dropped with a tip", () => {
  const { content, dropped } = normalize({ worlds: [], extra: 1, documents: [], meta: {}, path: "x", lang: "fr", format: 1 }, rules.UUID_RE, uuid);
  expect(Object.keys(content)).toEqual(["format", "lang", "meta", "documents", "worlds"]);
  expect(dropped).toEqual(["extra"]);
  expect(analyze(JSON.stringify(pack({ notes: "à revoir" })), rules, uuid).warnings[0]).toContain("clé « notes » inconnue, retirée");
});

test("optional fields at null are removed (the contract refuses null), a required one stays an error", () => {
  const meta = { title: "L'eau", description: "Les états de l'eau.", icon: "💧", color: null, license: null, author: null, basedOn: null };
  const r = analyze(JSON.stringify(pack({ documents: null, meta })), rules, uuid);
  expect(r.errors).toEqual([]);
  expect(Object.keys(r.content ?? {})).toEqual(["format", "lang", "meta", "worlds"]);
  expect(r.content?.meta).toEqual({ title: "L'eau", description: "Les états de l'eau.", icon: "💧" });
  expect(r.warnings).toEqual(expect.arrayContaining(["clé « documents » vide (null), retirée", "clé « meta.color » vide (null), retirée", "clé « meta.basedOn » vide (null), retirée"]));
  // letters, l'ancien nom de documents : pris seulement s'il n'est pas null
  const docs = [{ id: 1, text: "Un texte." }];
  expect(normalize({ documents: null, letters: docs }, rules.UUID_RE, uuid).content.documents).toEqual(docs);
  const nullLetters = normalize({ letters: null, worlds: [] }, rules.UUID_RE, uuid);
  expect(["documents" in nullLetters.content, nullLetters.dropped, nullLetters.nulls]).toEqual([false, [], ["letters"]]);
  // une clé obligatoire à null : l'erreur des règles des packs
  const missing = analyze(JSON.stringify(pack({ meta: { title: "L'eau", description: null, icon: "💧" } })), rules, uuid);
  expect(missing.content).toBeNull();
  expect(missing.errors.join(" ")).toContain("description");
});

test("a text that could not be read: one error, nothing to send", () => {
  expect(failedAnalysis("Choisissez un fichier .json ou .js.")).toMatchObject({ content: null, errors: ["Choisissez un fichier .json ou .js."], warnings: [], version: null });
});

test("the strict format and a markdown code block around the answer of an AI", () => {
  const strict = "/* Mon cours */\nwindow.registerPack(" + JSON.stringify(pack(), null, 2) + ");\n";
  expect(analyze(strict, rules, uuid).errors).toEqual([]);
  const fenced = "Voici le chapitre :\n\n```json\n" + JSON.stringify(pack(), null, 2) + "\n```\nBonne révision !";
  expect(analyze(fenced, rules, uuid).errors).toEqual([]);
  expect(stripFence("```\n{\"a\":1}\n```")).toBe("{\"a\":1}");
  // jamais exécuté : du code autour de registerPack est refusé
  expect(analyze("window.registerPack(" + JSON.stringify(pack()) + "); alert(1);", rules).errors[0]).toMatch(/^Fichier de chapitre illisible : format strict/);
});

test("unreadable texts, game links and .cours files are refused with a message", () => {
  expect(analyze("", rules).errors).toEqual(["Le texte est vide : collez le chapitre écrit par l'IA, ou choisissez son fichier."]);
  expect(analyze("{ \"lang\": ", rules).errors[0]).toMatch(/^Le texte n'est pas du JSON valide/);
  expect(analyze("[1, 2]", rules).errors[0]).toMatch(/^Ce texte n'est pas un chapitre/);
  expect(analyze("Bonjour", rules).errors[0]).toMatch(/^Ce texte n'est pas un chapitre/);
  expect(analyze("https://revision-quest.fr/#cours=c.abc.12ab", rules).errors).toEqual([GAME_CODE_REFUSED]);
  expect(analyze("c.AbC-_d.1a2b3c", rules).errors).toEqual([GAME_CODE_REFUSED]);
  expect(analyze("x".repeat(1000001), rules).errors[0]).toMatch(/^Le texte est trop long/);
});

test("errors of the pack rules block, tips do not", () => {
  const bad = analyze(JSON.stringify(pack({ format: 2, lang: "de", meta: { title: "**L'eau**", description: "x", icon: "💧" } })), rules, uuid);
  expect(bad.content).toBeNull();
  expect(bad.errors).toEqual([
    "format 2 : ce cours est écrit pour une version plus récente du jeu, recharge la page",
    'lang doit être "fr", "en" ou "es" (reçu : "de")',
    "meta.title : texte simple seulement (pas de ** ni de [[...]])",
  ]);
  // un monde sans couleur : un conseil
  const tip = pack();
  delete (tip.worlds[0] as { color?: string }).color;
  const r = analyze(JSON.stringify(tip), rules, uuid);
  expect(r.errors).toEqual([]);
  expect(r.warnings).toContain("monde 1 : color manquante");
  expect(r.content).not.toBeNull();
});

test("an exercise id that is not a UUID v4 is replaced, with a tip; a valid id is kept, even twice", () => {
  n = 0;
  const p = pack();
  const exercises = p.worlds[0]?.exercises as { id?: unknown }[];
  exercises[0] = { ...exercises[0], id: 1 };
  exercises.push({ ...exercises[1], id: "ex-3" });
  const r = analyze(JSON.stringify(p), rules, uuid);
  expect(r.errors).toEqual([]);
  expect(r.addedIds).toBe(2);
  expect(r.warnings).toContain("2 ids d'exercice remplacés (un id d'exercice est un UUID v4, ajouté à l'import)");
  expect((r.content?.worlds[0]?.exercises as { id?: string }[]).map((e) => e.id)).toEqual(["11111111-1111-4111-8111-000000000001", "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60", "11111111-1111-4111-8111-000000000002"]);
  // un id valide en double : gardé, les règles signalent le doublon
  const twice = pack();
  (twice.worlds[0]?.exercises[0] as { id?: string }).id = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
  const dup = analyze(JSON.stringify(twice), rules, uuid);
  expect(dup.addedIds).toBe(0);
  expect(dup.errors[0]).toContain("en double dans le pack");
});

test("letters, the older name of documents, becomes documents", () => {
  const p = pack({ letters: [{ id: "lettre", title: "Une lettre", text: "Bonjour." }] });
  (p.worlds[0]?.exercises[0] as { docId?: string }).docId = "lettre";
  const r = analyze(JSON.stringify(p), rules, uuid);
  expect(r.errors).toEqual([]);
  expect(r.warnings).toEqual([]);
  expect(Object.keys(r.content ?? {})).toEqual(["format", "lang", "meta", "documents", "worlds"]);
  expect(r.content?.documents).toEqual([{ id: "lettre", title: "Une lettre", text: "Bonjour." }]);
  // avec documents : letters est une clé de trop, retirée
  expect(analyze(JSON.stringify(pack({ documents: [], letters: [] })), rules, uuid).warnings[0]).toContain("clé « letters » inconnue, retirée");
});

test("too big a content is refused (300 000 characters of JSON, like the API)", () => {
  const big = pack({ meta: { title: "L'eau", description: "Les états.", icon: "💧" } });
  (big.worlds[0]?.lesson.points as string[]).push("a".repeat(300000));
  expect(analyze(JSON.stringify(big), rules, uuid).errors.at(-1)).toMatch(/^chapitre trop gros \(300\s\d{3} caractères, 300\s000 au plus\)$/);
});

test("level and subject come from the path only when both are in the contract", () => {
  expect(analyze(JSON.stringify(pack({ path: "5e/maths/perso-1" })), rules, uuid)).toMatchObject({ level: "5e", subject: "maths" });
  expect(analyze(JSON.stringify(pack({ path: "5e/latin/cours" })), rules, uuid)).toMatchObject({ level: null, subject: null });
  expect(analyze(JSON.stringify(pack({ path: "cours" })), rules, uuid)).toMatchObject({ level: null, subject: null, path: "cours" });
  const withoutPath: { path?: string } = pack();
  delete withoutPath.path;
  expect(analyze(JSON.stringify(withoutPath), rules, uuid)).toMatchObject({ level: null, subject: null, path: null });
});

test("several chapters: a JSON array, each analysed on its own; a single chapter stays as with analyze", () => {
  n = 0;
  const all = analyzeAll(JSON.stringify([pack(), pack({ path: "cm1/sciences/cycle-eau", meta: { title: "Le cycle", description: "Le cycle de l'eau.", icon: "🌧️" } })]), rules, uuid);
  expect(all.map((a) => [a.errors, a.title, a.path, a.level, a.subject, a.worlds, a.exercises, a.addedIds])).toEqual([
    [[], "L'eau", "cm1/sciences/etats-eau", "cm1", "sciences", 1, 2, 1],
    [[], "Le cycle", "cm1/sciences/cycle-eau", "cm1", "sciences", 1, 2, 1],
  ]);
  expect(all.every((a) => a.content !== null && Object.keys(a.content)[0] === "format")).toBe(true);
  n = 0;
  const one = analyzeAll(JSON.stringify(pack()), rules, uuid);
  n = 0;
  expect(one).toEqual([analyze(JSON.stringify(pack()), rules, uuid)]);
  // une mise à jour (analyze) lit un seul chapitre
  expect(analyze(JSON.stringify([pack(), pack({ path: "cm1/sciences/autre" })]), rules).errors).toEqual(["Ce texte contient 2 chapitres : collez-en un seul."]);
  expect(analyze("[]", rules).errors[0]).toMatch(/^Ce texte n'est pas un chapitre/);
  expect(analyze("[1, 2]", rules).errors[0]).toMatch(/^Ce texte n'est pas un chapitre/);
  expect(analyzeAll("[" + JSON.stringify(pack()), rules)[0]?.errors[0]).toMatch(/^Le texte n'est pas du JSON valide .*du « \[ » du début au « \] » de la fin\.$/);
});

test("several chapters: one markdown code block each, with sentences around; an unreadable block keeps its place", () => {
  const block = (p: object) => "```json\n" + JSON.stringify(p, null, 2) + "\n```";
  const answer = `Voici le chapitre 1 :\n${block(pack())}\n\nEt le chapitre 2 :\n${block(pack({ path: "cm1/sciences/cycle-eau" }))}\nBonne révision !`;
  expect(analyzeAll(answer, rules, uuid).map((a) => [a.errors, a.path])).toEqual([[[], "cm1/sciences/etats-eau"], [[], "cm1/sciences/cycle-eau"]]);
  // un bloc coupé (réponse trop longue de l'IA) : son erreur à sa place, les autres chapitres restent
  const cut = `${block(pack())}\n\`\`\`json\n{ "lang": "fr", "meta":\n\`\`\`\n${block(pack({ path: "cm1/sciences/autre" }))}`;
  const read = analyzeAll(cut, rules, uuid);
  expect(read.map((a) => a.content !== null)).toEqual([true, false, true]);
  expect(read[1]?.errors[0]).toMatch(/^Bloc de code 2 : Le texte n'est pas du JSON valide/);
  // un seul bloc : lu comme avant
  expect(analyzeAll("Voici :\n" + block(pack()), rules, uuid).map((a) => a.errors)).toEqual([[]]);
});

test("several chapters: at most 5 per import, the same path twice is an error, a chapter in error leaves the others", () => {
  const six = Array.from({ length: MAX_CHAPTERS + 1 }, (_, i) => pack({ path: "cm1/sciences/eau-" + i }));
  expect(analyzeAll(JSON.stringify(six), rules, uuid)).toEqual([expect.objectContaining({ content: null, errors: ["Ce texte contient 6 chapitres : 5 au plus par import. Importez les autres ensuite, ou demandez à l'IA d'en regrouper."] })]);
  expect(analyzeAll(JSON.stringify(six.slice(0, MAX_CHAPTERS)), rules, uuid).every((a) => a.content !== null)).toBe(true);

  const twice = analyzeAll(JSON.stringify([pack(), pack({ path: "cm1/sciences/autre" }), pack()]), rules, uuid);
  expect(twice.map((a) => a.content !== null)).toEqual([true, true, false]);
  expect(twice[2]?.errors).toEqual(["même « path » que le chapitre 1 (cm1/sciences/etats-eau) : chaque chapitre a le sien"]);
  // sans path : pas de doublon possible, niveau et matière à choisir
  const noPath = (): object => { const p: { path?: string } = pack(); delete p.path; return p; };
  expect(analyzeAll(JSON.stringify([noPath(), noPath()]), rules, uuid).map((a) => [a.errors, a.level])).toEqual([[[], null], [[], null]]);

  const bad = analyzeAll(JSON.stringify([pack(), pack({ path: "cm1/sciences/autre", meta: { title: "**Gras**", description: "x", icon: "💧" } })]), rules, uuid);
  expect(bad[0]?.content).not.toBeNull();
  expect(bad[1]).toMatchObject({ content: null, title: "**Gras**", errors: ["meta.title : texte simple seulement (pas de ** ni de [[...]])"] });
});

test("a chapter already in the list is recognised by its path", () => {
  const list = [{ id: "a", path: "cm1/sciences/perso-a" }, { id: "b", path: "5e/maths/perso-b" }];
  expect(knownCourse("5e/maths/perso-b", list)?.id).toBe("b");
  expect(knownCourse("5e/maths/autre", list)).toBeNull();
  expect(knownCourse(null, list)).toBeNull();
});

test("the downloaded file: indented JSON with its path and version, named after the title", () => {
  const content = CREATE_EXAMPLE as unknown as CourseContent;
  const file = download({ path: "cm1/sciences/perso-1", version: 3, content });
  expect(file.name).toBe("les-etats-de-l-eau.json");
  expect(Object.keys(JSON.parse(file.text))).toEqual(["path", "version", "format", "lang", "meta", "worlds"]);
  expect(file.text).toContain('\n  "path": "cm1/sciences/perso-1",\n  "version": 3,\n  "format": 1,');
  // relu tel quel : même chemin, même version (base de la mise à jour, hors du contenu), mêmes id, rien d'ajouté
  const again = analyze(file.text, rules);
  expect(again.path).toBe("cm1/sciences/perso-1");
  expect(again.version).toBe(3);
  expect(again.warnings).toEqual([]);
  expect(again.content && Object.keys(again.content)).toEqual(["format", "lang", "meta", "worlds"]);
  expect(again.addedFormat).toBe(false);
  expect(slug("  Œuvres — 5e !  ")).toBe("uvres-5e");
  expect(slug("???")).toBe("chapitre");
  expect(worldsSummary(content).map((w) => [w.title, w.exercises, w.boss])).toEqual([["Les trois états", 7, false], ["Contrôle final", 10, true]]);
});

test("a version that is not a positive integer is ignored, with a warning", () => {
  const text = JSON.stringify({ path: "cm1/sciences/perso-1", version: "3", ...CREATE_EXAMPLE });
  const read = analyze(text, rules);
  expect(read.version).toBeNull();
  expect(read.warnings).toContain("clé « version » ignorée : ce n'est pas un nombre entier positif (gardez celle du fichier téléchargé)");
  expect(read.content && "version" in read.content).toBe(false);
  expect(analyze(JSON.stringify(CREATE_EXAMPLE), rules).version).toBeNull();
});

test("the content keys are the properties of CourseContent in the contract (oas), in its order", () => {
  const yaml = readFileSync(resolve(import.meta.dirname, "../../../oas/schemas/course.yaml"), "utf8");
  const block = yaml.split(/\n(?=\S)/).find((b) => b.startsWith("CourseContent:")) ?? "";
  const properties = block.split("\n  properties:\n")[1] ?? "";
  expect([...CONTENT_KEYS]).toEqual([...properties.matchAll(/^ {4}([A-Za-z]+):/gm)].map((m) => m[1]));
});

test("recipients and classes of a subject", async () => {
  const { recipientsText, hasSubject } = await import("../../src/courses");
  expect(recipientsText({ children: [], classrooms: [] })).toBe("Personne");
  expect(recipientsText({ children: [{ childId: "a", name: "Léo" }, { childId: "b", name: "Zoé" }], classrooms: [{ classroomId: "c", name: "CM2 B" }] })).toBe("CM2 B, Léo et Zoé");
  expect(hasSubject({ subjects: null }, "maths")).toBe(true);
  expect(hasSubject({ subjects: ["anglais"] }, "maths")).toBe(false);
});
