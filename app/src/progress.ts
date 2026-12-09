// Le suivi d'un enfant mis en forme pour l'adulte : chapitres et mondes, temps de jeu, dates. Sans Vue ni réseau :
// testé par Vitest.
import type { WorldRecord } from "./api/client";

export interface ChapterProgress {
  path: string;
  worlds: WorldRecord[];
  completed: number;
  stars: number;
  /** Dernière amélioration dans ce chapitre (ISO 8601). */
  updatedAt: string;
}

/** Les mondes regroupés par chapitre, du chapitre amélioré le plus récemment au plus ancien ; mondes dans l'ordre
    de leur id (1, 2, … 10, boss). */
export function byChapter(worlds: WorldRecord[]): ChapterProgress[] {
  const map = new Map<string, ChapterProgress>();
  for (const w of worlds) {
    const c = map.get(w.pack) ?? { path: w.pack, worlds: [], completed: 0, stars: 0, updatedAt: w.updatedAt };
    c.worlds.push(w);
    if (w.completed) c.completed++;
    c.stars += w.stars;
    if (w.updatedAt > c.updatedAt) c.updatedAt = w.updatedAt;
    map.set(w.pack, c);
  }
  const order = new Intl.Collator("fr", { numeric: true });
  return [...map.values()]
    .map((c) => ({ ...c, worlds: [...c.worlds].sort((a, b) => order.compare(a.world, b.world)) }))
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0));
}

export interface Day { day: string; seconds: number }

/** Les `count` derniers jours jusqu'à `today` (AAAA-MM-JJ), du plus ancien au plus récent, à 0 s'ils n'ont pas été joués. */
export function lastDays(playTime: Day[], today: string, count: number): Day[] {
  const seconds = new Map(playTime.map((d) => [d.day, d.seconds]));
  const [y, m, d] = today.split("-").map(Number);
  const out: Day[] = [];
  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, (d ?? 1) - i));
    const day = date.toISOString().slice(0, 10);
    out.push({ day, seconds: seconds.get(day) ?? 0 });
  }
  return out;
}

/** Aujourd'hui à Paris (AAAA-MM-JJ), comme les jours du serveur. */
export function todayInParis(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** 3725 → « 1 h 02 » ; 125 → « 2 min » ; 20 → « moins d'une minute ». */
export function duration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  if (minutes < 1) return seconds > 0 ? "moins d'une minute" : "0 min";
  if (minutes < 60) return minutes + " min";
  return Math.floor(minutes / 60) + " h " + String(minutes % 60).padStart(2, "0");
}

/** Une date ISO en français, à Paris : « mar. 9 déc., 10:05 ». */
export function dateTime(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
}

/** « 2026-12-09 » → « mar. 9 » (jour du graphique de temps de jeu). */
export function shortDay(day: string): string {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: "UTC", weekday: "short", day: "numeric" }).format(new Date(day + "T00:00:00Z"));
}

/** Étoiles d'un monde sur 5 : « ★★★☆☆ ». */
export function stars(n: number): string {
  const s = Math.max(0, Math.min(5, Math.round(n)));
  return "★".repeat(s) + "☆".repeat(5 - s);
}
