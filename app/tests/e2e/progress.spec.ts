import type { components } from "../../src/api/schema";
import { LEO, mockApi, progressOf } from "./api";
import { expect, test, today } from "./fixtures";

type S = components["schemas"];

test("the progress of a child: play time, chapters from the catalogue", async ({ page }) => {
  await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) } });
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
  // rien ne déborde sur un téléphone (le navigateur dézoomerait la page)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  // l'infobulle d'une barre : au survol ou au toucher, même au bord du graphique, sans déborder
  const todayBar = page.locator(".bars li").last();
  await expect(todayBar.locator(".tip")).toBeHidden();
  await todayBar.click();
  await expect(todayBar.locator(".tip")).toBeVisible();
  await expect(todayBar.locator(".tip")).toContainText("25 min de jeu");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator(".bars li").first().hover();
  await expect(page.locator(".bars li").first().locator(".tip")).toContainText("Pas de jeu");
  await expect(todayBar.locator(".tip")).toBeHidden(); // le clic ne fige pas l'infobulle
  await page.getByRole("heading", { name: "Temps de jeu" }).hover();
  await expect(page.locator(".bars .tip:visible")).toHaveCount(0);
});

test("a child that is not mine: a message, nothing else", async ({ page }) => {
  await mockApi(page, { children: [LEO] });
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page.getByRole("alert")).toContainText("pas le parent");
});

test("play time that could not be loaded: a message, not empty bars", async ({ page, consoleErrors }) => {
  await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) } });
  await page.route("/api/children/*/activity", (route) => route.fulfill({ status: 503, contentType: "application/problem+json", body: JSON.stringify({ type: "about:blank", title: "", status: 503 }) }));
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page.getByRole("alert")).toContainText("Le temps de jeu n'a pas pu être chargé.");
  await expect(page.locator(".stat").first()).toContainText("—");
  await expect(page.locator(".bars")).toHaveCount(0);
  // Le 503 attendu s'affiche dans la console : seul celui-là est retiré.
  const expected = consoleErrors.findIndex((e) => /status of 503/.test(e));
  expect(expected).toBeGreaterThanOrEqual(0);
  consoleErrors.splice(expected, 1);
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

test("the period at the top drives the whole page: bars, calendar, figures; it stays in the address", async ({ page }) => {
  const api = await mockApi(page, { children: [LEO], progress: { [LEO.id]: progressOf(LEO, today()) } });
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page.locator(".bars li")).toHaveCount(30); // 30 jours par défaut
  await expect(page.locator(".stat").first()).toContainText("de jeu sur les 30 derniers jours");
  const period = page.getByRole("group", { name: "Période" });
  await period.getByRole("button", { name: "7 jours" }).click();
  await expect(page).toHaveURL(/\?jours=7$/);
  await expect(page.locator(".bars li")).toHaveCount(7);
  await expect(page.locator(".calendar .cal-day")).toHaveCount(await page.evaluate(() => innerWidth <= 640) ? 26 * 7 : 53 * 7); // le calendrier ne suit pas la période
  await expect(page.locator(".stat").first()).toContainText("25 min");
  await period.getByRole("button", { name: "Tout" }).click();
  await expect(page.locator(".bars li")).toHaveCount(1); // une barre par semaine depuis le premier jour joué
  await expect(page.locator(".stat").first()).toContainText("de jeu depuis le début");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.reload();
  await expect(period.getByRole("button", { name: "Tout" })).toHaveAttribute("aria-pressed", "true");
  // le temps de jeu de tout l'historique, lu une fois par page : la période en est tirée sur place
  expect(api.requests.filter((r) => r.path.endsWith("/activity")).map((r) => r.query)).toEqual(["", ""]);
});

test("a chapter given by an adult: named by its title, its worlds and mistakes read through the API", async ({ page }) => {
  const id = "3f2e1d0c-9b8a-4f7e-8d6c-5b4a39281706", path = "cm2/sciences/perso-" + id, exercise = "3f2e1d0c-0000-4000-8000-000000000001";
  const content: S["CourseContent"] = {
    format: 1, lang: "fr", meta: { title: "Les états de l'eau", description: "Solide, liquide, gazeux.", icon: "💧" },
    worlds: [{ id: 1, title: "Les trois états", exercises: [{ type: "mcq", id: exercise, prompt: "Dans quel état est la glace ?", options: ["solide", "liquide", "gazeux"], answer: 0 } as S["CourseContent"]["worlds"][number]["exercises"][number]] }],
  };
  const course: S["CourseDetail"] = {
    id, path, level: "cm2", subject: "sciences", title: content.meta.title, icon: content.meta.icon, version: 2,
    createdAt: "2026-12-20T09:00:00Z", updatedAt: "2026-12-21T09:00:00Z", authorHint: "p•••@example.org", editable: true,
    children: [{ childId: LEO.id, name: "Léo" }], classrooms: [], content,
  };
  const progress = progressOf(LEO, today());
  progress.worlds = [{ pack: path, world: "1", stars: 2, accuracy: 0.5, completed: true, firstCompletedAt: today() + "T08:10:00Z", updatedAt: today() + "T08:10:00Z" }];
  progress.mistakes = [{ id: "5d2c1b0a-9e8f-4a7b-8c6d-5e4f3a2b1c0d", type: "mistake", at: today() + "T08:05:00Z", pack: path, exercise, given: "liquide" }];
  const api = await mockApi(page, {
    children: [LEO], progress: { [LEO.id]: progress }, courses: [course],
    stats: { [LEO.id]: [{ pack: path, mistakes: 3, repeatedExercises: 0, answered: 10, correct: 5, seconds: 300, previous: { mistakes: 0, answered: 0, correct: 0 } }] },
  });
  await page.goto("/suivi/enfants/" + LEO.id);

  const chapter = page.locator(".chapter", { hasText: "Les états de l'eau" });
  await expect(chapter).toBeVisible();
  await chapter.locator("summary").click();
  await expect(chapter.locator(".worlds li").first()).toContainText("Les trois états");

  const skills = page.locator("section.skills");
  await skills.locator(".focus-card.todo").getByRole("button", { name: /Les états de l'eau/ }).click();
  const mistake = skills.locator(".chapter-skill[open] .mistake");
  await expect(mistake).toContainText("Dans quel état est la glace ?");
  await expect(mistake.locator(".given")).toHaveText("liquide");
  await expect(mistake.locator(".expected")).toHaveText("solide");
  expect(api.requests.filter((r) => r.path === "/courses/" + id)).toHaveLength(1); // read once for the whole page
});
