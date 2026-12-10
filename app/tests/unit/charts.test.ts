import { expect, test } from "vitest";
import { calendar, mondays, periodWeeks, playBars, subjectTrends, timeBySubject } from "../../src/charts";
import { readCatalog } from "../../src/catalog";
import { chapterSkills } from "../../src/skills";

const catalog = readCatalog({ subjects: [{ id: "maths", label: "Maths", icon: "🔢", color: "#2563EB" }, { id: "anglais", label: "Anglais", icon: "🇬🇧", color: "#EC4899" }], packs: [] });

test("the Mondays of the last weeks, up to the week of today", () => {
  expect(mondays("2026-12-10", 3)).toEqual(["2026-11-23", "2026-11-30", "2026-12-07"]);
  expect(mondays("2026-12-07", 1)).toEqual(["2026-12-07"]); // un lundi
  expect(mondays("2026-12-13", 1)).toEqual(["2026-12-07"]); // un dimanche
});

test("the rate of each subject over the period and the period before, in points", () => {
  const stat = (pack: string, answered: number, correct: number, previous: { answered: number; correct: number } | null) =>
    ({ pack, mistakes: 0, repeatedExercises: 0, answered, correct, seconds: 600, previous: previous && { mistakes: 0, ...previous } });
  expect(subjectTrends([
    stat("4e/maths/a", 10, 5, { answered: 10, correct: 8 }),
    stat("4e/maths/b", 10, 7, null),
    stat("4e/anglais/c", 20, 18, { answered: 2, correct: 2 }), // trop peu de réponses avant : pas de tendance
    stat("4e/svt/d", 3, 3, null), // jamais mesurée
  ], catalog).map((t) => [t.label, t.now, t.before, t.trend])).toEqual([["Maths", 0.6, 0.8, -20], ["Anglais", 0.9, null, null]]);
});

test("the time by subject, the most played first", () => {
  const chapters = chapterSkills([
    { pack: "4e/maths/a", mistakes: 0, repeatedExercises: 0, answered: 0, correct: 0, seconds: 300, previous: null },
    { pack: "4e/anglais/b", mistakes: 0, repeatedExercises: 0, answered: 0, correct: 0, seconds: 900, previous: null },
    { pack: "4e/maths/c", mistakes: 0, repeatedExercises: 0, answered: 0, correct: 0, seconds: 300, previous: null },
  ], catalog);
  expect(timeBySubject(chapters, catalog).map((s) => [s.label, s.seconds, s.share])).toEqual([["Anglais", 900, 0.6], ["Maths", 600, 0.4]]);
});

test("the calendar: a column per week, a level by time played, the days to come empty", () => {
  const cols = calendar([{ day: "2026-12-07", seconds: 600 }, { day: "2026-12-08", seconds: 4000 }], ["2026-12-07"], "2026-12-09");
  expect(cols[0]?.map((d) => [d.day.slice(8), d.level, d.future])).toEqual([
    ["07", 1, false], ["08", 4, false], ["09", 0, false], ["10", 0, true], ["11", 0, true], ["12", 0, true], ["13", 0, true],
  ]);
});

test("the play time in bars: a bar per day over 7 or 30 days, a bar per week since the first day played", () => {
  const played = [{ day: "2026-11-30", seconds: 60 }, { day: "2026-12-08", seconds: 600 }, { day: "2026-12-09", seconds: 300 }];
  const week = playBars(played, 7, "2026-12-10");
  expect(week.map((b) => [b.key, b.seconds, b.mark])).toEqual([
    ["2026-12-04", 0, "04/12"], ["2026-12-05", 0, "05/12"], ["2026-12-06", 0, "06/12"], ["2026-12-07", 0, "07/12"], ["2026-12-08", 600, "08/12"], ["2026-12-09", 300, "09/12"], ["2026-12-10", 0, "10/12"],
  ]);
  expect(playBars(played, 30, "2026-12-10")).toHaveLength(30);
  const all = playBars(played, null, "2026-12-10");
  expect(all.map((b) => [b.key, b.seconds, b.mark])).toEqual([["2026-11-30", 60, "30/11"], ["2026-12-07", 900, "07/12"]]);
  expect(all[1]?.title).toBe("Semaine du 7 déc.");
});

test("the weeks of a period, up to the week of today, at most 53", () => {
  expect(periodWeeks(7, "2026-12-10", [])).toEqual(["2026-11-30", "2026-12-07"]);
  expect(periodWeeks(null, "2026-12-10", [{ day: "2026-11-25", seconds: 60 }])).toEqual(["2026-11-23", "2026-11-30", "2026-12-07"]);
  expect(periodWeeks(null, "2026-12-10", [{ day: "2020-01-01", seconds: 60 }])).toHaveLength(53);
  // la semaine du 30/11 dans une période qui commence le 4/12 : les jours d'avant restent vides
  expect(calendar([], ["2026-11-30"], "2026-12-10", "2026-12-04")[0]?.map((d) => d.future)).toEqual([true, true, true, true, false, false, false]);
});
