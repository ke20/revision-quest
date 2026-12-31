// Les chapitres des adultes : liste, import d'un texte collé (réponse d'une IA, un ou plusieurs chapitres),
// destinataires, téléchargement, mise à jour (conflit avec un autre parent compris), suppression ; classes filtrées par matière pour un enseignant ; chapitre
// donné par un enseignant, en lecture seule pour le parent.
import { readFile } from "node:fs/promises";
import type { components } from "../../src/api/schema";
import { CREATE_EXAMPLE } from "../../src/llm-prompts";
import { child, LEO, mockApi, TEACHER } from "./api";
import { expect, test } from "./fixtures";

type S = components["schemas"];

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;
const ZOE = child("7c1d2e3f-4a5b-4c6d-9e8f-0a1b2c3d4e5f", "Zoé", "cm1", "🐼");
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

/** Un chapitre de l'espace, avec le contenu de l'exemple de la consigne (exercices avec leur id). */
function course(id: string, init: Partial<S["CourseDetail"]> = {}): S["CourseDetail"] {
  const content = JSON.parse(JSON.stringify(CREATE_EXAMPLE)) as S["CourseContent"];
  let n = 0;
  for (const w of content.worlds) for (const e of w.exercises) (e as { id?: string }).id = `${id.slice(0, 8)}-0000-4000-8000-${String(++n).padStart(12, "0")}`;
  return {
    id, path: "cm1/sciences/perso-" + id, level: "cm1", subject: "sciences", title: content.meta.title, icon: content.meta.icon, version: 1,
    createdAt: "2026-12-20T09:00:00Z", updatedAt: "2026-12-21T09:00:00Z", authorHint: "p•••@example.org", editable: true,
    children: [{ childId: LEO.id, name: "Léo" }], classrooms: [], content, ...init,
  };
}
const COURSE_ID = "3f2e1d0c-9b8a-4f7e-8d6c-5b4a39281706";

