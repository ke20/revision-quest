// Le suivi d'une classe par son enseignant : les élèves et les chapitres de la classe sur une période, puis la page
// d'un élève (comme celle du parent, dans les matières de la classe et depuis le rattachement).
import { EXERCISE, LEO, mockApi, PACK, progressOf, TEACHER } from "./api";
import { expect, test, today } from "./fixtures";

const CLASS = "7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d";
const INES = "1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71";
const NOAH = "2d0e7c3a-5f4b-4e8d-9c9a-3f4e5d6c7b82";
const MATHS = "cm2/maths/grands-nombres";
const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;
const member = (childId: string, displayName: string) => ({ childId, displayName, level: "cm2" as const, joinedAt: "2026-12-01T09:00:00Z", hasPin: true, pinKind: "digits" as const, blocked: false });
const classroom = { id: CLASS, name: "CM2 B", subjects: null, joinCode: "K7P2QX", createdAt: "2026-11-30T09:00:00Z", childCount: 3, children: [member(INES, "Inès M."), member(LEO.id, "Léo B."), member(NOAH, "Noah P.")] };
const stat = (childId: string, pack: string, answered: number, correct: number, mistakes: number, seconds: number) => ({ childId, pack, mistakes, repeatedExercises: 0, answered, correct, seconds });

/** Hier à Paris (AAAA-MM-JJ). */
const yesterday = (): string => new Date(Date.parse(today() + "T00:00:00Z") - 86400000).toISOString().slice(0, 10);

/** Léo, pour l'enseignante : ses mondes, son temps de jeu, ses chiffres et une erreur. */
function pupilLeo() {
  return {
    progress: { classroomId: CLASS, member: member(LEO.id, "Léo B."), subjects: null, worlds: progressOf(LEO, today()).worlds, playTime: [{ day: today(), seconds: 1500 }] },
    stats: [{ pack: PACK, mistakes: 3, repeatedExercises: 0, answered: 20, correct: 10, seconds: 1500, previous: null }],
    mistakes: [{ id: "5d2c1b0a-9e8f-4a7b-8c6d-5e4f3a2b1c0d", type: "mistake" as const, at: today() + "T08:05:00Z", pack: PACK, exercise: EXERCISE, given: "le canapé" }],
  };
}

test("the class at a glance: each pupil's figures, the class's chapters hardest first, the most missed exercises", async ({ page }) => {
  const api = await mockApi(page, {
    adult: TEACHER,
    classrooms: [classroom],
    classProgress: {
      [CLASS]: {
        chapters: [stat(LEO.id, PACK, 20, 10, 6, 1500), stat(LEO.id, MATHS, 20, 19, 1, 900), stat(INES, PACK, 10, 9, 2, 600)],
        missedExercises: [{ pack: PACK, exercise: EXERCISE, children: 2, mistakes: 5 }],
        lastPlayedOn: { [LEO.id]: today(), [INES]: yesterday() },
      },
    },
    pupils: { [CLASS + "/" + LEO.id]: pupilLeo() },
  });
  await page.goto("/suivi/classes/" + CLASS);

  await expect(page.getByText("Vous voyez la progression de vos élèves dans toutes les matières, depuis que leurs parents les ont rattachés à la classe, sur les 30 derniers jours.")).toBeVisible();
  const pupils = page.locator(".pupils li");
  await expect(pupils).toHaveCount(3);
  await expect(pupils.nth(0)).toContainText("Inès M.");
  await expect(pupils.nth(0)).toContainText("Dernier jeu : hier · 10 min de jeu · 90 % de réussite");
  await expect(pupils.nth(0).locator(".tag.warn")).toHaveCount(0);
  await expect(pupils.nth(1)).toContainText("Dernier jeu : aujourd'hui · 40 min de jeu · 73 % de réussite");
  await expect(pupils.nth(1)).toContainText("1 chapitre à renforcer");
  await expect(pupils.nth(2)).toContainText("Pas encore joué");
  expect(api.requests.find((r) => r.path === "/classrooms/" + CLASS + "/progress")?.query).toBe("?days=30");

  // les chapitres de la classe : le plus difficile d'abord, toutes les réponses des élèves ensemble
  const chapters = page.locator(".class-chapter");
  await expect(chapters).toHaveCount(2);
  await expect(chapters.nth(0)).toContainText("L'accord du verbe avec son sujet");
  await expect(chapters.nth(0)).toContainText("2 élèves · 8 erreurs · 35 min de jeu");
  await expect(chapters.nth(0).locator(".figures")).toContainText("63 %");
  await expect(chapters.nth(1)).toContainText("Les grands nombres");
  await chapters.nth(0).locator("summary").click();
  await expect(chapters.nth(0).locator(".question")).toHaveText("Quel est le sujet du verbe dans « Le chat dort sur le canapé » ?");
  await expect(chapters.nth(0)).toContainText("Raté par 2 élèves (5 erreurs)");
  await chapters.nth(1).locator("summary").click();
  await expect(chapters.nth(1)).toContainText("Aucune erreur sur les 30 derniers jours.");
  expect(await page.evaluate(noOverflow)).toBe(true);

  // une autre période : tout se recharge, et elle suit le lien vers l'élève
  await page.getByRole("button", { name: "7 jours" }).click();
  await expect(page).toHaveURL(/\?jours=7$/);
  await expect.poll(() => api.requests.filter((r) => r.path === "/classrooms/" + CLASS + "/progress").map((r) => r.query)).toEqual(["?days=30", "?days=7"]);
  await page.getByRole("button", { name: "Depuis le rattachement" }).click();
  await expect(page.getByText("rattachés à la classe, depuis le rattachement.")).toBeVisible();
  await expect.poll(() => api.requests.filter((r) => r.path === "/classrooms/" + CLASS + "/progress").at(-1)?.query).toBe("");

  await pupils.nth(1).getByRole("link", { name: "Léo B." }).click();
  await expect(page).toHaveURL(new RegExp("/suivi/classes/" + CLASS + "/eleves/" + LEO.id + "\\?jours=tout$"));
  await expect(page.getByRole("heading", { name: "Léo B." })).toBeVisible();
});

