// Le serveur reproduit les contrôles de l'import de /suivi (app/src/chapter-import.ts) : ses constantes restent
// celles de /suivi et du contrat (oas/), et ses niveaux et matières ceux du contrat.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { CONTENT_KEYS, FILE_KEYS, LEVELS, MAX_CONTENT_CHARS, MAX_DOCUMENTS, OPTIONAL_META_KEYS, rules, SUBJECTS } from "../src/rules.ts";

const read = (path: string) => readFileSync(new URL("../../" + path, import.meta.url), "utf8");
const IMPORT = read("app/src/chapter-import.ts");
const COMMON = read("oas/schemas/common.yaml");
const COURSE = read("oas/schemas/course.yaml");

/** La valeur d'une constante exportée de chapter-import.ts (un nombre ou un tableau de textes). */
function constant(name: string): unknown {
  const m = new RegExp(`export const ${name} = ([^;]+?)(?: as const)?;`).exec(IMPORT);
  assert.ok(m, name);
  return JSON.parse((m[1] ?? "").replace(/_/g, ""));
}

/** L'énumération d'un schéma de common.yaml. */
function enumOf(schema: string): string[] {
  const m = new RegExp(`^${schema}:[\\s\\S]*?\\n  enum: \\[([^\\]]+)\\]`, "m").exec(COMMON);
  assert.ok(m, schema);
  return (m[1] ?? "").split(",").map((s) => s.trim());
}

test("mêmes constantes que l'import de /suivi", () => {
  assert.equal(constant("MAX_CONTENT_CHARS"), MAX_CONTENT_CHARS);
  assert.deepEqual(constant("CONTENT_KEYS"), [...CONTENT_KEYS]);
  assert.deepEqual(constant("FILE_KEYS"), [...FILE_KEYS]);
  assert.deepEqual(constant("OPTIONAL_META_KEYS"), [...OPTIONAL_META_KEYS]);
  assert.match(IMPORT, /rules\.checkFormat\(content\.format, err\);\n\s*rules\.checkLang\(content\.lang, err\);\n\s*rules\.validateMeta\(content\.meta, err\);\n\s*rules\.validateContent\(content, err, warn\);/);
  assert.match(IMPORT, new RegExp(`content\\.documents\\.length > ${MAX_DOCUMENTS}\\) err\\("${MAX_DOCUMENTS} documents au plus"\\)`));
});

test("niveaux, matières et format du contrat", () => {
  assert.deepEqual(LEVELS, enumOf("Level"));
  assert.deepEqual(SUBJECTS, enumOf("Subject"));
  const format = /format:\n(?:.*\n)*?\s+maximum: (\d+)/.exec(COURSE);
  assert.equal(Number(format?.[1]), rules.FORMAT);
  assert.match(COURSE, new RegExp(`documents:\\n(?:.*\\n)*?\\s+maxItems: ${MAX_DOCUMENTS}\\n`));
});

test("la page d'un chapitre dans /suivi est /chapitres/:id", () => {
  assert.match(read("app/src/router.ts"), /\{ path: "\/chapitres\/:id", name: "course"/);
  assert.match(read("app/src/router.ts"), /createWebHistory\("\/suivi\/"\)/);
});
