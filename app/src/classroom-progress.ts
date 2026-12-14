// Le suivi d'une classe pour son enseignant (GET /classrooms/{id}/progress) mis en forme : une ligne par élève et une
// par chapitre de la classe. Le serveur ne rend que des nombres ; la réussite et les chapitres à renforcer se calculent
// ici, avec les mêmes seuils que le suivi du parent (src/skills.ts). Sans Vue ni réseau : testé par Vitest.
import type { Schemas } from "./api/client";
import { chapterOf, type Catalog, type Chapter } from "./catalog";
import { compare, GOOD_RATE, MIN_ANSWERED, subjectOf } from "./skills";

export type ClassroomProgress = Schemas["ClassroomProgress"];
export type MissedExercise = Schemas["MissedExercise"];

/** Réussite du premier coup (0 à 1), null si trop peu de réponses comptées (comme le parent). */
const rateOf = (correct: number, answered: number): number | null => (answered >= MIN_ANSWERED ? correct / answered : null);

export interface PupilRow {
  childId: string;
  displayName: string;
  level: Schemas["Level"];
  joinedAt: string;
  /** Dernier jour joué dans les matières de la classe (AAAA-MM-JJ), quelle que soit la période ; null : jamais. */
  lastPlayedOn: string | null;
  /** Sur la période. */
  seconds: number;
  answered: number;
  correct: number;
  mistakes: number;
  rate: number | null;
  /** Chapitres mesurés dont la réussite est sous GOOD_RATE (« à renforcer », comme le graphique du parent). */
  toReinforce: number;
}

/** Une ligne par élève, dans l'ordre du serveur (par nom). */
export function pupilRows(progress: ClassroomProgress): PupilRow[] {
  return progress.children.map((c) => {
    const stats = progress.chapters.filter((s) => s.childId === c.childId);
    const answered = stats.reduce((n, s) => n + s.answered, 0);
    const correct = stats.reduce((n, s) => n + s.correct, 0);
    return {
      childId: c.childId,
      displayName: c.displayName,
      level: c.level,
      joinedAt: c.joinedAt,
      lastPlayedOn: c.lastPlayedOn,
      seconds: stats.reduce((n, s) => n + s.seconds, 0),
      answered,
      correct,
      mistakes: stats.reduce((n, s) => n + s.mistakes, 0),
      rate: rateOf(correct, answered),
      toReinforce: stats.filter((s) => { const r = rateOf(s.correct, s.answered); return r !== null && r < GOOD_RATE; }).length,
    };
  });
}

export interface ClassChapter {
  pack: string;
  chapter: Chapter;
  subject: string;
  /** Élèves qui l'ont joué ou raté pendant la période. */
  children: number;
  answered: number;
  correct: number;
  /** Réussite moyenne : toutes les réponses des élèves comptées ensemble, puis le seuil. */
  rate: number | null;
  mistakes: number;
  seconds: number;
  /** Les exercices les plus ratés par la classe (au plus 5, dans l'ordre du serveur). */
  missed: MissedExercise[];
}

/** Une ligne par chapitre, les plus difficiles d'abord (réussite la plus faible, puis le plus d'erreurs), comme
    « À travailler ». */
export function classChapters(progress: ClassroomProgress, catalog: Catalog): ClassChapter[] {
  const byPack = new Map<string, ClassChapter>();
  for (const s of progress.chapters) {
    const c = byPack.get(s.pack) ?? { pack: s.pack, chapter: chapterOf(catalog, s.pack), subject: subjectOf(s.pack), children: 0, answered: 0, correct: 0, rate: null, mistakes: 0, seconds: 0, missed: [] };
    c.children++;
    c.answered += s.answered;
    c.correct += s.correct;
    c.mistakes += s.mistakes;
    c.seconds += s.seconds;
    byPack.set(s.pack, c);
  }
  for (const m of progress.missedExercises) byPack.get(m.pack)?.missed.push(m);
  return [...byPack.values()].map((c) => ({ ...c, rate: rateOf(c.correct, c.answered) })).sort(compare("travailler"));
}

/** « aujourd'hui », « hier », « il y a 3 jours », « pas encore joué » (jours à Paris, AAAA-MM-JJ). */
export function lastPlayedText(day: string | null, today: string): string {
  if (day === null) return "pas encore joué";
  const days = Math.round((Date.parse(today + "T00:00:00Z") - Date.parse(day + "T00:00:00Z")) / 86400000);
  if (days <= 0) return "aujourd'hui";
  if (days === 1) return "hier";
  return "il y a " + days + " jours";
}
