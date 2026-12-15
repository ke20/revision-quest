// Les postes de la classe (ordinateurs de l'école) et le code d'un élève : l'enseignant prépare un poste avec un code,
// retire un poste, choisit un nouveau code avec un élève bloqué ; le parent voit le blocage sur la fiche de l'enfant.
import type { components } from "../../src/api/schema";
import { LEO, mockApi, progressOf, TEACHER } from "./api";
import { expect, test, today } from "./fixtures";

type S = components["schemas"];

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;
const CLASS = "7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d";
const INES = "1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71";
const member = (childId: string, displayName: string, more: Partial<S["ClassroomMember"]> = {}): S["ClassroomMember"] =>
  ({ childId, displayName, level: "cm2", joinedAt: "2026-12-10T09:00:00Z", hasPin: true, pinKind: "digits", blocked: false, ...more });
const classroom = (children: S["ClassroomMember"][]): S["ClassroomDetail"] =>
  ({ id: CLASS, name: "CM2 B", subjects: null, joinCode: "K7P2QX", createdAt: "2026-12-01T09:00:00Z", childCount: children.length, children });
const POSTS: S["ClassroomPost"][] = [
  { deviceId: "3e4f5a6b-7c8d-4e9f-8a0b-1c2d3e4f5a6b", label: "Salle info, poste 3", addedAt: "2026-12-11T08:30:00Z", lastUsedAt: "2026-12-14T09:15:00Z" },
  { deviceId: "4f5a6b7c-8d9e-4f0a-9b1c-2d3e4f5a6b7c", label: "CDI, poste 1", addedAt: "2026-12-12T13:00:00Z", lastUsedAt: null },
];

test("a teacher prepares a post with a one-time code, then removes a post from the class", async ({ page }) => {
  const api = await mockApi(page, { adult: TEACHER, classrooms: [classroom([member(LEO.id, "Léo B.")])], posts: { [CLASS]: [...POSTS] } });
  await page.goto("/suivi/classes/" + CLASS);

  const posts = page.locator("#postes");
  await expect(posts.getByRole("heading", { name: "Postes de la classe" })).toBeVisible();
  await expect(posts).toContainText("Un poste peut servir à plusieurs classes : chaque enseignant le prépare une fois pour la sienne.");
  await expect(posts).toContainText("Choisissez « Poste de classe ».");
  const items = posts.locator(".devices li");
  await expect(items).toHaveCount(2);
  await expect(items.first()).toContainText("Salle info, poste 3");
  await expect(items.first()).toContainText("dernière partie le");
  await expect(items.nth(1)).toContainText("pas encore utilisé");

  await posts.getByRole("button", { name: "Créer un code de poste" }).click();
  await expect(posts.locator(".pairing-code")).toHaveText("P3ST-4CDE");
  await expect(posts.locator(".pairing")).toContainText("Encore 10 min");
  expect(await page.evaluate(noOverflow)).toBe(true);
  // le code a servi sur l'ordinateur de l'école : la liste se relit
  await posts.getByRole("button", { name: "Actualiser la liste" }).click();
  await expect.poll(() => api.requests.filter((r) => r.method === "GET" && r.path.endsWith("/devices")).length).toBe(2);

  await items.first().getByRole("button", { name: "Retirer" }).click();
  await expect(items.first().locator(".confirm")).toContainText("Retirer ce poste de la classe ? Vos élèves ne pourront plus y ouvrir leur partie ; il garde ses autres classes.");
  await items.first().getByRole("button", { name: "Retirer", exact: true }).click();
  await expect(posts.locator(".note.ok")).toHaveText("« Salle info, poste 3 » ne sert plus à la classe.");
  await expect(items).toHaveCount(1);
  expect(api.posts[CLASS]?.map((p) => p.label)).toEqual(["CDI, poste 1"]);
});

test("too many post codes in an hour: a clear message", async ({ page, consoleErrors }) => {
  await mockApi(page, { adult: TEACHER, classrooms: [classroom([])], postCodesExhausted: true });
  await page.goto("/suivi/classes/" + CLASS);
  const posts = page.locator("#postes");
  await expect(posts.getByText("Aucun poste pour l'instant.")).toBeVisible();
  await posts.getByRole("button", { name: "Créer un code de poste" }).click();
  await expect(posts.getByRole("alert")).toHaveText("Vous avez créé beaucoup de codes de poste : réessayez dans une heure.");
  await expect(posts.locator(".pairing-code")).toHaveCount(0);
  // Le 429 attendu s'affiche dans la console : seul celui-là est retiré.
  const expected = consoleErrors.findIndex((e) => /status of 429/.test(e));
  expect(expected).toBeGreaterThanOrEqual(0);
  consoleErrors.splice(expected, 1);
});

