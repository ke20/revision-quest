<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type ChildProgress, type MistakeEvent } from "../api/client";
import ChildAccess from "../components/ChildAccess.vue";
import { chapterOf, exerciseOf, inPackOrder, loadCatalog, loadPack, worldTitle, type Catalog, type Pack } from "../catalog";
import { LEVEL_LABELS } from "../levels";
import { byChapter, dateTime, duration, lastDays, shortDay, stars, todayInParis } from "../progress";
import { sessionExpired } from "../session-expired";

const props = defineProps<{ id: string }>();
const progress = shallowRef<ChildProgress | null>(null);
const mistakes = ref<MistakeEvent[]>([]);
const moreMistakes = ref(false);
const loadingMore = ref(false);
const error = ref("");
const catalog = shallowRef<Catalog>({ packs: [] });
/** Les packs déjà lus (énoncés des erreurs, titres des mondes), par chemin. */
const packs = ref<Record<string, Pack | null>>({});

const chapters = computed(() => byChapter(progress.value?.worlds ?? []));
const days = computed(() => lastDays(progress.value?.playTime ?? [], todayInParis(), 14));
const maxSeconds = computed(() => Math.max(60, ...days.value.map((d) => d.seconds)));
const weekSeconds = computed(() => days.value.slice(-7).reduce((s, d) => s + d.seconds, 0));
const completed = computed(() => chapters.value.reduce((s, c) => s + c.completed, 0));

async function fetchProgress(before?: string): Promise<ChildProgress | null> {
  const { data, response, error: raw } = await call(api.GET("/children/{childId}/progress", {
    params: { path: { childId: props.id }, query: before ? { before } : {} },
  }));
  const e = apiError(response, raw);
  if (!e && data) return data;
  if (e && !sessionExpired(e)) error.value = e.status === 404 ? "Ce profil n'existe pas, ou vous n'en êtes pas le parent." : errorMessage(e);
  return null;
}

function readPacks(paths: string[]): void {
  for (const path of new Set(paths)) {
    if (path in packs.value) continue;
    packs.value[path] = null;
    void loadPack(path).then((pack) => { packs.value = { ...packs.value, [path]: pack }; });
  }
}

onMounted(async () => {
  void loadCatalog().then((c) => { catalog.value = c; });
  const p = await fetchProgress();
  if (!p) return;
  progress.value = p;
  mistakes.value = p.mistakes;
  moreMistakes.value = p.mistakes.length > 0;
  readPacks([...p.mistakes.map((m) => m.pack), ...p.worlds.map((w) => w.pack)]);
});

async function showMore(): Promise<void> {
  const last = mistakes.value[mistakes.value.length - 1];
  if (!last || loadingMore.value) return;
  loadingMore.value = true;
  const p = await fetchProgress(last.at);
  loadingMore.value = false;
  if (!p) return;
  const seen = new Set(mistakes.value.map((m) => m.id));
  mistakes.value = [...mistakes.value, ...p.mistakes.filter((m) => !seen.has(m.id))];
  moreMistakes.value = p.mistakes.length > 0;
  readPacks(p.mistakes.map((m) => m.pack));
}
</script>

