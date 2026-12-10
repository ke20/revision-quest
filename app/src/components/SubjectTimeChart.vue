<script setup lang="ts">
// La part du temps de jeu de chaque matière sur la période : une barre empilée et sa légende.
import type { SubjectTime } from "../charts";
import { duration } from "../progress";

defineProps<{ subjects: SubjectTime[]; caption?: string }>();
</script>

<template>
  <figure class="chart">
    <figcaption class="chart-title">Temps de jeu par matière <span v-if="caption" class="muted small">({{ caption }})</span></figcaption>
    <p v-if="!subjects.length" class="muted small">Pas de temps de jeu sur cette période.</p>
    <template v-else>
      <div class="stack" aria-hidden="true">
        <span v-for="s in subjects" :key="s.id" class="stack-part" :style="{ width: (s.share * 100).toFixed(1) + '%', background: s.color }"></span>
      </div>
      <ul class="legend legend-rows">
        <li v-for="s in subjects" :key="s.id">
          <span class="swatch" :style="{ background: s.color }"></span>
          <span>{{ s.icon }} {{ s.label }}</span>
          <span class="muted small">{{ duration(s.seconds) }} · {{ Math.round(s.share * 100) }} %</span>
        </li>
      </ul>
    </template>
  </figure>
</template>
