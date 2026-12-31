import { createRequire } from "node:module";
import { expect, test } from "vitest";
import { analyze, analyzeAll, MAX_CHAPTERS } from "../../src/chapter-import";
import { CREATE_EXAMPLE, CREATE_PROMPT, FRACTION_FILL_EXAMPLE, FRACTION_QUESTION_EXAMPLE, MULTI_FILL_EXAMPLE, UPDATE_PROMPT } from "../../src/llm-prompts";
import type { PackRulesLib } from "../../src/pack-rules";

const rules = createRequire(import.meta.url)("../../../js/core/pack-rules.js") as PackRulesLib;

test("the complete example of the prompt passes the pack rules without error", () => {
  const errors: string[] = [];
  const err = (m: string) => { errors.push(m); };
  rules.checkFormat(CREATE_EXAMPLE.format, err);
  rules.checkLang(CREATE_EXAMPLE.lang, err);
  expect(rules.validateMeta(CREATE_EXAMPLE.meta, err)).toBe(true);
  const warnings: string[] = [];
  rules.validateContent(CREATE_EXAMPLE, err, (m: string) => { warnings.push(m); });
  expect(errors).toEqual([]);
  expect(warnings).toEqual([]);
  // la consigne montre cet exemple tel quel : coller la réponse de l'IA qui le recopie donne un chapitre valide
  expect(CREATE_PROMPT).toContain(JSON.stringify(CREATE_EXAMPLE, null, 2));
  const imported = analyze(JSON.stringify(CREATE_EXAMPLE), rules);
  expect(imported.errors).toEqual([]);
  expect(imported.addedIds).toBe(17);
});

test("the creation prompt shows each of the 7 types, the format and ends with the course to paste", () => {
  for (const type of ["mcq", "sort", "match", "order", "fill", "spot", "question"]) expect(CREATE_PROMPT).toContain(`{"type":"${type}"`);
  expect(CREATE_PROMPT).toContain('"format": 1');
  expect(CREATE_PROMPT).toContain("Réponds seulement par le JSON");
  expect(CREATE_PROMPT.trimEnd().endsWith("Voici mon cours :")).toBe(true);
});

test("the update prompt keeps path, version, format and every id", () => {
  expect(UPDATE_PROMPT).toContain('Garde "path", "version" et "format" tels quels.');
  expect(UPDATE_PROMPT).toContain("N'invente jamais d'id");
  expect(UPDATE_PROMPT).toContain('Un nouvel exercice n\'a pas d\'"id"');
});

test("the creation prompt splits a long course, or one with distinct notions, into at most 5 chapters, in a JSON array", () => {
  expect(CREATE_PROMPT).toContain("## Un ou plusieurs chapitres");
  expect(CREATE_PROMPT).toContain(`Plusieurs chapitres, ${MAX_CHAPTERS} au plus, si le cours couvre plusieurs notions distinctes`);
  expect(CREATE_PROMPT).toContain("plus de 7 mondes");
  expect(CREATE_PROMPT).toContain("réponds par un tableau JSON [ { … }, { … } ]");
  expect(CREATE_PROMPT).toContain('"path" : "<niveau>/<matière>/<nom>"');
  expect(CREATE_PROMPT).toContain("Niveaux : cp, ce1, ce2, cm1, cm2, 6e");
  expect(CREATE_PROMPT).toContain("Matières : anglais, espagnol, francais, maths");
  // l'exemple deux fois, avec chacun son path : deux chapitres valides, niveau et matière lus dans le path
  const two = analyzeAll(JSON.stringify([{ path: "cm1/sciences/etats-de-l-eau", ...CREATE_EXAMPLE }, { path: "cm1/sciences/cycle-de-l-eau", ...CREATE_EXAMPLE }]), rules);
  expect(two.map((a) => [a.errors, a.warnings, a.level, a.subject])).toEqual([[[], [], "cm1", "sciences"], [[], [], "cm1", "sciences"]]);
  // la mise à jour reste à un seul chapitre
  expect(UPDATE_PROMPT).not.toContain("tableau JSON");
});

test("the prompts ask for fraction(a/b) in texts and a fraction to complete in a fill, whose example passes the rules", () => {
  expect(CREATE_PROMPT).toContain("fraction(a/b) : une fraction écrite comme dans un cahier");
  expect(CREATE_PROMPT).toContain("ne demande jamais de taper « 73/100 »");
  expect(CREATE_PROMPT).toContain(JSON.stringify(FRACTION_FILL_EXAMPLE));
  expect(UPDATE_PROMPT).toContain("Une fraction s'écrit fraction(a/b)");
  expect(UPDATE_PROMPT).toContain("dans le contrôle final, une \"question\" dont toutes les réponses sont fraction(a/b) seules");
  expect(CREATE_PROMPT).toContain(JSON.stringify(FRACTION_QUESTION_EXAMPLE));
  const errors: string[] = [];
  const warnings: string[] = [];
  const ctx = { err: (m: string) => { errors.push(m); }, warn: (m: string) => { warnings.push(m); } };
  const lib = rules as unknown as { validateExercise: (e: unknown, where: string, ctx: object) => void };
  lib.validateExercise(FRACTION_FILL_EXAMPLE, "fill", ctx);
  lib.validateExercise(FRACTION_QUESTION_EXAMPLE, "question", ctx);
  lib.validateExercise(MULTI_FILL_EXAMPLE, "multi", ctx);
  expect(CREATE_PROMPT).toContain(JSON.stringify(MULTI_FILL_EXAMPLE));
  expect(CREATE_PROMPT).toContain('"answers" a alors une entrée par "___"');
  expect(UPDATE_PROMPT).toContain('Un "fill" peut avoir plusieurs trous');
  expect(CREATE_PROMPT).toContain("sauf la barre entre deux nombres (14/07/1789 n'est pas « 14 07 1789 »)");
  expect(errors).toEqual([]);
  expect(warnings).toEqual([]);
});