test("a parent imports a chapter pasted from an AI: format and ids added, level and subject from its path", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const api = await mockApi(page, { children: [LEO, ZOE] });
  await page.goto("/suivi/");
  await page.getByRole("link", { name: "Mes chapitres" }).click();
  await expect(page.getByRole("heading", { name: "Mes chapitres" })).toBeVisible();
  await expect(page.getByText("Pas encore de chapitre.")).toBeVisible();
  await page.getByRole("link", { name: "Importer un chapitre", exact: true }).click();

  await expect(page.getByLabel("Consigne pour l'IA")).toHaveValue(/Voici mon cours :\n$/);
  await page.getByRole("button", { name: "Copier" }).click();
  await expect(page.getByText("Consigne copiée.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('"format": 1');

  // la réponse d'une IA : du texte autour d'un bloc de code, sans format ni id d'exercice
  const { format: _format, ...rest } = CREATE_EXAMPLE;
  void _format;
  const answer = "Voici le chapitre :\n```json\n" + JSON.stringify({ path: "cm1/sciences/etats-de-l-eau", ...rest }, null, 2) + "\n```";
  await page.getByLabel("Texte du chapitre").fill(answer);
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(page.getByText("2 mondes · 17 exercices · 17 identifiants d'exercice ajoutés")).toBeVisible();
  await expect(page.getByLabel("Niveau")).toHaveValue("cm1");
  await expect(page.getByLabel("Matière")).toHaveValue("sciences");
  await page.getByLabel("Léo").check();
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("button", { name: "Ajouter le chapitre" }).click();

  await expect(page).toHaveURL(/\/suivi\/chapitres\/[0-9a-f-]{36}\?fait=importe$/);
  await expect(page.getByRole("status")).toHaveText("Chapitre importé.");
  await expect(page.getByRole("heading", { name: "Les états de l'eau" })).toBeVisible();
  await expect(page.getByText("Pour : Léo")).toBeVisible();
  await expect(page.locator(".course-worlds li")).toHaveText([/Les trois états · 7 exercices/, /Contrôle final · 10 exercices\s*Contrôle final/]);
  const sent = api.requests.find((r) => r.method === "POST" && r.path === "/courses")?.body as S["CourseCreate"];
  expect(Object.keys(sent.content)).toEqual(["format", "lang", "meta", "worlds"]);
  expect(sent.content.format).toBe(1);
  expect(sent).toMatchObject({ level: "cm1", subject: "sciences", recipients: { childIds: [LEO.id], classroomIds: [] } });
  expect(sent.content.worlds.flatMap((w) => w.exercises).every((e) => UUID.test(String((e as { id?: string }).id)))).toBe(true);

  await page.getByRole("link", { name: "← Mes chapitres" }).click();
  await expect(page.locator(".courses li")).toHaveCount(1);
  await expect(page.locator(".courses li")).toContainText("CM1 · Sciences · pour Léo");
  expect(await page.evaluate(noOverflow)).toBe(true);
});

test("errors are listed and block the import; tips do not; game links are refused", async ({ page }) => {
  await mockApi(page, { children: [LEO] });
  await page.goto("/suivi/chapitres/importer");
  const broken = JSON.parse(JSON.stringify(CREATE_EXAMPLE)) as typeof CREATE_EXAMPLE;
  broken.worlds[1]?.exercises.splice(3);
  broken.meta.title = "**Les états**";
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify(broken));
  await page.getByRole("button", { name: "Vérifier" }).click();
  const errors = page.getByRole("alert");
  await expect(errors).toContainText("2 erreurs empêchent l'import :");
  await expect(errors).toContainText("meta.title : texte simple seulement (pas de ** ni de [[...]])");
  await expect(errors).toContainText("monde 2 (boss) : 3 exercices, il en faut 10 à 20");
  await expect(page.getByRole("button", { name: "Ajouter le chapitre" })).toHaveCount(0);

  await page.getByLabel("Texte du chapitre").fill("https://revision-quest.fr/#cours=c.AbC.1a2b");
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(page.getByRole("alert")).toContainText("Les liens « #cours= » et les fichiers .cours du jeu ne s'importent pas encore ici.");

  // un fichier .js au format strict, avec un conseil (un monde sans couleur)
  const tip = JSON.parse(JSON.stringify(CREATE_EXAMPLE)) as { worlds: { color?: string }[] };
  delete tip.worlds[0]?.color;
  await page.locator("#import-file").setInputFiles({ name: "eau.js", mimeType: "text/javascript", buffer: Buffer.from("/* cours */\nwindow.registerPack(" + JSON.stringify(tip) + ");\n") });
  await expect(page.getByText("Un conseil (n'empêchent pas l'import)")).toBeVisible();
  await expect(page.getByRole("button", { name: "Ajouter le chapitre" })).toBeDisabled();
  await page.getByLabel("Niveau").selectOption("cm1");
  await page.getByLabel("Matière").selectOption("sciences");
  await expect(page.getByRole("button", { name: "Ajouter le chapitre" })).toBeEnabled();

  await page.locator("#import-file").setInputFiles({ name: "eau.cours", mimeType: "application/octet-stream", buffer: Buffer.from("c.AbC.1a2b") });
  await expect(page.getByRole("alert")).toContainText("ne s'importent pas encore ici");
});

test("at 100 chapters, the server refuses one more and the page says so", async ({ page }) => {
  const courses = Array.from({ length: 100 }, (_, i) => course(crypto.randomUUID(), { title: "Chapitre " + (i + 1) }));
  await mockApi(page, { children: [LEO], courses });
  await page.goto("/suivi/chapitres/importer");
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify({ path: "cm1/sciences/eau", ...CREATE_EXAMPLE }));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await page.getByRole("button", { name: "Ajouter le chapitre" }).click();
  await expect(page.getByRole("alert")).toHaveText("Vous avez déjà écrit 100 chapitres : c'est le maximum par compte. Supprimez-en un pour en ajouter un autre.");
});

/** L'exemple de la consigne avec un chemin, un titre, et des changements. */
const chapter = (path: string | null, title: string, change: (c: typeof CREATE_EXAMPLE) => void = () => undefined) => {
  const c = JSON.parse(JSON.stringify(CREATE_EXAMPLE)) as typeof CREATE_EXAMPLE;
  c.meta.title = title;
  change(c);
  return path ? { path, ...c } : c;
};

