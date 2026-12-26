import { createRequire } from "node:module";
import { expect, test } from "vitest";
import { analyze } from "../../src/chapter-import";
import { CREATE_EXAMPLE, CREATE_PROMPT, UPDATE_PROMPT } from "../../src/llm-prompts";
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
