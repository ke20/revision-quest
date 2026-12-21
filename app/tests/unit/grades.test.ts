import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "vitest";
import { comparedText, hasGradeData, overallChart, monthLong, defaultEnds, readGrade, readReport, MAX_COEFFICIENT, MAX_LABEL, MAX_OUT_OF, type GradeFields, editableYear, gradeChart, gradeSubjectInfo, GRADE_SUBJECTS, hasGrades, isGameSubject, markText, num, parseNumber, periodName, periodOf, schoolYearOf, trendInfo, yearLabel, type Grade, type Periods } from "../../src/grades";

test("the grade subjects are those of the catalogue: its subjects, then the report-card ones", () => {
  const file = JSON.parse(readFileSync(resolve(import.meta.dirname, "../../../packs/levels-subjects.json"), "utf8")) as { subjects: { id: string }[]; gradeSubjects: { id: string; covers?: string[] }[] };
  const covered = file.gradeSubjects.flatMap((s) => s.covers ?? []);
  expect(covered).toEqual(["histoire", "geographie", "emc"]);
  expect(GRADE_SUBJECTS).toEqual([...file.subjects.filter((s) => !covered.includes(s.id)), ...file.gradeSubjects].map((s) => s.id));
});

test("grades start in 6e; the subjects follow the contract, labels come from the catalogue", () => {
  expect(hasGrades("cm2")).toBe(false);
  expect(hasGrades("6e")).toBe(true);
  expect(hasGrades("terminale")).toBe(true);
  expect(GRADE_SUBJECTS.slice(0, 4)).toEqual(["anglais", "espagnol", "francais", "maths"]);
  expect(GRADE_SUBJECTS).toContain("eps");
  const catalog = { packs: [], subjects: [{ id: "maths", label: "Maths", icon: "🔢", color: "#2563EB" }], gradeSubjects: [{ id: "eps", label: "EPS", icon: "🏃", color: "#EA580C" }] };
  expect(gradeSubjectInfo(catalog, "eps").label).toBe("EPS");
  expect(gradeSubjectInfo(catalog, "maths").label).toBe("Maths");
  expect(gradeSubjectInfo(catalog, "latin").label).toBe("latin");
  expect(["maths", "histoire-geographie-emc", "eps"].map((id) => isGameSubject(catalog, id))).toEqual([true, true, false]);
});

test("school years, default period ends, period of a day and period names", () => {
  expect(schoolYearOf("2026-09-01")).toBe(2026);
  expect(schoolYearOf("2027-08-31")).toBe(2026);
  expect(yearLabel(2026)).toBe("2026-2027");
  expect(editableYear(2025, "2026-12-16")).toBe(true);
  expect(editableYear(2024, "2026-12-16")).toBe(false);
  expect(defaultEnds(2026, "trimester")).toEqual(["2026-11-30", "2027-03-15", "2027-06-30"]);
  expect(defaultEnds(2026, "semester")).toEqual(["2027-01-31", "2027-06-30"]);
  expect(defaultEnds(2026, "none")).toEqual([]);
  const periods: Periods = { kind: "trimester", ends: defaultEnds(2026, "trimester"), custom: false };
  expect(periodOf(periods, "2026-11-30")).toBe(1);
  expect(periodOf(periods, "2026-12-01")).toBe(2);
  expect(periodOf(periods, "2027-07-04")).toBe(3);
  expect(periodOf({ kind: "none", ends: [], custom: false }, "2027-01-04")).toBe(1);
  expect(periodName("trimester", 1)).toBe("T1");
  expect(periodName("semester", 2, true)).toBe("2e semestre");
  expect(periodName("trimester", 1, true)).toBe("1er trimestre");
  expect(periodName("none", 1)).toBe("Année");
});

test("numbers typed with a comma or a dot, shown the French way; trend words", () => {
  expect(parseNumber(" 14,5 ")).toBe(14.5);
  expect(parseNumber("14.25")).toBe(14.25);
  expect(parseNumber("20")).toBe(20);
  expect(parseNumber("14,555")).toBeNull();
  expect(parseNumber("-2")).toBeNull();
  expect(parseNumber("")).toBeNull();
  expect(num(11.25)).toBe("11,25");
  expect(markText(6, 10)).toBe("6/10");
  expect(trendInfo("up")).toEqual({ arrow: "↗", text: "En hausse", cls: "up" });
  expect(trendInfo("stable")?.text).toBe("Stable");
  expect(trendInfo(null)).toBeNull();
});

const grade = (date: string, value: number, outOf = 20, classAverage: number | null = null): Grade => ({ id: date, subject: "maths", date, value, outOf, coefficient: 1, classAverage, label: null, period: 1 });

test("the chart of a subject: 0 to 20 from 1 September to the last period end, grades on 20, period boundaries", () => {
  const periods: Periods = { kind: "trimester", ends: defaultEnds(2026, "trimester"), custom: false };
  const c = gradeChart([grade("2026-09-01", 10), grade("2027-06-30", 5, 10, 8)], periods, 2026, 400, 200);
  expect(c.plot).toEqual({ left: 30, right: 390, top: 22, bottom: 178 });
  expect(c.yTicks.map((t) => [t.label, t.y])).toEqual([["0", 178], ["5", 139], ["10", 100], ["15", 61], ["20", 22]]);
  expect(c.points.map((p) => [p.x, p.y])).toEqual([[30, 100], [390, 100]]);
  expect(c.classPoints.map((p) => [p.x, Math.round(p.y * 10) / 10])).toEqual([[390, 53.2]]);
  expect(c.line).toBe("M30.0 100.0 L390.0 100.0");
  expect(c.periods.map((p) => [p.label, p.end])).toEqual([["T1", true], ["T2", true], ["T3", false]]);
  expect(c.periods[0]?.x1).toBe(30);
  expect(c.periods[2]?.x2).toBe(390);
  expect(c.months[0]).toEqual({ x: 30, label: "sept" });
  expect(c.months).toHaveLength(10);
  // pas la place pour 10 noms de mois sur 260 px (téléphone) : un sur deux
  expect(gradeChart([], periods, 2026, 300).months.map((m) => m.label)).toEqual(["sept", "nov", "janv", "mars", "mai"]);
  // une note après la dernière fin de période étend l'axe
  const late = gradeChart([grade("2027-07-04", 12)], periods, 2026, 400);
  expect(late.points[0]?.x).toBe(390);
});

