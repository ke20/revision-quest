<script setup lang="ts">
// Le choix de la période d'une page : 7 jours, 30 jours ou tout (allLabel : « Depuis le rattachement » pour
// l'enseignant).
import { PERIODS } from "../period";
import type { Period } from "../skills";

defineProps<{ allLabel?: string }>();
const days = defineModel<Period>({ required: true });
</script>

<template>
  <div class="seg period" role="group" aria-label="Période">
    <button v-for="p in PERIODS" :key="String(p.value)" type="button" class="seg-btn" :aria-pressed="days === p.value" @click="days = p.value">{{ p.value === null && allLabel ? allLabel : p.label }}</button>
  </div>
</template>
