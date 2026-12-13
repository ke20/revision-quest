// Où l'enfant a du mal et où il réussit, par matière et par chapitre, sur une période (GET /children/{id}/chapter-stats).
import type { MistakeEvent, Schemas, WorldRecord } from "./api/client";
import { chapterOf, subjectInfo, type Catalog, type Chapter } from "./catalog";
import { todayInParis } from "./progress";

export type ChapterStat = Schemas["ChapterStat"];
export type Period = 7 | 30 | null;
/** Ce que l'adulte regarde : ce qui est à travailler (erreurs), ou ses réussites. Jamais les deux à la fois. */
export type View = "travailler" | "reussites";

/** En dessous, la réussite n'est pas assez sûre pour être montrée. */
export const MIN_ANSWERED = 5;
/** Un chapitre à travailler : réussite sous ce seuil, ou au moins MIN_MISTAKES erreurs. */
export const WEAK_RATE = 0.7;
export const MIN_MISTAKES = 3;
/** Un chapitre réussi : réussite d'au moins ce seuil, sur au moins STRONG_ANSWERED réponses. */
export const STRONG_RATE = 0.85;
export const STRONG_ANSWERED = 10;
/** Une progression qui se voit : au moins tant de points de réussite gagnés. */
export const RISING_POINTS = 10;
/** Couleur d'une réussite : verte à partir de GOOD_RATE, orange à partir de MID_RATE, rouge en dessous. Sous GOOD_RATE,
    un chapitre est « à renforcer » (graphique) : plus large que WEAK_RATE (« à travailler en priorité ») exprès. */
export const GOOD_RATE = 0.8;
export const MID_RATE = 0.6;
/** Une tendance « en hausse » ou « en baisse » : au moins tant de points d'écart ; en dessous, stable. */
export const TREND_POINTS = 3;

export interface ChapterSkill {
  pack: string;
  chapter: Chapter;
  subject: string;
  mistakes: number;
  repeated: number;
  answered: number;
  /** Parmi eux, justes du premier coup. */
  correct: number;
  /** Réussite du premier coup (0 à 1), null si trop peu de réponses comptées. */
  rate: number | null;
  /** Points de réussite gagnés (ou perdus) par rapport à la période d'avant ; null sans mesure des deux côtés. */
  trend: number | null;
  seconds: number;
}

export interface SubjectSkill {
  id: string;
  label: string;
  icon: string;
  color: string;
  chapters: ChapterSkill[];
  mistakes: number;
  answered: number;
  rate: number | null;
}

const rateOf = (correct: number, answered: number): number | null => (answered >= MIN_ANSWERED ? correct / answered : null);

/** La matière d'un chapitre : le 2e morceau de son chemin (`4e/maths/nombres-relatifs` → `maths`). */
export function subjectOf(pack: string): string {
  return pack.split("/")[1] ?? "";
}

export function chapterSkills(stats: ChapterStat[], catalog: Catalog): ChapterSkill[] {
  return stats.map((s) => {
    const rate = rateOf(s.correct, s.answered);
    const before = s.previous ? rateOf(s.previous.correct, s.previous.answered) : null;
    return {
      pack: s.pack,
      chapter: chapterOf(catalog, s.pack),
      subject: subjectOf(s.pack),
      mistakes: s.mistakes,
      repeated: s.repeatedExercises,
      answered: s.answered,
      correct: s.correct,
      rate,
      trend: rate !== null && before !== null ? Math.round((rate - before) * 100) : null,
      seconds: s.seconds,
    };
  });
}

/** À travailler : la réussite la plus faible d'abord (sans mesure : après), puis le plus d'erreurs. Réussites : la
    meilleure réussite d'abord, sans mesure à la fin. */
export function compare(view: View): (a: { rate: number | null; mistakes: number }, b: { rate: number | null; mistakes: number }) => number {
  return (a, b) => {
    if (view === "reussites") return (b.rate ?? -1) - (a.rate ?? -1) || a.mistakes - b.mistakes;
    return (a.rate ?? 2) - (b.rate ?? 2) || b.mistakes - a.mistakes;
  };
}

/** Les chapitres rangés par matière, matières et chapitres triés. */
export function bySubject(chapters: ChapterSkill[], catalog: Catalog, view: View): SubjectSkill[] {
  const groups = new Map<string, ChapterSkill[]>();
  for (const c of chapters) groups.set(c.subject, [...(groups.get(c.subject) ?? []), c]);
  const subjects = [...groups].map(([id, list]): SubjectSkill => {
    const { label, icon, color } = subjectInfo(catalog, id);
    const answered = list.reduce((n, c) => n + c.answered, 0);
    // la réussite de la matière : toutes ses réponses comptées ensemble, puis le seuil (comme subjectTrends)
    const correct = list.reduce((n, c) => n + c.correct, 0);
    return {
      id,
      label,
      icon,
      color,
      chapters: [...list].sort(compare(view)),
      mistakes: list.reduce((n, c) => n + c.mistakes, 0),
      answered,
      rate: rateOf(correct, answered),
    };
  });
  return subjects.sort(compare(view));
}