test("a parent pastes two chapters from an AI (one code block each), sees the list and adds both", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO, ZOE] });
  await page.goto("/suivi/chapitres/importer");
  await expect(page.getByLabel("Consigne pour l'IA")).toHaveValue(/réponds par un tableau JSON/);
  const block = (c: object) => "```json\n" + JSON.stringify(c, null, 2) + "\n```";
  const answer = `Le cours couvre deux notions, voici deux chapitres.\n\n${block(chapter("cm1/sciences/etats-de-l-eau", "Les états de l'eau"))}\n\n${block(chapter("cm1/sciences/cycle-de-l-eau", "Le cycle de l'eau"))}\n`;
  await page.getByLabel("Texte du chapitre").fill(answer);
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(page.getByText("2 chapitres lus : vérifiez chacun ci-dessous.")).toBeVisible();
  const items = page.locator(".import-item");
  await expect(items).toHaveCount(2);
  await expect(items.nth(0)).toContainText("Les états de l'eau");
  await expect(items.nth(1)).toContainText("Le cycle de l'eau");
  await expect(items.nth(1)).toContainText("CM1 · Sciences · 2 mondes · 17 exercices · 17 identifiants d'exercice ajoutés");
  await expect(items.nth(1).getByLabel("Matière")).toHaveValue("sciences");
  await expect(page.getByText("2 chapitres sur 2 seront ajoutés.")).toBeVisible();
  await page.getByLabel("Léo").check();
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("button", { name: "Ajouter les 2 chapitres" }).click();

  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=importes&nombre=2$/);
  await expect(page.getByRole("status")).toHaveText("2 chapitres importés.");
  await expect(page.locator(".courses li")).toHaveCount(2);
  await expect(page.locator(".courses li").filter({ hasText: "Le cycle de l'eau" })).toContainText("CM1 · Sciences · pour Léo");
  await expect(page.locator(".courses li").filter({ hasText: "Les états de l'eau" })).toContainText("CM1 · Sciences · pour Léo");
  const sent = api.requests.filter((r) => r.method === "POST" && r.path === "/courses").map((r) => r.body as S["CourseCreate"]);
  expect(sent.map((b) => [b.content.meta.title, b.level, b.subject, b.recipients])).toEqual([
    ["Les états de l'eau", "cm1", "sciences", { childIds: [LEO.id], classroomIds: [] }],
    ["Le cycle de l'eau", "cm1", "sciences", { childIds: [LEO.id], classroomIds: [] }],
  ]);
  expect(sent.every((b) => Object.keys(b.content).join() === "format,lang,meta,worlds")).toBe(true);
});

test("several chapters: one in error is left out, one without path gets its level and subject, one already in the space is added as new or updated alone", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], courses: [course(COURSE_ID)] });
  await page.goto("/suivi/chapitres/importer");
  const broken = chapter("cm1/sciences/cassé", "Chapitre cassé", (c) => { c.worlds[1]?.exercises.splice(3); });
  const text = JSON.stringify([chapter(null, "Sans chemin"), broken, chapter("cm1/sciences/perso-" + COURSE_ID, "Déjà là")], null, 2);
  await page.getByLabel("Texte du chapitre").fill(text);
  await page.getByRole("button", { name: "Vérifier" }).click();
  const items = page.locator(".import-item");
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText("Niveau à choisir · matière à choisir · 2 mondes · 17 exercices");
  await expect(items.nth(1)).toContainText("Chapitre cassé");
  await expect(items.nth(1)).toContainText("Une erreur empêche l'ajout de ce chapitre :");
  await expect(items.nth(1)).toContainText("monde 2 (boss) : 3 exercices, il en faut 10 à 20");
  await expect(items.nth(1).getByLabel("Niveau")).toHaveCount(0);
  await expect(items.nth(2)).toContainText("Déjà dans votre espace : « Les états de l'eau » (version 1).");
  await expect(page.getByText("0 chapitre sur 3 sera ajouté.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Ajouter les chapitres" })).toBeDisabled();

  await items.nth(0).getByLabel("Niveau").selectOption("ce2");
  await items.nth(0).getByLabel("Matière").selectOption("sciences");
  await expect(items.nth(0)).toContainText("CE2 · Sciences · 2 mondes");
  await expect(page.getByText("1 chapitre sur 3 sera ajouté.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Ajouter 1 chapitre" })).toBeEnabled();

  // mis à jour seul : la page du chapitre collé seul, puis retour à la liste
  await items.nth(2).getByRole("button", { name: "Le mettre à jour seul" }).click();
  await expect(page.getByText("Ce chapitre est déjà dans votre espace : « Les états de l'eau » (version 1")).toBeVisible();
  await expect(page.getByRole("button", { name: "Mettre à jour ce chapitre" })).toBeVisible();
  await page.getByRole("button", { name: "← Revenir aux 3 chapitres" }).click();
  await expect(items).toHaveCount(3);
  await expect(items.nth(0)).toContainText("CE2 · Sciences");

  await items.nth(2).getByRole("button", { name: "L'ajouter comme nouveau chapitre" }).click();
  await expect(items.nth(2).getByLabel("Niveau")).toHaveValue("cm1");
  await expect(page.getByText("2 chapitres sur 3 seront ajoutés.")).toBeVisible();
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("button", { name: "Ajouter les 2 chapitres" }).click();

  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=importes&nombre=2$/);
  await expect(page.getByRole("status")).toHaveText("2 chapitres importés.");
  await expect(page.locator(".courses li")).toHaveCount(3);
  const sent = api.requests.filter((r) => r.method === "POST" && r.path === "/courses").map((r) => r.body as S["CourseCreate"]);
  expect(sent.map((b) => [b.content.meta.title, b.level, b.subject])).toEqual([["Sans chemin", "ce2", "sciences"], ["Déjà là", "cm1", "sciences"]]);
  expect(api.requests.some((r) => r.method === "PUT")).toBe(false);
});

