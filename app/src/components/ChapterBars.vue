<script setup lang="ts">
// La réussite de chaque chapitre en barres horizontales. À travailler : les chapitres sous GOOD_RATE (à renforcer), les
// plus faibles d'abord ; réussites : tous, les meilleurs d'abord. Un clic ouvre le chapitre dans la liste en dessous.
import { computed, ref } from "vue";
import { GOOD_RATE, percent, rateLevel, type ChapterSkill, type View } from "../skills";

const props = defineProps<{ chapters: ChapterSkill[]; view: View }>();
const emit = defineEmits<{ select: [chapter: ChapterSkill] }>();
const PAGE = 10;
const count = ref(PAGE);

const measured = computed(() => props.chapters.filter((c) => c.rate !== null && (props.view === "reussites" || c.rate < GOOD_RATE))
  .sort((a, b) => (props.view === "travailler" ? (a.rate ?? 0) - (b.rate ?? 0) : (b.rate ?? 0) - (a.rate ?? 0))));
const level = (rate: number | null): string => (props.view === "reussites" ? "good" : rateLevel(rate));
const good = percent(GOOD_RATE);
</script>

<template>
  <figure class="chart">
    <figcaption class="chart-title">
      {{ view === "travailler" ? "Chapitres à renforcer" : "Chapitres les mieux réussis" }}
      <span class="muted small">({{ view === "travailler" ? "réussite sous " + good + ", la plus faible d'abord" : "réussite, la meilleure d'abord" }})</span>
    </figcaption>
    <p v-if="!measured.length" class="muted small">{{ view === "travailler" ? "Aucun chapitre sous " + good + " de réussite sur cette période." : "Pas encore de réussite mesurée sur cette période." }}</p>
    <ol v-else class="hbars">
      <li v-for="c in measured.slice(0, count)" :key="c.pack">
        <button type="button" class="hbar" @click="emit('select', c)">
          <span class="hbar-label"><span aria-hidden="true">{{ c.chapter.icon }}</span> {{ c.chapter.title }}</span>
          <span class="hbar-track" aria-hidden="true"><span class="meter-fill" :class="level(c.rate)" :style="{ width: Math.round((c.rate ?? 0) * 100) + '%' }"></span></span>
          <b :class="'rate ' + level(c.rate)">{{ percent(c.rate) }}</b>
        </button>
      </li>
    </ol>
    <button v-if="measured.length > count" type="button" class="btn ghost small" @click="count += PAGE">Voir plus ({{ measured.length - count }})</button>
  </figure>
</template>