test("the overall chart: one column per month from September to June, the monthly line broken where a month has no grade", () => {
  const c = overallChart([
    { month: "2026-09", average: 10, classAverage: null, comparableAverage: null, runningAverage: 10, runningClassAverage: null, runningComparableAverage: null },
    { month: "2026-10", average: null, classAverage: null, comparableAverage: null, runningAverage: 10, runningClassAverage: null, runningComparableAverage: null },
    { month: "2026-11", average: 15, classAverage: 12, comparableAverage: 15, runningAverage: 12.5, runningClassAverage: 12, runningComparableAverage: 15 },
  ], 2026, 430, 200);
  expect(c.bands.map((b) => b.month)).toEqual(["2026-09", "2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "2027-05", "2027-06"]);
  expect(c.bands[0]).toMatchObject({ x1: 30, x2: 69, x: 49.5, label: "sept" });
  expect(c.bands[3]?.data).toBeNull();
  expect(c.points.map((p) => p.month)).toEqual(["2026-09", "2026-11"]);
  expect(c.monthLine).toBe("M49.5 100.0 M127.5 61.0");
  expect(c.runningLine).toBe("M49.5 100.0 L88.5 100.0 L127.5 80.5");
  expect(c.runningClassLine).toBe("M127.5 84.4");
  // juillet et août seulement quand ils ont une moyenne
  expect(overallChart([{ month: "2027-07", average: 9, classAverage: null, comparableAverage: null, runningAverage: 9, runningClassAverage: null, runningComparableAverage: null }], 2026, 430).bands).toHaveLength(11);
  expect(overallChart([], 2026, 300).bands.map((b) => b.label).filter(Boolean)).toEqual(["sept", "nov", "janv", "mars", "mai"]);
  expect(monthLong("2026-10")).toBe("octobre 2026");
});

test("readGrade: the form checked like the server", () => {
  const today = "2026-12-16";
  const ok: GradeFields = { subject: "maths", date: "2026-10-01", value: "14,5", outOf: "20", coefficient: "2", classAverage: "", label: " Fractions " };
  expect(readGrade(ok, today)).toEqual({ grade: { subject: "maths", date: "2026-10-01", value: 14.5, outOf: 20, coefficient: 2, classAverage: null, label: "Fractions" }, errors: {} });
  expect(readGrade({ ...ok, outOf: "0,5", value: "0,5" }, today).grade?.outOf).toBe(0.5);
  expect(readGrade({ ...ok, date: "2025-09-01" }, today).grade?.date).toBe("2025-09-01");
  const errors = (f: Partial<GradeFields>): string[] => Object.keys(readGrade({ ...ok, ...f }, today).errors);
  expect(errors({ subject: "" })).toEqual(["subject"]);
  expect(errors({ date: "2026-12-17" })).toEqual(["date"]);
  expect(errors({ date: "2025-08-31" })).toEqual(["date"]);
  expect(errors({ value: "21" })).toEqual(["value"]);
  expect(errors({ outOf: String(MAX_OUT_OF + 1) })).toEqual(["outOf"]);
  expect(errors({ coefficient: "0" })).toEqual(["coefficient"]);
  expect(errors({ coefficient: String(MAX_COEFFICIENT) + ",5" })).toEqual(["coefficient"]);
  expect(errors({ classAverage: "25" })).toEqual(["classAverage"]);
  expect(errors({ label: "a".repeat(MAX_LABEL + 1) })).toEqual(["label"]);
  expect(readGrade({ ...ok, outOf: "150" }, today).errors.outOf).toBe("Un barème au-dessus de 0, jusqu'à 100 (20 pour une note sur 20).");
});

test("readReport: an average of the report card on 20", () => {
  expect(readReport("maths", "13,25", "")).toEqual({ report: { subject: "maths", value: 13.25, classAverage: null }, errors: {} });
  expect(readReport("maths", "13", "12").report?.classAverage).toBe(12);
  expect(Object.keys(readReport("", "21", "x").errors)).toEqual(["subject", "value", "classAverage"]);
});

test("hasGradeData: grades or report averages this year, or another year with data", () => {
  const book = { year: 2026, years: [2026], grades: [], reportAverages: [] };
  expect(hasGradeData(book)).toBe(false);
  expect(hasGradeData({ ...book, years: [2025, 2026] })).toBe(true);
  expect(hasGradeData({ ...book, reportAverages: [{ subject: "maths", period: 1, value: 12, classAverage: null }] })).toBe(true);
});

test("comparedText: the child's average on the same tests as the class, only when it differs", () => {
  expect(comparedText(13, 8, "Maëlle")).toBe("Maëlle 8 sur les mêmes devoirs");
  expect(comparedText(11.5, 11.5, "Maëlle")).toBeNull();
  expect(comparedText(13, null, "Maëlle")).toBeNull();
});
