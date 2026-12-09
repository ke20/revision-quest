import { EXERCISE, LEO, mockApi, PACK, progressOf } from "./api";
import { expect, test, today } from "./fixtures";

test("the progress of a child: play time, chapters from the catalogue, mistakes with the question of the pack", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) } });
  api.older[LEO.id] = [{ id: "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d", type: "mistake", at: "2026-11-02T10:00:00Z", pack: PACK, exercise: EXERCISE, given: "dort" }];
  await page.goto("/suivi/");
  await page.getByRole("link", { name: /Léo/ }).click();

  await expect(page.getByRole("heading", { name: "Léo" })).toBeVisible();
  await expect(page.locator(".stat").first()).toContainText("25 min");
  const chapter = page.locator(".chapter");
  await expect(chapter).toContainText("L'accord du verbe avec son sujet");
  await expect(chapter).toContainText("2 / 5 mondes terminés");
  await chapter.locator("summary").click();
  // dans l'ordre du pack, avec ses titres
  await expect(chapter.locator(".worlds li").first()).toContainText("Le verbe et son sujet");
  const mistake = page.locator(".mistakes li").first();
  await expect(mistake).toContainText("Quel est le sujet du verbe dans « Le chat dort sur le canapé » ?");
  await expect(mistake.locator(".given")).toHaveText("le canapé");
  // rien ne déborde sur un téléphone (le navigateur dézoomerait la page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.getByRole("button", { name: "Voir les erreurs plus anciennes" }).click();
  await expect(page.locator(".mistakes li")).toHaveCount(2);
  await page.getByRole("button", { name: "Voir les erreurs plus anciennes" }).click();
  await expect(page.getByRole("button", { name: "Voir les erreurs plus anciennes" })).toHaveCount(0);
  expect(api.requests.filter((r) => r.path.endsWith("/progress")).length).toBe(3);
});

test("a child that is not mine: a message, nothing else", async ({ page }) => {
  await mockApi(page, { children: [LEO] });
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page.getByRole("alert")).toContainText("pas le parent");
});

test("a session that expires on the way: back to the login page", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) } });
  await page.goto("/suivi/");
  const leo = page.getByRole("link", { name: /Léo/ });
  await expect(leo).toBeVisible();
  api.adult = null;
  await leo.click();
  await expect(page).toHaveURL(/\/suivi\/connexion$/);
});
