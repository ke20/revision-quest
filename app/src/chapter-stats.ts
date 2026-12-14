// Les chiffres par chapitre d'un enfant (ou d'un élève) sur la période de la page (GET …/chapter-stats) : la page les
// charge une fois et les passe à ses graphiques et à la liste des réussites et points à travailler. Ils se rechargent
// quand la période change.
import { ref, shallowRef, watch, type Ref, type WatchSource } from "vue";
import { apiError, errorMessage } from "./api/client";
import { sessionExpired } from "./session-expired";
import type { ChapterStat, Period } from "./skills";
import type { ProgressSource } from "./sources";

export interface ChapterStats {
  /** null pendant un chargement ou après une erreur : jamais les chiffres d'une autre période. */
  stats: Readonly<Ref<ChapterStat[] | null>>;
  /** Le message d'une erreur de chargement ("" sinon). */
  error: Readonly<Ref<string>>;
}

export function useChapterStats(source: ProgressSource, days: WatchSource<Period>): ChapterStats {
  const stats = shallowRef<ChapterStat[] | null>(null);
  const error = ref("");
  watch(days, async (period, _, onCleanup) => {
    // la période a changé pendant le chargement : cette réponse-ci est ignorée
    let stale = false;
    onCleanup(() => { stale = true; });
    stats.value = null;
    error.value = "";
    const { data, response, error: raw } = await source.chapterStats(period);
    if (stale) return;
    const e = apiError(response, raw);
    if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
    stats.value = data?.chapters ?? [];
  }, { immediate: true });
  return { stats, error };
}
