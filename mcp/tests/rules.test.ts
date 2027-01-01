// La vérification d'un contenu (rules.ts) : erreurs de manque de contenu reconnues dans les vrais messages de
// js/core/pack-rules.js, limites de l'import de /suivi, mise en forme (normalize).
import assert from "node:assert/strict";
import { test } from "node:test";
import { check, FINAL_TEST_MISSING, isMissing, MAX_CONTENT_CHARS, newPath, normalize, rules, type Content } from "../src/rules.ts";
import { finalTest, mcq, META, question, UUID_RE, world } from "./helpers.ts";

const content = (worlds: unknown[], extra: Partial<Content> = {}): Content => ({ format: 1, lang: "fr", meta: META, worlds, ...extra });

test("manque de contenu : chapitre sans monde, monde sans exercice, contrôle final pas encore écrit ou incomplet", () => {
  assert.deepEqual(check(content([])).missing, ["worlds doit être un tableau non vide"]);
  assert.deepEqual(check(content([world(1)])).missing, ["monde 1 : exercises doit être un tableau non vide"]);
  assert.deepEqual(check(content([world(1, [mcq()]), world(2, [mcq(), { ...question(1), hint: "x" }])])), { errors: [], missing: [FINAL_TEST_MISSING], warnings: [] });
  assert.deepEqual(check(content([world(1, [mcq()]), finalTest(2, 4)])).missing, ["monde 2 (boss) : 4 exercices, il en faut 10 à 20 (ou une réserve plus grande avec draw)"]);
  assert.deepEqual(check(content([world(1, [mcq()]), { ...finalTest(2, 11), draw: 12 }])).missing, ["monde 2 (boss) : 11 questions dans la réserve, il en faut au moins draw (12)"]);
  assert.deepEqual(check(content([world(1, [mcq()]), finalTest(2, 10)])), { errors: [], missing: [], warnings: [] });
});

test("erreur de forme : plus de 20 questions, un indice dans le contrôle final, un champ mal écrit", () => {
  const tooMany = check(content([world(1, [mcq()]), finalTest(2, 21)]));
  assert.equal(tooMany.missing.length, 0);
  assert.match(tooMany.errors[0] ?? "", /21 exercices, il en faut 10 à 20/);
  assert.equal(isMissing(tooMany.errors[0] ?? ""), false);
  const boss = finalTest(2, 10);
  (boss.exercises as Record<string, unknown>[])[0] = { ...question(1), hint: "Un indice." };
  assert.deepEqual(check(content([world(1, [mcq()]), boss])).errors, ["monde 2 (boss) ex 1 : pas d'indice dans le boss"]);
  assert.match(check(content([world(1, [{ ...mcq(), answer: 3 }])])).errors[0] ?? "", /answer 3 hors limites/);
});

test("les limites de l'import de /suivi : format, langue, meta, 100 documents, 300 000 caractères, caractère nul", () => {
  const ok = [world(1, [mcq()])];
  assert.match(check(content(ok, { format: 2 })).errors[0] ?? "", /format 2/);
  assert.match(check(content(ok, { lang: "de" })).errors[0] ?? "", /lang doit être/);
  assert.match(check(content(ok, { meta: { ...META, extra: 1 } })).errors[0] ?? "", /champ "extra" inconnu/);
  const docs = Array.from({ length: 101 }, (_, i) => ({ id: i, title: "T", text: "Un texte." }));
  assert.ok(check(content(ok, { documents: docs })).errors.includes("100 documents au plus"));
  const big = world(1, [{ ...mcq(), explanation: "x".repeat(MAX_CONTENT_CHARS) }]);
  assert.match(check(content([big])).errors.join("\n"), /chapitre trop gros/);
  assert.ok(check(content([world(1, [{ ...mcq(), prompt: "a\u0000b" }])])).errors.includes("caractère nul (\\u0000) interdit dans un chapitre"));
});

test("normalize : format ajouté, letters renommé, ids donnés ou repris, clés inconnues et null retirées", () => {
  let n = 0;
  const uuid = () => `00000000-0000-4000-8000-00000000000${n++}`;
  const r = normalize({ path: "x/y/z", version: 2, lang: "fr", meta: { ...META, color: null }, letters: [{ id: 1, text: "T" }], extra: true, worlds: [world(1, [mcq(), { ...mcq("B ?"), id: 7 }])] }, uuid);
  assert.deepEqual(Object.keys(r.content), ["format", "lang", "meta", "documents", "worlds"]);
  assert.equal(r.content.format, 1);
  assert.deepEqual(r.dropped, ["extra"]);
  assert.deepEqual(r.nulls, ["meta.color"]);
  assert.deepEqual([r.addedIds, r.replacedIds, r.addedFormat], [2, 1, true]);
  const reused = normalize({ format: 1, lang: "fr", meta: META, worlds: [world(1, [mcq()])] }, uuid, () => "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60");
  assert.equal(reused.reusedIds, 1);
});

test("le chemin d'un nouveau chapitre est un chemin de pack valide, en perso-<uuid>", () => {
  const p = newPath("terminale", "physique-chimie");
  assert.match(p, /^terminale\/physique-chimie\/perso-/);
  assert.match(p.split("perso-")[1] ?? "", UUID_RE);
  assert.equal(rules.checkPath(p, () => assert.fail("chemin refusé")), true);
  assert.ok(rules.PATH_RE.test(p));
});
