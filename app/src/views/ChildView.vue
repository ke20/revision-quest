<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type ChildProgress, type Schemas } from "../api/client";
import { useChapterStats } from "../chapter-stats";
import { periodFirstDay, playBars, timeBySubject } from "../charts";
import ActivityCalendar from "../components/ActivityCalendar.vue";
import ChildAccess from "../components/ChildAccess.vue";
import ChildClassrooms from "../components/ChildClassrooms.vue";
import ChildGuardians from "../components/ChildGuardians.vue";
import ChildSkills from "../components/ChildSkills.vue";
import PeriodPicker from "../components/PeriodPicker.vue";
import PlayTimeChart from "../components/PlayTimeChart.vue";
import SubjectTimeChart from "../components/SubjectTimeChart.vue";
import { chapterOf, inPackOrder, loadCatalog, loadPack, worldTitle, type Catalog, type Pack } from "../catalog";
import { LEVEL_LABELS } from "../levels";
import { periodText, usePeriod } from "../period";
import { byChapter, dateTime, duration, stars, todayInParis } from "../progress";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";
import { useSession } from "../stores/session";
import { inPeriod, periodSince } from "../skills";

const props = defineProps<{ id: string }>();
const progress = shallowRef<ChildProgress | null>(null);
const error = ref("");
/** La période de toute la page (?jours=) : chiffres, temps de jeu, chapitres, réussites et points à travailler (le
    calendrier montre toujours l'année). */
const period = usePeriod();
/** Le temps de jeu par jour depuis le début (null tant que l'API n'a pas répondu) : la période en est tirée ici. */
const activity = shallowRef<Schemas["ChildActivity"] | null>(null);
const activityError = ref("");
/** Les chiffres par chapitre de la période (null pendant un chargement ou après une erreur). */
const { stats, error: statsError } = useChapterStats(props.id, period);
const today = todayInParis();
const catalog = shallowRef<Catalog>({ packs: [] });
/** Les packs déjà lus (titres des mondes), par chemin. */
const packs = ref<Record<string, Pack | null>>({});
const session = useSession();
const children = useChildren();
const cancelling = ref(false);
const cancelError = ref("");

/** Le premier jour de la période (à Paris), comme le serveur ; null : tout l'historique. */
const since = computed(() => periodSince(period.value, today));
/** Les mondes améliorés pendant la période, rangés par chapitre. */
const chapters = computed(() => byChapter((progress.value?.worlds ?? []).filter((w) => inPeriod(w.updatedAt, since.value))));
const allDays = computed(() => activity.value?.days ?? []);
const firstDay = computed(() => periodFirstDay(period.value, today, allDays.value));
/** Les jours joués de la période. */
const played = computed(() => allDays.value.filter((d) => d.day >= firstDay.value));
const bars = computed(() => playBars(played.value, period.value, today));
const totalSeconds = computed(() => played.value.reduce((s, d) => s + d.seconds, 0));
/** Mondes terminés pour la première fois pendant la période. */
const completed = computed(() => (progress.value?.worlds ?? []).filter((w) => w.completed && w.firstCompletedAt && inPeriod(w.firstCompletedAt, since.value)).length);
const playedChapters = computed(() => (stats.value ?? []).filter((c) => c.seconds > 0).length);

async function fetchProgress(): Promise<ChildProgress | null> {
  const { data, response, error: raw } = await call(api.GET("/children/{childId}/progress", { params: { path: { childId: props.id } } }));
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
  readPacks(p.worlds.map((w) => w.pack));
  await loadActivity();
});

async function loadActivity(): Promise<void> {
  const a = await call(api.GET("/children/{childId}/activity", { params: { path: { childId: props.id } } }));
  const e = apiError(a.response, a.error);
  if (e) { if (!sessionExpired(e)) activityError.value = "Le temps de jeu n'a pas pu être chargé. " + errorMessage(e); return; }
  activity.value = a.data ?? null;
}

/** S'oppose à la suppression demandée (ou annule la sienne). */
async function cancelDeletion(): Promise<void> {
  const p = progress.value;
  if (!p || cancelling.value) return;
  cancelling.value = true;
  cancelError.value = "";
  const e = await children.cancelDeletion(p.child.id);
  cancelling.value = false;
  if (!e) { progress.value = { ...p, child: { ...p.child, pendingDeletion: null } }; return; }
  if (!sessionExpired(e)) cancelError.value = errorMessage(e);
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
    <div v-if="progress.child.pendingDeletion" class="note warn" role="status">
      <p>
        {{ progress.child.pendingDeletion.requestedBy === session.adult?.id ? "Vous avez demandé" : "Un autre parent a demandé" }}
        la suppression de ce profil : elle aura lieu le {{ dateTime(progress.child.pendingDeletion.deleteAt) }}.
      </p>
      <p v-if="cancelError" role="alert">{{ cancelError }}</p>
      <button type="button" class="btn small" :disabled="cancelling" @click="cancelDeletion">{{ progress.child.pendingDeletion.requestedBy === session.adult?.id ? "Annuler la suppression" : "M'opposer à la suppression" }}</button>
    </div>
    <p v-if="!progress.worlds.length && !progress.playTime.length" class="note info">
      Pour suivre {{ progress.child.pseudo }}, reliez l'appareil où il joue :
      <RouterLink :to="{ hash: '#appareils' }">relier un appareil</RouterLink>.
    </p>

    <p v-if="activityError" class="note warn" role="alert">{{ activityError }}</p>
    <section v-else class="card"><ActivityCalendar :days="allDays" :today="today" :created-at="progress.child.createdAt" /></section>

    <div class="period-bar">
      <PeriodPicker v-model="period" />
    </div>

    <div class="stats">
      <div class="stat"><b>{{ activity ? duration(totalSeconds) : activityError ? "—" : "…" }}</b><span>de jeu {{ periodText(period) }}</span></div>
      <div class="stat"><b>{{ completed }}</b><span>monde{{ completed > 1 ? "s" : "" }} terminé{{ completed > 1 ? "s" : "" }}</span></div>
      <div class="stat"><b>{{ stats ? playedChapters : statsError ? "—" : "…" }}</b><span>chapitre{{ playedChapters > 1 ? "s" : "" }} joué{{ playedChapters > 1 ? "s" : "" }}</span></div>
    </div>

    <section v-if="!activityError" class="card">
      <PlayTimeChart :bars="bars" :days="period" />
    </section>

    <section class="card"><SubjectTimeChart :subjects="timeBySubject(stats ?? [], catalog)" :caption="periodText(period)" /></section>

    <section class="card">
      <h2>Chapitres</h2>
      <p class="muted small">Les mondes dont le résultat s'est amélioré {{ periodText(period) }}, avec leur meilleur résultat.</p>
      <p v-if="!chapters.length" class="muted">{{ !activity || totalSeconds > 0 ? "Aucun résultat amélioré" : "Rien" }} {{ periodText(period) }}.</p>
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

    <ChildSkills :days="period" :stats="stats" :error="statsError" :child-id="progress.child.id" :worlds="progress.worlds" :catalog="catalog" />

    <ChildGuardians :child="progress.child" />

    <ChildClassrooms :child="progress.child" />

    <ChildAccess :child="progress.child" />
  </template>
</template>
