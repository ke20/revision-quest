import { expect, test } from "vitest";
import type { MistakeEvent, WorldRecord } from "../../src/api/client";
import { subjectTrends } from "../../src/charts";
import { readCatalog, subjectInfo } from "../../src/catalog";
import { byExercise, bySubject, chapterSkills, inPeriod, periodSince, priorities, rateLevel, starWorlds, strengths, subjectOf, trendText, weakWorlds, type ChapterStat } from "../../src/skills";

const catalog = readCatalog({
  subjects: [{ id: "maths", label: "Maths", icon: "🔢", color: "#2563EB" }, { id: "anglais", label: "Anglais", icon: "🇬🇧", color: "#EC4899" }],
  packs: [{ path: "4e/maths/relatifs", title: "Les relatifs", icon: "🌡️" }, { path: "4e/maths/pythagore", title: "Pythagore" }, { path: "4e/anglais/present", title: "Present simple" }],
});
const stat = (pack: string, mistakes: number, answered: number, correct: number, previous: ChapterStat["previous"] = null): ChapterStat =>
  ({ pack, mistakes, repeatedExercises: 0, answered, correct, seconds: 600, previous });

const chapters = chapterSkills([
  stat("4e/maths/relatifs", 6, 20, 10, { mistakes: 2, answered: 10, correct: 8 }), // 50 %, en baisse
  stat("4e/maths/pythagore", 1, 20, 19, { mistakes: 3, answered: 10, correct: 6 }), // 95 %, en progrès
  stat("4e/anglais/present", 4, 3, 1), // trop peu de réponses pour une réussite
], catalog);

test("each chapter: its subject, its rate when enough answers are counted, its trend in points", () => {
  expect(subjectOf("4e/maths/relatifs")).toBe("maths");
  expect(chapters.map((c) => [c.chapter.title, c.subject, c.rate, c.trend])).toEqual([
    ["Les relatifs", "maths", 0.5, -30],
    ["Pythagore", "maths", 0.95, 35],
    ["Present simple", "anglais", null, null],
  ]);
});

test("to work on: the lowest rate first; successes: the best rate first (unmeasured last in both)", () => {
  const work = bySubject(chapters, catalog, "travailler");
  expect(work.map((s) => [s.label, s.mistakes, s.rate])).toEqual([["Maths", 7, 29 / 40], ["Anglais", 4, null]]);
  expect(work[0]?.chapters.map((c) => c.chapter.title)).toEqual(["Les relatifs", "Pythagore"]);
  const wins = bySubject(chapters, catalog, "reussites");
  expect(wins.map((s) => s.label)).toEqual(["Maths", "Anglais"]);
  expect(wins[0]?.chapters.map((c) => c.chapter.title)).toEqual(["Pythagore", "Les relatifs"]);
});

test("priorities: a low rate or many mistakes; strengths: a high rate, a rise, worlds with 4 or 5 stars of the period", () => {
  expect(priorities(chapters).map((c) => c.chapter.title)).toEqual(["Les relatifs", "Present simple"]);
  const world = (w: string, stars: number, updatedAt: string): WorldRecord => ({ pack: "4e/maths/pythagore", world: w, stars, accuracy: 0.9, completed: true, firstCompletedAt: updatedAt, updatedAt });
  const s = strengths(chapters, [world("1", 5, "2026-12-09T10:00:00Z"), world("2", 3, "2026-12-09T10:00:00Z"), world("3", 4, "2026-11-01T10:00:00Z")], periodSince(7, "2026-12-10"));
  expect([s.strong.map((c) => c.chapter.title), s.rising.map((c) => c.chapter.title), s.worlds.map((w) => w.world)]).toEqual([["Pythagore"], ["Pythagore"], ["1"]]);
  expect(weakWorlds([world("1", 5, "2026-12-09T10:00:00Z"), world("2", 2, "2026-12-09T10:00:00Z")], "4e/maths/pythagore").map((w) => w.world)).toEqual(["2"]);
  expect(starWorlds([world("1", 5, "2026-12-08T10:00:00Z"), world("2", 4, "2026-12-09T10:00:00Z"), world("3", 3, "2026-12-09T10:00:00Z")], "4e/maths/pythagore", null).map((w) => w.world)).toEqual(["2", "1"]);
});

test("mistakes grouped by exercise: the most often missed first, then the most recent", () => {
  const m = (exercise: string, at: string, given: string): MistakeEvent => ({ id: at, type: "mistake", at, pack: "4e/maths/relatifs", exercise, given });
  const groups = byExercise([m("a", "2026-12-09T10:00:00Z", "x"), m("b", "2026-12-08T10:00:00Z", "y"), m("b", "2026-12-07T10:00:00Z", "z"), m("c", "2026-12-06T10:00:00Z", "w")]);
  expect(groups.map((g) => [g.exercise, g.count, g.latest.given])).toEqual([["b", 2, "y"], ["a", 1, "x"], ["c", 1, "w"]]);
});

test("a subject's rate: all its answers counted together, then the threshold, as in the trend chart", () => {
  // 3 chapitres de 4 réponses (3 justes) : chacun sous le seuil, la matière au-dessus
  const few = [stat("4e/maths/relatifs", 1, 4, 3), stat("4e/maths/pythagore", 1, 4, 3), stat("4e/maths/aires", 1, 4, 3)];
  expect(bySubject(chapterSkills(few, catalog), catalog, "travailler").map((s) => s.rate)).toEqual([0.75]);
  expect(subjectTrends(few, catalog).map((t) => t.now)).toEqual([0.75]);
});

test("the period: whole days in Paris, today included, as on the server", () => {
  expect(periodSince(7, "2026-12-10")).toBe("2026-12-04");
  expect(periodSince(30, "2026-03-01")).toBe("2026-01-31");
  expect(periodSince(null, "2026-12-10")).toBeNull();
  // 3 décembre à 23 h 30 UTC : déjà le 4 à Paris
  expect(inPeriod("2026-12-03T23:30:00Z", "2026-12-04")).toBe(true);
  expect(inPeriod("2026-12-03T22:30:00Z", "2026-12-04")).toBe(false);
  expect(inPeriod("2020-01-01T00:00:00Z", null)).toBe(true);
});

test("rate colours, trend text and an unknown subject", () => {
  expect([0.8, 0.79, 0.6, 0.59, null].map(rateLevel)).toEqual(["good", "mid", "mid", "low", "none"]);
  expect([12, 3, 2, -2, -3, null].map(trendText)).toEqual(["↗ +12 pts", "↗ +3 pts", "→ stable", "→ stable", "↘ −3 pts", ""]);
  expect(subjectInfo(catalog, "maths").label).toBe("Maths");
  expect(subjectInfo(catalog, "cuisine")).toEqual({ id: "cuisine", label: "cuisine", icon: "📘", color: "#7C3AED" });
});