test("several chapters: the limit of 100 reached on the way stops the import and says so", async ({ page }) => {
  const courses = Array.from({ length: 99 }, (_, i) => course(crypto.randomUUID(), { title: "Chapitre " + (i + 1) }));
  const api = await mockApi(page, { children: [LEO], courses });
  await page.goto("/suivi/chapitres/importer");
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify([chapter("cm1/sciences/a", "Premier"), chapter("cm1/sciences/b", "Second")]));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await page.getByRole("button", { name: "Ajouter les 2 chapitres" }).click();

  await expect(page.getByRole("alert")).toHaveText("Ajout arrêté. Vous avez déjà écrit 100 chapitres : c'est le maximum par compte. Supprimez-en un pour en ajouter un autre.");
  const items = page.locator(".import-item");
  await expect(items.nth(0)).toContainText("Ajouté.");
  await expect(items.nth(1)).toContainText("Pas ajouté : limite de 100 chapitres atteinte.");
  expect(api.requests.filter((r) => r.method === "POST" && r.path === "/courses")).toHaveLength(2);
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("link", { name: "Voir Mes chapitres (1 ajouté)" }).click();
  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=importes&nombre=1$/);
  await expect(page.getByRole("status")).toHaveText("Chapitre importé.");
  await expect(page.locator(".courses li")).toHaveCount(100);
});

test("several chapters: checked again after a partial import, the chapters already added are not sent twice", async ({ page }) => {
  const courses = Array.from({ length: 99 }, (_, i) => course(crypto.randomUUID(), { title: "Chapitre " + (i + 1) }));
  const api = await mockApi(page, { children: [LEO], courses });
  await page.goto("/suivi/chapitres/importer");
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify([chapter("cm1/sciences/a", "Premier"), chapter("cm1/sciences/b", "Second")]));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await page.getByRole("button", { name: "Ajouter les 2 chapitres" }).click();
  await expect(page.getByText("Pas ajouté : limite de 100 chapitres atteinte.")).toBeVisible();

  // un chapitre supprimé ailleurs, puis le même texte vérifié de nouveau : le premier reste ajouté
  api.courses.shift();
  await page.getByRole("button", { name: "Vérifier" }).click();
  const items = page.locator(".import-item");
  await expect(items.nth(0)).toContainText("Ajouté.");
  await expect(items.nth(1)).not.toContainText("Pas ajouté");
  await expect(page.getByText("1 chapitre sur 2 sera ajouté.")).toBeVisible();
  await page.getByRole("button", { name: "Ajouter 1 chapitre" }).click();

  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=importes&nombre=2$/);
  const sent = api.requests.filter((r) => r.method === "POST" && r.path === "/courses").map((r) => (r.body as S["CourseCreate"]).content.meta.title);
  expect(sent).toEqual(["Premier", "Second", "Second"]);
});

