import { ADULT, mockApi } from "./api";
import { expect, test } from "./fixtures";

test("without a session: the login page asks for an e-mail and sends a link", async ({ page }) => {
  const api = await mockApi(page, { adult: null });
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
  await page.getByLabel("Adresse e-mail").fill(" parent@example.org ");
  await page.getByRole("button", { name: "Recevoir un lien" }).click();
  await expect(page.getByRole("status")).toContainText("parent@example.org");
  expect(api.requests.find((r) => r.path === "/auth/link")?.body).toEqual({ email: "parent@example.org", rememberMe: false });
});

test("the 30-day sign-in box is unchecked by default and sent when checked", async ({ page }) => {
  const api = await mockApi(page, { adult: null });
  await page.goto("/suivi/connexion");
  const remember = page.getByLabel("Rester connecté 30 jours");
  await expect(remember).not.toBeChecked();
  await page.getByLabel("Adresse e-mail").fill("parent@example.org");
  await remember.check();
  await page.getByRole("button", { name: "Recevoir un lien" }).click();
  await expect(page.getByRole("status")).toContainText("connecté 30 jours");
  expect(api.requests.find((r) => r.path === "/auth/link")?.body).toEqual({ email: "parent@example.org", rememberMe: true });
});

test("a refused login link brings back to the login page with a message", async ({ page }) => {
  await mockApi(page, { adult: null });
  await page.goto("/suivi/connexion?lien=invalide");
  await expect(page.getByRole("alert")).toContainText("ne marche plus");
});

test("the privacy summary comes first, then the empty list; logging out goes back to the login", async ({ page }) => {
  await mockApi(page, { adult: { id: "6f1c2d3e-4b5a-4c6d-8e7f-9a0b1c2d3e4f", email: "new@example.org", role: "parent", createdAt: "2026-12-09T08:00:00Z", privacyAcceptedAt: null } });
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/confidentialite$/);
  await expect(page.locator(".facts li", { hasText: "Les jetons d'assistant IA" })).toContainText("sous forme d'empreinte");
  await expect(page.locator(".facts li", { hasText: "Les jetons d'assistant IA" })).toContainText("2 heures sans usage au plus");
  await expect(page.locator(".facts li", { hasText: "Les jetons d'assistant IA" })).not.toContainText("Claude Desktop");
  await page.getByRole("button", { name: "J'accepte et je continue" }).click();
  await expect(page.getByRole("heading", { name: "Mes enfants" })).toBeVisible();
  await expect(page.getByText("Pas encore de profil")).toBeVisible();
  await page.getByRole("button", { name: "Se déconnecter" }).click();
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
});

test("a logout the server did not confirm keeps the session shown, with a message", async ({ page, consoleErrors }) => {
  await mockApi(page);
  await page.route("/api/auth/logout", (route) => route.fulfill({ status: 503, contentType: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "", status: 503 }) }));
  await page.goto("/suivi/");
  await expect(page.getByRole("heading", { name: "Mes enfants" })).toBeVisible();
  await page.getByRole("button", { name: "Se déconnecter" }).click();
  await expect(page.getByRole("alert")).toContainText("La déconnexion n'a pas abouti.");
  await expect(page).toHaveURL(/\/suivi\/$/);
  await expect(page.getByRole("button", { name: "Se déconnecter" })).toBeVisible();
  // Le 503 attendu s'affiche dans la console : seul celui-là est retiré.
  const expected = consoleErrors.findIndex((e) => /status of 503/.test(e));
  expect(expected).toBeGreaterThanOrEqual(0);
  consoleErrors.splice(expected, 1);
});

test("an account the server could not give is asked again at the next page", async ({ page, consoleErrors }) => {
  await mockApi(page);
  let down = true;
  await page.route("/api/me", (route) => (down ? route.fulfill({ status: 503, contentType: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "", status: 503 }) }) : route.fallback()));
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
  down = false;
  await page.getByRole("link", { name: /Révision Quest/ }).click();
  await expect(page.getByRole("heading", { name: "Mes enfants" })).toBeVisible();
  // Les 503 attendus s'affichent dans la console : seuls ceux-là sont retirés.
  const others = consoleErrors.filter((e) => !/status of 503/.test(e));
  expect(others.length).toBeLessThan(consoleErrors.length);
  consoleErrors.splice(0, consoleErrors.length, ...others);
});

test("accepting the privacy summary once the session has expired goes back to the login", async ({ page }) => {
  const api = await mockApi(page, { adult: { ...ADULT, privacyAcceptedAt: null } });
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/confidentialite$/);
  api.adult = null;
  await page.getByRole("button", { name: "J'accepte et je continue" }).click();
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
});
