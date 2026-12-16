// Les notes d'un enfant (GET /children/{id}/grades) : années scolaires, périodes, nombres tapés et affichés, tendance,
// et la géométrie du graphique d'une matière. Les moyennes et la tendance viennent du serveur ; rien de Vue ici.
import type { Level, Schemas } from "./api/client";
import { DEFAULT_SUBJECT, type Catalog, type CatalogSubject } from "./catalog";
import { LEVELS } from "./levels";

export type GradeBook = Schemas["GradeBook"];
export type Grade = Schemas["Grade"];
export type GradeSubject = Schemas["GradeSubject"];
export type PeriodKind = Schemas["PeriodKind"];
export type Periods = Schemas["Periods"];
export type SubjectSummary = Schemas["SubjectSummary"];
export type ReportAverage = Schemas["ReportAverage"];
export type Trend = SubjectSummary["trend"];
export type MonthAverage = Schemas["MonthAverage"];

/** Les matières du bulletin, dans l'ordre du contrat (un Record sur l'énumération oblige à le suivre). */
const SUBJECT_SET: Record<GradeSubject, true> = {
  anglais: true, espagnol: true, francais: true, maths: true, histoire: true, geographie: true, emc: true,
  sciences: true, "physique-chimie": true, technologie: true, svt: true,
  eps: true, "arts-plastiques": true, "education-musicale": true, allemand: true, italien: true, latin: true, grec: true,
};
export const GRADE_SUBJECTS = Object.keys(SUBJECT_SET) as GradeSubject[];

/** Les notes commencent en 6e (Level::hasGrades() côté serveur). */
export function hasGrades(level: Level): boolean {
  return LEVELS.indexOf(level) >= LEVELS.indexOf("6e");
}

/** Le carnet porte des données : des notes ou des moyennes du bulletin cette année, ou une autre année listée
    (`years` : les années qui ont des données, plus l'année en cours). */
export function hasGradeData(book: Pick<GradeBook, "year" | "years" | "grades" | "reportAverages">): boolean {
  return book.grades.length > 0 || book.reportAverages.length > 0 || book.years.some((y) => y !== book.year);
}

/** La moyenne de l'enfant sur les mêmes devoirs que la classe, quand elle diffère de la moyenne affichée :
    « Maëlle 8 sur les mêmes devoirs » ; null sinon. */
export function comparedText(average: number | null, comparable: number | null, pseudo: string): string | null {
  if (comparable === null || comparable === average) return null;
  return pseudo + " " + num(comparable) + " sur les mêmes devoirs";
}

/** Une matière du bulletin : celle du catalogue du jeu, sinon celle de sa liste `gradeSubjects`, sinon son id. */
export function gradeSubjectInfo(catalog: Catalog, id: string): CatalogSubject {
  return catalog.subjects?.find((s) => s.id === id) ?? catalog.gradeSubjects?.find((s) => s.id === id) ?? { id, label: id, ...DEFAULT_SUBJECT };
}

/** Vrai pour une matière qui a des chapitres dans le jeu. */
export function isGameSubject(catalog: Catalog, id: string): boolean {
  return !!catalog.subjects?.some((s) => s.id === id);
}

const ymd = (day: string): [number, number, number] => {
  const [y, m, d] = day.split("-").map(Number);
  return [y ?? 1970, m ?? 1, d ?? 1];
};

/** L'année scolaire d'un jour (AAAA-MM-JJ), par son année de début : du 1er septembre au 31 août. */
export function schoolYearOf(day: string): number {
  const [y, m] = ymd(day);
  return m >= 9 ? y : y - 1;
}

/** 2026 → « 2026-2027 ». */
export function yearLabel(year: number): string {
  return year + "-" + (year + 1);
}

export const yearFirst = (year: number): string => year + "-09-01";
export const yearLast = (year: number): string => year + 1 + "-08-31";

/** Les années qui se règlent et se complètent encore : l'année scolaire en cours et la précédente. */
export function editableYear(year: number, today: string): boolean {
  return year >= schoolYearOf(today) - 1;
}

/** Les fins de période par défaut (comme le serveur) : trimestres au 30 novembre, 15 mars, 30 juin ; semestres au
    31 janvier, 30 juin ; aucune pour l'année entière. */
export function defaultEnds(year: number, kind: PeriodKind): string[] {
  if (kind === "trimester") return [year + "-11-30", year + 1 + "-03-15", year + 1 + "-06-30"];
  if (kind === "semester") return [year + 1 + "-01-31", year + 1 + "-06-30"];
  return [];
}