test("several chapters: one treated alone (updated, or added as new) comes back to the list, the others are kept", async ({ page }) => {
  const OTHER_ID = "4a3b2c1d-0e9f-4a8b-9c7d-6e5f4a3b2c1d";
  const api = await mockApi(page, { children: [LEO], courses: [course(COURSE_ID), course(OTHER_ID, { title: "Autre", path: "cm1/sciences/perso-" + OTHER_ID })] });
  await page.goto("/suivi/chapitres/importer");
  const text = JSON.stringify([chapter(null, "Sans chemin"), chapter("cm1/sciences/perso-" + COURSE_ID, "Déjà là, version 2"), chapter("cm1/sciences/perso-" + OTHER_ID, "Copie de l'autre")]);
  await page.getByLabel("Texte du chapitre").fill(text);
  await page.getByRole("button", { name: "Vérifier" }).click();
  const items = page.locator(".import-item");
  await expect(items).toHaveCount(3);
  await page.getByLabel("Léo").check();

  // mis à jour seul : retour à la liste, marqué « Mis à jour », sans quitter la page ; les destinataires cochés pour la
  // liste ne passent pas au chapitre seul
  await items.nth(1).getByRole("button", { name: "Le mettre à jour seul" }).click();
  await page.getByRole("button", { name: "Mettre à jour ce chapitre" }).click();
  await expect(items).toHaveCount(3);
  await expect(page).toHaveURL(/\/suivi\/chapitres\/importer$/);
  await expect(items.nth(1)).toContainText("Mis à jour.");
  await expect(items.nth(1).getByRole("button", { name: "Le mettre à jour seul" })).toHaveCount(0);
  await expect(page.getByLabel("Léo")).not.toBeChecked();

  // ajouté comme nouveau, seul : retour à la liste, marqué « Ajouté »
  await items.nth(2).getByRole("button", { name: "Le mettre à jour seul" }).click();
  await page.getByRole("button", { name: "Créer plutôt un nouveau chapitre" }).click();
  await expect(page.getByLabel("Léo")).not.toBeChecked();
  await page.getByLabel("Léo").check();
  await page.getByRole("button", { name: "Ajouter le chapitre" }).click();
  await expect(items).toHaveCount(3);
  await expect(items.nth(2)).toContainText("Ajouté.");
  await expect(page.getByLabel("Léo")).not.toBeChecked();

  await items.nth(0).getByLabel("Niveau").selectOption("ce2");
  await items.nth(0).getByLabel("Matière").selectOption("sciences");
  await expect(page.getByText("1 chapitre sur 3 sera ajouté.")).toBeVisible();
  await page.getByRole("button", { name: "Ajouter 1 chapitre" }).click();
  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=importes&nombre=2$/);

  const puts = api.requests.filter((r) => r.method === "PUT").map((r) => [r.path, (r.body as S["CourseUpdate"]).content.meta.title]);
  expect(puts).toEqual([["/courses/" + COURSE_ID, "Déjà là, version 2"]]);
  const sent = api.requests.filter((r) => r.method === "POST" && r.path === "/courses").map((r) => [(r.body as S["CourseCreate"]).content.meta.title, (r.body as S["CourseCreate"]).recipients.childIds]);
  expect(sent).toEqual([["Copie de l'autre", [LEO.id]], ["Sans chemin", []]]);
});

test("a parent downloads a chapter, updates it from the file (conflict with another parent included), chooses its recipients and deletes it", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO, ZOE], courses: [course(COURSE_ID)] });
  await page.goto("/suivi/chapitres/" + COURSE_ID);
  await expect(page.getByRole("heading", { name: "Les états de l'eau" })).toBeVisible();
  await expect(page.getByText("Modifié le 21 décembre 2026 (version 1)")).toBeVisible();

  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Télécharger" }).click()]);
  expect(file.suggestedFilename()).toBe("les-etats-de-l-eau.json");
  const text = await readFile(await file.path(), "utf8");
  const data = JSON.parse(text) as { path: string; version: number; meta: { title: string } };
  expect(Object.keys(data)).toEqual(["path", "version", "format", "lang", "meta", "worlds"]);
  expect([data.path, data.version]).toEqual(["cm1/sciences/perso-" + COURSE_ID, 1]);

  // un autre chapitre : refusé
  await page.getByLabel("Texte du chapitre").fill(text.replace(COURSE_ID, "autre"));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(page.getByRole("alert")).toContainText("Ce texte est un autre chapitre");
  await expect(page.getByRole("button", { name: "Mettre à jour le chapitre" })).toHaveCount(0);

  // le fichier modifié par l'IA, pendant qu'un autre parent enregistre sa version
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify({ ...data, meta: { ...data.meta, title: "L'eau et ses états" } }));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(page.getByRole("button", { name: "Mettre à jour le chapitre" })).toBeVisible();
  await expect(page.getByText("Ce texte n'a pas de « version »")).toHaveCount(0);
  api.courses = api.courses.map((c) => ({ ...c, version: 2, updatedAt: "2026-12-22T09:00:00Z", title: "Version de l'autre parent" }));
  await page.getByRole("button", { name: "Mettre à jour le chapitre" }).click();
  await expect(page.getByRole("alert")).toContainText("Un autre adulte a modifié ce chapitre entre-temps : la page montre maintenant sa version 2, du 22 décembre 2026.");
  await expect(page.getByRole("heading", { name: "Version de l'autre parent" })).toBeVisible();
  await page.getByRole("button", { name: "Mettre à jour le chapitre" }).click();
  await expect(page.getByRole("status")).toHaveText("Chapitre mis à jour (version 3).");
  await expect(page.getByRole("heading", { name: "L'eau et ses états" })).toBeVisible();
  // la version du fichier téléchargé, puis celle reçue avec le conflit ; jamais dans le contenu envoyé
  const updates = api.requests.filter((r) => r.method === "PUT" && r.path === "/courses/" + COURSE_ID).map((r) => r.body as S["CourseUpdate"]);
  expect(updates.map((u) => u.baseVersion)).toEqual([1, 2]);
  expect(updates.every((u) => !("version" in u.content))).toBe(true);

  await expect(page.getByLabel("Léo")).toBeChecked();
  await page.getByLabel("Zoé").check();
  await page.getByRole("button", { name: "Enregistrer les destinataires" }).click();
  await expect(page.getByText("Destinataires enregistrés.")).toBeVisible();
  await expect(page.getByText("Pour : Léo et Zoé")).toBeVisible();
  expect(api.requests.find((r) => r.path === `/courses/${COURSE_ID}/recipients`)?.body).toEqual({ childIds: [LEO.id, ZOE.id], classroomIds: [] });
  expect(await page.evaluate(noOverflow)).toBe(true);

  await page.getByRole("button", { name: "Supprimer le chapitre" }).click();
  await expect(page.locator(".confirm")).toContainText("Supprimer « L'eau et ses états » ? C'est définitif.");
  await page.getByRole("button", { name: "Supprimer le chapitre" }).click();
  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=supprime$/);
  await expect(page.getByRole("status")).toHaveText("Chapitre supprimé.");
  await expect(page.getByText("Pas encore de chapitre.")).toBeVisible();
});

