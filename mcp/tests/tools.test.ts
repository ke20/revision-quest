// Chaque outil, par le protocole MCP (client en mémoire), contre la fausse API : opérations validées, refus qui
// laissent le brouillon inchangé, ids donnés et conservés, enregistrement, 401 et 409.
import assert from "node:assert/strict";
import { after, afterEach, before, beforeEach, describe, test } from "node:test";
import { Api, NO_TOKEN, TOKEN_REFUSED } from "../src/api.ts";
import { FINAL_TEST_MISSING } from "../src/rules.ts";
import { startFakeApi, TOKEN, type FakeApi } from "./fake-api.ts";
import { Session } from "../src/session.ts";
import { connect, exerciseIds, finalTest, lastJson, mcq, META, question, UUID_RE, world, type Connected } from "./helpers.ts";

let api: FakeApi;
let c: Connected;

before(async () => { api = await startFakeApi(); });
after(async () => { await api.close(); });
beforeEach(async () => {
  api.requests.length = 0;
  c = await connect(api);
});
afterEach(async () => { await c.close(); });

const draft = async () => lastJson((await c.call("voir_brouillon")).text);

describe("la liste des outils", () => {
  test("21 outils, noms sans accent, chacun décrit en français", async () => {
    const { tools } = await c.client.listTools();
    assert.deepEqual(tools.map((t) => t.name).sort(), [
      "abandonner", "ajouter_document", "ajouter_exercice", "ajouter_monde", "deplacer_exercice", "enregistrer", "guide",
      "lister_chapitres", "modifier_document", "modifier_exercice", "modifier_lecon", "modifier_meta", "modifier_monde",
      "nouveau_chapitre", "ouvrir_chapitre", "remplacer_brouillon", "supprimer_document", "supprimer_exercice",
      "supprimer_monde", "valider", "voir_brouillon",
    ]);
    for (const t of tools) {
      assert.match(t.name, /^[a-z_]+$/);
      assert.ok((t.description ?? "").length > 20, t.name);
    }
  });

  test("les instructions du serveur renvoient au guide", async () => {
    assert.match(c.client.getInstructions() ?? "", /guide\(\)/);
  });
});