<template>
  <section v-if="error" class="card narrow">
    <p class="note warn" role="alert">{{ error }}</p>
    <RouterLink to="/" class="btn ghost">← Mes enfants</RouterLink>
  </section>
  <p v-else-if="!progress" class="muted">Chargement…</p>
  <template v-else>
    <RouterLink to="/" class="back">← Mes enfants</RouterLink>
    <header class="child-head card">
      <span class="avatar big" aria-hidden="true">{{ progress.child.avatar }}</span>
      <div class="child-main">
        <h1>{{ progress.child.pseudo }}</h1>
        <p class="muted">{{ LEVEL_LABELS[progress.child.level] }}</p>
      </div>
      <RouterLink :to="{ name: 'child-edit', params: { id: progress.child.id } }" class="btn ghost small">Modifier</RouterLink>
    </header>
    <p v-if="!chapters.length && !progress.playTime.length" class="note info">
      Pour suivre {{ progress.child.pseudo }}, reliez l'appareil où il joue :
      <RouterLink :to="{ hash: '#appareils' }">relier un appareil</RouterLink>.
    </p>

    <div class="stats">
      <div class="stat"><b>{{ duration(weekSeconds) }}</b><span>de jeu ces 7 derniers jours</span></div>
      <div class="stat"><b>{{ completed }}</b><span>monde{{ completed > 1 ? "s" : "" }} terminé{{ completed > 1 ? "s" : "" }}</span></div>
      <div class="stat"><b>{{ chapters.length }}</b><span>chapitre{{ chapters.length > 1 ? "s" : "" }} commencé{{ chapters.length > 1 ? "s" : "" }}</span></div>
    </div>

    <section class="card">
      <h2>Temps de jeu</h2>
      <p class="muted small">Les 14 derniers jours (heure de Paris).</p>
      <ol class="bars" aria-label="Temps de jeu par jour">
        <li v-for="d in days" :key="d.day" :title="shortDay(d.day) + ' : ' + duration(d.seconds)">
          <span class="bar" :style="{ height: Math.round((d.seconds / maxSeconds) * 100) + '%' }"></span>
          <span class="bar-day" aria-hidden="true">{{ d.day.slice(8).replace(/^0/, "") }}</span>
          <span class="sr-only">{{ shortDay(d.day) }} : {{ duration(d.seconds) }}</span>
        </li>
      </ol>
    </section>

    <section class="card">
      <h2>Chapitres</h2>
      <p v-if="!chapters.length" class="muted">Rien encore. La progression arrive quand l'appareil de l'enfant est relié et qu'il joue.</p>
      <details v-for="c in chapters" :key="c.path" class="chapter">
        <summary>
          <span class="chapter-icon" aria-hidden="true">{{ chapterOf(catalog, c.path).icon }}</span>
          <span class="chapter-main">
            <b>{{ chapterOf(catalog, c.path).title }}</b>
            <small>{{ c.completed }}<template v-if="chapterOf(catalog, c.path).worldCount"> / {{ chapterOf(catalog, c.path).worldCount }}</template> monde{{ c.completed > 1 ? "s" : "" }} terminé{{ c.completed > 1 ? "s" : "" }} · ⭐ {{ c.stars }} · {{ dateTime(c.updatedAt) }}</small>
          </span>
        </summary>
        <ul class="worlds">
          <li v-for="w in inPackOrder(c.worlds, packs[c.path] ?? null)" :key="w.world">
            <span>{{ worldTitle(packs[c.path] ?? null, w.world) }}</span>
            <span class="stars" :aria-label="w.stars + ' étoiles sur 5'">{{ stars(w.stars) }}</span>
            <span class="muted small">{{ Math.round(w.accuracy * 100) }} % de bonnes réponses{{ w.completed ? "" : " · pas terminé" }}</span>
          </li>
        </ul>
      </details>
    </section>

    <section class="card">
      <h2>Erreurs récentes</h2>
      <p class="muted small">La première réponse fausse de chaque exercice, pour savoir quoi revoir ensemble.</p>
      <p v-if="!mistakes.length" class="muted">Aucune erreur enregistrée.</p>
      <ul class="mistakes">
        <li v-for="m in mistakes" :key="m.id">
          <p class="muted small">{{ dateTime(m.at) }} · {{ chapterOf(catalog, m.pack).title }}<template v-if="exerciseOf(packs[m.pack] ?? null, m.exercise)"> · {{ exerciseOf(packs[m.pack] ?? null, m.exercise)?.world }}</template></p>
          <p class="question">{{ exerciseOf(packs[m.pack] ?? null, m.exercise)?.prompt ?? "Exercice introuvable (chapitre modifié ou cours personnel)." }}</p>
          <p>Réponse donnée : <b class="given">{{ m.given }}</b></p>
        </li>
      </ul>
      <button v-if="moreMistakes" type="button" class="btn ghost" :disabled="loadingMore" @click="showMore">{{ loadingMore ? "Chargement…" : "Voir les erreurs plus anciennes" }}</button>
    </section>

    <ChildAccess :child="progress.child" />
  </template>
</template>
