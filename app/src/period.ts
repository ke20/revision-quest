// La période d'une page de suivi (7 jours, 30 jours ou tout), gardée dans l'adresse (?jours=7, 30 ou tout) : le
// bouton Retour et un lien enregistré la retrouvent. 30 jours par défaut.
import { computed, type WritableComputedRef } from "vue";
import { useRoute, useRouter } from "vue-router";
import type { Period } from "./skills";

export const PERIODS: { value: Period; label: string }[] = [{ value: 7, label: "7 jours" }, { value: 30, label: "30 jours" }, { value: null, label: "Tout" }];

/** La période lue dans `?jours=`. */
export function periodOf(query: unknown): Period {
  return query === "7" ? 7 : query === "tout" ? null : 30;
}

/** La valeur de `?jours=` d'une période. */
export function periodQuery(days: Period): string {
  return days === null ? "tout" : String(days);
}

/** « sur les 7 derniers jours », « depuis le début » (ou `all` : « depuis le rattachement » pour l'enseignant). */
export function periodText(days: Period, all = "depuis le début"): string {
  return days === null ? all : "sur les " + days + " derniers jours";
}

export function usePeriod(): WritableComputedRef<Period> {
  const route = useRoute();
  const router = useRouter();
  return computed<Period>({
    get: () => periodOf(route.query.jours),
    set: (value) => { void router.replace({ query: { ...route.query, jours: periodQuery(value) } }); },
  });
}
