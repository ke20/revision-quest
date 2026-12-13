import type { components } from "../../src/api/schema";
import { child, LEO, mockApi, OTHER } from "./api";
import { expect, test } from "./fixtures";

type S = components["schemas"];

const empty = (c: S["Child"]): S["ChildProgress"] => ({ child: c, save: null, worlds: [], mistakes: [], playTime: [] });
const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;

test("a profile followed alone is deleted at once", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], progress: { [LEO.id]: empty(LEO) } });
  await page.goto("/suivi/enfants/" + LEO.id + "/modifier");
  await expect(page.getByRole("heading", { name: "Supprimer le profil" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Ne plus suivre cet enfant" })).toHaveCount(0); // seul parent
  await page.getByRole("button", { name: "Supprimer le profil" }).click();
  await expect(page.locator(".confirm")).toContainText("Supprimer le profil de Léo ?");
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("button", { name: "Supprimer", exact: true }).click();

  await expect(page).toHaveURL(/\/suivi\/\?fait=supprime$/);
  await expect(page.locator(".note.ok")).toHaveText("Profil supprimé.");
  await expect(page.locator(".child-card")).toHaveCount(0);
  expect(api.requests.filter((r) => r.method === "DELETE").map((r) => r.path)).toEqual(["/children/" + LEO.id]);
});

test("a profile followed by two parents: a deletion request, then cancelled; or the parent leaves", async ({ page }) => {
  const leo = { ...LEO, guardians: [...LEO.guardians, OTHER] };
  const api = await mockApi(page, { children: [leo], progress: { [leo.id]: empty(leo) } });
  await page.goto("/suivi/enfants/" + leo.id + "/modifier");
  await expect(page.getByText("peuvent s'y opposer pendant 14 jours")).toBeVisible();
  await page.getByRole("button", { name: "Supprimer le profil" }).click();
  await page.getByRole("button", { name: "Supprimer", exact: true }).click();

  // la demande attend : bandeau sur la page de l'enfant, et étiquette dans la liste
  const banner = page.locator(".note.warn", { hasText: "Vous avez demandé la suppression" });
  await expect(banner).toContainText("elle aura lieu le");
  await page.getByRole("button", { name: "Annuler la suppression" }).click();
  await expect(banner).toHaveCount(0);
  expect(api.requests.some((r) => r.method === "POST" && r.path.endsWith("/deletion/cancel"))).toBe(true);

  await page.getByRole("link", { name: "Modifier" }).click();
  await page.getByRole("button", { name: "Ne plus suivre cet enfant" }).click();
  await expect(page.locator(".confirm")).toContainText("Les autres parents le gardent.");
  await page.getByRole("button", { name: "Ne plus suivre", exact: true }).click();
  await expect(page.locator(".note.ok")).toHaveText("Vous ne suivez plus cet enfant.");
  await expect(page.locator(".child-card")).toHaveCount(0);
});

test("a deletion asked by another parent: the banner offers to object", async ({ page }) => {
  const leo: S["Child"] = { ...LEO, guardians: [...LEO.guardians, OTHER], pendingDeletion: { requestedBy: OTHER.adultId, requestedAt: "2026-12-09T10:00:00Z", deleteAt: "2026-12-23T10:00:00Z" } };
  await mockApi(page, { children: [leo], progress: { [leo.id]: empty(leo) } });
  await page.goto("/suivi/");
  await expect(page.locator(".child-card .tag")).toHaveText("Suppression demandée");
  await page.locator(".child-card").click();
  await expect(page.locator(".note.warn")).toContainText("Un autre parent a demandé la suppression");
  await page.getByRole("button", { name: "M'opposer à la suppression" }).click();
  await expect(page.locator(".note.warn")).toHaveCount(0);
});

test("my account: the export is downloaded; deleting it says which children go and which stay", async ({ page }) => {
  const tom = { ...child("1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71", "Tom", "cp", "🐸"), guardians: [...LEO.guardians, OTHER] };
  const api = await mockApi(page, { children: [LEO, tom] });
  await page.goto("/suivi/");
  await page.getByRole("link", { name: "Mon compte" }).click();
  await expect(page.getByRole("heading", { name: "Mon compte", exact: true })).toBeVisible();

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Télécharger mes données" }).click();
  expect((await download).suggestedFilename()).toBe("revision-quest-export.json");

  await expect(page.getByText("Supprimés aussi")).toContainText("Léo");
  await expect(page.getByText("Gardés, car un autre parent les suit")).toContainText("Tom");
  expect(await page.evaluate(noOverflow)).toBe(true);
  const remove = page.getByRole("button", { name: "Supprimer mon compte" });
  await expect(remove).toBeDisabled();
  await page.getByLabel("Je comprends que c'est définitif.").check();
  await remove.click();

  await expect(page).toHaveURL(/\/suivi\/connexion\?compte=supprime$/);
  await expect(page.locator(".note.ok")).toContainText("Votre compte est supprimé.");
  await expect(page.getByRole("link", { name: "Mon compte" })).toHaveCount(0);
  expect(api.requests.some((r) => r.method === "DELETE" && r.path === "/me")).toBe(true);
});

test("my account: an export asked once the session has expired goes back to the login", async ({ page }) => {
  const api = await mockApi(page);
  await page.goto("/suivi/compte");
  await expect(page.getByRole("heading", { name: "Mon compte", exact: true })).toBeVisible();
  api.adult = null;
  await page.getByRole("button", { name: "Télécharger mes données" }).click();
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
});

test("my account: without the list of children, deleting the account is not offered", async ({ page, consoleErrors }) => {
  await mockApi(page, { children: [LEO] });
  await page.route("/api/children", (route) => route.fulfill({ status: 503, contentType: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "", status: 503 }) }));
  await page.goto("/suivi/compte");
  await expect(page.getByRole("alert")).toContainText("La suppression du compte attend la liste de vos enfants.");
  await expect(page.getByRole("button", { name: "Supprimer mon compte" })).toHaveCount(0);
  // Le 503 attendu s'affiche dans la console : seul celui-là est retiré.
  const expected = consoleErrors.findIndex((e) => /status of 503/.test(e));
  expect(expected).toBeGreaterThanOrEqual(0);
  consoleErrors.splice(expected, 1);
});