/** Les chapitres à travailler en priorité : réussite faible ou erreurs nombreuses, les plus difficiles d'abord. */
export function priorities(chapters: ChapterSkill[], count = 3): ChapterSkill[] {
  return chapters.filter((c) => (c.rate !== null && c.rate < WEAK_RATE) || c.mistakes >= MIN_MISTAKES).sort(compare("travailler")).slice(0, count);
}

export interface Strengths {
  /** Bien réussis sur la période. */
  strong: ChapterSkill[];
  /** En progrès par rapport à la période d'avant. */
  rising: ChapterSkill[];
  /** Mondes à 4 ou 5 étoiles, améliorés pendant la période, les plus récents d'abord. */
  worlds: WorldRecord[];
}

/** Ses réussites, pour l'encourager. since : premier jour de la période (null = tout). */
export function strengths(chapters: ChapterSkill[], worlds: WorldRecord[], since: string | null, count = 3): Strengths {
  return {
    strong: chapters.filter((c) => c.rate !== null && c.rate >= STRONG_RATE && c.answered >= STRONG_ANSWERED).sort((a, b) => (b.rate ?? 0) - (a.rate ?? 0)).slice(0, count),
    rising: chapters.filter((c) => c.trend !== null && c.trend >= RISING_POINTS).sort((a, b) => (b.trend ?? 0) - (a.trend ?? 0)).slice(0, count),
    worlds: [...new Set(worlds.map((w) => w.pack))].flatMap((pack) => starWorlds(worlds, pack, since))
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt))
      .slice(0, count),
  };
}

/** Les mondes réussis d'un chapitre (4 ou 5 étoiles), améliorés pendant la période, les plus récents d'abord. */
export function starWorlds(worlds: WorldRecord[], pack: string, since: string | null): WorldRecord[] {
  return worlds
    .filter((w) => w.pack === pack && w.stars >= 4 && inPeriod(w.updatedAt, since))
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
}

/** Les mondes d'un chapitre à refaire : pas terminés, ou moins de 3 étoiles. */
export function weakWorlds(worlds: WorldRecord[], pack: string): WorldRecord[] {
  return worlds.filter((w) => w.pack === pack && (!w.completed || w.stars < 3));
}

export interface ExerciseMistakes {
  exercise: string;
  /** Combien de fois l'exercice a été raté (dans les erreurs chargées). */
  count: number;
  /** La plus récente. */
  latest: MistakeEvent;
}

/** Les erreurs regroupées par exercice : les plus souvent ratés d'abord, puis les plus récents. */
export function byExercise(mistakes: MistakeEvent[]): ExerciseMistakes[] {
  const groups = new Map<string, ExerciseMistakes>();
  for (const m of mistakes) {
    const g = groups.get(m.exercise);
    if (!g) groups.set(m.exercise, { exercise: m.exercise, count: 1, latest: m });
    else {
      g.count++;
      if (m.at > g.latest.at) g.latest = m;
    }
  }
  return [...groups.values()].sort((a, b) => b.count - a.count || (b.latest.at > a.latest.at ? 1 : -1));
}

/** « 72 % » ; « — » sans mesure. */
export function percent(rate: number | null): string {
  return rate === null ? "—" : Math.round(rate * 100) + " %";
}

/** La couleur d'une réussite (GOOD_RATE, MID_RATE) ; « none » sans mesure. */
export function rateLevel(rate: number | null): "none" | "good" | "mid" | "low" {
  return rate === null ? "none" : rate >= GOOD_RATE ? "good" : rate >= MID_RATE ? "mid" : "low";
}

/** « ↗ +12 pts », « ↘ −5 pts », « → stable » (moins de TREND_POINTS d'écart) ; vide sans mesure. */
export function trendText(trend: number | null): string {
  if (trend === null) return "";
  if (trend >= TREND_POINTS) return "↗ +" + trend + " pts";
  if (trend <= -TREND_POINTS) return "↘ −" + -trend + " pts";
  return "→ stable";
}

/** Le premier jour (AAAA-MM-JJ) d'une période, en jours entiers à Paris comme le serveur : 7 jours = aujourd'hui et
    les 6 d'avant ; null pour tout l'historique. */
export function periodSince(days: Period, today = todayInParis()): string | null {
  if (days === null) return null;
  const [y, m, d] = today.split("-").map(Number);
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, (d ?? 1) - (days - 1))).toISOString().slice(0, 10);
}

/** Une date ISO tombe dans la période qui commence le jour `since` (à Paris) ; null : toujours. */
export function inPeriod(iso: string, since: string | null): boolean {
  return since === null || todayInParis(new Date(iso)) >= since;
}
