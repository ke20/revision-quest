// D'où viennent les chiffres d'un suivi : un enfant pour son parent (/children/{id}/…), ou un élève pour l'enseignant
// de sa classe (/classrooms/{id}/children/{id}/…, matières de la classe et depuis le rattachement). Les vues
// « À travailler » et « Réussites » sont les mêmes ; seuls les appels et les liens changent.
import type { RouteLocationRaw } from "vue-router";
import { api, call, type Schemas } from "./api/client";
import { periodQuery } from "./period";
import type { Period, View } from "./skills";

/** Une réponse de l'API, ou une panne réseau (tout est undefined). */
export interface Fetched<T> { data?: T; response?: Response; error?: unknown }

export interface MistakesQuery { pack: string; days?: 7 | 30; before?: string }

export interface ProgressSource {
  chapterStats(days: Period): Promise<Fetched<Schemas["ChapterStats"]>>;
  mistakes(query: MistakesQuery): Promise<Fetched<Schemas["MistakePage"]>>;
  /** La page dédiée d'une vue (« À travailler », « Réussites ») sur la période. */
  report(view: View, days: Period): RouteLocationRaw;
}

const daysQuery = (days: Period): { days?: 7 | 30 } => (days === null ? {} : { days });

/** Un enfant, pour son parent. */
export function childSource(childId: string): ProgressSource {
  return {
    chapterStats: (days) => call(api.GET("/children/{childId}/chapter-stats", { params: { path: { childId }, query: daysQuery(days) } })),
    mistakes: (query) => call(api.GET("/children/{childId}/mistakes", { params: { path: { childId }, query } })),
    report: (view, days) => ({ name: view === "travailler" ? "child-work" : "child-wins", params: { id: childId }, query: { jours: periodQuery(days) } }),
  };
}

/** Un élève, pour l'enseignant de sa classe. */
export function pupilSource(classroomId: string, childId: string): ProgressSource {
  const path = { classroomId, childId };
  return {
    chapterStats: (days) => call(api.GET("/classrooms/{classroomId}/children/{childId}/chapter-stats", { params: { path, query: daysQuery(days) } })),
    mistakes: (query) => call(api.GET("/classrooms/{classroomId}/children/{childId}/mistakes", { params: { path, query } })),
    report: (view, days) => ({ name: view === "travailler" ? "pupil-work" : "pupil-wins", params: { id: classroomId, childId }, query: { jours: periodQuery(days) } }),
  };
}
