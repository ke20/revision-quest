// Les notes d'un enfant (à partir de la 6e) : ajouter, corriger et supprimer une note, la moyenne du bulletin qui
// remplace la moyenne calculée, le changement de découpage de l'année, rien avant la 6e, une année figée (notes
// supprimées seulement), et les notes gardées d'un enfant passé avant la 6e (lues et supprimées).
import { child, gradeYear, LEO, mockApi, progressOf } from "./api";
import { expect, test, today } from "./fixtures";
import { schoolYearOf, yearFirst, yearLabel } from "../../src/grades";

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;

const MAELLE = child("3c4d5e6f-7a8b-4c9d-8e0f-1a2b3c4d5e6f", "Maëlle", "4e", "🐼");
const year = schoolYearOf(today());
/** Un jour de l'année scolaire en cours, tant de jours après le 1er septembre. */
const day = (offset: number): string => new Date(Date.parse(yearFirst(year) + "T00:00:00Z") + offset * 86400000).toISOString().slice(0, 10);

/** Cinq notes de maths au premier trimestre (moyenne 11,71, en hausse) et une d'anglais. */
function maelleGrades() {
  return gradeYear(year, [
    { id: "a1000000-0000-4000-8000-000000000001", subject: "maths", date: day(4), value: 9, outOf: 20, coefficient: 1, classAverage: 10.5, label: "Nombres relatifs" },
    { id: "a1000000-0000-4000-8000-000000000002", subject: "maths", date: day(19), value: 10, outOf: 20, coefficient: 1, classAverage: null, label: null },
    { id: "a1000000-0000-4000-8000-000000000003", subject: "maths", date: day(32), value: 11.5, outOf: 20, coefficient: 2, classAverage: 11, label: "Contrôle des fractions" },
    { id: "a1000000-0000-4000-8000-000000000004", subject: "maths", date: day(49), value: 6, outOf: 10, coefficient: 1, classAverage: 5.5, label: "Interrogation" },
    { id: "a1000000-0000-4000-8000-000000000005", subject: "maths", date: day(70), value: 14, outOf: 20, coefficient: 2, classAverage: 11.5, label: "Pythagore" },
    { id: "a1000000-0000-4000-8000-000000000006", subject: "anglais", date: day(20), value: 16, outOf: 20, coefficient: 1, classAverage: null, label: "Vocabulary" },
  ]);
}

