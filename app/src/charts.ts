// Les données des graphiques du suivi (GET /children/{id}/activity et /chapter-stats) : selon la période, le temps de
// jeu en barres, le temps et l'évolution par matière ; et le calendrier des jours joués, sur l'année. Rien de Vue ici :
// les composants dessinent ce que ces fonctions calculent.
import type { Schemas } from "./api/client";
import { subjectInfo, type Catalog } from "./catalog";
import { shortDay } from "./progress";
import { MIN_ANSWERED, periodSince, subjectOf, type ChapterStat, type Period } from "./skills";

export type DayRow = Schemas["ChildActivity"]["days"][number];

const day = (y: number, m: number, d: number): string => new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
const parts = (iso: string): [number, number, number] => {
  const [y, m, d] = iso.split("-").map(Number);
  return [y ?? 1970, m ?? 1, d ?? 1];
};

/** Le lundi de la semaine d'un jour (AAAA-MM-JJ). */
export function mondayOf(iso: string): string {
  const [y, m, d] = parts(iso);
  const weekday = (new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7; // lundi = 0
  return day(y, m, d - weekday);
}

/** Les lundis des `count` dernières semaines, du plus ancien à celui de la semaine de `today` (AAAA-MM-JJ). */
export function mondays(today: string, count: number): string[] {
  const [y, m, d] = parts(mondayOf(today));
  return Array.from({ length: count }, (_, i) => day(y, m, d - 7 * (count - 1 - i)));
}

/** Le premier jour d'une période (7 jours : aujourd'hui et les 6 d'avant) ; « tout » : le premier jour joué. */
export function periodFirstDay(days: Period, today: string, played: DayRow[]): string {
  return periodSince(days, today) ?? played[0]?.day ?? today;
}

/** Au plus tant de semaines dans le calendrier et dans les barres par semaine (« tout » sur plusieurs années). */
export const MAX_WEEKS = 53;

/** Les lundis des semaines d'une période, jusqu'à celle d'aujourd'hui (au plus MAX_WEEKS, les plus récentes). */
export function periodWeeks(days: Period, today: string, played: DayRow[]): string[] {
  const first = mondayOf(periodFirstDay(days, today, played));
  const last = mondayOf(today);
  const count = Math.round((Date.parse(last + "T00:00:00Z") - Date.parse(first + "T00:00:00Z")) / (7 * 86400000)) + 1;
  return mondays(today, Math.min(MAX_WEEKS, Math.max(1, count)));
}

export interface PlayBar {
  /** Le jour, ou le lundi de la semaine. */
  key: string;
  seconds: number;
  /** Texte de l'infobulle (« mar. 9 », « Semaine du 7 déc. ») et repère sous la barre (« 09/12 », « 07/12 »). */
  title: string;
  mark: string;
}

/** Le temps de jeu en barres : une par jour sur 7 ou 30 jours, une par semaine sur tout l'historique. */
export function playBars(played: DayRow[], days: Period, today: string): PlayBar[] {
  const seconds = new Map(played.map((p) => [p.day, p.seconds]));
  if (days !== null) {
    const first = periodFirstDay(days, today, played);
    const [y, m, d] = parts(first);
    return Array.from({ length: days }, (_, i) => {
      const key = day(y, m, d + i);
      return { key, seconds: seconds.get(key) ?? 0, title: shortDay(key), mark: ddmm(key) };
    });
  }
  const byWeek = new Map<string, number>();
  for (const p of played) byWeek.set(mondayOf(p.day), (byWeek.get(mondayOf(p.day)) ?? 0) + p.seconds);
  return periodWeeks(null, today, played).map((w) => ({ key: w, seconds: byWeek.get(w) ?? 0, title: "Semaine du " + dayMonth(w), mark: ddmm(w) }));
}

/** « 09/12 ». */
function ddmm(iso: string): string {
  return iso.slice(8, 10) + "/" + iso.slice(5, 7);
}

/** « 7 déc. ». */
function dayMonth(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", day: "numeric", month: "short" }).format(new Date(iso + "T00:00:00Z"));
}

export interface SubjectTrend {
  id: string;
  label: string;
  icon: string;
  color: string;
  /** Réussite de la période, et de la période d'avant sur les mêmes chapitres (null sans assez de réponses comptées). */
  now: number | null;
  before: number | null;
  /** Points gagnés (ou perdus) ; null sans mesure des deux côtés. */
  trend: number | null;
}

/** La réussite de chaque matière sur la période et, sur les mêmes chapitres (ceux joués pendant la période), sur la
    période d'avant : /chapter-stats ne rend que ces chapitres-là. Seulement les matières mesurées. */
export function subjectTrends(stats: ChapterStat[], catalog: Catalog): SubjectTrend[] {
  const sums = new Map<string, { answered: number; correct: number; prevAnswered: number; prevCorrect: number }>();
  for (const c of stats) {
    const t = sums.get(subjectOf(c.pack)) ?? { answered: 0, correct: 0, prevAnswered: 0, prevCorrect: 0 };
    t.answered += c.answered;
    t.correct += c.correct;
    t.prevAnswered += c.previous?.answered ?? 0;
    t.prevCorrect += c.previous?.correct ?? 0;
    sums.set(subjectOf(c.pack), t);
  }
  return [...sums].flatMap(([id, t]): SubjectTrend[] => {
    const now = t.answered >= MIN_ANSWERED ? t.correct / t.answered : null;
    const before = t.prevAnswered >= MIN_ANSWERED ? t.prevCorrect / t.prevAnswered : null;
    if (now === null) return [];
    const { label, icon, color } = subjectInfo(catalog, id);
    return [{ id, label, icon, color, now, before, trend: before === null ? null : Math.round((now - before) * 100) }];
  });
}

export interface SubjectTime {
  id: string;
  label: string;
  icon: string;
  color: string;
  seconds: number;
  /** Part du temps total (0 à 1). */
  share: number;
}

/** Le temps de jeu par matière (chapitres d'une période, ou lignes par semaine), la plus jouée d'abord. */
export function timeBySubject(items: { pack: string; seconds: number }[], catalog: Catalog): SubjectTime[] {
  const total = items.reduce((n, c) => n + c.seconds, 0);
  const seconds = new Map<string, number>();
  for (const c of items) seconds.set(subjectOf(c.pack), (seconds.get(subjectOf(c.pack)) ?? 0) + c.seconds);
  return [...seconds].filter(([, s]) => s > 0).map(([id, s]) => {
    const { label, icon, color } = subjectInfo(catalog, id);
    return { id, label, icon, color, seconds: s, share: total ? s / total : 0 };
  }).sort((a, b) => b.seconds - a.seconds);
}

export interface CalendarDay {
  day: string;
  seconds: number;
  /** 0 : rien ; 1 à 4 : moins de 15 min, de 30 min, d'une heure, une heure et plus. */
  level: 0 | 1 | 2 | 3 | 4;
  /** Après aujourd'hui (case vide). */
  future: boolean;
}

/** Le calendrier : une colonne par semaine (du lundi au dimanche), de la plus ancienne à la semaine en cours. */
export function calendar(days: DayRow[], weeks: string[], today: string): CalendarDay[][] {
  const seconds = new Map(days.map((d) => [d.day, d.seconds]));
  return weeks.map((monday) => {
    const [y, m, d] = parts(monday);
    return Array.from({ length: 7 }, (_, i): CalendarDay => {
      const date = day(y, m, d + i);
      const s = seconds.get(date) ?? 0;
      const level = s === 0 ? 0 : s < 900 ? 1 : s < 1800 ? 2 : s < 3600 ? 3 : 4;
      return { day: date, seconds: s, level, future: date > today };
    });
  });
}

/** « décembre » : le mois d'un jour, pour les colonnes du calendrier. */
export function monthName(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", month: "short" }).format(new Date(iso + "T00:00:00Z"));
}