test("a pupil's page: like the parent's, in the class's subjects since joining, without pseudo, calendar or devices", async ({ page }) => {
  const api = await mockApi(page, { adult: TEACHER, classrooms: [classroom], pupils: { [CLASS + "/" + LEO.id]: pupilLeo() } });
  await page.goto("/suivi/classes/" + CLASS + "/eleves/" + LEO.id);

  await expect(page.getByRole("heading", { name: "Léo B." })).toBeVisible();
  await expect(page.locator("header.card")).toContainText("CM2 · CM2 B · suivi depuis le 1 décembre 2026");
  await expect(page.getByText("Vous voyez sa progression dans toutes les matières, depuis que ses parents l'ont rattaché à la classe (étoiles déjà obtenues comprises).")).toBeVisible();
  await expect(page.getByRole("button", { name: "Depuis le rattachement" })).toBeVisible();
  await expect(page.locator(".stats")).toContainText("25 min");
  await expect(page.locator(".stats")).toContainText("de jeu sur les 30 derniers jours");
  await expect(page.locator(".calendar")).toHaveCount(0);
  await expect(page.locator(".avatar")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /Jouer avec son compte|Appareils|Parents|Classes/ })).toHaveCount(0);
  await expect(page.locator(".chapter").first()).toContainText("L'accord du verbe avec son sujet");

  // à travailler : le chapitre, puis l'erreur avec la réponse donnée et l'attendue
  const skills = page.locator("section.skills");
  const todo = skills.locator(".focus-card.todo");
  await expect(todo).toContainText("50 % de réussite · 3 erreurs");
  await todo.getByRole("button", { name: /L'accord du verbe/ }).click();
  const mistake = skills.locator(".chapter-skill[open] .mistake");
  await expect(mistake.locator(".given")).toHaveText("le canapé");
  await expect(mistake.locator(".expected")).toHaveText("Le chat");
  expect(api.requests.some((r) => r.path === "/classrooms/" + CLASS + "/children/" + LEO.id + "/mistakes")).toBe(true);
  expect(api.requests.some((r) => r.path.startsWith("/children/"))).toBe(false);
  expect(await page.evaluate(noOverflow)).toBe(true);

  // la page dédiée, puis le retour à l'élève et à la classe
  await skills.getByRole("link", { name: "Voir tout ce qui est à travailler →" }).click();
  await expect(page).toHaveURL(new RegExp("/eleves/" + LEO.id + "/a-travailler\\?jours=30$"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("🎯 À travailler · Léo B.");
  await expect(page.getByText("Dans les matières de la classe, depuis son rattachement.")).toBeVisible();
  await page.getByRole("link", { name: "🌟 Voir ses réussites" }).click();
  await expect(page).toHaveURL(new RegExp("/eleves/" + LEO.id + "/reussites\\?jours=30$"));
  await page.getByRole("link", { name: "← Léo B." }).click();
  await page.getByRole("link", { name: "← CM2 B" }).click();
  await expect(page.getByRole("heading", { name: "CM2 B" })).toBeVisible();
});

test("a pupil who is not (or no longer) in the class: a message and the way back to the class", async ({ page }) => {
  await mockApi(page, { adult: TEACHER, classrooms: [classroom] });
  await page.goto("/suivi/classes/" + CLASS + "/eleves/" + NOAH);
  await expect(page.getByRole("alert")).toHaveText("Cet élève n'est pas (ou plus) dans cette classe.");
  await page.getByRole("link", { name: "← La classe" }).click();
  await expect(page.getByRole("heading", { name: "CM2 B" })).toBeVisible();
});
