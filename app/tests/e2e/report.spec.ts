import type { components } from "../../src/api/schema";
import { LEO, mockApi, PACK, progressOf } from "./api";
import { expect, test, today } from "./fixtures";

type S = components["schemas"];

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;
const stat = (pack: string, mistakes: number, answered: number, correct: number, seconds = 600): S["ChapterStat"] =>
  ({ pack, mistakes, repeatedExercises: 0, answered, correct, seconds, previous: null });

test("the summary leads to the page « À travailler »: charts, every chapter by pages, a filter by subject", async ({ page }) => {
  // 12 chapitres de maths à travailler, plus le français : plus d'une page
  const maths = Array.from({ length: 12 }, (_, i) => stat("cm2/maths/chapitre-" + String(i + 1).padStart(2, "0"), 3, 20, 5 + i));
  const api = await mockApi(page, {
    children: [LEO],
    progress: { [LEO.id]: progressOf(LEO, today()) },
    stats: { [LEO.id]: [{ ...stat(PACK, 4, 20, 8), previous: { mistakes: 2, answered: 10, correct: 3 } }, ...maths] },
    activity: { [LEO.id]: { days: [{ day: today(), seconds: 1500 }] } },
  });
  await page.goto("/suivi/enfants/" + LEO.id);
  await page.getByRole("link", { name: "Voir tout ce qui est à travailler →" }).click();
  await expect(page).toHaveURL(new RegExp("/suivi/enfants/" + LEO.id + "/a-travailler\\?jours=30$"));
  await expect(page.getByRole("heading", { level: 1 })).toContainText("À travailler");

  // l'évolution par matière : la plus faible d'abord, comparée à la période d'avant
  const trends = page.locator(".trends li");
  await expect(trends).toHaveCount(2);
  await expect(trends.first()).toContainText("Français");
  await expect(trends.first()).toContainText("avant 30 %");
  await expect(trends.first()).toContainText("40 %");
  await expect(trends.first()).toContainText("↗ +10 pts");
  await expect(trends.nth(1)).toContainText("Maths");
  await expect(trends.nth(1)).toContainText("—"); // rien à comparer
  // les chapitres à renforcer : sous 80 %, les plus faibles d'abord, 10 puis la suite
  const bars = page.locator(".hbars li");
  await expect(bars).toHaveCount(10);
  await expect(bars.first()).toContainText("25 %");
  await page.locator(".chart", { hasText: "Chapitres à renforcer" }).getByRole("button", { name: "Voir plus (2)" }).click();
  await expect(bars).toHaveCount(12); // le chapitre à 80 % n'y est pas

  // toute la liste des priorités, par pages ; puis le filtre par matière
  const todo = page.locator(".focus-card.todo li");
  await expect(todo).toHaveCount(10);
  await page.locator(".focus-card.todo").getByRole("button", { name: /Voir plus/ }).click();
  await expect(todo).toHaveCount(13);
  await page.getByRole("group", { name: "Matière" }).getByRole("button", { name: /Français/ }).click();
  await expect(todo).toHaveCount(1);
  await expect(page.locator(".subject")).toHaveCount(1);

  // un clic sur la barre d'un chapitre l'ouvre dans la liste
  await page.locator(".hbar", { hasText: "L'accord du verbe" }).click();
  await expect(page.locator(".chapter-skill[open]")).toContainText("L'accord du verbe avec son sujet");
  expect(await page.evaluate(noOverflow)).toBe(true);

  // la période est dans l'adresse
  await page.getByRole("group", { name: "Période" }).getByRole("button", { name: "7 jours" }).click();
  await expect(page).toHaveURL(/\?jours=7$/);
  expect(api.requests.filter((r) => r.path.endsWith("/chapter-stats")).map((r) => r.query)).toEqual(["?days=30", "?days=30", "?days=7"]);
  // le retour à la page de l'enfant garde la période
  await page.getByRole("link", { name: "← Léo" }).click();
  await expect(page).toHaveURL(new RegExp("/suivi/enfants/" + LEO.id + "\\?jours=7$"));
  await expect(page.getByRole("group", { name: "Période" }).getByRole("button", { name: "7 jours" })).toHaveAttribute("aria-pressed", "true");
});

test("the child page shows the days played and the time by subject; the page « Réussites » only what succeeds", async ({ page }) => {
  const api = await mockApi(page, {
    children: [LEO],
    progress: { [LEO.id]: progressOf(LEO, today()) },
    stats: { [LEO.id]: [stat(PACK, 4, 20, 18, 1200), stat("cm2/maths/grands-nombres", 0, 20, 19, 600)] },
    activity: { [LEO.id]: { days: [{ day: today(), seconds: 1500 }] } },
  });
  // sur la page de l'enfant, à côté du temps de jeu : des chiffres sans lien avec la réussite
  await page.goto("/suivi/enfants/" + LEO.id);
  const time = page.locator(".chart", { hasText: "Temps de jeu par matière" });
  await expect(time.locator(".legend li")).toHaveText([/Français.*20 min · 67 %/, /Maths.*10 min · 33 %/]);
  const calendar = page.locator(".calendar");
  // une année complète, le début du suivi (profil créé) mis en évidence
  await expect(page.locator(".chart", { hasText: "Jours de jeu" })).toContainText(/1 jour sur les (12|6) derniers mois/);
  await expect(calendar.locator(".cal-day.begin")).toHaveCount(1);
  await expect(page.locator(".cal-legend")).toContainText("Début du suivi le");
  const played = calendar.locator(".cal-day.l2");
  await played.hover();
  await expect(played.locator(".tip")).toContainText("25 min de jeu");
  expect(await page.evaluate(noOverflow)).toBe(true);

  await page.goto("/suivi/enfants/" + LEO.id + "/reussites?jours=tout");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ses réussites");
  await expect(page.getByRole("group", { name: "Période" }).getByRole("button", { name: "Tout" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".chart", { hasText: "Chapitres les mieux réussis" }).locator(".hbars li").first()).toContainText("95 %");
  await expect(page.locator(".calendar, .mistake, .focus-card.todo")).toHaveCount(0);
  expect(await page.evaluate(noOverflow)).toBe(true);
  await page.getByRole("link", { name: "🎯 Voir ce qui est à travailler" }).click();
  await expect(page).toHaveURL(/\/a-travailler\?jours=tout$/);
  await expect(page.locator(".focus-card.todo")).toBeVisible();
  // l'autre vue garde les chiffres de la période : pas de nouvelle demande
  expect(api.requests.filter((r) => r.path.endsWith("/chapter-stats")).map((r) => r.query)).toEqual(["?days=30", ""]);
});