describe("guide", () => {
  test("sans sujet : le sommaire ; chaque sujet a son texte", async () => {
    const index = await c.call("guide");
    assert.match(index.text, /^# Écrire un chapitre/);
    const fractions = await c.call("guide", { sujet: "fractions" });
    assert.match(fractions.text, /fraction\(___\/100\)/);
    const bad = await c.call("guide", { sujet: "inconnu" });
    assert.equal(bad.isError, true);
  });
});

describe("nouveau_chapitre et opérations", () => {
  test("un brouillon neuf au chemin <niveau>/<matiere>/perso-<uuid>, meta vérifiée", async () => {
    const refused = await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: { title: "Sans description", icon: "💧" } });
    assert.equal(refused.isError, true);
    assert.match(refused.text, /meta\.description manquant/);
    assert.equal(c.session.draft === null, true, "aucun brouillon");
    const r = await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    assert.equal(r.isError, false, r.text);
    assert.match(c.session.draft?.path ?? "", /^cm1\/sciences\/perso-[0-9a-f-]{36}$/);
    assert.match(r.text, /À compléter avant d'enregistrer :\n- worlds doit être un tableau non vide/);
    assert.equal(c.session.draft?.content.lang, "fr");
  });

  test("langue par défaut : en pour l'anglais", async () => {
    await c.call("nouveau_chapitre", { niveau: "5e", matiere: "anglais", meta: META });
    assert.equal(c.session.draft?.content.lang, "en");
  });

  test("une opération sans brouillon est refusée", async () => {
    const r = await c.call("ajouter_monde", { monde: world(1) });
    assert.equal(r.isError, true);
    assert.match(r.text, /Aucun brouillon ouvert/);
  });

  test("ajouter_monde : id du monde et ids des exercices donnés par le serveur ; un monde vide est permis", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    const { id: _ignored, ...noId } = world(0, [{ ...mcq(), id: "invente" }]);
    const r = await c.call("ajouter_monde", { monde: noId });
    assert.equal(r.isError, false, r.text);
    const empty = await c.call("ajouter_monde", { monde: world("suite") });
    assert.equal(empty.isError, false, empty.text);
    assert.match(empty.text, /monde 2 : exercises doit être un tableau non vide/);
    const content = await draft();
    const worlds = content.worlds as { id: unknown }[];
    assert.deepEqual(worlds.map((w) => w.id), [1, "suite"]);
    const [[id]] = exerciseIds(content) as [[string]];
    assert.match(id, UUID_RE);
  });

  test("une erreur de forme est refusée et le brouillon reste tel qu'il était", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq()]) });
    const before = await draft();
    const r = await c.call("ajouter_exercice", { monde: 1, exercice: { ...mcq(), answer: 7 } });
    assert.equal(r.isError, true);
    assert.match(r.text, /Refusé : le brouillon deviendrait invalide/);
    assert.match(r.text, /answer 7 hors limites/);
    assert.deepEqual(await draft(), before);
    const dup = await c.call("ajouter_monde", { monde: world(1) });
    assert.equal(dup.isError, true);
    assert.match(dup.text, /id 1 en double/);
  });

  test("un monde sans id prend le plus grand id numérique + 1, jamais celui d'un monde supprimé", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    for (let i = 1; i <= 5; i++) await c.call("ajouter_monde", { monde: world(i, [mcq()]) });
    await c.call("supprimer_monde", { id: 3 });
    await c.call("supprimer_monde", { id: 4 });
    const { id: _id, ...noId } = world(0, [mcq()]);
    const r = await c.call("ajouter_monde", { monde: noId });
    assert.equal(r.isError, false, r.text);
    assert.deepEqual(((await draft()).worlds as { id: unknown }[]).map((w) => w.id), [1, 2, 5, 6]);
  });

  test("ajouter_exercice : un UUID du serveur, même si l'exercice en apporte un ; position respectée", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq("Premier ?")]) });
    const [[first]] = exerciseIds(await draft()) as [[string]];
    const r = await c.call("ajouter_exercice", { monde: 1, exercice: { ...mcq("Avant ?"), id: first }, position: 0 });
    assert.equal(r.isError, false, r.text);
    const ids = exerciseIds(await draft())[0] ?? [];
    assert.equal(ids.length, 2);
    assert.equal(ids[1], first);
    assert.notEqual(ids[0], first);
    assert.match(ids[0] ?? "", UUID_RE);
    assert.match(r.text, new RegExp(`id donné par le serveur : ${ids[0]}`));
    const out = await c.call("ajouter_exercice", { monde: 1, exercice: mcq(), position: 5 });
    assert.equal(out.isError, true);
    assert.match(out.text, /position 5 hors limites/);
    const lost = await c.call("ajouter_exercice", { monde: 9, exercice: mcq() });
    assert.equal(lost.isError, true);
    assert.match(lost.text, /Monde 9 introuvable/);
  });

  test("modifier_exercice garde l'id ; deplacer_exercice et supprimer_exercice", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq("Un ?"), mcq("Deux ?")]) });
    await c.call("ajouter_monde", { monde: world(2, [mcq("Trois ?")], "Les changements") });
    const [[a, b], [d]] = exerciseIds(await draft()) as [[string, string], [string]];
    const edited = await c.call("modifier_exercice", { id: a, exercice: { id: "autre", type: "question", prompt: "Dans quel état est la glace ?", answers: ["solide"], explanation: "La glace est **solide**." } });
    assert.equal(edited.isError, false, edited.text);
    let content = await draft();
    assert.deepEqual(exerciseIds(content), [[a, b], [d]]);
    assert.equal(((content.worlds as { exercises: { type: string }[] }[])[0]?.exercises[0])?.type, "question");
    const moved = await c.call("deplacer_exercice", { id: b, monde: 2, position: 0 });
    assert.equal(moved.isError, false, moved.text);
    assert.deepEqual(exerciseIds(await draft()), [[a], [b, d]]);
    const deleted = await c.call("supprimer_exercice", { id: d });
    assert.equal(deleted.isError, false, deleted.text);
    content = await draft();
    assert.deepEqual(exerciseIds(content), [[a], [b]]);
    const gone = await c.call("modifier_exercice", { id: d, exercice: mcq() });
    assert.equal(gone.isError, true);
    assert.match(gone.text, /introuvable/);
  });

  test("modifier_monde (champ à null retiré, id et exercices refusés), modifier_lecon, supprimer_monde", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq()]) });
    await c.call("ajouter_monde", { monde: world(2, [mcq()]) });
    const r = await c.call("modifier_monde", { id: 1, champs: { title: "Les états", subtitle: null, calculator: false } });
    assert.equal(r.isError, false, r.text);
    assert.equal((await c.call("modifier_monde", { id: 1, champs: { id: 3 } })).isError, true);
    assert.equal((await c.call("modifier_monde", { id: 1, champs: { exercises: [] } })).isError, true);
    const bad = await c.call("modifier_monde", { id: 1, champs: { color: "bleu" } });
    assert.equal(bad.isError, true);
    assert.match(bad.text, /color "bleu" invalide/);
    const lesson = await c.call("modifier_lecon", { monde: "1", lecon: { title: "Nouvelle leçon", points: ["Un point.", "Un autre point."], examples: ["Un exemple."] } });
    assert.equal(lesson.isError, false, lesson.text);
    let content = await draft();
    const w1 = (content.worlds as Record<string, unknown>[])[0] ?? {};
    assert.equal(w1.title, "Les états");
    assert.equal(w1.calculator, false);
    assert.equal((w1.lesson as { title: string }).title, "Nouvelle leçon");
    const deleted = await c.call("supprimer_monde", { id: 2 });
    assert.equal(deleted.isError, false, deleted.text);
    content = await draft();
    assert.equal((content.worlds as unknown[]).length, 1);
  });

  test("modifier_meta : champ changé, champ facultatif à null retiré, titre retiré refusé, langue", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: { ...META, color: "#0284C7" } });
    assert.equal((await c.call("modifier_meta", { champs: { title: "L'eau", color: null } })).isError, false);
    const refused = await c.call("modifier_meta", { champs: { title: null } });
    assert.equal(refused.isError, true);
    assert.match(refused.text, /meta\.title manquant/);
    assert.equal((await c.call("modifier_meta", { langue: "es" })).isError, false);
    assert.equal((await c.call("modifier_meta", {})).isError, true);
    const content = await draft();
    assert.deepEqual(content.meta, { title: "L'eau", description: META.description, icon: META.icon });
    assert.equal(content.lang, "es");
  });

  test("documents : id donné, cité par un exercice, suppression refusée tant qu'il est cité", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm2", matiere: "histoire", meta: META });
    const added = await c.call("ajouter_document", { document: { title: "Le serment", text: "Les députés jurent." } });
    assert.equal(added.isError, false, added.text);
    assert.match(added.text, /"texte-1"/);
    const noText = await c.call("ajouter_document", { document: { id: "vide", title: "Vide" } });
    assert.equal(noText.isError, true);
    await c.call("ajouter_monde", { monde: world(1, [{ ...mcq("Que jurent les députés ?"), docId: "texte-1" }]) });
    const edited = await c.call("modifier_document", { id: "texte-1", champs: { text: "Les députés du tiers état jurent.", screen: true } });
    assert.equal(edited.isError, false, edited.text);
    assert.equal((await c.call("modifier_document", { id: "texte-1", champs: { id: "autre" } })).isError, true);
    const refused = await c.call("supprimer_document", { id: "texte-1" });
    assert.equal(refused.isError, true);
    assert.match(refused.text, /document texte-1 introuvable/);
    const ex = exerciseIds(await draft())[0]?.[0] ?? "";
    await c.call("supprimer_exercice", { id: ex });
    assert.equal((await c.call("supprimer_document", { id: "texte-1" })).isError, false);
    assert.equal((await draft()).documents, undefined);
  });

  test("contrôle final : manquant toléré, monde ajouté avant lui, plus de 20 questions ou un indice refusés", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq()]) });
    const second = await c.call("ajouter_monde", { monde: world(2, [mcq()], "Les changements") });
    assert.equal(second.isError, false, second.text);
    assert.match(second.text, new RegExp(FINAL_TEST_MISSING.replace(/[()]/g, "\\$&")));
    const boss = await c.call("ajouter_monde", { monde: finalTest("controle", 3) });
    assert.equal(boss.isError, false, boss.text);
    assert.match(boss.text, /monde 3 \(boss\) : 3 exercices, il en faut 10 à 20/);
    const third = await c.call("ajouter_monde", { monde: world(3, [mcq()], "Les températures") });
    assert.match(third.text, /juste avant le contrôle final/);
    assert.deepEqual(((await draft()).worlds as { id: unknown }[]).map((w) => w.id), [1, 2, 3, "controle"]);
    for (let i = 4; i <= 20; i++) assert.equal((await c.call("ajouter_exercice", { monde: "controle", exercice: question(i) })).isError, false);
    const tooMany = await c.call("ajouter_exercice", { monde: "controle", exercice: question(21) });
    assert.equal(tooMany.isError, true);
    assert.match(tooMany.text, /21 exercices, il en faut 10 à 20/);
    const ids = exerciseIds(await draft())[3] ?? [];
    const hint = await c.call("modifier_exercice", { id: ids[0], exercice: { ...question(1), hint: "Un indice." } });
    assert.equal(hint.isError, true);
    assert.match(hint.text, /pas d'indice dans le boss/);
    assert.match(hint.text, /Rappel : dès 2 mondes, le dernier monde est le contrôle final/);
    const v = await c.call("valider");
    assert.match(v.text, /Aucune erreur : le chapitre peut être enregistré/);
  });
});

