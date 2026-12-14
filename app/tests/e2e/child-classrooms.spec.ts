// Un parent rattache son enfant à une classe avec le code de l'enseignant (aperçu, nom vu par l'enseignant, accord),
// ou l'en retire.
import { LEO, mockApi, OTHER, progressOf, type Joinable } from "./api";
import { expect, test, today } from "./fixtures";

const noOverflow = () => document.documentElement.scrollWidth <= innerWidth;

const CM2B: Joinable = { id: "7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d", code: "H2J4KM", preview: { name: "CM2 B", subjects: ["anglais", "maths"], teacherHint: "m•••@ecole.example", full: false }, names: ["Léo B."] };

test("a parent sees the class from its code, chooses the name the teacher sees, attaches the child, then removes it", async ({ page }) => {
  const leo = { ...LEO, guardians: [...LEO.guardians, OTHER] };
  const api = await mockApi(page, { children: [leo], progress: { [leo.id]: progressOf(leo, today()) }, joinable: [{ ...CM2B, names: [...CM2B.names] }] });
  await page.goto("/suivi/enfants/" + leo.id);

  const classes = page.locator("#classes");
  await expect(classes.getByText("Aucune classe.")).toBeVisible();
  const code = classes.getByLabel("Code de la classe");
  const look = classes.getByRole("button", { name: "Voir la classe" });

  await code.fill("K0P-2QX");
  await look.click();
  await expect(classes.getByRole("alert")).toHaveText("Le code a 6 caractères, lettres et chiffres (sans 0, O, 1 ni I).");
  await code.fill("abc-def");
  await look.click();
  await expect(classes.getByRole("alert")).toHaveText("Aucune classe avec ce code. Vérifiez-le auprès de l'enseignant.");

  await code.fill(" h2j 4km ");
  await look.click();
  const preview = classes.locator(".classroom-preview");
  await expect(preview).toContainText("CM2 B");
  await expect(preview).toContainText("Anglais et Maths");
  await expect(preview).toContainText("Enseignant : m•••@ecole.example");
  await expect(preview.locator(".note.info")).toHaveText("L'enseignant (m•••@ecole.example) verra la progression de Léo en Anglais et Maths à partir d'aujourd'hui, étoiles déjà obtenues comprises. Les autres parents seront prévenus.");
  expect(await page.evaluate(noOverflow)).toBe(true);

  const name = preview.getByLabel("Nom que verra l'enseignant");
  await name.fill("Léo B.");
  await preview.getByRole("button", { name: "Rattacher Léo" }).click();
  await expect(preview.getByRole("alert")).toHaveText("Ce nom est déjà pris dans la classe. Ajoutez une initiale, par exemple.");
  await name.fill(" Léo D. ");
  await preview.getByRole("button", { name: "Rattacher Léo" }).click();

  await expect(classes.getByRole("status")).toHaveText("Léo fait maintenant partie de « CM2 B ».");
  await expect(preview).toHaveCount(0);
  const item = classes.locator(".guardians li");
  await expect(item).toHaveCount(1);
  await expect(item).toContainText("CM2 B");
  await expect(item).toContainText("Enseignant : m•••@ecole.example · vu comme « Léo D. » · depuis le 14 décembre 2026");
  expect(api.requests.filter((r) => r.path.startsWith("/classroom-codes/")).map((r) => r.path)).toEqual(["/classroom-codes/ABCDEF", "/classroom-codes/H2J4KM"]);
  expect(api.requests.filter((r) => r.method === "POST" && r.path.endsWith("/classrooms")).map((r) => r.body)).toEqual([
    { joinCode: "H2J4KM", displayName: "Léo B." },
    { joinCode: "H2J4KM", displayName: "Léo D." },
  ]);
  expect(await page.evaluate(noOverflow)).toBe(true);

  await item.getByRole("button", { name: "Retirer de cette classe" }).click();
  await expect(item.locator(".confirm")).toContainText("Retirer Léo de « CM2 B » ? L'enseignant ne verra plus sa progression. Les autres parents sont prévenus par e-mail.");
  await item.getByRole("button", { name: "Retirer", exact: true }).click();
  await expect(classes.getByRole("status")).toHaveText("Léo ne fait plus partie de « CM2 B ».");
  await expect(classes.getByText("Aucune classe.")).toBeVisible();
  expect(api.progress[leo.id]?.child.classrooms).toEqual([]);
});

test("a full class, a child already in the class, a child already in 10 classes", async ({ page }) => {
  const full: Joinable = { id: "8b9c0d1e-2f3a-4b4c-9d5e-6f7a8b9c0d1e", code: "Q9C5DV", preview: { name: "CM1 A", subjects: null, teacherHint: "j•••@ecole.example", full: true }, names: [] };
  const joined = { classroomId: CM2B.id, name: "CM2 B", subjects: CM2B.preview.subjects, teacherHint: CM2B.preview.teacherHint, displayName: "Léo B.", joinedAt: "2026-12-10T09:00:00Z", blocked: false };
  const leo = { ...LEO, classrooms: [joined] };
  await mockApi(page, { children: [leo], progress: { [leo.id]: progressOf(leo, today()) }, joinable: [full, { ...CM2B, names: [] }] });
  await page.goto("/suivi/enfants/" + leo.id);

  const classes = page.locator("#classes");
  await classes.getByLabel("Code de la classe").fill("q9c5dv");
  await classes.getByRole("button", { name: "Voir la classe" }).click();
  const preview = classes.locator(".classroom-preview");
  await expect(preview).toContainText("Toutes les matières");
  await expect(preview.getByRole("alert")).toHaveText("Cette classe a déjà 40 élèves : elle est complète.");
  await expect(preview.getByLabel("Nom que verra l'enseignant")).toHaveCount(0);
  await preview.getByRole("button", { name: "Annuler" }).click();

  await classes.getByLabel("Code de la classe").fill("H2J-4KM");
  await classes.getByRole("button", { name: "Voir la classe" }).click();
  // un seul parent : personne d'autre à prévenir
  await expect(preview.locator(".note.info")).toHaveText("L'enseignant (m•••@ecole.example) verra la progression de Léo en Anglais et Maths à partir d'aujourd'hui, étoiles déjà obtenues comprises.");
  await preview.getByLabel("Nom que verra l'enseignant").fill("Léo");
  await preview.getByRole("button", { name: "Rattacher Léo" }).click();
  await expect(classes.locator(".note.warn")).toHaveText("Léo est déjà dans cette classe.");

  const ten = Array.from({ length: 10 }, (_, i) => ({ ...joined, classroomId: crypto.randomUUID(), name: "Classe " + (i + 1) }));
  const busy = { ...LEO, classrooms: ten };
  await mockApi(page, { children: [busy], progress: { [busy.id]: progressOf(busy, today()) } });
  await page.goto("/suivi/enfants/" + busy.id);
  await expect(classes.locator(".guardians li")).toHaveCount(10);
  await expect(classes.getByText("Léo est déjà dans 10 classes : c'est le maximum.")).toBeVisible();
  await expect(classes.getByLabel("Code de la classe")).toHaveCount(0);
});
