<script setup lang="ts">
// Un élève, pour l'enseignant de sa classe : les mêmes vues que la page de l'enfant pour son parent (temps de jeu,
// chapitres et étoiles, « À travailler », « Réussites », erreurs avec la réponse donnée), dans les matières de la
// classe et depuis le rattachement (étoiles déjà obtenues comprises). Ni pseudo, ni calendrier, ni appareils.
import { computed, onMounted, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type Schemas } from "../api/client";
import { useChapterStats } from "../chapter-stats";
import { playBars, timeBySubject } from "../charts";
import { subjectsPhrase } from "../classrooms";
import ChapterWorlds from "../components/ChapterWorlds.vue";
import ChildSkills from "../components/ChildSkills.vue";
import PeriodPicker from "../components/PeriodPicker.vue";
import PlayTimeChart from "../components/PlayTimeChart.vue";
import SubjectTimeChart from "../components/SubjectTimeChart.vue";
import { loadCatalog, type Catalog } from "../catalog";
import { LEVEL_LABELS } from "../levels";
import { periodQuery, periodText, usePeriod } from "../period";
import { duration, longDate, todayInParis } from "../progress";
import { sessionExpired } from "../session-expired";
import { inPeriod, periodSince } from "../skills";
import { pupilSource } from "../sources";
import { useClassrooms } from "../stores/classrooms";

const props = defineProps<{ id: string; childId: string }>();
const SINCE = "depuis le rattachement";
const progress = shallowRef<Schemas["ClassroomChildProgress"] | null>(null);
const error = ref("");
const catalog = shallowRef<Catalog>({ packs: [] });
const classrooms = useClassrooms();
const today = todayInParis();
const period = usePeriod();
const source = pupilSource(props.id, props.childId);
const { stats, error: statsError } = useChapterStats(source, period);

/** Le nom de la classe, lu dans la liste des classes (chargée si besoin). */
const classroomName = computed(() => classrooms.list.find((c) => c.id === props.id)?.name ?? "");
const since = computed(() => periodSince(period.value, today));
/** Le jour du rattachement, à Paris : rien ne compte avant pour la période (sauf les étoiles déjà obtenues). */
const joinedDay = computed(() => (progress.value ? todayInParis(new Date(progress.value.member.joinedAt)) : today));
/** Les jours joués de la période, du plus ancien au plus récent. */
const played = computed(() => [...(progress.value?.playTime ?? [])].filter((d) => since.value === null || d.day >= since.value).sort((a, b) => (a.day < b.day ? -1 : 1)));
const bars = computed(() => playBars(played.value, period.value, today));
const totalSeconds = computed(() => played.value.reduce((s, d) => s + d.seconds, 0));
/** Les mondes améliorés pendant la période ; sur toute la période, tous (étoiles déjà obtenues comprises). */
const improved = computed(() => (progress.value?.worlds ?? []).filter((w) => inPeriod(w.updatedAt, since.value)));
/** Mondes terminés pour la première fois pendant la période, et jamais avant le rattachement. */
const completed = computed(() => (progress.value?.worlds ?? []).filter((w) => w.completed && w.firstCompletedAt && inPeriod(w.firstCompletedAt, since.value) && inPeriod(w.firstCompletedAt, joinedDay.value)).length);
const playedChapters = computed(() => (stats.value ?? []).filter((c) => c.seconds > 0).length);

onMounted(async () => {
  void loadCatalog().then((c) => { catalog.value = c; });
  if (!classrooms.loaded) void classrooms.load();
  const { data, response, error: raw } = await call(api.GET("/classrooms/{classroomId}/children/{childId}/progress", { params: { path: { classroomId: props.id, childId: props.childId } } }));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = e.status === 404 ? "Cet élève n'est pas (ou plus) dans cette classe." : errorMessage(e); return; }
  progress.value = data ?? null;
});
</script>

<template>
  <section v-if="error" class="card narrow">
    <p class="note warn" role="alert">{{ error }}</p>
    <RouterLink :to="{ name: 'classroom', params: { id } }" class="btn ghost">← La classe</RouterLink>
  </section>
  <p v-else-if="!progress" class="muted">Chargement…</p>
  <template v-else>
    <RouterLink :to="{ name: 'classroom', params: { id }, query: { jours: periodQuery(period) } }" class="back">← {{ classroomName || "La classe" }}</RouterLink>
    <header class="card">
      <h1>{{ progress.member.displayName }}</h1>
      <p class="muted">
        {{ LEVEL_LABELS[progress.member.level] }}<template v-if="classroomName"> · {{ classroomName }}</template> ·
        suivi depuis le {{ longDate(progress.member.joinedAt) }}
      </p>
      <p class="muted small">Vous voyez sa progression {{ subjectsPhrase(progress.subjects) }}, depuis que ses parents l'ont rattaché à la classe (étoiles déjà obtenues comprises).</p>
    </header>

    <div class="period-bar">
      <PeriodPicker v-model="period" all-label="Depuis le rattachement" />
    </div>

    <div class="stats">
      <div class="stat"><b>{{ duration(totalSeconds) }}</b><span>de jeu {{ periodText(period, SINCE) }}</span></div>
      <div class="stat"><b>{{ completed }}</b><span>monde{{ completed > 1 ? "s" : "" }} terminé{{ completed > 1 ? "s" : "" }}</span></div>
      <div class="stat"><b>{{ stats ? playedChapters : statsError ? "—" : "…" }}</b><span>chapitre{{ playedChapters > 1 ? "s" : "" }} joué{{ playedChapters > 1 ? "s" : "" }}</span></div>
    </div>

    <section class="card">
      <PlayTimeChart :bars="bars" :days="period" :since="SINCE" />
    </section>

    <section class="card"><SubjectTimeChart :subjects="timeBySubject(stats ?? [], catalog)" :caption="periodText(period, SINCE)" /></section>

    <ChapterWorlds
      :worlds="improved"
      :catalog="catalog"
      :caption="period === null ? 'Les mondes des matières de la classe, avec leur meilleur résultat (même obtenu avant le rattachement).' : 'Les mondes dont le résultat s\'est amélioré ' + periodText(period) + ', avec leur meilleur résultat.'"
      :empty="(totalSeconds > 0 ? 'Aucun résultat amélioré ' : 'Rien ') + periodText(period, SINCE) + '.'"
    />

    <ChildSkills :days="period" :stats="stats" :error="statsError" :source="source" :worlds="progress.worlds" :catalog="catalog" />
  </template>
</template>
