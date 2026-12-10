<script setup lang="ts">
// La réussite de chaque matière sur la période, comparée à la période d'avant de même durée : deux barres et l'écart.
// À travailler : les plus faibles d'abord ; réussites : les meilleures d'abord.
import { computed } from "vue";
import type { SubjectTrend } from "../charts";
import { percent, type Period, type View } from "../skills";

const props = defineProps<{ trends: SubjectTrend[]; days: Period; view: View }>();

const rows = computed(() => [...props.trends].sort((a, b) => (props.view === "travailler" ? (a.now ?? 0) - (b.now ?? 0) : (b.now ?? 0) - (a.now ?? 0))));
const level = (rate: number | null): string => (props.view === "reussites" ? "good" : rate === null ? "none" : rate >= 0.8 ? "good" : rate >= 0.6 ? "mid" : "low");
function trendText(trend: number): string {
  if (trend >= 3) return "↗ +" + trend + " pts";
  if (trend <= -3) return "↘ −" + -trend + " pts";
  return "→ stable";
}
</script>

<template>
  <figure class="chart">
    <figcaption class="chart-title">
      Évolution par matière
      <span class="muted small">{{ days === null ? "(tout l'historique)" : "(les " + days + " derniers jours, comparés aux " + days + " d'avant)" }}</span>
    </figcaption>
    <p v-if="!rows.length" class="muted small">Pas encore de réussite mesurée sur cette période.</p>
    <ul v-else class="trends">
      <li v-for="t in rows" :key="t.id">
        <span class="trend-subject"><span aria-hidden="true">{{ t.icon }}</span> {{ t.label }}</span>
        <span class="trend-bars">
          <span v-if="t.before !== null" class="trend-row before">
            <span class="hbar-track" aria-hidden="true"><span class="meter-fill was" :style="{ width: Math.round(t.before * 100) + '%' }"></span></span>
            <span class="small muted">avant {{ percent(t.before) }}</span>
          </span>
          <span class="trend-row">
            <span class="hbar-track" aria-hidden="true"><span class="meter-fill" :class="level(t.now)" :style="{ width: Math.round((t.now ?? 0) * 100) + '%' }"></span></span>
            <b :class="'rate ' + level(t.now)">{{ percent(t.now) }}</b>
          </span>
        </span>
        <span v-if="t.trend !== null" class="trend small" :class="t.trend >= 3 ? 'up' : t.trend <= -3 ? 'down' : 'flat'">{{ trendText(t.trend) }}</span>
        <span v-else class="trend small muted">—</span>
      </li>
    </ul>
    <p v-if="days === null && rows.length" class="muted small">Choisissez 7 ou 30 jours pour comparer avec la période d'avant.</p>
  </figure>
</template>
