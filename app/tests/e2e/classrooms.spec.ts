// L'enseignant : ses classes, leur code pour les parents, leurs élèves (rattachés par les parents), la suppression.
import { mockApi, TEACHER } from "./api";
import { expect, test } from "./fixtures";

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;

test("a teacher creates a class with its subjects, sees its code, renames it and changes the code", async ({ page }) => {
  const api = await mockApi(page, { adult: TEACHER });
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/classes$/);
  await expect(page.getByRole("heading", { name: "Mes classes" })).toBeVisible();
  await expect(page.getByText("Pas encore de classe.")).toBeVisible();

  const create = page.getByRole("button", { name: "Créer la classe" });
  await page.getByLabel("Nom de la classe").fill("CM2 B");
  await expect(create).toBeDisabled();
  await page.getByLabel("Maths").check();
  await page.getByLabel("Anglais").check();
  expect(await page.evaluate(noOverflow)).toBe(true);
  await create.click();

  await expect(page).toHaveURL(/\/suivi\/classes\/[0-9a-f-]{36}$/);
  await expect(page.getByRole("heading", { name: "CM2 B" })).toBeVisible();
  await expect(page.getByText("Anglais et Maths", { exact: true })).toBeVisible();
  await expect(page.locator(".pairing-code")).toHaveText("K7P-2QX");
  await expect(page.getByText("Aucun élève pour l'instant : donnez le code aux parents.")).toBeVisible();
  // les matières dans l'ordre du jeu, quel que soit l'ordre des clics
  expect(api.requests.find((r) => r.method === "POST" && r.path === "/classrooms")?.body).toEqual({ name: "CM2 B", subjects: ["anglais", "maths"] });
  expect(await page.evaluate(noOverflow)).toBe(true);

  await page.getByRole("button", { name: "Renommer" }).click();
  await page.getByLabel("Nom de la classe").fill("CM2 B — 2026");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByRole("heading", { name: "CM2 B — 2026" })).toBeVisible();

  await page.getByRole("button", { name: "Changer le code" }).click();
  await expect(page.locator(".confirm")).toContainText("L'ancien ne marchera plus ; les élèves déjà rattachés restent.");
  await page.getByRole("button", { name: "Changer le code" }).click();
  await expect(page.getByRole("status")).toHaveText("Nouveau code : M4R-8TW. L'ancien ne marche plus.");
  await expect(page.locator(".pairing-code")).toHaveText("M4R-8TW");

  await page.getByRole("link", { name: "← Mes classes" }).click();
  await expect(page.locator(".children li")).toHaveCount(1);
  await expect(page.locator(".children li")).toContainText("CM2 B — 2026");
  await expect(page.locator(".children li")).toContainText("Anglais et Maths · 0 élève · code M4R-8TW");
});

test("a class for all subjects; at 30 classes, creating one is no longer offered", async ({ page }) => {
  const api = await mockApi(page, { adult: TEACHER });
  await page.goto("/suivi/classes");
  await page.getByLabel("Nom de la classe").fill("CE1 A");
  await page.getByLabel("Toutes les matières").check();
  await expect(page.getByLabel("Anglais")).toHaveCount(0);
  await page.getByRole("button", { name: "Créer la classe" }).click();
  await expect(page.getByRole("heading", { name: "CE1 A" })).toBeVisible();
  await expect(page.getByText("Toutes les matières", { exact: true })).toBeVisible();
  expect(api.requests.find((r) => r.method === "POST" && r.path === "/classrooms")?.body).toEqual({ name: "CE1 A", subjects: null });

  api.classrooms = Array.from({ length: 30 }, (_, i) => ({ id: crypto.randomUUID(), name: "Classe " + (i + 1), subjects: null, joinCode: "K7P2QX", createdAt: "2026-12-14T10:00:00Z", childCount: 0, children: [] }));
  await page.goto("/suivi/classes");
  await expect(page.locator(".children li")).toHaveCount(30);
  await expect(page.getByText("30 classes au plus par compte.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Créer la classe" })).toHaveCount(0);
});

test("a teacher removes a pupil, then deletes the class at the end of the year", async ({ page }) => {
  const id = "7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d";
  const member = (childId: string, displayName: string) => ({ childId, displayName, level: "cm2" as const, joinedAt: "2026-12-10T09:00:00Z", hasPin: true, pinKind: "digits" as const, blocked: false });
  const api = await mockApi(page, {
    adult: TEACHER,
    classrooms: [{ id, name: "CM2 B", subjects: ["francais"], joinCode: "K7P2QX", createdAt: "2026-12-01T09:00:00Z", childCount: 2, children: [member("0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60", "Léo B."), member("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Inès M.")] }],
  });
  await page.goto("/suivi/classes/" + id);

  await expect(page.getByRole("heading", { name: "Élèves (2 / 40)" })).toBeVisible();
  const pupils = page.locator(".guardians li");
  await expect(pupils.first()).toContainText("Léo B.");
  await expect(pupils.first()).toContainText("CM2");
  await expect(pupils.first()).toContainText("Rattaché par ses parents le 10 décembre 2026");
  expect(await page.evaluate(noOverflow)).toBe(true);

  await pupils.first().getByRole("button", { name: "Retirer de la classe" }).click();
  await expect(pupils.first().locator(".confirm")).toContainText("Retirer Léo B. de la classe ? Vous ne verrez plus sa progression ; ses parents sont prévenus par e-mail.");
  await pupils.first().getByRole("button", { name: "Retirer", exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Léo B. ne fait plus partie de la classe. Ses parents sont prévenus.");
  await expect(pupils).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Élèves (1 / 40)" })).toBeVisible();
  expect(api.classrooms[0]?.children.map((m) => m.displayName)).toEqual(["Inès M."]);

  await page.getByRole("button", { name: "Supprimer la classe" }).click();
  await expect(page.locator(".confirm")).toContainText("Supprimer « CM2 B » ? C'est définitif.");
  await page.getByRole("button", { name: "Supprimer la classe" }).click();
  await expect(page).toHaveURL(/\/suivi\/classes\?fait=supprimee$/);
  await expect(page.getByRole("status")).toHaveText("Classe supprimée.");
  await expect(page.getByText("Pas encore de classe.")).toBeVisible();
  expect(api.classrooms).toEqual([]);
});

test("an unknown class: a message and the way back to the list", async ({ page }) => {
  await mockApi(page, { adult: TEACHER });
  await page.goto("/suivi/classes/9d8c7b6a-5f4e-4d3c-8b2a-1f0e9d8c7b6a");
  await expect(page.getByRole("alert")).toHaveText("Cette classe n'existe pas, ou vous n'en êtes pas l'enseignant.");
  await page.getByRole("link", { name: "← Mes classes" }).click();
  await expect(page.getByRole("heading", { name: "Mes classes" })).toBeVisible();
});
