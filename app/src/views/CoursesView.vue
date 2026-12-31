<script setup lang="ts">
// « Mes chapitres » : les chapitres que l'adulte voit (les siens, ceux qu'un autre parent donne à ses enfants, et, pour
// un parent, ceux qu'un enseignant donne à son enfant, en lecture seule), du plus récemment modifié au plus ancien.
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { api, apiError, call, errorMessage, type Course } from "../api/client";
import { SUBJECT_LABELS } from "../classrooms";
import { MAX_COURSES, recipientsText } from "../courses";
import { LEVEL_LABELS } from "../levels";
import { longDate } from "../progress";
import { sessionExpired } from "../session-expired";
import { useSession } from "../stores/session";

const route = useRoute();
const teacher = computed(() => useSession().adult?.role === "teacher");
const courses = ref<Course[] | null>(null);
const error = ref("");
const DONE: Record<string, string> = {
  supprime: "Chapitre supprimé.",
  retire: "Destinataires enregistrés : ce chapitre ne vous est plus donné.",
};
const done = computed(() => {
  const fait = route.query.fait;
  // plusieurs chapitres importés en une fois : leur nombre dans `nombre`
  if (fait === "importes") return Number(route.query.nombre) > 1 ? `${Number(route.query.nombre)} chapitres importés.` : "Chapitre importé.";
  return typeof fait === "string" ? DONE[fait] ?? "" : "";
});

onMounted(async () => {
  const { data, response, error: raw } = await call(api.GET("/courses"));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  courses.value = data ?? [];
});
</script>

<template>
  <section>
    <div class="head-row">
      <h1>Mes chapitres</h1>
      <RouterLink :to="{ name: 'course-import' }" class="btn">＋ Importer un chapitre</RouterLink>
    </div>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>
    <p class="note info">
      Faites écrire un chapitre par l'IA de votre choix à partir d'un cours, importez-le ici, puis donnez-le
      {{ teacher ? "à vos classes ou à des élèves" : "à vos enfants" }}. {{ MAX_COURSES }} chapitres au plus par compte.
    </p>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!courses" class="muted">Chargement…</p>
    <div v-else-if="!courses.length" class="card empty">
      <p>Pas encore de chapitre.</p>
      <RouterLink :to="{ name: 'course-import' }" class="btn">Importer un chapitre</RouterLink>
    </div>
    <ul v-else class="children courses">
      <li v-for="c in courses" :key="c.id">
        <RouterLink :to="{ name: 'course', params: { id: c.id } }" class="child-card">
          <span class="avatar" aria-hidden="true">{{ c.icon }}</span>
          <span class="child-main">
            <b>{{ c.title }}</b>
            <small>{{ LEVEL_LABELS[c.level] }} · {{ SUBJECT_LABELS[c.subject] }} · pour {{ recipientsText(c) }}</small>
            <small>Modifié le {{ longDate(c.updatedAt) }}</small>
            <span v-if="!c.editable" class="tag">Donné par l'enseignant</span>
          </span>
          <span class="chev" aria-hidden="true">›</span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
