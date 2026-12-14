<script setup lang="ts">
// Les pages dédiées « À travailler » et « Réussites » d'un enfant (parent) ou d'un élève (enseignant, classroomId) :
// deux graphiques, puis toutes les lignes de la vue, par pages, avec un filtre par matière. La période est dans
// l'adresse (?jours=7, 30 ou tout).
import { computed, onMounted, ref, shallowRef, useTemplateRef } from "vue";
import type { RouteLocationRaw } from "vue-router";
import { api, apiError, call, errorMessage, type WorldRecord } from "../api/client";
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
import { childSource, pupilSource } from "../sources";

/** id : l'enfant ; classroomId : sa classe, quand c'est l'enseignant qui regarde (matières de la classe, depuis le
    rattachement). */
const props = defineProps<{ id: string; view: View; classroomId?: string }>();
/** Ce que la page montre de l'enfant : son nom (pseudo et avatar pour le parent, nom vu par l'enseignant) et ses
    mondes. */
const subject = shallowRef<{ name: string; avatar: string; worlds: WorldRecord[] } | null>(null);
const catalog = shallowRef<Catalog>({ packs: [] });
const error = ref("");
const skills = useTemplateRef<{ reveal: (c: ChapterSkill) => Promise<void> }>("skills");

const teacher = props.classroomId !== undefined;
const source = props.classroomId === undefined ? childSource(props.id) : pupilSource(props.classroomId, props.id);
const days = usePeriod();
/** Les chiffres par chapitre de la période (null pendant un chargement ou après une erreur), pour les graphiques et la
    liste ; gardés quand on passe d'une vue à l'autre. */
const { stats, error: statsError } = useChapterStats(source, days);
const chapters = computed(() => chapterSkills(stats.value ?? [], catalog.value));
const trends = computed(() => subjectTrends(stats.value ?? [], catalog.value));
const title = computed(() => (props.view === "travailler" ? "À travailler" : "Ses réussites"));
/** La page d'où l'on vient : l'enfant, ou l'élève. */
const back = computed((): RouteLocationRaw => (props.classroomId === undefined
  ? { name: "child", params: { id: props.id }, query: { jours: periodQuery(days.value) } }
  : { name: "pupil", params: { id: props.classroomId, childId: props.id }, query: { jours: periodQuery(days.value) } }));
const home = computed((): RouteLocationRaw => (props.classroomId === undefined ? "/" : { name: "classroom", params: { id: props.classroomId } }));

onMounted(async () => {
  void loadCatalog().then((c) => { catalog.value = c; });
  if (props.classroomId === undefined) {
    const p = await call(api.GET("/children/{childId}/progress", { params: { path: { childId: props.id } } }));
    const e = apiError(p.response, p.error);
    if (e) { if (!sessionExpired(e)) error.value = e.status === 404 ? "Ce profil n'existe pas, ou vous n'en êtes pas le parent." : errorMessage(e); return; }
    if (p.data) subject.value = { name: p.data.child.pseudo, avatar: p.data.child.avatar, worlds: p.data.worlds };
    return;
  }
  const p = await call(api.GET("/classrooms/{classroomId}/children/{childId}/progress", { params: { path: { classroomId: props.classroomId, childId: props.id } } }));
  const e = apiError(p.response, p.error);
  if (e) { if (!sessionExpired(e)) error.value = e.status === 404 ? "Cet élève n'est pas (ou plus) dans cette classe." : errorMessage(e); return; }
  if (p.data) subject.value = { name: p.data.member.displayName, avatar: "", worlds: p.data.worlds };
});
</script>

<template>
  <section v-if="error" class="card narrow">
    <p class="note warn" role="alert">{{ error }}</p>
    <RouterLink :to="home" class="btn ghost">{{ teacher ? "← La classe" : "← Mes enfants" }}</RouterLink>
  </section>
  <p v-else-if="!subject" class="muted">Chargement…</p>
  <template v-else>
    <RouterLink :to="back" class="back">← {{ subject.name }}</RouterLink>
    <header class="head-row">
      <h1><span aria-hidden="true">{{ view === "travailler" ? "🎯" : "🌟" }}</span> {{ title }} <small class="muted">· {{ subject.avatar ? subject.avatar + " " : "" }}{{ subject.name }}</small></h1>
      <RouterLink :to="source.report(view === 'travailler' ? 'reussites' : 'travailler', days)" class="btn ghost small">
        {{ view === "travailler" ? "🌟 Voir ses réussites" : "🎯 Voir ce qui est à travailler" }}
      </RouterLink>
    </header>
    <p v-if="teacher" class="muted small">Dans les matières de la classe, depuis son rattachement.</p>
    <div class="period-bar">
      <PeriodPicker v-model="days" :all-label="teacher ? 'Depuis le rattachement' : undefined" />
    </div>

    <!-- les graphiques attendent les chiffres de la période : jamais ceux d'une autre -->
    <div v-if="stats" class="charts">
      <section class="card wide"><SubjectTrendChart :trends="trends" :days="days" :view="view" :all="teacher ? 'depuis le rattachement' : undefined" /></section>
      <section class="card wide"><ChapterBars :chapters="chapters" :view="view" @select="(c) => skills?.reveal(c)" /></section>
    </div>

    <ChildSkills ref="skills" :key="view" :days="days" :stats="stats" :error="statsError" :source="source" :worlds="subject.worlds" :catalog="catalog" :fixed-view="view" full />
  </template>
</template>