export function periodCount(kind: PeriodKind): number {
  return kind === "trimester" ? 3 : kind === "semester" ? 2 : 1;
}

export const KIND_LABELS: Record<PeriodKind, string> = { trimester: "Trimestres", semester: "Semestres", none: "Année entière" };

/** Le nom d'une période : « T1 », « S2 », « Année » ; en long : « 1er trimestre », « 2e semestre », « l'année ». */
export function periodName(kind: PeriodKind, period: number, long = false): string {
  if (kind === "none") return long ? "l'année" : "Année";
  const rank = period === 1 ? "1er" : period + "e";
  if (kind === "trimester") return long ? rank + " trimestre" : "T" + period;
  return long ? rank + " semestre" : "S" + period;
}

/** La période d'un jour, comme le serveur : la première dont la fin est ce jour ou après ; après la dernière : la
    dernière. */
export function periodOf(periods: Periods, day: string): number {
  const i = periods.ends.findIndex((end) => day <= end);
  return i >= 0 ? i + 1 : periodCount(periods.kind);
}

/** Un nombre tapé (« 14,5 », « 14.5 », « 20 ») : au plus 3 chiffres avant la virgule et 2 après ; null sinon. */
export function parseNumber(text: string): number | null {
  const t = text.trim().replace(",", ".");
  return /^\d{1,3}(\.\d{1,2})?$/.test(t) ? Number(t) : null;
}

/** Les bornes d'une note, comme côté serveur (Mark::MAX_OUT_OF, Mark::MAX_COEFFICIENT, GradeLabel::MAX_LENGTH). */
export const MAX_OUT_OF = 100;
export const MAX_COEFFICIENT = 10;
export const MAX_LABEL = 60;

/** Les champs du formulaire d'une note, tels que tapés. */
export interface GradeFields { subject: GradeSubject | ""; date: string; value: string; outOf: string; coefficient: string; classAverage: string; label: string }
/** Une note prête à envoyer (POST ou PATCH). */
export interface GradeInput { subject: GradeSubject; date: string; value: number; outOf: number; coefficient: number; classAverage: number | null; label: string | null }

/** Les champs d'une note vérifiés comme le serveur : la note, ou null et un message par champ. today : AAAA-MM-JJ. */
export function readGrade(f: GradeFields, today: string): { grade: GradeInput | null; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const outOf = parseNumber(f.outOf);
  const value = parseNumber(f.value);
  const coefficient = parseNumber(f.coefficient);
  const classAverage = f.classAverage.trim() ? parseNumber(f.classAverage) : null;
  const first = yearFirst(schoolYearOf(today) - 1);
  if (!f.subject) errors.subject = "Choisissez la matière.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) errors.date = "Choisissez le jour du devoir.";
  else if (f.date > today) errors.date = "Le devoir ne peut pas être dans le futur.";
  else if (f.date < first) errors.date = "Seulement depuis le " + dayLong(first) + ".";
  if (outOf === null || outOf <= 0 || outOf > MAX_OUT_OF) errors.outOf = "Un barème au-dessus de 0, jusqu'à " + MAX_OUT_OF + " (20 pour une note sur 20).";
  if (value === null) errors.value = "La note, par exemple 14,5.";
  else if (outOf !== null && value > outOf) errors.value = "La note dépasse le barème (" + num(outOf) + ").";
  if (coefficient === null || coefficient <= 0 || coefficient > MAX_COEFFICIENT) errors.coefficient = "Un coefficient au-dessus de 0, jusqu'à " + MAX_COEFFICIENT + ".";
  if (f.classAverage.trim() && (classAverage === null || (outOf !== null && classAverage > outOf))) errors.classAverage = "Une moyenne entre 0 et le barème, ou rien.";
  if (f.label.trim().length > MAX_LABEL) errors.label = MAX_LABEL + " caractères au plus.";
  if (Object.keys(errors).length || !f.subject || value === null || outOf === null || coefficient === null) return { grade: null, errors };
  return { grade: { subject: f.subject, date: f.date, value, outOf, coefficient, classAverage, label: f.label.trim() || null }, errors };
}

/** Une moyenne du bulletin tapée (sur 20) : la moyenne et celle de la classe, ou null et un message par champ. */
export function readReport(subject: GradeSubject | "", value: string, classAverage: string): { report: { subject: GradeSubject; value: number; classAverage: number | null } | null; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const v = parseNumber(value);
  const c = classAverage.trim() ? parseNumber(classAverage) : null;
  if (!subject) errors.subject = "Choisissez la matière.";
  if (v === null || v > 20) errors.value = "Une moyenne sur 20, par exemple 13,25.";
  if (classAverage.trim() && (c === null || c > 20)) errors.classAverage = "Une moyenne sur 20, ou rien.";
  if (Object.keys(errors).length || !subject || v === null) return { report: null, errors };
  return { report: { subject, value: v, classAverage: c }, errors };
}