describe("remplacer_brouillon", () => {
  test("ids gardés, repris pour un exercice sans id à la même consigne, nouveaux sinon ; path et version retirés", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq("Un ?"), mcq("Deux ?")]) });
    const content = await draft();
    const [[a, b]] = exerciseIds(content) as [[string, string]];
    const w = (content.worlds as { exercises: Record<string, unknown>[] }[])[0];
    const replacement = {
      path: "cm1/sciences/perso-x", version: 3, ...content, meta: { ...META, color: null },
      worlds: [{ ...w, exercises: [w?.exercises[0], { ...w?.exercises[1], id: undefined }, mcq("Trois ?"), { ...mcq("Quatre ?"), id: "pas-un-uuid" }] }],
    };
    const r = await c.call("remplacer_brouillon", { chapitre: JSON.parse(JSON.stringify(replacement)) });
    assert.equal(r.isError, false, r.text);
    assert.match(r.text, /1 exercice sans id : id repris du brouillon/);
    assert.match(r.text, /2 exercices : nouvel id donné par le serveur \(1 avait un id qui n'est pas un UUID v4\)/);
    assert.match(r.text, /Clé « meta\.color » vide \(null\), retirée/);
    const after = await draft();
    const ids = exerciseIds(after)[0] ?? [];
    assert.deepEqual(ids.slice(0, 2), [a, b]);
    assert.match(ids[2] ?? "", UUID_RE);
    assert.match(ids[3] ?? "", UUID_RE);
    assert.equal(after.path, undefined);
    assert.equal(after.version, undefined);
    const refused = await c.call("remplacer_brouillon", { chapitre: { ...after, lang: "de" } });
    assert.equal(refused.isError, true);
    assert.deepEqual(await draft(), after);
  });
});

