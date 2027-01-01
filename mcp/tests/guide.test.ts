// Le guide (mcp/guide/*.md) : chaque sujet a son fichier, et chaque exemple JSON passe les règles des packs du jeu
// (js/core/pack-rules.js), sans erreur ni conseil.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { guide, TOPICS } from "../src/guide.ts";
import { check, normalize, rules, type Content, type Json } from "../src/rules.ts";

const DIR = new URL("../guide/", import.meta.url);
const FILES = readdirSync(DIR).filter((f) => f.endsWith(".md"));

/** Les blocs ```json d'un texte, lus. */
function examples(text: string): Json[] {
  return [...text.matchAll(/```json\n([\s\S]*?)\n```/g)].map((m) => JSON.parse(m[1] ?? "") as Json);
}

const ALL = FILES.flatMap((f) => examples(readFileSync(new URL(f, DIR), "utf8")).map((example) => ({ file: f, example })));
/** Les documents des exemples : un exercice d'exemple peut en citer un (docId). */
const DOCUMENTS = ALL.map((a) => a.example).filter((e) => "text" in e && "id" in e && !("type" in e));

const lesson = { title: "La leçon", points: ["Un premier point.", "Un second point."], examples: ["Un exemple."] };
const world = (exercises: unknown[], extra: Json = {}): Json => ({ id: 1, title: "Un monde", icon: "📅", color: "#B45309", lesson, exercises, ...extra });
const mcq = { type: "mcq", prompt: "Quelle réponse ?", options: ["oui", "non"], answer: 0, explanation: "C'est **oui**." };
const content = (worlds: unknown[], documents?: unknown[]): Content => ({ format: 1, lang: "fr", meta: { title: "Exemple", description: "Un exemple du guide.", icon: "📘" }, ...(documents ? { documents } : {}), worlds });

/** Un exemple mis dans un chapitre minimal, selon sa forme : chapitre, monde, exercice, leçon, figure, tableau,
    document ou meta. */
function wrap(e: Json): Content[] {
  if ("worlds" in e) return [normalize(e).content];
  if ("exercises" in e) {
    const ex = e.exercises as Json[];
    const final = ex.length >= rules.BOSS_MIN && ex.every((x) => x.type === "question");
    return [content([e]), ...(final ? [content([world([mcq], { id: "avant" }), e])] : [])];
  }
  if ("type" in e) return [content([world([e])], "docId" in e ? DOCUMENTS : undefined)];
  if (Array.isArray(e.points)) return [content([world([mcq], { lesson: e })])];
  if ("rows" in e) return [content([world([mcq], { lesson: { ...lesson, tables: [e] } })]), content([world([{ ...mcq, table: e }])])];
  if ("frise" in e || "chain" in e || "map" in e || "draw" in e) return [content([world([mcq], { lesson: { ...lesson, figures: [e] } })]), content([world([{ ...mcq, figure: e }])])];
  if ("text" in e && "id" in e) return [content([world([mcq])], [e])];
  if ("title" in e && "description" in e && "icon" in e) return [{ ...content([world([mcq])]), meta: e }];
  throw new Error("exemple de forme inconnue : " + JSON.stringify(e).slice(0, 80));
}

test("un fichier par sujet, plus le sommaire qui les cite tous", () => {
  assert.deepEqual(FILES.sort(), [...TOPICS, "sommaire"].map((t) => t + ".md").sort());
  const index = guide();
  for (const t of TOPICS) {
    assert.ok(index.includes("`" + t + "`"), t);
    assert.ok(guide(t).startsWith("# "), t);
  }
});

test("le sommaire donne la règle des erreurs tolérées jusqu'à enregistrer", () => {
  const index = guide();
  assert.match(index, /\*\*Erreur de forme\*\*/);
  assert.match(index, /\*\*Manque de contenu\*\*, permis pendant l'écriture/);
  assert.match(index, /`enregistrer` n'accepte aucune erreur/);
});

test("chaque sujet a au moins un exemple JSON, et les 7 types d'exercices sont montrés", () => {
  for (const t of TOPICS) assert.ok(examples(guide(t)).length > 0, t);
  const types = new Set(ALL.map((a) => a.example.type).filter(Boolean));
  assert.deepEqual([...types].sort(), [...rules.TYPES].sort());
});

test("chaque exemple JSON du guide passe les règles des packs, sans erreur ni conseil", () => {
  assert.ok(ALL.length >= 25, `${ALL.length} exemples`);
  for (const { file, example } of ALL) {
    for (const c of wrap(example)) {
      const r = check(c);
      assert.deepEqual({ file, errors: r.errors, missing: r.missing, warnings: r.warnings }, { file, errors: [], missing: [], warnings: [] }, JSON.stringify(example).slice(0, 120));
    }
  }
});

test("les exemples n'écrivent aucun id d'exercice : le serveur les donne", () => {
  const ids = JSON.stringify(ALL.map((a) => a.example)).match(/[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-/g);
  assert.equal(ids, null);
});