test("saving the recipients keeps the version and content read: another parent's change since gives a conflict", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO, ZOE], courses: [course(COURSE_ID)] });
  const NO_VERSION = page.getByText("Ce texte n'a pas de « version »");
  await page.goto("/suivi/chapitres/" + COURSE_ID);
  await expect(page.getByText("Modifié le 21 décembre 2026 (version 1)")).toBeVisible();
  api.courses = api.courses.map((c) => ({ ...c, version: 2, updatedAt: "2026-12-22T09:00:00Z", title: "Version de l'autre parent" }));

  await page.getByLabel("Zoé").check();
  await page.getByRole("button", { name: "Enregistrer les destinataires" }).click();
  await expect(page.getByText("Destinataires enregistrés.")).toBeVisible();
  await expect(page.getByText("Pour : Léo et Zoé")).toBeVisible();
  await expect(page.getByText("Modifié le 21 décembre 2026 (version 1)")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Les états de l'eau" })).toBeVisible();

  // un texte sans version : la base est la version lue à l'ouverture, pas celle de la réponse des destinataires
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify({ path: "cm1/sciences/perso-" + COURSE_ID, ...CREATE_EXAMPLE }));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(NO_VERSION).toHaveText("Ce texte n'a pas de « version » : si un autre adulte a modifié le chapitre depuis votre téléchargement, ses changements seront remplacés. Repartez du fichier téléchargé pour l'éviter.");
  await page.getByRole("button", { name: "Mettre à jour le chapitre" }).click();
  await expect(page.getByRole("alert")).toContainText("Un autre adulte a modifié ce chapitre entre-temps : la page montre maintenant sa version 2");
  await expect(NO_VERSION).toHaveCount(0);
  expect(api.requests.filter((r) => r.method === "PUT" && r.path === "/courses/" + COURSE_ID).map((r) => (r.body as S["CourseUpdate"]).baseVersion)).toEqual([1]);
});

test("a co-parent who unticks their children goes back to the list: the chapter is no longer given to them", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], courses: [course(COURSE_ID, { authorHint: "m•••@example.org" })] });
  await page.goto("/suivi/chapitres/" + COURSE_ID);
  await page.getByLabel("Léo").uncheck();
  await page.getByRole("button", { name: "Enregistrer les destinataires" }).click();
  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=retire$/);
  await expect(page.getByRole("status")).toHaveText("Destinataires enregistrés : ce chapitre ne vous est plus donné.");
  await expect(page.getByText("Pas encore de chapitre.")).toBeVisible();
  expect(api.requests.find((r) => r.path === `/courses/${COURSE_ID}/recipients`)?.body).toEqual({ childIds: [], classroomIds: [] });
});