test("a parent opens the grades from the child page, adds, corrects and deletes a grade", async ({ page }) => {
  const api = await mockApi(page, { children: [MAELLE], progress: { [MAELLE.id]: progressOf(MAELLE, today()) }, grades: { [MAELLE.id]: maelleGrades() } });
  await page.goto("/suivi/enfants/" + MAELLE.id);
  await page.getByRole("link", { name: "Notes" }).click();
  await expect(page).toHaveURL(new RegExp("/suivi/enfants/" + MAELLE.id + "/notes$"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Les notes de Maëlle");
  await expect(page.locator(".head-row").first()).toContainText(yearLabel(year));

  const maths = page.locator(".grade-table tbody tr", { hasText: "Maths" });
  await expect(maths.locator("td").first()).toContainText("11,71");
  await expect(maths.locator("td").first()).toContainText("classe 11,08");
  await expect(maths).toContainText("En hausse");
  await expect(page.locator(".grade-table tbody tr", { hasText: "Anglais" })).toContainText("16");

  // moyenne générale : maths 11,71 et anglais 16, chacune comptant autant ; classe : maths seulement
  const overall = page.locator("section", { has: page.getByRole("heading", { name: "Moyenne générale" }) });
  await expect(overall.locator(".overall-figures")).toHaveText(/Depuis septembre : 13,86\s*classe 11,08/);
  const october = overall.getByRole("img", { name: /^octobre \d{4} : / });
  await october.hover();
  await expect(overall.locator(".gc-tip")).toContainText("Ce mois : ");
  await expect(overall.locator(".legend")).toContainText("La classe, depuis septembre");

  const card = page.locator(".subject-grades", { hasText: "Maths" });
  await expect(card.getByText("Moyenne de l'année : 11,71")).toBeVisible();
  const point = card.getByRole("img", { name: /^Contrôle des fractions, .* : 11,5\/20, classe 11\/20$/ });
  await point.hover();
  await expect(card.locator(".gc-tip")).toContainText("11,5/20, coef. 2");
  await expect(card.locator(".gc-tip")).toContainText("Classe : 11/20");
  await expect(card.locator(".legend")).toHaveText(/Maëlle\s*Moyenne de la classe/);
  expect(await page.evaluate(noOverflow)).toBe(true);

  // ajouter : vérifiée avant l'envoi, puis par le serveur
  const add = page.locator("section", { has: page.getByRole("heading", { name: "Ajouter" }) });
  await add.getByRole("button", { name: "Ajouter la note" }).click();
  await expect(add.getByText("Choisissez la matière.")).toBeVisible();
  await add.getByLabel("Matière").selectOption("maths");
  await add.getByLabel("Note", { exact: true }).fill("25");
  await add.getByRole("button", { name: "Ajouter la note" }).click();
  await expect(add.getByText("La note dépasse le barème (20).")).toBeVisible();
  await add.getByLabel("Note", { exact: true }).fill("15,5");
  await add.getByLabel("Moyenne de la classe").fill("12");
  await add.getByLabel("Intitulé").fill("Équations");
  await add.getByRole("button", { name: "Ajouter la note" }).click();
  await expect(page.getByRole("status")).toHaveText("Note ajoutée en Maths.");
  expect(api.requests.filter((r) => r.method === "POST").map((r) => r.body)).toEqual([{ subject: "maths", date: today(), value: 15.5, outOf: 20, coefficient: 1, classAverage: 12, label: "Équations" }]);
  await expect(add.getByLabel("Note", { exact: true })).toHaveValue("");

  // corriger
  await card.getByText("Les notes (6)").click();
  await card.getByRole("button", { name: /^Modifier : Contrôle des fractions/ }).click();
  const form = card.locator("form");
  await form.getByLabel("Note", { exact: true }).fill("13");
  await form.getByLabel("Moyenne de la classe").fill("");
  await form.getByRole("button", { name: "Enregistrer" }).click();
  await expect(page.getByRole("status")).toHaveText("Note corrigée.");
  expect(api.requests.filter((r) => r.method === "PATCH").map((r) => r.body)).toEqual([{ subject: "maths", date: day(32), value: 13, outOf: 20, coefficient: 2, classAverage: null, label: "Contrôle des fractions" }]);
  await expect(card.locator(".grade-list li", { hasText: "Contrôle des fractions" })).toContainText("13/20 · coef. 2");

  // supprimer, après confirmation
  await card.getByRole("button", { name: /^Supprimer : Interrogation/ }).click();
  await card.locator(".confirm").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByRole("status")).toHaveText("Note supprimée.");
  await expect(card.getByText("Les notes (5)")).toBeVisible();
  expect(api.requests.filter((r) => r.method === "DELETE").map((r) => r.path)).toEqual(["/children/" + MAELLE.id + "/grades/a1000000-0000-4000-8000-000000000004"]);

  // une note déjà supprimée par l'autre parent : un message et la liste relue ; le message part au rechargement suivant
  const book = api.grades[MAELLE.id];
  const [ghost, next] = (book?.grades ?? []).filter((g) => g.subject === "maths" && g.label);
  if (!book || !ghost?.label || !next?.label) throw new Error("two labelled maths grades expected");
  book.grades = book.grades.filter((g) => g.id !== ghost.id);
  await card.getByRole("button", { name: "Supprimer : " + ghost.label }).click();
  await card.locator(".confirm").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByRole("alert")).toHaveText("Cette note avait déjà été supprimée.");
  await expect(card.getByText("Les notes (4)")).toBeVisible();
  await card.getByRole("button", { name: "Supprimer : " + next.label }).click();
  await card.locator(".confirm").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByRole("status")).toHaveText("Note supprimée.");
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("the report average replaces the computed one; changing the split of the year clears it after a warning", async ({ page }) => {
  const api = await mockApi(page, { children: [MAELLE], grades: { [MAELLE.id]: maelleGrades() } });
  await page.goto("/suivi/enfants/" + MAELLE.id + "/notes");

  const card = page.locator(".subject-grades", { hasText: "Maths" });
  const maths = page.locator(".grade-table tbody tr", { hasText: "Maths" });
  // la classe se compare aux seuls devoirs qui ont une moyenne de classe (la note de 10 n'en a pas)
  await expect(maths.locator("td").first()).toContainText("classe 11,08 · Maëlle 12 sur les mêmes devoirs");
  await card.getByRole("button", { name: "+ bulletin : Maths, 1er trimestre" }).click();
  const add = page.locator("section", { has: page.getByRole("heading", { name: "Ajouter" }) });
  await expect(add.getByLabel("Matière")).toHaveValue("maths");
  await expect(add.getByLabel("Période")).toHaveValue("1");
  await expect(add.getByLabel("Moyenne sur 20")).toBeFocused();
  await add.getByLabel("Moyenne sur 20").fill("13,25");
  await add.getByRole("button", { name: "Enregistrer la moyenne" }).click();
  await expect(page.getByRole("status")).toHaveText("Moyenne du bulletin enregistrée : Maths, 1er trimestre.");
  expect(api.requests.filter((r) => r.method === "PUT").map((r) => [r.path, r.body])).toEqual([["/children/" + MAELLE.id + "/report-averages/" + year + "/1/maths", { value: 13.25 }]]);
  await expect(maths.locator("td").first()).toHaveText(/^13,25\s*bulletin$/);
  await expect(add.getByRole("button", { name: "Changer la moyenne" })).toBeVisible();

  const periods = page.locator("details.periods");
  await expect(periods.locator("summary")).toContainText("Trimestres (fin le 30 nov., 15 mars, 30 juin), dates par défaut");
  await periods.locator("summary").click();
  await periods.getByRole("button", { name: "Semestres" }).click();
  await expect(periods.getByLabel("Fin du 1er semestre")).toHaveValue(year + 1 + "-01-31");
  await expect(periods.locator(".note.warn")).toHaveText("Changer de découpage efface la moyenne du bulletin saisie pour " + yearLabel(year) + ". Les notes restent.");
  await periods.getByRole("button", { name: "Enregistrer les périodes" }).click();
  await expect(page.getByRole("status")).toHaveText("Périodes enregistrées.");
  expect(api.requests.filter((r) => r.path.includes("/grade-years/")).map((r) => [r.path, r.body])).toEqual([["/children/" + MAELLE.id + "/grade-years/" + year, { kind: "semester" }]]);
  await expect(page.locator(".grade-table thead")).toContainText("S1");
  // le formulaire du bulletin suit le carnet relu : la moyenne effacée n'y reste pas
  await expect(add.getByLabel("Moyenne sur 20")).toHaveValue("");
  await expect(add.getByRole("button", { name: "Enregistrer la moyenne" })).toBeVisible();
  await expect(page.locator(".grade-table .tag")).toHaveCount(0);
  expect(await page.evaluate(noOverflow)).toBe(true);
});

test("no grades before 6e; an empty year says so", async ({ page }) => {
  const empty = { ...MAELLE, id: "4d5e6f7a-8b9c-4d0e-9f1a-2b3c4d5e6f70", pseudo: "Inès" };
  const api = await mockApi(page, { children: [LEO, empty], progress: { [LEO.id]: progressOf(LEO, today()) } });
  await page.goto("/suivi/enfants/" + LEO.id);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Léo");
  await expect(page.getByRole("link", { name: "Notes" })).toHaveCount(0);
  await page.goto("/suivi/enfants/" + LEO.id + "/notes");
  await expect(page.getByText("Les notes commencent en 6e : Léo est en CM2.")).toBeVisible();
  expect(api.requests.filter((r) => r.path.includes("/grades")).every((r) => r.method === "GET")).toBe(true);

  await page.goto("/suivi/enfants/" + empty.id + "/notes");
  await expect(page.getByText("Pas encore de note pour " + yearLabel(year) + ".")).toBeVisible();
  await expect(page.locator(".grade-table")).toHaveCount(0);
  await expect(page.locator("details.periods summary")).toContainText("Trimestres");
});

test("an old year is frozen: its grades and report averages are deleted, not corrected", async ({ page }) => {
  const old = year - 2;
  const book = gradeYear(old, [{ id: "a1000000-0000-4000-8000-000000000009", subject: "maths", date: old + "-10-05", value: 12, outOf: 20, coefficient: 1, classAverage: null, label: "Fractions" }]);
  book.reports = [{ subject: "maths", period: 1, value: 13.25, classAverage: null }];
  const api = await mockApi(page, { children: [MAELLE], progress: { [MAELLE.id]: progressOf(MAELLE, today()) }, grades: { [MAELLE.id]: book } });
  await page.goto("/suivi/enfants/" + MAELLE.id + "/notes");
  await expect(page.getByText("Les années avant " + yearLabel(year - 1) + " ne se modifient plus : leurs notes et moyennes du bulletin peuvent encore être supprimées.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Ajouter" })).toHaveCount(0);
  const card = page.locator(".subject-grades", { hasText: "Maths" });
  await expect(card.getByRole("button", { name: /bulletin : Maths/ })).toHaveText("effacer le bulletin : Maths, 1er trimestre");
  await card.getByRole("button", { name: "effacer le bulletin : Maths, 1er trimestre" }).click();
  await expect(page.getByRole("status")).toHaveText("Moyenne du bulletin effacée : Maths, 1er trimestre.");
  await card.locator("summary").click();
  await expect(card.getByRole("button", { name: /^Modifier/ })).toHaveCount(0);
  await card.getByRole("button", { name: "Supprimer : Fractions" }).click();
  await card.locator(".confirm").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByRole("status")).toHaveText("Note supprimée.");
  expect(api.requests.filter((r) => r.method !== "GET").map((r) => r.method + " " + r.path)).toEqual([
    "DELETE /children/" + MAELLE.id + "/report-averages/" + old + "/1/maths",
    "DELETE /children/" + MAELLE.id + "/grades/a1000000-0000-4000-8000-000000000009",
  ]);
});

