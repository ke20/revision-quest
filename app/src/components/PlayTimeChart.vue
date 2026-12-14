<script setup lang="ts">
// Le temps de jeu de la période en barres : une par jour (7 ou 30 jours), une par semaine (tout l'historique), avec
// une infobulle au survol, au toucher ou au clavier.
import { computed } from "vue";
import type { PlayBar } from "../charts";
import { duration } from "../progress";
import type { Period } from "../skills";

/** since : la fin de « Par semaine, … » sur toute la période (« depuis le début », « depuis le rattachement »). */
const props = withDefaults(defineProps<{ bars: PlayBar[]; days: Period; since?: string }>(), { since: "depuis le début" });
const max = computed(() => Math.max(60, ...props.bars.map((b) => b.seconds)));
/** Un repère (jj/mm) sous une barre sur deux, ou sur cinq, quand elles sont nombreuses : ils ne se touchent pas. */
const step = computed(() => (props.bars.length > 20 ? 5 : props.bars.length > 7 ? 2 : 1));
</script>

<template>
  <h2>Temps de jeu</h2>
  <p class="muted small">{{ days === null ? "Par semaine, " + since : "Par jour, les " + days + " derniers jours" }} (heure de Paris).</p>
  <ol class="bars" :style="{ gridTemplateColumns: 'repeat(' + bars.length + ', minmax(0, 1fr))' }" :aria-label="days === null ? 'Temps de jeu par semaine' : 'Temps de jeu par jour'">
    <li v-for="(b, i) in bars" :key="b.key" tabindex="0" :class="{ 'tip-start': i < 3, 'tip-end': i >= bars.length - 3 }">
      <span class="bar" :style="{ height: 'calc((100% - 1.2rem) * ' + (b.seconds / max).toFixed(3) + ')' }">
        <span class="tip" aria-hidden="true"><b>{{ b.title }}</b>{{ b.seconds ? duration(b.seconds) + " de jeu" : "Pas de jeu" }}</span>
      </span>
      <span class="bar-day" aria-hidden="true">{{ (bars.length - 1 - i) % step === 0 ? b.mark : "" }}</span>
      <span class="sr-only">{{ b.title }} : {{ duration(b.seconds) }}</span>
    </li>
  </ol>
</template>
