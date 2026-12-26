<script setup lang="ts">
// Un chapitre collé (réponse d'une IA, JSON, fichier .js au format strict) ou choisi dans un fichier .json ou .js, choisi
// ou déposé : lu et vérifié par les règles des packs du jeu. Les erreurs bloquent ; les conseils s'affichent seulement.
import { onMounted, ref, shallowRef } from "vue";
import { analyze, GAME_CODE_REFUSED, MAX_TEXT_CHARS, type ChapterAnalysis } from "../chapter-import";
import { loadPackRules, type PackRulesLib } from "../pack-rules";

defineProps<{ id: string }>();
const emit = defineEmits<{ analyzed: [result: ChapterAnalysis | null] }>();

const rules = shallowRef<PackRulesLib | null>(null);
const rulesError = ref("");
const text = ref("");
const fileName = ref("");
const result = shallowRef<ChapterAnalysis | null>(null);
const dragging = ref(false);

onMounted(async () => {
  rules.value = await loadPackRules();
  if (!rules.value) rulesError.value = "Les règles des chapitres n'ont pas pu être chargées. Rechargez la page.";
});

function check(): void {
  if (!rules.value) return;
  result.value = analyze(text.value, rules.value);
  emit("analyzed", result.value);
}

function edited(): void {
  if (!result.value) return;
  result.value = null;
  emit("analyzed", null);
}

/** Un fichier choisi ou déposé : .json ou .js, lu comme du texte. */
async function read(file: File | undefined): Promise<void> {
  if (!file) return;
  fileName.value = file.name;
  const refuse = (message: string): void => {
    result.value = { content: null, path: null, version: null, errors: [message], warnings: [], level: null, subject: null, addedIds: 0, addedFormat: false, worlds: 0, exercises: 0 };
    emit("analyzed", result.value);
  };
  if (/\.cours$/i.test(file.name)) return refuse(GAME_CODE_REFUSED);
  if (!/\.(json|js)$/i.test(file.name)) return refuse("Choisissez un fichier .json ou .js.");
  // un caractère prend au plus 4 octets en UTF-8
  if (file.size > MAX_TEXT_CHARS * 4) return refuse("Ce fichier est trop gros pour être un chapitre.");
  text.value = await file.text();
  check();
}

function picked(event: Event): void {
  const input = event.target as HTMLInputElement;
  void read(input.files?.[0]);
  input.value = "";
}

function dropped(event: DragEvent): void {
  dragging.value = false;
  void read(event.dataTransfer?.files[0]);
}
</script>

<template>
  <div class="chapter-input" :class="{ dragging }" @dragover.prevent="dragging = true" @dragleave="dragging = false" @drop.prevent="dropped">
    <p v-if="rulesError" class="note warn" role="alert">{{ rulesError }}</p>
    <label :for="id + '-text'">Texte du chapitre</label>
    <textarea :id="id + '-text'" v-model="text" class="chapter-text" rows="8" spellcheck="false" autocomplete="off" :aria-describedby="id + '-help'" @input="edited"></textarea>
    <p :id="id + '-help'" class="muted small">Collez la réponse de l'IA, ou déposez ici un fichier .json ou .js.</p>
    <p class="row-actions">
      <button type="button" class="btn small" :disabled="!rules || !text.trim()" @click="check">Vérifier</button>
      <input :id="id + '-file'" type="file" class="sr-only file-input" accept=".json,.js,application/json,text/javascript" @change="picked">
      <label :for="id + '-file'" class="btn ghost small file-pick">Choisir un fichier…</label>
      <span v-if="fileName" class="muted small">{{ fileName }}</span>
    </p>
    <div v-if="result?.errors.length" class="note warn" role="alert">
      <p><b>{{ result.errors.length > 1 ? result.errors.length + " erreurs empêchent l'import :" : "Une erreur empêche l'import :" }}</b></p>
      <ul class="error-list">
        <li v-for="(e, i) in result.errors" :key="i">{{ e }}</li>
      </ul>
    </div>
    <details v-if="result?.warnings.length" class="tips">
      <summary>{{ result.warnings.length > 1 ? result.warnings.length + " conseils" : "Un conseil" }} (n'empêchent pas l'import)</summary>
      <ul class="error-list small">
        <li v-for="(w, i) in result.warnings" :key="i">{{ w }}</li>
      </ul>
    </details>
  </div>
</template>
