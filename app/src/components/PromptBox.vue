<script setup lang="ts">
// Un texte à copier pour l'IA de l'adulte (consigne, jeton, configuration), en lecture seule, avec un bouton « Copier ».
// Si le navigateur refuse la copie, le texte est sélectionné pour être copié à la main.
import { ref, useTemplateRef } from "vue";

const props = withDefaults(defineProps<{ id: string; label: string; text: string; rows?: number; copied?: string }>(), { rows: 8, copied: "Consigne copiée." });
const box = useTemplateRef<HTMLTextAreaElement>("box");
const status = ref("");

async function copy(): Promise<void> {
  status.value = "";
  try {
    await navigator.clipboard.writeText(props.text);
    status.value = props.copied;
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
    <textarea :id="id" ref="box" class="prompt-text" readonly :rows="rows" :value="text"></textarea>
    <p class="row-actions">
      <button type="button" class="btn small" @click="copy">Copier</button>
      <span v-if="status" class="small" role="status">{{ status }}</span>
    </p>
  </div>
</template>