describe("enregistrer", () => {
  test("refusé tant qu'il manque du contenu ; POST donné à personne, puis PUT avec baseVersion ; lien vers /suivi", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    const empty = await c.call("enregistrer");
    assert.equal(empty.isError, true);
    assert.match(empty.text, /worlds doit être un tableau non vide/);
    await c.call("ajouter_monde", { monde: world(1, [mcq()]) });
    const saved = await c.call("enregistrer");
    assert.equal(saved.isError, false, saved.text);
    const post = api.requests.find((q) => q.method === "POST");
    const body = post?.body as { level: string; subject: string; recipients: unknown; content: Record<string, unknown> };
    assert.equal(post?.auth, "Bearer " + api.requests[0]?.auth?.slice(7));
    assert.deepEqual([body.level, body.subject, body.recipients], ["cm1", "sciences", { childIds: [], classroomIds: [] }]);
    assert.deepEqual(Object.keys(body.content), ["format", "lang", "meta", "worlds"]);
    assert.match(exerciseIds(body.content)[0]?.[0] ?? "", UUID_RE);
    const id = c.session.draft?.courseId ?? "";
    assert.equal(c.session.draft?.path, `cm1/sciences/perso-${id}`);
    assert.ok(saved.text.includes(api.url.replace(/\/api$/, "") + "/suivi/chapitres/" + id), saved.text);
    assert.match(saved.text, /Chapitre créé/);
    await c.call("modifier_meta", { champs: { title: "L'eau" } });
    const again = await c.call("enregistrer");
    assert.equal(again.isError, false, again.text);
    const put = api.requests.find((q) => q.method === "PUT");
    assert.equal(put?.path, "/api/courses/" + id);
    assert.equal((put?.body as { baseVersion: number }).baseVersion, 1);
    assert.equal(c.session.draft?.version, 2);
    assert.equal(api.courses.get(id)?.version, 2);
  });

  test("409 : rien d'enregistré, le brouillon reste, il faut rouvrir le chapitre", async () => {
    const stored = api.add({ format: 1, lang: "fr", meta: META, worlds: [world(1, [{ id: "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60", ...mcq() }])] });
    await c.call("ouvrir_chapitre", { id: stored.id });
    stored.version = 2; // un autre adulte a enregistré entre-temps
    await c.call("modifier_meta", { champs: { title: "Changé" } });
    const r = await c.call("enregistrer");
    assert.equal(r.isError, true);
    assert.match(r.text, /modifié ailleurs depuis son ouverture \(version 1 ouverte, version 2 maintenant\)/);
    assert.match(r.text, /abandonner, puis ouvrir_chapitre/);
    assert.equal(c.session.draft?.dirty, true);
    assert.equal(api.courses.get(stored.id)?.version, 2);
    const reopen = await c.call("ouvrir_chapitre", { id: stored.id });
    assert.equal(reopen.isError, true);
    assert.match(reopen.text, /Enregistrez-le \(enregistrer\) ou oubliez-le \(abandonner\)/);
    await c.call("abandonner");
    assert.equal((await c.call("ouvrir_chapitre", { id: stored.id })).isError, false);
    assert.equal(c.session.draft?.version, 2);
  });

  test("un chapitre en lecture seule ne s'enregistre pas", async () => {
    const stored = api.add({ format: 1, lang: "fr", meta: META, worlds: [world(1, [mcq()])] }, { editable: false });
    const opened = await c.call("ouvrir_chapitre", { id: stored.id });
    assert.match(opened.text, /Lecture seule/);
    const r = await c.call("enregistrer");
    assert.equal(r.isError, true);
    assert.match(r.text, /lecture seule/);
    // sans exercice sans id, puis après une modification : jamais rien à enregistrer
    const noId = api.add({ format: 1, lang: "fr", meta: META, worlds: [world(1, [mcq()])] }, { editable: false });
    assert.equal((await c.call("ouvrir_chapitre", { id: noId.id })).isError, false);
    assert.equal(c.session.draft?.dirty, false);
    assert.equal((await c.call("modifier_meta", { champs: { title: "Essai" } })).isError, false);
    assert.equal(c.session.draft?.dirty, false);
    const other = api.add({ format: 1, lang: "fr", meta: META, worlds: [world(1, [{ id: "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f62", ...mcq() }])] });
    const next = await c.call("ouvrir_chapitre", { id: other.id });
    assert.equal(next.isError, false, next.text);
    assert.equal(c.session.draft?.courseId, other.id);
  });

  test("un seul enregistrement à la fois ; pendant un enregistrement, le brouillon ne change pas", async () => {
    let release: () => void = () => {};
    const gate = new Promise<void>((resolve) => { release = resolve; });
    const slow: typeof fetch = async (input, init) => { await gate; return fetch(input, init); };
    const session = new Session(new Api({ url: api.url, token: TOKEN, fetch: slow }));
    session.newCourse("cm1", "sciences", META);
    session.addWorld(world(1, [mcq()]));
    const first = session.save();
    const busy = "Un enregistrement est déjà en cours : attendez sa réponse.";
    assert.deepEqual(await session.save(), { ok: false, text: busy });
    assert.deepEqual(session.addExercise(1, mcq("Pendant ?")), { ok: false, text: busy });
    assert.deepEqual(session.editMeta({ title: "Pendant" }, undefined), { ok: false, text: busy });
    assert.deepEqual(session.forget(), { ok: false, text: busy });
    assert.deepEqual(session.newCourse("cm1", "maths", META), { ok: false, text: busy });
    release();
    const done = await first;
    assert.equal(done.ok, true, done.text);
    assert.equal(api.requests.filter((q) => q.method === "POST").length, 1);
    assert.equal(session.addExercise(1, mcq("Après ?")).ok, true);
  });

  test("après un refus de l'API, un nouvel enregistrement est possible", async () => {
    const session = new Session(new Api({ url: api.url, token: "rq_at_" + "c".repeat(43) }));
    session.newCourse("cm1", "sciences", META);
    session.addWorld(world(1, [mcq()]));
    assert.equal((await session.save()).text, TOKEN_REFUSED);
    assert.equal((await session.save()).text, TOKEN_REFUSED);
    assert.equal(session.addExercise(1, mcq("Encore ?")).ok, true);
  });
});

