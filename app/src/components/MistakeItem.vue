<script setup lang="ts">
// Une erreur : l'énoncé lu dans le pack, puis la réponse donnée et l'attendue, en diff.
import { computed } from "vue";
import type { MistakeEvent } from "../api/client";
import { diff, expectedAnswer, type DiffPart } from "../answers";
import { exerciseOf, type Pack } from "../catalog";
import { dateTime } from "../progress";

const props = defineProps<{ mistake: MistakeEvent; pack: Pack | null; count?: number }>();

const view = computed((): { world: string; prompt: string; given: DiffPart[]; expected: DiffPart[] | null } => {
  const m = props.mistake;
  const ex = exerciseOf(props.pack, m.exercise);
  const base = { world: ex?.world ?? "", prompt: ex?.prompt ?? "Exercice introuvable (chapitre modifié ou cours personnel)." };
  const answer = ex?.expected ? expectedAnswer(ex.expected, m.given) : null;
  if (answer === null) return { ...base, given: [{ text: m.given, changed: false }], expected: null };
  // spot : l'enfant a touché un mot, la réponse attendue est une correction ; rien à aligner
  if (ex?.expected?.kind === "spot") return { ...base, given: [{ text: m.given, changed: true }], expected: [{ text: answer, changed: false }] };
  const d = diff(m.given, answer);
  return { ...base, given: d.a, expected: d.b };
});
</script>

<template>
  <li class="mistake">
    <p class="muted small">
      {{ dateTime(mistake.at) }}<template v-if="view.world"> · {{ view.world }}</template>
      <span v-if="count && count > 1" class="tag warn">Raté {{ count }} fois</span>
    </p>
    <p class="question">{{ view.prompt }}</p>
    <div class="answer">
      <p class="diff del">
        <span class="diff-sign" aria-hidden="true">−</span>
        <span class="diff-label">{{ count && count > 1 ? "Sa dernière réponse" : "Sa réponse" }}</span>
        <span class="diff-text given"><template v-for="(p, i) in view.given" :key="i"><del v-if="p.changed">{{ p.text }}</del><template v-else>{{ p.text }}</template></template></span>
      </p>
      <p v-if="view.expected" class="diff add">
        <span class="diff-sign" aria-hidden="true">+</span>
        <span class="diff-label">Réponse attendue</span>
        <span class="diff-text expected"><template v-for="(p, i) in view.expected" :key="i"><ins v-if="p.changed">{{ p.text }}</ins><template v-else>{{ p.text }}</template></template></span>
      </p>
    </div>
  </li>
</template>
