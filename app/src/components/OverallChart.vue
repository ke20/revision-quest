<script setup lang="ts">
// La moyenne générale mois par mois (calculée par le serveur) : celle du mois en points, celle depuis septembre en
// trait épais, celle de la classe depuis septembre en tirets gris. Une colonne par mois, avec son infobulle au
// survol, au toucher ou au clavier ; chaque colonne a son texte (aria-label).
import { computed, ref } from "vue";
import { useChartWidth } from "../chart-width";
import { comparedText, monthLong, num, overallChart, type MonthAverage } from "../grades";

const props = defineProps<{ overall: MonthAverage[]; year: number; pseudo: string }>();

const { box, width } = useChartWidth();
const chart = computed(() => overallChart(props.overall, props.year, width.value));
const hasClass = computed(() => props.overall.some((m) => m.runningClassAverage !== null));
const shown = ref<number | null>(null);

const value = (v: number | null): string => (v === null ? "—" : num(v));
/** Les lignes de l'infobulle et du texte d'un mois. */
function lines(m: MonthAverage): string[] {
  const out = [m.average === null ? "Pas de note ce mois-ci" : "Ce mois : " + num(m.average) + classPart(m.average, m.comparableAverage, m.classAverage)];
  if (m.runningAverage !== null) out.push("Depuis sept. : " + num(m.runningAverage) + classPart(m.runningAverage, m.runningComparableAverage, m.runningClassAverage));
  return out;
}
/** « (classe 10) », ou « (classe 10, Maëlle 8 sur les mêmes devoirs) » quand la moyenne comparée à la classe diffère. */
function classPart(average: number | null, comparable: number | null, cls: number | null): string {
  if (cls === null) return "";
  const same = comparedText(average, comparable, props.pseudo);
  return " (classe " + num(cls) + (same ? ", " + same : "") + ")";
}
const tip = computed(() => {
  const b = shown.value === null ? undefined : chart.value.bands[shown.value];
  if (!b?.data) return null;
  const top = Math.min(...[b.data.average, b.data.runningAverage].flatMap((v) => (v === null ? [] : [chart.value.plot.bottom - (v / 20) * (chart.value.plot.bottom - chart.value.plot.top)])));
  return { x: b.x, y: Number.isFinite(top) ? top : chart.value.plot.top, title: monthLong(b.month), lines: lines(b.data), side: b.x < chart.value.width / 3 ? "start" : b.x > (chart.value.width * 2) / 3 ? "end" : "mid" };
});
</script>

<template>
  <figure class="chart grade-chart">
    <div ref="box" class="grade-plot">
      <svg :viewBox="'0 0 ' + chart.width + ' ' + chart.height" :width="chart.width" :height="chart.height" role="group" :aria-label="'Moyenne générale de ' + pseudo + ', mois par mois, sur 20'" @mouseleave="shown = null">
        <g aria-hidden="true">
          <line v-for="t in chart.yTicks" :key="'y' + t.label" class="gc-grid" :x1="chart.plot.left" :x2="chart.plot.right" :y1="t.y" :y2="t.y" />
          <text v-for="t in chart.yTicks" :key="'yl' + t.label" class="gc-axis" :x="chart.plot.left - 6" :y="t.y + 4" text-anchor="end">{{ t.label }}</text>
          <text v-for="b in chart.bands" :key="'m' + b.month" class="gc-axis" :x="b.x" :y="chart.height - 6" text-anchor="middle">{{ b.label }}</text>
          <path v-if="chart.runningClassLine" class="gc-class-line" :d="chart.runningClassLine" />
          <path v-if="chart.monthLine" class="oc-month-line" :d="chart.monthLine" />
          <path v-if="chart.runningLine" class="oc-running-line" :d="chart.runningLine" />
          <circle v-for="p in chart.points" :key="'p' + p.month" class="oc-month-dot" :class="{ on: chart.bands[shown ?? -1]?.month === p.month }" :cx="p.x" :cy="p.y" r="4.5" />
        </g>
        <template v-for="(b, i) in chart.bands" :key="b.month">
          <rect v-if="b.data" class="oc-band" :class="{ on: shown === i }" :x="b.x1" :y="chart.plot.top" :width="b.x2 - b.x1" :height="chart.plot.bottom - chart.plot.top" tabindex="0" role="img" :aria-label="monthLong(b.month) + ' : ' + lines(b.data).join(', ')" @mouseenter="shown = i" @focus="shown = i" @blur="shown = null" @touchstart.passive="shown = i" />
        </template>
      </svg>
      <div v-if="tip" class="gc-tip" :class="'tip-' + tip.side" :style="{ left: tip.x + 'px', top: tip.y + 'px' }" aria-hidden="true">
        <b>{{ tip.title }}</b>
        <span v-for="l in tip.lines" :key="l">{{ l }}</span>
      </div>
    </div>
    <ul class="legend">
      <li><span class="oc-key-running" aria-hidden="true"></span>{{ pseudo }}, depuis septembre</li>
      <li><span class="oc-key-month" aria-hidden="true"></span>{{ pseudo }}, chaque mois</li>
      <li v-if="hasClass"><span class="gc-key-class" aria-hidden="true"></span>La classe, depuis septembre</li>
    </ul>
    <p class="sr-only">{{ overall.map((m) => monthLong(m.month) + " : " + value(m.average)).join(" ; ") }}</p>
  </figure>
</template>