describe("lister_chapitres, ouvrir_chapitre, abandonner", () => {
  test("la liste montre id, titre, chemin, version et droit de modifier", async () => {
    const stored = api.add({ format: 1, lang: "fr", meta: { ...META, title: "Listé" }, worlds: [world(1, [mcq()])] });
    const r = await c.call("lister_chapitres");
    assert.equal(r.isError, false, r.text);
    assert.ok(r.text.includes(`- ${stored.id} · « Listé » · ${stored.path} · version 1 · modifiable`), r.text);
  });

  test("ouvrir_chapitre garde les ids existants et en donne un à l'exercice qui n'en a pas", async () => {
    const kept = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f61";
    const stored = api.add({ format: 1, lang: "fr", meta: META, worlds: [world(1, [{ id: kept, ...mcq("A ?") }, mcq("B ?")])] });
    const r = await c.call("ouvrir_chapitre", { id: stored.id });
    assert.equal(r.isError, false, r.text);
    assert.match(r.text, /1 exercice sans id : id donné par le serveur/);
    const ids = exerciseIds(lastJson(r.text))[0] ?? [];
    assert.equal(ids[0], kept);
    assert.match(ids[1] ?? "", UUID_RE);
    const missing = await c.call("ouvrir_chapitre", { id: "00000000-0000-4000-8000-000000000000" });
    assert.equal(missing.isError, true);
  });

  test("voir_brouillon d'un seul monde ; abandonner oublie le brouillon", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq()]) });
    const one = lastJson((await c.call("voir_brouillon", { monde: 1 })).text);
    assert.equal(one.title, "Les trois états");
    const bye = await c.call("abandonner");
    assert.match(bye.text, /Brouillon oublié/);
    assert.equal((await c.call("voir_brouillon")).isError, true);
    assert.match((await c.call("abandonner")).text, /Aucun brouillon ouvert/);
  });

  test("nouveau_chapitre refusé tant qu'un brouillon a des modifications non enregistrées", async () => {
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    const r = await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "maths", meta: META });
    assert.equal(r.isError, true);
    assert.match(r.text, /abandonner/);
  });
});

