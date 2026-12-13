// Les chiffres par chapitre d'un enfant sur la période de la page (GET /chapter-stats) : la page les charge une fois et
// les passe à ses graphiques et à la liste des réussites et points à travailler. Ils se rechargent quand la période
// change.
import { ref, shallowRef, watch, type Ref, type WatchSource } from "vue";
import { api, apiError, call, errorMessage } from "./api/client";
import { sessionExpired } from "./session-expired";
import type { ChapterStat, Period } from "./skills";

export interface ChapterStats {
  /** null pendant un chargement ou après une erreur : jamais les chiffres d'une autre période. */
  stats: Readonly<Ref<ChapterStat[] | null>>;
  /** Le message d'une erreur de chargement ("" sinon). */
  error: Readonly<Ref<string>>;
}

export function useChapterStats(childId: string, days: WatchSource<Period>): ChapterStats {
  const stats = shallowRef<ChapterStat[] | null>(null);
  const error = ref("");
  watch(days, async (period, _, onCleanup) => {
    // la période a changé pendant le chargement : cette réponse-ci est ignorée
    let stale = false;
    onCleanup(() => { stale = true; });
    stats.value = null;
    error.value = "";
    const query = period === null ? {} : { days: period };
    const { data, response, error: raw } = await call(api.GET("/children/{childId}/chapter-stats", { params: { path: { childId }, query } }));
    if (stale) return;
    const e = apiError(response, raw);
    if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
    stats.value = data?.chapters ?? [];
  }, { immediate: true });
  return { stats, error };
}