const NUMBER = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 });

/** 14.5 → « 14,5 » ; 11.25 → « 11,25 ». */
export function num(n: number): string {
  return NUMBER.format(n);
}

/** Une note sur son barème ramenée sur 20. */
export function onTwenty(value: number, outOf: number): number {
  return (value * 20) / outOf;
}

/** Une note telle qu'on l'écrit : « 11,5/20 », « 6/10 ». */
export function markText(value: number, outOf: number): string {
  return num(value) + "/" + num(outOf);
}

/** Le sens d'une tendance : flèche, mots et classe CSS ; null : moins de 4 notes. */
export function trendInfo(trend: Trend): { arrow: string; text: string; cls: "up" | "down" | "flat" } | null {
  if (trend === "up") return { arrow: "↗", text: "En hausse", cls: "up" };
  if (trend === "down") return { arrow: "↘", text: "En baisse", cls: "down" };
  if (trend === "stable") return { arrow: "→", text: "Stable", cls: "flat" };
  return null;
}

const SHORT_DAY = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", day: "numeric", month: "short" });
const LONG_DAY = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
const MONTH = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", month: "short" });

/** « 12 oct. ». */
export function dayShort(day: string): string {
  return SHORT_DAY.format(new Date(day + "T00:00:00Z"));
}

/** « 12 octobre 2026 ». */
export function dayLong(day: string): string {
  return LONG_DAY.format(new Date(day + "T00:00:00Z"));
}

/** Le nombre de jours depuis 1970 d'un jour AAAA-MM-JJ. */
const dayNumber = (day: string): number => Date.parse(day + "T00:00:00Z") / 86400000;

export interface ChartPoint { x: number; y: number; grade: Grade }
export interface GradeChart {
  width: number;
  height: number;
  plot: { left: number; right: number; top: number; bottom: number };
  /** Les lignes horizontales : 0, 5, 10, 15, 20 sur 20. */
  yTicks: { y: number; label: string }[];
  /** Les débuts de mois (ceux qui ont la place d'un nom). */
  months: { x: number; label: string }[];
  /** Les périodes : leur étendue et leur nom ; `end` faux pour la dernière (pas de trait de fin). */
  periods: { x1: number; x2: number; label: string; end: boolean }[];
  /** Les notes de l'enfant, sur 20, de la plus ancienne à la plus récente. */
  points: ChartPoint[];
  /** Les moyennes de la classe des devoirs qui en ont une. */
  classPoints: ChartPoint[];
  line: string;
  classLine: string;
}

/** Le tracé d'une ligne par ses points (vide sans point). */
const path = (points: { x: number; y: number }[]): string => points.map((p, i) => (i ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1)).join(" ");

/** Le cadre commun des graphiques de notes : la zone de tracé, l'échelle de 0 à 20 et ses lignes. */
function frame(width: number, height: number): { plot: GradeChart["plot"]; y: (onTwentyValue: number) => number; yTicks: GradeChart["yTicks"] } {
  const plot = { left: 30, right: width - 10, top: 22, bottom: height - 22 };
  const y = (v: number): number => plot.bottom - (Math.min(20, Math.max(0, v)) / 20) * (plot.bottom - plot.top);
  return { plot, y, yTicks: [0, 5, 10, 15, 20].map((v) => ({ y: y(v), label: String(v) })) };
}

/**
 * Le graphique des notes d'une matière sur une année scolaire, à la largeur donnée (en pixels) : du 1er septembre à
 * la fin de la dernière période (ou au dernier devoir, s'il est après), de 0 à 20.
 */