test("importing a downloaded file updates from its version: another parent's change since gives a conflict", async ({ page }) => {
  // le chapitre est à la version 2 ; le fichier téléchargé avant, donné à l'IA, porte la version 1
  const api = await mockApi(page, { children: [LEO], courses: [course(COURSE_ID, { version: 2 })] });
  await page.goto("/suivi/chapitres/importer");
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify({ path: "cm1/sciences/perso-" + COURSE_ID, version: 1, ...CREATE_EXAMPLE }));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(page.getByText("clé « version » inconnue")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Mettre à jour ce chapitre" })).toBeVisible();
  await expect(page.getByText("Ce texte n'a pas de « version »")).toHaveCount(0);
  await page.getByRole("button", { name: "Mettre à jour ce chapitre" }).click();
  await expect(page.getByRole("alert")).toContainText("Un autre adulte a modifié ce chapitre entre-temps (version 2");
  await page.getByRole("button", { name: "Mettre à jour ce chapitre" }).click();
  await expect(page).toHaveURL(new RegExp("/suivi/chapitres/" + COURSE_ID + "\\?fait=maj$"));
  const updates = api.requests.filter((r) => r.method === "PUT" && r.path === "/courses/" + COURSE_ID).map((r) => r.body as S["CourseUpdate"]);
  expect(updates.map((u) => u.baseVersion)).toEqual([1, 2]);
  expect(Object.keys(updates[0]?.content ?? {})).toEqual(["format", "lang", "meta", "worlds"]);
});

test("importing the file of a chapter already in the space offers to update it", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], courses: [course(COURSE_ID)] });
  await page.goto("/suivi/chapitres/importer");
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify({ path: "cm1/sciences/perso-" + COURSE_ID, ...CREATE_EXAMPLE }));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await expect(page.getByText("Ce chapitre est déjà dans votre espace : « Les états de l'eau » (version 1")).toBeVisible();
  await expect(page.getByText("Ce texte n'a pas de « version » : si un autre adulte a modifié le chapitre depuis votre téléchargement")).toBeVisible();
  // un nouveau chapitre : pas d'avertissement
  await page.getByRole("button", { name: "Créer plutôt un nouveau chapitre" }).click();
  await expect(page.getByText("Ce texte n'a pas de « version »")).toHaveCount(0);
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify({ path: "cm1/sciences/perso-" + COURSE_ID, ...CREATE_EXAMPLE }) + " ");
  await page.getByRole("button", { name: "Vérifier" }).click();
  await page.getByRole("button", { name: "Mettre à jour ce chapitre" }).click();
  await expect(page).toHaveURL(new RegExp("/suivi/chapitres/" + COURSE_ID + "\\?fait=maj$"));
  await expect(page.getByRole("status")).toHaveText("Chapitre mis à jour.");
  await expect(page.getByText("(version 2)")).toBeVisible();
  expect(api.requests.some((r) => r.method === "POST" && r.path === "/courses")).toBe(false);
});

