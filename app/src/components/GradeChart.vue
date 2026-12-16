<script setup lang="ts">
// Les notes d'une matière sur l'année, ramenées sur 20 : celles de l'enfant (trait plein, couleur de la matière), la
// moyenne de la classe aux devoirs qui en ont une (tirets gris), les périodes en fond. Infobulle d'une note au survol,
// au toucher ou au clavier ; la liste des notes sous le graphique en est l'équivalent en texte.
import { computed, ref } from "vue";
import { useChartWidth } from "../chart-width";
import { dayLong, gradeChart, markText, num, onTwenty, type Grade, type Periods } from "../grades";

const props = defineProps<{ grades: Grade[]; periods: Periods; year: number; color: string; pseudo: string; subject: string }>();

const { box, width } = useChartWidth();

const chart = computed(() => gradeChart(props.grades, props.periods, props.year, width.value));
const hasClass = computed(() => chart.value.classPoints.length > 0);
/** La note montrée dans l'infobulle (son rang dans les points). */
const shown = ref<number | null>(null);
const tip = computed(() => {
  const p = shown.value === null ? undefined : chart.value.points[shown.value];
  if (!p) return null;
  const g = p.grade;
  const lines = [markText(g.value, g.outOf) + (g.outOf !== 20 ? " (" + num(Math.round(onTwenty(g.value, g.outOf) * 100) / 100) + "/20)" : "") + (g.coefficient !== 1 ? ", coef. " + num(g.coefficient) : "")];
  if (g.classAverage !== null) lines.push("Classe : " + markText(g.classAverage, g.outOf));
  return { x: p.x, y: p.y, title: (g.label ?? "Devoir") + " · " + dayLong(g.date), lines, side: p.x < chart.value.width / 3 ? "start" : p.x > (chart.value.width * 2) / 3 ? "end" : "mid" };
});
const label = (g: Grade): string => (g.label ?? "Devoir") + ", " + dayLong(g.date) + " : " + markText(g.value, g.outOf) + (g.classAverage !== null ? ", classe " + markText(g.classAverage, g.outOf) : "");
</script>

<template>
  <figure class="chart grade-chart">
    <div ref="box" class="grade-plot">
      <svg :viewBox="'0 0 ' + chart.width + ' ' + chart.height" :width="chart.width" :height="chart.height" role="group" :aria-label="'Notes de ' + subject + ' sur l\'année, sur 20'" @mouseleave="shown = null">
        <g aria-hidden="true">
          <rect v-for="(p, i) in chart.periods" :key="'p' + i" class="gc-period" :class="{ odd: i % 2 === 1 }" :x="p.x1" :y="chart.plot.top" :width="Math.max(0, p.x2 - p.x1)" :height="chart.plot.bottom - chart.plot.top" />
          <text v-for="(p, i) in chart.periods" :key="'pl' + i" class="gc-period-label" :x="(p.x1 + p.x2) / 2" :y="chart.plot.top - 7" text-anchor="middle">{{ p.label }}</text>
          <line v-for="t in chart.yTicks" :key="'y' + t.label" class="gc-grid" :x1="chart.plot.left" :x2="chart.plot.right" :y1="t.y" :y2="t.y" />
          <text v-for="t in chart.yTicks" :key="'yl' + t.label" class="gc-axis" :x="chart.plot.left - 6" :y="t.y + 4" text-anchor="end">{{ t.label }}</text>
          <text v-for="m in chart.months" :key="'m' + m.x" class="gc-axis" :x="m.x" :y="chart.height - 6" text-anchor="start">{{ m.label }}</text>
          <path v-if="chart.classPoints.length > 1" class="gc-class-line" :d="chart.classLine" />
          <rect v-for="(p, i) in chart.classPoints" :key="'c' + i" class="gc-class-mark" :x="p.x - 3.5" :y="p.y - 3.5" width="7" height="7" />
          <path v-if="chart.points.length > 1" class="gc-line" :d="chart.line" :style="{ stroke: color }" />
        </g>
        <g v-for="(p, i) in chart.points" :key="p.grade.id" class="gc-point" tabindex="0" role="img" :aria-label="label(p.grade)" @mouseenter="shown = i" @focus="shown = i" @blur="shown = null" @touchstart.passive="shown = i">
          <circle class="gc-hit" :cx="p.x" :cy="p.y" r="12" />
          <circle class="gc-dot" :class="{ on: shown === i }" :cx="p.x" :cy="p.y" :r="shown === i ? 6 : 4.5" :style="{ fill: color }" />
        </g>
      </svg>
      <div v-if="tip" class="gc-tip" :class="'tip-' + tip.side" :style="{ left: tip.x + 'px', top: tip.y + 'px' }" aria-hidden="true">
        <b>{{ tip.title }}</b>
        <span v-for="l in tip.lines" :key="l">{{ l }}</span>
      </div>
    </div>
    <ul class="legend">
      <li><span class="gc-key-dot" :style="{ background: color }" aria-hidden="true"></span>{{ pseudo }}</li>
      <li v-if="hasClass"><span class="gc-key-class" aria-hidden="true"></span>Moyenne de la classe</li>
    </ul>
  </figure>
</template>
