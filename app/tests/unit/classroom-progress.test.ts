import { expect, test } from "vitest";
import { classChapters, lastPlayedText, pupilRows, type ClassroomProgress } from "../../src/classroom-progress";

const LEO = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
const INES = "1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71";
const NOAH = "2d0e7c3a-5f4b-4e8d-9c9a-3f4e5d6c7b82";
const FRANCAIS = "cm2/francais/accord-sujet-verbe";
const MATHS = "cm2/maths/fractions";
const EX = "ae931ff5-fbc7-4387-8239-94f8b18750c9";

const stat = (childId: string, pack: string, answered: number, correct: number, mistakes = 0, seconds = 600) => ({ childId, pack, mistakes, repeatedExercises: 0, answered, correct, seconds });

const progress: ClassroomProgress = {
  classroom: { id: "7a8b9c0d-1e2f-4a3b-8c4d-5e6f7a8b9c0d", name: "CM2 B", subjects: null, joinCode: "K7P2QX", createdAt: "2026-12-01T09:00:00Z", childCount: 3 },
  days: 30,
  children: [
    { childId: INES, displayName: "Inès M.", level: "cm2", joinedAt: "2026-12-02T09:00:00Z", hasPin: true, pinKind: "digits", blocked: false, lastPlayedOn: "2026-12-13" },
    { childId: LEO, displayName: "Léo B.", level: "cm2", joinedAt: "2026-12-01T09:00:00Z", hasPin: true, pinKind: "digits", blocked: false, lastPlayedOn: "2026-12-14" },
    { childId: NOAH, displayName: "Noah P.", level: "cm2", joinedAt: "2026-12-10T09:00:00Z", hasPin: true, pinKind: "digits", blocked: false, lastPlayedOn: null },
  ],
  chapters: [
    stat(LEO, FRANCAIS, 20, 10, 8),
    stat(LEO, MATHS, 10, 9, 1),
    stat(INES, FRANCAIS, 10, 9, 2),
    // trop peu de réponses pour une réussite : pas « à renforcer »
    stat(INES, MATHS, 3, 0, 3),
  ],
  missedExercises: [{ pack: FRANCAIS, exercise: EX, children: 2, mistakes: 5 }],
};

test("one row per pupil, in the server's order, with the period's figures and chapters to reinforce", () => {
  const rows = pupilRows(progress);
  expect(rows.map((r) => r.displayName)).toEqual(["Inès M.", "Léo B.", "Noah P."]);
  const leo = rows[1];
  expect(leo).toMatchObject({ seconds: 1200, answered: 30, correct: 19, mistakes: 9, toReinforce: 1, lastPlayedOn: "2026-12-14" });
  expect(leo?.rate).toBeCloseTo(19 / 30);
  // 9/10 en français, 0/3 en maths (pas mesuré) : 9 justes sur 13 réponses, sans chapitre à renforcer
  expect(rows[0]).toMatchObject({ answered: 13, correct: 9, toReinforce: 0 });
  expect(rows[2]).toMatchObject({ seconds: 0, answered: 0, rate: null, toReinforce: 0, lastPlayedOn: null });
});

test("one row per chapter of the class: pupils who played it, all their answers counted together, hardest first", () => {
  const chapters = classChapters(progress, { packs: [{ path: FRANCAIS, title: "Accord sujet-verbe", icon: "✍️" }] });
  expect(chapters.map((c) => c.pack)).toEqual([FRANCAIS, MATHS]);
  const francais = chapters[0];
  expect(francais).toMatchObject({ children: 2, answered: 30, correct: 19, mistakes: 10, seconds: 1200, subject: "francais" });
  expect(francais?.chapter.title).toBe("Accord sujet-verbe");
  expect(francais?.rate).toBeCloseTo(19 / 30);
  expect(francais?.missed).toEqual([{ pack: FRANCAIS, exercise: EX, children: 2, mistakes: 5 }]);
  // un chapitre que le catalogue ne connaît pas : son chemin
  expect(chapters[1]).toMatchObject({ children: 2, answered: 13, correct: 9, missed: [] });
  expect(chapters[1]?.chapter.title).toBe(MATHS);
});

test("the last day played, said relative to today", () => {
  expect(lastPlayedText(null, "2026-12-14")).toBe("pas encore joué");
  expect(lastPlayedText("2026-12-14", "2026-12-14")).toBe("aujourd'hui");
  expect(lastPlayedText("2026-12-13", "2026-12-14")).toBe("hier");
  expect(lastPlayedText("2026-11-30", "2026-12-14")).toBe("il y a 14 jours");
});