describe("le jeton", () => {
  test("un jeton refusé (401) : message qui renvoie à l'espace parents", async () => {
    const bad = await connect(api, "rq_at_" + "b".repeat(43));
    const r = await bad.call("lister_chapitres");
    assert.equal(r.isError, true);
    assert.equal(r.text, TOKEN_REFUSED);
    assert.equal(api.requests.at(-1)?.auth, "Bearer rq_at_" + "b".repeat(43));
    await bad.close();
  });

  test("sans jeton : aucun appel à l'API, le guide et le brouillon marchent", async () => {
    const none = await connect(api, "");
    const r = await none.call("ouvrir_chapitre", { id: "00000000-0000-4000-8000-000000000000" });
    assert.equal(r.text, NO_TOKEN);
    assert.equal(api.requests.length, 0);
    assert.equal((await none.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META })).isError, false);
    assert.equal((await none.call("guide")).isError, false);
    await none.close();
  });
});

describe("le contrat du jeton d'assistant", () => {
  test("le lien d'un chapitre part de l'origine de RQ_API_URL", () => {
    assert.equal(new Api({ url: "https://app.revisionquest.fr/api", token: TOKEN }).courseLink("abc"), "https://app.revisionquest.fr/suivi/chapitres/abc");
    assert.equal(new Api({ url: "https://app.revision-quest.localhost/api/", token: TOKEN }).courseLink("abc"), "https://app.revision-quest.localhost/suivi/chapitres/abc");
    // API called by an internal address: the link uses the public address (RQ_APP_URL)
    assert.equal(new Api({ url: "http://app.revisionquest.fr/api", appUrl: "https://app.revisionquest.fr", token: TOKEN }).courseLink("abc"), "https://app.revisionquest.fr/suivi/chapitres/abc");
  });

  test("seules les quatre routes des chapitres sont appelées, sans childId ni destinataires", async () => {
    const stored = api.add({ format: 1, lang: "fr", meta: META, worlds: [world(1, [mcq()])] });
    await c.call("lister_chapitres");
    await c.call("ouvrir_chapitre", { id: stored.id });
    await c.call("modifier_meta", { champs: { title: "Changé" } });
    await c.call("enregistrer");
    await c.call("abandonner");
    await c.call("nouveau_chapitre", { niveau: "cm1", matiere: "sciences", meta: META });
    await c.call("ajouter_monde", { monde: world(1, [mcq()]) });
    assert.equal((await c.call("enregistrer")).isError, false);
    const routes = api.requests.map((r) => `${r.method} ${r.path.replace(/[0-9a-f]{8}-[0-9a-f-]{27}/, "{id}")}`);
    assert.deepEqual(routes, ["GET /api/courses", "GET /api/courses/{id}", "PUT /api/courses/{id}", "POST /api/courses"]);
    assert.ok(api.requests.every((r) => !r.path.includes("childId")));
    assert.deepEqual((api.requests[3]?.body as { recipients: unknown }).recipients, { childIds: [], classroomIds: [] });
  });

  test("la fausse API suit le contrat : destinataires non vides, childId et autres routes refusés", async () => {
    const headers = { Authorization: "Bearer " + TOKEN, "Content-Type": "application/json" };
    const post = await fetch(api.url + "/courses", { method: "POST", headers, body: JSON.stringify({ level: "cm1", subject: "sciences", content: {}, recipients: { childIds: ["00000000-0000-4000-8000-000000000000"], classroomIds: [] } }) });
    assert.equal(post.status, 400);
    assert.equal((await fetch(api.url + "/courses?childId=00000000-0000-4000-8000-000000000000", { headers })).status, 400);
    assert.equal((await fetch(api.url + "/health", { headers })).status, 401);
    assert.equal((await fetch(api.url + "/children", { headers })).status, 401);
  });
});