export function gradeChart(grades: Grade[], periods: Periods, year: number, width: number, height = 200): GradeChart {
  const { plot, y, yTicks } = frame(width, height);
  const first = dayNumber(yearFirst(year));
  const lastEnd = periods.ends[periods.ends.length - 1] ?? year + 1 + "-06-30";
  const last = Math.max(dayNumber(lastEnd), ...grades.map((g) => dayNumber(g.date)));
  const x = (day: string): number => plot.left + ((dayNumber(day) - first) / Math.max(1, last - first)) * (plot.right - plot.left);

  const allMonths: { x: number; label: string }[] = [];
  for (let m = 0; m < 12; m++) {
    const date = new Date(Date.UTC(year, 8 + m, 1));
    const day = date.toISOString().slice(0, 10);
    if (dayNumber(day) > last) break;
    allMonths.push({ x: x(day), label: MONTH.format(date).replace(".", "") });
  }
  // un nom de mois sur deux quand ils n'ont pas la place (téléphone)
  const step = allMonths.length > 1 && (plot.right - plot.left) / allMonths.length < 34 ? 2 : 1;
  const months = allMonths.filter((_, i) => i % step === 0);

  const count = periodCount(periods.kind);
  const bounds = periods.ends.slice(0, count - 1).map(x);
  const edges = [plot.left, ...bounds, plot.right];
  const periodBoxes = Array.from({ length: count }, (_, i) => ({ x1: edges[i] ?? plot.left, x2: edges[i + 1] ?? plot.right, label: periodName(periods.kind, i + 1), end: i < count - 1 }));

  const points = grades.map((g) => ({ x: x(g.date), y: y(onTwenty(g.value, g.outOf)), grade: g }));
  const classPoints = grades.flatMap((g) => (g.classAverage === null ? [] : [{ x: x(g.date), y: y(onTwenty(g.classAverage, g.outOf)), grade: g }]));
  return {
    width,
    height,
    plot,
    yTicks,
    months,
    periods: periodBoxes,
    points,
    classPoints,
    line: path(points),
    classLine: path(classPoints),
  };
}

const MONTH_LONG = new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", month: "long", year: "numeric" });

/** « 2026-10 » → « octobre 2026 ». */
export function monthLong(month: string): string {
  return MONTH_LONG.format(new Date(month + "-01T00:00:00Z"));
}

export interface OverallChart {
  width: number;
  height: number;
  plot: GradeChart["plot"];
  yTicks: GradeChart["yTicks"];
  /** Une colonne par mois, de septembre à juin (ou au dernier mois calculé, s'il est après) ; `data` : la moyenne du
      mois rendue par le serveur, absente pour un mois à venir. */
  bands: { x1: number; x2: number; x: number; label: string; month: string; data: MonthAverage | null }[];
  /** La moyenne du mois (points), et son tracé coupé aux mois sans note. */
  points: { x: number; y: number; month: string }[];
  monthLine: string;
  /** La moyenne depuis septembre, et celle de la classe. */
  runningLine: string;
  runningClassLine: string;
}

/** Un tracé qui s'interrompt aux valeurs absentes. */
const brokenPath = (points: ({ x: number; y: number } | null)[]): string => {
  let out = "";
  let open = false;
  for (const p of points) {
    if (!p) { open = false; continue; }
    out += (out ? " " : "") + (open ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1);
    open = true;
  }
  return out;
};

/** Le graphique de la moyenne générale, mois par mois, sur l'année scolaire, à la largeur donnée (en pixels). */
export function overallChart(overall: MonthAverage[], year: number, width: number, height = 200): OverallChart {
  const { plot, y, yTicks } = frame(width, height);
  const byMonth = new Map(overall.map((m) => [m.month, m]));
  const last = overall[overall.length - 1]?.month ?? "";
  const months: string[] = [];
  for (let i = 0; i < 12; i++) {
    const month = new Date(Date.UTC(year, 8 + i, 1)).toISOString().slice(0, 7);
    if (i >= 10 && month > last) break;
    months.push(month);
  }
  const band = (plot.right - plot.left) / months.length;
  // un nom de mois sur deux quand ils n'ont pas la place (téléphone)
  const step = band < 34 ? 2 : 1;
  const bands = months.map((month, i) => ({
    x1: plot.left + i * band,
    x2: plot.left + (i + 1) * band,
    x: plot.left + (i + 0.5) * band,
    label: i % step === 0 ? MONTH.format(new Date(month + "-01T00:00:00Z")).replace(".", "") : "",
    month,
    data: byMonth.get(month) ?? null,
  }));
  const at = (pick: (m: MonthAverage) => number | null) => bands.map((b) => {
    const v = b.data ? pick(b.data) : null;
    return v === null ? null : { x: b.x, y: y(v) };
  });
  return {
    width,
    height,
    plot,
    yTicks,
    bands,
    points: bands.flatMap((b) => (b.data?.average == null ? [] : [{ x: b.x, y: y(b.data.average), month: b.month }])),
    monthLine: brokenPath(at((m) => m.average)),
    runningLine: brokenPath(at((m) => m.runningAverage)),
    runningClassLine: brokenPath(at((m) => m.runningClassAverage)),
  };
}