test("a child moved below 6e keeps its grades: the parents read and delete them, and add nothing", async ({ page }) => {
  const moved = { ...MAELLE, level: "cm2" as const };
  const book = maelleGrades();
  book.reports = [{ subject: "maths", period: 1, value: 13.25, classAverage: null }];
  const api = await mockApi(page, { children: [moved], progress: { [moved.id]: progressOf(moved, today()) }, grades: { [moved.id]: book } });
  await page.goto("/suivi/enfants/" + moved.id);
  await page.getByRole("link", { name: "Notes" }).click();
  await expect(page.getByText("Les notes commencent en 6e : celles déjà saisies restent visibles et peuvent être supprimées.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Ajouter" })).toHaveCount(0);
  await expect(page.locator("details.periods")).toHaveCount(0);

  const card = page.locator(".subject-grades", { hasText: "Maths" });
  await card.getByRole("button", { name: "effacer le bulletin : Maths, 1er trimestre" }).click();
  await expect(page.getByRole("status")).toHaveText("Moyenne du bulletin effacée : Maths, 1er trimestre.");
  await card.locator("summary").click();
  await expect(card.getByRole("button", { name: /^Modifier/ })).toHaveCount(0);
  await card.getByRole("button", { name: "Supprimer : Pythagore" }).click();
  await card.locator(".confirm").getByRole("button", { name: "Supprimer" }).click();
  await expect(page.getByRole("status")).toHaveText("Note supprimée.");
  expect(api.requests.filter((r) => r.method !== "GET").map((r) => r.method + " " + r.path)).toEqual([
    "DELETE /children/" + moved.id + "/report-averages/" + year + "/1/maths",
    "DELETE /children/" + moved.id + "/grades/a1000000-0000-4000-8000-000000000005",
  ]);
  expect(await page.evaluate(noOverflow)).toBe(true);
});
