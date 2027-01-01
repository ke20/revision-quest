// Le serveur reproduit les contrôles de l'import de /suivi (app/src/chapter-import.ts) : ses constantes restent
// celles de /suivi et du contrat (oas/), ses niveaux et matières ceux du contrat, et normalize et les contrôles
// donnent les mêmes résultats que ceux de /suivi, importés ici (ses imports sans extension sont résolus en .ts).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { check, CONTENT_KEYS, FILE_KEYS, LEVELS, MAX_CONTENT_CHARS, MAX_DOCUMENTS, normalize, OPTIONAL_META_KEYS, rules, SUBJECTS, type Json } from "../src/rules.ts";
import { finalTest, mcq, META, question, world } from "./helpers.ts";

// les modules de app/src s'importent entre eux sans extension (Vite) : ./levels → ./levels.ts
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (e) {
      if (specifier.startsWith(".") && !/\.[a-z]+$/.test(specifier)) return next(specifier + ".ts", context);
      throw e;
    }
  },
});

/** La partie de app/src/chapter-import.ts comparée ici. */
interface SuiviImport {
  normalize(pack: Json, uuidRe: RegExp, uuid?: () => string): { content: Json; addedIds: number; replacedIds: number; addedFormat: boolean; dropped: string[]; nulls: string[] };
  analyzePack(pack: Json, rules: unknown, uuid?: () => string): { errors: string[]; warnings: string[] };
}
const suivi = (await import(new URL("../../app/src/chapter-import.ts", import.meta.url).href)) as SuiviImport;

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

/** Des chapitres à mettre en forme et à vérifier : ids manquants ou faux, format absent, letters, clés inconnues,
    null, erreurs de forme, contrôle final. Hors des deux contrôles propres au serveur : « contrôle final manquant »
    (dernier monde qui n'est pas fait de questions) et le caractère nul. */
const CASES: Json[] = [
  { format: 1, lang: "fr", meta: META, worlds: [world(1, [mcq(), { ...mcq("B ?"), id: 7 }, { ...mcq("C ?"), id: "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60" }])] },
  { path: "cm1/sciences/x", version: 3, lang: "fr", meta: { ...META, color: null, author: null }, letters: [{ id: 1, title: "T", text: "Un texte." }], extra: 1, worlds: [world(1, [{ ...mcq(), docId: 1 }])] },
  { format: 1, lang: "fr", meta: META, documents: null, letters: null, worlds: [world(1, [mcq()])] },
  { format: 1, lang: "de", meta: { title: "", icon: "x", extra: 1 }, worlds: [world(1, [{ ...mcq(), answer: 9 }])] },
  { format: 2, lang: "fr", meta: META, worlds: [world(1, [mcq()]), finalTest(2, 10)] },
  { format: 1, lang: "fr", meta: META, worlds: [world(1, [mcq()]), finalTest(2, 21)] },
  { format: 1, lang: "fr", meta: META, worlds: [world(1, [mcq()]), { ...finalTest(2, 10), exercises: [{ ...question(1), hint: "x" }, ...Array.from({ length: 9 }, (_, i) => question(i + 2))] }] },
  { format: 1, lang: "en", meta: META, worlds: [world(1, [mcq()]), finalTest(2, 10)] },
];

const counter = () => { let n = 0; return () => `00000000-0000-4000-8000-${String(n++).padStart(12, "0")}`; };

test("normalize donne le même contenu que celui de /suivi", () => {
  for (const pack of CASES) {
    const a = suivi.normalize(structuredClone(pack), rules.UUID_RE, counter());
    const { reusedIds, ...b } = normalize(structuredClone(pack), counter());
    assert.equal(reusedIds, 0);
    assert.deepEqual(b, a, JSON.stringify(pack).slice(0, 80));
  }
});

test("les contrôles donnent les mêmes erreurs et conseils que l'import de /suivi", () => {
  for (const pack of CASES) {
    const a = suivi.analyzePack(structuredClone(pack), rules, counter());
    const c = check(normalize(structuredClone(pack), counter()).content);
    assert.deepEqual({ errors: [...c.errors, ...c.missing].sort(), warnings: c.warnings }, { errors: [...a.errors].sort(), warnings: a.warnings.filter((w) => !/^(clé|\d+ ids? d'exercice|1 id d'exercice)/.test(w)) }, JSON.stringify(pack).slice(0, 80));
  }
});
