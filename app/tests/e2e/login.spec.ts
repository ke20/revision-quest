import { mockApi } from "./api";
import { expect, test } from "./fixtures";

test("without a session: the login page asks for an e-mail and sends a link", async ({ page }) => {
  const api = await mockApi(page, { adult: null });
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
  await page.getByLabel("Adresse e-mail").fill(" parent@example.org ");
  await page.getByRole("button", { name: "Recevoir un lien" }).click();
  await expect(page.getByRole("status")).toContainText("parent@example.org");
  expect(api.requests.find((r) => r.path === "/auth/link")?.body).toEqual({ email: "parent@example.org" });
});

test("a refused login link brings back to the login page with a message", async ({ page }) => {
  await mockApi(page, { adult: null });
  await page.goto("/suivi/connexion?lien=invalide");
  await expect(page.getByRole("alert")).toContainText("ne marche plus");
});

test("the privacy summary comes first, then the empty list; logging out goes back to the login", async ({ page }) => {
  await mockApi(page, { adult: { id: "6f1c2d3e-4b5a-4c6d-8e7f-9a0b1c2d3e4f", email: "new@example.org", createdAt: "2026-12-09T08:00:00Z", privacyAcceptedAt: null } });
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/confidentialite$/);
  await page.getByRole("button", { name: "J'accepte et je continue" }).click();
  await expect(page.getByRole("heading", { name: "Mes enfants" })).toBeVisible();
  await expect(page.getByText("Pas encore de profil")).toBeVisible();
  await page.getByRole("button", { name: "Se déconnecter" }).click();
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
});
