<script setup lang="ts">
// Les pages dédiées « À travailler » et « Réussites » d'un enfant : deux graphiques, puis toutes les lignes de la vue,
// par pages, avec un filtre par matière. La période est dans l'adresse (?jours=7, 30 ou tout).
import { computed, onMounted, ref, shallowRef, useTemplateRef } from "vue";
import { useRoute } from "vue-router";
import { api, apiError, call, errorMessage, type ChildProgress } from "../api/client";
import { useChapterStats } from "../chapter-stats";
import { subjectTrends } from "../charts";
import ChapterBars from "../components/ChapterBars.vue";
import ChildSkills from "../components/ChildSkills.vue";
import PeriodPicker from "../components/PeriodPicker.vue";
import SubjectTrendChart from "../components/SubjectTrendChart.vue";
import { loadCatalog, type Catalog } from "../catalog";
import { sessionExpired } from "../session-expired";
import { periodQuery, usePeriod } from "../period";
import { chapterSkills, type ChapterSkill, type View } from "../skills";

const props = defineProps<{ id: string; view: View }>();
const route = useRoute();
const progress = shallowRef<ChildProgress | null>(null);
const catalog = shallowRef<Catalog>({ packs: [] });
const error = ref("");
const skills = useTemplateRef<{ reveal: (c: ChapterSkill) => Promise<void> }>("skills");

const days = usePeriod();
/** Les chiffres par chapitre de la période (null pendant un chargement ou après une erreur), pour les graphiques et la
    liste ; gardés quand on passe d'une vue à l'autre. */
const { stats, error: statsError } = useChapterStats(props.id, days);
const chapters = computed(() => chapterSkills(stats.value ?? [], catalog.value));
const trends = computed(() => subjectTrends(stats.value ?? [], catalog.value));
const title = computed(() => (props.view === "travailler" ? "À travailler" : "Ses réussites"));

onMounted(async () => {
  void loadCatalog().then((c) => { catalog.value = c; });
  const p = await call(api.GET("/children/{childId}/progress", { params: { path: { childId: props.id } } }));
  const e = apiError(p.response, p.error);
  if (e) { if (!sessionExpired(e)) error.value = e.status === 404 ? "Ce profil n'existe pas, ou vous n'en êtes pas le parent." : errorMessage(e); return; }
  progress.value = p.data ?? null;
});
</script>

<template>
  <section v-if="error" class="card narrow">
    <p class="note warn" role="alert">{{ error }}</p>
    <RouterLink to="/" class="btn ghost">← Mes enfants</RouterLink>
  </section>
  <p v-else-if="!progress" class="muted">Chargement…</p>
  <template v-else>
    <RouterLink :to="{ name: 'child', params: { id }, query: { jours: periodQuery(days) } }" class="back">← {{ progress.child.pseudo }}</RouterLink>
    <header class="head-row">
      <h1><span aria-hidden="true">{{ view === "travailler" ? "🎯" : "🌟" }}</span> {{ title }} <small class="muted">· {{ progress.child.avatar }} {{ progress.child.pseudo }}</small></h1>
      <RouterLink :to="{ name: view === 'travailler' ? 'child-wins' : 'child-work', params: { id }, query: route.query }" class="btn ghost small">
        {{ view === "travailler" ? "🌟 Voir ses réussites" : "🎯 Voir ce qui est à travailler" }}
      </RouterLink>
    </header>
    <div class="period-bar">
      <PeriodPicker v-model="days" />
    </div>

    <!-- les graphiques attendent les chiffres de la période : jamais ceux d'une autre -->
    <div v-if="stats" class="charts">
      <section class="card wide"><SubjectTrendChart :trends="trends" :days="days" :view="view" /></section>
      <section class="card wide"><ChapterBars :chapters="chapters" :view="view" @select="(c) => skills?.reveal(c)" /></section>
    </div>

    <ChildSkills ref="skills" :key="view" :days="days" :stats="stats" :error="statsError" :child-id="id" :worlds="progress.worlds" :catalog="catalog" :fixed-view="view" full />
  </template>
</template>