test("a blocked pupil: the teacher chooses a new code with them, without the parents", async ({ page }) => {
  const api = await mockApi(page, { adult: TEACHER, classrooms: [classroom([member(LEO.id, "Léo B.", { blocked: true }), member(INES, "Inès M.", { hasPin: false })])] });
  await page.goto("/suivi/classes/" + CLASS);

  const pupils = page.locator(".guardians li");
  await expect(pupils.first().locator(".tag.warn")).toHaveText("Bloqué : 5 codes faux");
  await expect(pupils.nth(1).locator(".tag.warn")).toHaveText("Pas de code");
  await expect(pupils.nth(1).getByRole("link", { name: "Choisir son code" })).toBeVisible();
  expect(await page.evaluate(noOverflow)).toBe(true);
  await pupils.first().getByRole("link", { name: "Choisir un nouveau code" }).click();

  await expect(page.getByRole("heading", { name: "Nouveau code pour Léo B." })).toBeVisible();
  await expect(page.locator(".note.warn")).toHaveText("Bloqué après 5 codes faux de suite sur un poste de la classe : le nouveau code le débloque.");
  await expect(page.getByText("C'est son code, le même à la maison ; ses parents sont prévenus par e-mail.")).toBeVisible();
  const save = page.getByRole("button", { name: "Enregistrer le code" });
  for (const d of "1234") await page.locator(".pin-key", { hasText: d }).click();
  await save.click();
  await expect(page.locator(".field-error")).toHaveText("Ce code est trop facile à deviner (une suite).");
  await expect(save).toBeDisabled();
  for (const d of "4827") await page.locator(".pin-key", { hasText: d }).click();
  await save.click();

  await expect(page.getByRole("status")).toHaveText("Léo B. peut ouvrir sa partie sur les postes de la classe avec ce code : il est débloqué. C'est aussi son code à la maison ; ses parents sont prévenus par e-mail.");
  expect(api.requests.filter((r) => r.method === "PUT").map((r) => [r.path, r.body])).toEqual([
    ["/classrooms/" + CLASS + "/children/" + LEO.id + "/pin", { pin: "1234" }],
    ["/classrooms/" + CLASS + "/children/" + LEO.id + "/pin", { pin: "4827" }],
  ]);
  await page.getByRole("link", { name: "← CM2 B" }).click();
  await expect(pupils.first()).toContainText("Léo B.");
  await expect(pupils.first().locator(".tag.warn")).toHaveCount(0);
});

test("the code page of a child who is not in the class says so", async ({ page }) => {
  await mockApi(page, { adult: TEACHER, classrooms: [classroom([member(LEO.id, "Léo B.")])] });
  await page.goto("/suivi/classes/" + CLASS + "/eleves/" + INES + "/code");
  await expect(page.getByRole("alert")).toHaveText("Cet enfant n'est pas (ou plus) dans cette classe.");
  await page.getByRole("link", { name: "← CM2 B" }).click();
  await expect(page.getByRole("heading", { name: "CM2 B" })).toBeVisible();
});

test("a parent sees their child blocked on the posts of a class and chooses a new code with them", async ({ page }) => {
  const joined: S["ChildClassroom"] = { classroomId: CLASS, name: "CM2 B", subjects: null, teacherHint: "m•••@ecole.example", displayName: "Léo B.", joinedAt: "2026-12-10T09:00:00Z", blocked: true };
  const leo = { ...LEO, hasPin: true, classrooms: [joined] };
  await mockApi(page, { children: [leo], progress: { [leo.id]: progressOf(leo, today()) } });
  await page.goto("/suivi/enfants/" + leo.id);

  const classes = page.locator("#classes");
  await expect(classes.locator(".note.warn")).toHaveText("Bloqué sur les postes de cette classe (5 codes faux) : choisissez un nouveau code avec lui.");
  expect(await page.evaluate(noOverflow)).toBe(true);
  await classes.getByRole("link", { name: "choisissez un nouveau code avec lui" }).click();
  await expect(page.getByRole("heading", { name: "Le code de Léo" })).toBeVisible();
  await expect(page.getByText("Léo est bloqué sur les postes de « CM2 B » (5 codes faux) : le nouveau code l'y débloque.")).toBeVisible();

  // nouveau code, puis retour sur la page du code : le bandeau suit le serveur, plus de blocage
  for (const d of "4827") await page.locator(".pin-key", { hasText: d }).click();
  await page.getByRole("button", { name: "Enregistrer le code" }).click();
  await expect(page).toHaveURL(/\/carte/);
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Le code de Léo" })).toBeVisible();
  await expect(page.getByText("Un nouveau code le débloque aussi", { exact: false })).toBeVisible();
  await expect(page.getByText("Léo est bloqué sur les postes", { exact: false })).toHaveCount(0);
});
