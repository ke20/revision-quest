import { EXERCISE, LEO, mockApi, PACK, progressOf } from "./api";
import { expect, test, today } from "./fixtures";

const MATHS = "cm2/maths/grands-nombres";

test("what to work on first, what the child succeeds in, then each subject and its mistakes grouped by exercise", async ({ page }) => {
  const progress = progressOf(LEO, today());
  progress.worlds = progress.worlds.map((w) => (w.world === "nom-noyau" ? { ...w, stars: 2 } : w)); // à refaire
  const api = await mockApi(page, {
    children: [LEO],
    progress: { [LEO.id]: progress },
    stats: {
      [LEO.id]: [
        { pack: PACK, mistakes: 3, repeatedExercises: 1, answered: 20, correct: 10, seconds: 1500, previous: { mistakes: 1, answered: 10, correct: 8 } },
        { pack: MATHS, mistakes: 0, repeatedExercises: 0, answered: 20, correct: 19, seconds: 900, previous: { mistakes: 2, answered: 10, correct: 6 } },
      ],
    },
  });
  // le même exercice raté une autre fois, plus tôt : regroupé avec l'erreur du jour
  api.older[LEO.id] = [{ id: "7a6b5c4d-3e2f-4a1b-9c8d-7e6f5a4b3c2d", type: "mistake", at: "2026-11-02T10:00:00Z", pack: PACK, exercise: EXERCISE, given: "dort" }];
  await page.goto("/suivi/enfants/" + LEO.id);

  const skills = page.locator("section.skills");
  // « À travailler » : seulement les difficultés, rien de ses réussites
  const todo = skills.locator(".focus-card.todo");
  await expect(todo.locator("li")).toHaveCount(1);
  await expect(todo).toContainText("L'accord du verbe avec son sujet");
  await expect(todo).toContainText("50 % de réussite · 3 erreurs · en baisse : ↘ −30 pts");
  await expect(skills.locator(".focus-card.win")).toHaveCount(0);
  // Maths n'a ni erreur ni monde à refaire : rien à travailler
  await expect(skills.locator(".subject > summary b:not(.rate)")).toHaveText(["Français"]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  // « voir » un chapitre à travailler : il s'ouvre, avec ses mondes à refaire et ses erreurs par exercice
  await todo.getByRole("button", { name: /L'accord du verbe/ }).click();
  const chapter = skills.locator(".chapter-skill[open]");
  await expect(chapter).toContainText("1 exercice raté plusieurs fois");
  await expect(chapter).toContainText("Mondes à refaire : Le nom noyau");
  const mistake = chapter.locator(".mistake");
  await expect(mistake).toHaveCount(1);
  await expect(mistake).toContainText("Raté 2 fois");
  await expect(mistake.locator(".given")).toHaveText("le canapé"); // la plus récente
  await expect(mistake.locator(".expected")).toHaveText("Le chat");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  // « Réussites » : seulement ce qu'il réussit, aucune erreur
  await skills.getByRole("button", { name: "🌟 Réussites" }).click();
  const win = skills.locator(".focus-card.win");
  await expect(win).toContainText("Les grands nombres");
  await expect(win).toContainText("95 % de réussite");
  await expect(win).toContainText("En progrès : ↗ +35 pts");
  await expect(win).toContainText("Le verbe et son sujet"); // le monde à 5 étoiles de la période
  await expect(skills.locator(".focus-card.todo, .mistake, .tag.warn")).toHaveCount(0);
  await expect(skills).not.toContainText("erreur");
  // la meilleure réussite d'abord
  await expect(skills.locator(".subject > summary b:not(.rate)")).toHaveText(["Maths", "Français"]);
  await expect(skills.locator(".subject").nth(1)).toContainText("1 monde réussi");
  await expect(skills).not.toContainText("monde réussis"); // « 2 mondes réussis »

  // le chapitre resté ouvert recharge ses erreurs en revenant à « À travailler »
  // la période, en haut de la page : elle vaut pour toute la page et va dans l'adresse
  const period = page.getByRole("group", { name: "Période" });
  await period.getByRole("button", { name: "7 jours" }).click();
  await expect(period.getByRole("button", { name: "7 jours" })).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/\?jours=7$/);
  await skills.getByRole("button", { name: "🎯 À travailler" }).click();
  await expect(skills.locator(".chapter-skill[open] .mistake")).toHaveCount(1);
  expect(api.requests.filter((r) => r.path.endsWith("/chapter-stats")).map((r) => r.query)).toEqual(["?days=30", "?days=7"]);
  expect(api.requests.filter((r) => r.path.endsWith("/mistakes")).map((r) => r.query)).toEqual([
    "?pack=" + encodeURIComponent(PACK) + "&days=30",
    "?pack=" + encodeURIComponent(PACK) + "&days=7",
  ]);
});

test("nothing measured yet: a note, the ranking follows the mistakes; nothing played: a message", async ({ page }) => {
  const api = await mockApi(page, {
    children: [LEO],
    progress: { [LEO.id]: progressOf(LEO, today()) },
    stats: { [LEO.id]: [{ pack: PACK, mistakes: 4, repeatedExercises: 0, answered: 0, correct: 0, seconds: 600, previous: null }] },
  });
  await page.goto("/suivi/enfants/" + LEO.id);
  const skills = page.locator("section.skills");
  await expect(skills.locator(".note.info")).toContainText("le classement suit les erreurs");
  await expect(skills.locator(".focus-card.todo")).toContainText("4 erreurs");
  await expect(skills.locator(".subject .rate")).toHaveText("—");

  api.stats[LEO.id] = [];
  await page.getByRole("group", { name: "Période" }).getByRole("button", { name: "Tout" }).click();
  await expect(skills).toContainText("Rien joué sur cette période.");
});

test("mistakes that could not be loaded: a message, then a retry", async ({ page, consoleErrors }) => {
  const stats = [{ pack: PACK, mistakes: 3, repeatedExercises: 1, answered: 20, correct: 10, seconds: 1500, previous: null }];
  await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) }, stats: { [LEO.id]: stats } });
  await page.route((url) => url.pathname.endsWith("/mistakes"), (route) => route.fulfill({ status: 503, contentType: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "", status: 503 }) }), { times: 1 });
  await page.goto("/suivi/enfants/" + LEO.id);

  const skills = page.locator("section.skills");
  await skills.locator(".focus-card.todo").getByRole("button", { name: /L'accord du verbe/ }).click();
  const chapter = skills.locator(".chapter-skill[open]");
  await expect(chapter.getByRole("alert")).toContainText("Le serveur ne répond pas comme prévu.");
  await chapter.getByRole("button", { name: "Réessayer" }).click();
  await expect(chapter.locator(".mistake").first()).toBeVisible();
  await expect(chapter.getByRole("alert")).toHaveCount(0);
  // Le 503 attendu s'affiche dans la console : seul celui-là est retiré.
  const expected = consoleErrors.findIndex((e) => /status of 503/.test(e));
  expect(expected).toBeGreaterThanOrEqual(0);
  consoleErrors.splice(expected, 1);
});