test("a chapter given by a teacher is read-only for the parent", async ({ page }) => {
  const given = course(COURSE_ID, { editable: false, authorHint: "e•••@example.org", children: [{ childId: LEO.id, name: "Léo" }] });
  await mockApi(page, { children: [LEO], courses: [given] });
  await page.goto("/suivi/chapitres");
  await expect(page.locator(".courses li")).toContainText("Donné par l'enseignant");
  await page.locator(".courses li a").click();
  await expect(page.getByRole("heading", { name: "Les états de l'eau" })).toBeVisible();
  await expect(page.getByText("vous pouvez le lire et le télécharger, pas le modifier")).toBeVisible();
  await expect(page.getByRole("button", { name: "Télécharger" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Mettre à jour" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Destinataires" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Supprimer le chapitre" })).toHaveCount(0);
});

test("a teacher only sees the classes that have the subject of the chapter, and their pupils", async ({ page }) => {
  const member = (childId: string, displayName: string): S["ClassroomMember"] => ({ childId, displayName, level: "cm1", joinedAt: "2026-12-14T10:00:00Z", hasPin: true, pinKind: "digits", blocked: false });
  const classroom = (id: string, name: string, subjects: S["Subject"][] | null, children: S["ClassroomMember"][] = []): S["ClassroomDetail"] => ({ id, name, subjects, joinCode: "K7P2QX", createdAt: "2026-12-14T10:00:00Z", childCount: children.length, children });
  const CM1 = classroom("1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d", "CM1 A", null, [member(LEO.id, "Léo M."), member(ZOE.id, "Zoé")]);
  const SCIENCES = classroom("2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e", "5e B — sciences", ["sciences", "svt"], [member("4d5e6f7a-8b9c-4d0e-9f1a-3b4c5d6e7f80", "Inès")]);
  const ENGLISH = classroom("3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f", "4e C — anglais", ["anglais"]);
  const api = await mockApi(page, { adult: TEACHER, classrooms: [CM1, SCIENCES, ENGLISH] });
  await page.goto("/suivi/classes");
  await page.getByRole("link", { name: "Mes chapitres" }).click();
  await page.getByRole("link", { name: "＋ Importer un chapitre" }).click();
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify({ path: "cm1/sciences/eau", ...CREATE_EXAMPLE }));
  await page.getByRole("button", { name: "Vérifier" }).click();

  await expect(page.getByLabel("Toute la classe CM1 A")).toBeVisible();
  await expect(page.getByLabel("Toute la classe 5e B — sciences")).toBeVisible();
  await expect(page.getByLabel("Toute la classe 4e C — anglais")).toHaveCount(0);
  await page.getByLabel("Zoé").check();
  await page.getByLabel("Inès").check();

  // en anglais, la classe de sciences n'est plus proposée : son élève n'est plus cochée ; Zoé (CM1 A, toutes les
  // matières) le reste
  await page.getByLabel("Matière").selectOption("anglais");
  await expect(page.getByLabel("Toute la classe 4e C — anglais")).toBeVisible();
  await expect(page.getByLabel("Toute la classe 5e B — sciences")).toHaveCount(0);
  await page.getByLabel("Matière").selectOption("sciences");
  await expect(page.getByLabel("Inès")).not.toBeChecked();
  await expect(page.getByLabel("Zoé")).toBeChecked();
  await page.getByLabel("Toute la classe 5e B — sciences").check();
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("button", { name: "Ajouter le chapitre" }).click();

  await expect(page.getByRole("status")).toHaveText("Chapitre importé.");
  await expect(page.getByText("Pour : 5e B — sciences et Zoé")).toBeVisible();
  expect((api.requests.find((r) => r.method === "POST" && r.path === "/courses")?.body as S["CourseCreate"]).recipients).toEqual({ childIds: [ZOE.id], classroomIds: [SCIENCES.id] });
});

test("a teacher importing several chapters: the classes ticked for one subject are not sent with another", async ({ page }) => {
  const classroom = (id: string, name: string, subjects: S["Subject"][]): S["ClassroomDetail"] => ({ id, name, subjects, joinCode: "K7P2QX", createdAt: "2026-12-14T10:00:00Z", childCount: 0, children: [] });
  const SCIENCES = classroom("2b3c4d5e-6f7a-4b8c-9d0e-1f2a3b4c5d6e", "5e B — sciences", ["sciences"]);
  const ENGLISH = classroom("3c4d5e6f-7a8b-4c9d-8e0f-2a3b4c5d6e7f", "4e C — anglais", ["anglais"]);
  const api = await mockApi(page, { adult: TEACHER, classrooms: [SCIENCES, ENGLISH] });
  await page.goto("/suivi/chapitres/importer");
  await page.getByLabel("Texte du chapitre").fill(JSON.stringify([chapter("cm1/sciences/a", "Premier"), chapter("cm1/sciences/b", "Second")]));
  await page.getByRole("button", { name: "Vérifier" }).click();
  await page.getByLabel("Toute la classe 5e B — sciences").check();

  // matières différentes (sans destinataire), puis la même autre matière pour les deux
  const items = page.locator(".import-item");
  await items.nth(1).getByLabel("Matière").selectOption("anglais");
  await expect(page.getByText("Ces chapitres n'ont pas tous la même matière")).toBeVisible();
  await items.nth(0).getByLabel("Matière").selectOption("anglais");
  await expect(page.getByLabel("Toute la classe 4e C — anglais")).not.toBeChecked();
  await page.getByLabel("Toute la classe 4e C — anglais").check();
  await page.getByRole("button", { name: "Ajouter les 2 chapitres" }).click();

  await expect(page).toHaveURL(/\/suivi\/chapitres\?fait=importes&nombre=2$/);
  const sent = api.requests.filter((r) => r.method === "POST" && r.path === "/courses").map((r) => (r.body as S["CourseCreate"]).recipients);
  expect(sent).toEqual([{ childIds: [], classroomIds: [ENGLISH.id] }, { childIds: [], classroomIds: [ENGLISH.id] }]);
});
