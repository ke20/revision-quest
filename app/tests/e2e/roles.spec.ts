// Le rôle du compte : choisi à la première connexion, il décide de l'accueil, de l'en-tête et des pages permises.
import { ADULT, child, LEO, mockApi, TEACHER } from "./api";
import { expect, test } from "./fixtures";

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;
const header = (page: import("@playwright/test").Page) => page.locator("header nav");

test("first login: the privacy summary, then the role; a teacher lands on their classes", async ({ page }) => {
  const api = await mockApi(page, { adult: { ...ADULT, role: null, privacyAcceptedAt: null } });
  await page.goto("/suivi/");
  await expect(page).toHaveURL(/\/suivi\/confidentialite$/);
  await page.getByRole("button", { name: "J'accepte et je continue" }).click();
  await expect(page).toHaveURL(/\/suivi\/role$/);
  await expect(page.getByRole("heading", { name: "Vous êtes…" })).toBeVisible();
  await expect(page.getByText("votre adresse professionnelle pour enseigner")).toBeVisible();
  expect(await page.evaluate(noOverflow)).toBe(true);
  await expect(header(page).getByRole("link", { name: "Mes enfants" })).toHaveCount(0);
  await expect(header(page).getByRole("link", { name: "Mes classes" })).toHaveCount(0);

  await page.getByRole("button", { name: /Je suis enseignant/ }).click();
  await expect(page).toHaveURL(/\/suivi\/classes$/);
  await expect(page.getByRole("heading", { name: "Mes classes" })).toBeVisible();
  expect(api.requests.find((r) => r.method === "PUT" && r.path === "/me/role")?.body).toEqual({ role: "teacher" });
  await expect(header(page).getByRole("link", { name: "Mes classes" })).toBeVisible();
  await expect(header(page).getByRole("link", { name: "Mes enfants" })).toHaveCount(0);
});

test("without a role, every page leads to the choice, except the account", async ({ page }) => {
  await mockApi(page, { adult: { ...ADULT, role: null } });
  await page.goto("/suivi/classes");
  await expect(page).toHaveURL(/\/suivi\/role$/);
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page).toHaveURL(/\/suivi\/role$/);
  await page.goto("/suivi/compte");
  await expect(page.getByText("Type de compte : pas encore choisi")).toBeVisible();
  await page.getByRole("link", { name: "Choisir" }).click();
  await page.getByRole("button", { name: /Je suis parent/ }).click();
  await expect(page.getByRole("heading", { name: "Mes enfants" })).toBeVisible();
});

test("a parent: their children at home, no class pages", async ({ page }) => {
  await mockApi(page, { children: [LEO] });
  await page.goto("/suivi/classes");
  await expect(page).toHaveURL(/\/suivi\/$/);
  await expect(page.getByRole("heading", { name: "Mes enfants" })).toBeVisible();
  await expect(header(page).getByRole("link", { name: "Mes enfants" })).toBeVisible();
  await expect(header(page).getByRole("link", { name: "Mes classes" })).toHaveCount(0);
  await page.goto("/suivi/classes/7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d");
  await expect(page).toHaveURL(/\/suivi\/$/);
});

test("a teacher: their classes at home, no child pages; the title no longer says « espace parents »", async ({ page }) => {
  await mockApi(page, { adult: TEACHER });
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page).toHaveURL(/\/suivi\/classes$/);
  await expect(page).toHaveTitle("Mes classes — Révision Quest");
  await page.goto("/suivi/compte");
  await page.getByRole("link", { name: /Révision Quest/ }).click();
  await expect(page).toHaveURL(/\/suivi\/classes$/);
});

test("a teacher with a parent invitation is told to use their personal address", async ({ page }) => {
  const invitation = { id: "3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f", child: { id: LEO.id, pseudo: LEO.pseudo, avatar: LEO.avatar }, invitedByHint: "m•••@example.org", expiresAt: "2026-12-20T10:00:00Z" };
  await mockApi(page, { adult: TEACHER, received: [{ invitation, child: LEO }] });
  await page.goto("/suivi/classes");
  await expect(page.locator(".note.warn")).toContainText("Une invitation à suivre un enfant attend à cette adresse (de m•••@example.org)");
  await expect(page.locator(".note.warn")).toContainText("votre adresse personnelle");
});

test("the role changes while the account has no child; afterwards it is fixed", async ({ page }) => {
  const api = await mockApi(page);
  await page.goto("/suivi/compte");
  await expect(page.getByText("Type de compte : Parent")).toBeVisible();
  await page.getByRole("link", { name: "Changer de rôle" }).click();
  await expect(page.getByRole("button", { name: /Je suis parent/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Je suis enseignant/ }).click();
  await expect(page).toHaveURL(/\/suivi\/classes$/);

  // un compte qui suit un enfant : plus de lien, une explication ; le serveur refuse s'il est forcé
  api.adult = ADULT;
  api.children = [child("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Inès")];
  await page.goto("/suivi/compte");
  await expect(page.getByText("Ce compte suit des enfants : son rôle ne change plus.")).toBeVisible();
  await expect(page.getByRole("link", { name: "Changer de rôle" })).toHaveCount(0);
  await page.goto("/suivi/role");
  await page.getByRole("button", { name: /Je suis enseignant/ }).click();
  await expect(page.getByRole("alert")).toContainText("son rôle ne change plus");
  await expect(page).toHaveURL(/\/suivi\/role$/);
});
