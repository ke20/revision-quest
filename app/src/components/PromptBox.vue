<script setup lang="ts">
// Une consigne pour l'IA de l'adulte, en lecture seule, avec un bouton « Copier ». Si le navigateur refuse la copie, le
// texte est sélectionné pour être copié à la main.
import { ref, useTemplateRef } from "vue";

const props = defineProps<{ id: string; label: string; text: string }>();
const box = useTemplateRef<HTMLTextAreaElement>("box");
const status = ref("");

async function copy(): Promise<void> {
  status.value = "";
  try {
    await navigator.clipboard.writeText(props.text);
    status.value = "Consigne copiée.";
  } catch {
    box.value?.focus();
    box.value?.select();
    status.value = "La copie n'a pas marché : le texte est sélectionné, copiez-le (Ctrl+C ou appui long).";
  }
}
</script>

<template>
  <div class="prompt-box">
    <label :for="id">{{ label }}</label>
    <textarea :id="id" ref="box" class="prompt-text" readonly rows="8" :value="text"></textarea>
    <p class="row-actions">
      <button type="button" class="btn small" @click="copy">Copier</button>
      <span v-if="status" class="small" role="status">{{ status }}</span>
    </p>
  </div>
</template>
