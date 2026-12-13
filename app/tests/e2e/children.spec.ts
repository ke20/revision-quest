import { child, LEO, mockApi, progressOf } from "./api";
import { expect, test, today } from "./fixtures";

test("create a child: a refused field is shown, then the profile opens", async ({ page }) => {
  const api = await mockApi(page);
  await page.goto("/suivi/");
  await page.getByRole("link", { name: "Ajouter un enfant" }).click();
  await page.getByLabel("Pseudo").fill("  ");
  await expect(page.getByRole("button", { name: "Créer le profil" })).toBeDisabled();
  await page.getByLabel("Pseudo").fill("Zoé");
  await page.getByLabel("Classe").selectOption("ce1");
  await page.locator(".avatar-choice", { hasText: "🐼" }).click();
  api.progress = new Proxy({}, { get: (_, id) => progressOf({ ...child(String(id), "Zoé", "ce1", "🐼") }, today()) });
  await page.getByRole("button", { name: "Créer le profil" }).click();
  await expect(page.getByRole("heading", { name: "Zoé" })).toBeVisible();
  expect(api.requests.find((r) => r.method === "POST" && r.path === "/children")?.body).toEqual({ pseudo: "Zoé", level: "ce1", avatar: "🐼" });
});

test("edit a child; the server's message for a refused field shows next to it", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) } });
  await page.goto("/suivi/enfants/" + LEO.id + "/modifier");
  await expect(page.getByLabel("Pseudo")).toHaveValue("Léo");
  await page.getByLabel("Classe").selectOption("6e");
  await page.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByRole("heading", { name: "Léo" })).toBeVisible();
  expect(api.children[0]?.level).toBe("6e");

  await page.route("**/api/children", (route) => route.request().method() === "POST"
    ? route.fulfill({ status: 400, contentType: "application/problem+json", body: JSON.stringify({ type: "/problems/validation", title: "Données invalides", status: 400, violations: [{ field: "pseudo", message: "Pas de caractère invisible." }] }) })
    : route.fallback());
  await page.goto("/suivi/enfants/nouveau");
  await page.getByLabel("Pseudo").fill("Zoé");
  await page.getByRole("button", { name: "Créer le profil" }).click();
  await expect(page.getByText("Pas de caractère invisible.")).toBeVisible();
});

test("20 children: no more « Ajouter »", async ({ page }) => {
  const twenty = Array.from({ length: 20 }, (_, i) => child(crypto.randomUUID(), "Enfant " + i));
  await mockApi(page, { children: twenty });
  await page.goto("/suivi/");
  await expect(page.locator(".child-card")).toHaveCount(20);
  await expect(page.getByRole("link", { name: "Ajouter un enfant" })).toHaveCount(0);
  await expect(page.getByText("20 profils au plus")).toBeVisible();
});

test("editing a profile while the list cannot be loaded: a message on the form, not the list", async ({ page, consoleErrors }) => {
  await mockApi(page, { children: [LEO] });
  await page.route("/api/children", (route) => route.fulfill({ status: 503, contentType: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "", status: 503 }) }));
  await page.goto("/suivi/enfants/" + LEO.id + "/modifier");
  await expect(page.getByRole("alert")).toContainText("Le serveur ne répond pas comme prévu.");
  await expect(page).toHaveURL(/\/modifier$/);
  // Le 503 attendu s'affiche dans la console : seul celui-là est retiré.
  const expected = consoleErrors.findIndex((e) => /status of 503/.test(e));
  expect(expected).toBeGreaterThanOrEqual(0);
  consoleErrors.splice(expected, 1);
});

test("going from one child to another through the history shows the other child", async ({ page }) => {
  const tom = child("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Tom", "cp", "🐸");
  await mockApi(page, { children: [LEO, tom], progress: { [LEO.id]: progressOf(LEO, today()), [tom.id]: progressOf(tom, today()) } });
  await page.goto("/suivi/");
  await page.getByRole("link", { name: /Léo/ }).click();
  await expect(page.getByRole("heading", { name: "Léo" })).toBeVisible();
  await page.getByRole("link", { name: "← Mes enfants" }).click();
  await page.getByRole("link", { name: /Tom/ }).click();
  await expect(page.getByRole("heading", { name: "Tom" })).toBeVisible();
  // le menu de l'historique saute de Tom à Léo sans repasser par la liste
  await page.evaluate(() => history.go(-2));
  await expect(page).toHaveURL(new RegExp("/suivi/enfants/" + LEO.id + "$"));
  await expect(page.getByRole("heading", { name: "Léo" })).toBeVisible();
});
