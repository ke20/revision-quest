<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type ChildProgress, type MistakeEvent } from "../api/client";
import { diff, expectedAnswer, type DiffPart } from "../answers";
import ChildAccess from "../components/ChildAccess.vue";
import { chapterOf, exerciseOf, inPackOrder, loadCatalog, loadPack, worldTitle, type Catalog, type Pack } from "../catalog";
import { LEVEL_LABELS } from "../levels";
import { byChapter, dateTime, duration, lastDays, shortDay, stars, todayInParis } from "../progress";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";
import { useSession } from "../stores/session";

const props = defineProps<{ id: string }>();
const progress = shallowRef<ChildProgress | null>(null);
const mistakes = ref<MistakeEvent[]>([]);
const moreMistakes = ref(false);
const loadingMore = ref(false);
const error = ref("");
const catalog = shallowRef<Catalog>({ packs: [] });
/** Les packs déjà lus (énoncés des erreurs, titres des mondes), par chemin. */
const packs = ref<Record<string, Pack | null>>({});
const session = useSession();
const children = useChildren();
const cancelling = ref(false);
const cancelError = ref("");

const chapters = computed(() => byChapter(progress.value?.worlds ?? []));
const days = computed(() => lastDays(progress.value?.playTime ?? [], todayInParis(), 14));
const maxSeconds = computed(() => Math.max(60, ...days.value.map((d) => d.seconds)));
const weekSeconds = computed(() => days.value.slice(-7).reduce((s, d) => s + d.seconds, 0));
const completed = computed(() => chapters.value.reduce((s, c) => s + c.completed, 0));

/** Une erreur avec son exercice (lu dans le pack) et le diff entre la réponse donnée et l'attendue. */
interface MistakeRow {
  m: MistakeEvent;
  world: string;
  prompt: string;
  given: DiffPart[];
  /** null : le pack ne dit pas la bonne réponse (exercice introuvable, type sans réponse écrite). */
  expected: DiffPart[] | null;
}
const rows = computed<MistakeRow[]>(() => mistakes.value.map((m) => {
  const ex = exerciseOf(packs.value[m.pack] ?? null, m.exercise);
  const answer = ex?.expected ? expectedAnswer(ex.expected, m.given) : null;
  const base = { m, world: ex?.world ?? "", prompt: ex?.prompt ?? "Exercice introuvable (chapitre modifié ou cours personnel)." };
  if (answer === null) return { ...base, given: [{ text: m.given, changed: false }], expected: null };
  // spot : l'enfant a touché un mot, la réponse attendue est une correction ; rien à aligner
  if (ex?.expected?.kind === "spot") return { ...base, given: [{ text: m.given, changed: true }], expected: [{ text: answer, changed: false }] };
  const d = diff(m.given, answer);
  return { ...base, given: d.a, expected: d.b };
}));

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
    <div v-if="progress.child.pendingDeletion" class="note warn" role="status">
      <p>
        {{ progress.child.pendingDeletion.requestedBy === session.adult?.id ? "Vous avez demandé" : "Un autre parent a demandé" }}
        la suppression de ce profil : elle aura lieu le {{ dateTime(progress.child.pendingDeletion.deleteAt) }}.
      </p>
      <p v-if="cancelError" role="alert">{{ cancelError }}</p>
      <button type="button" class="btn small" :disabled="cancelling" @click="cancelDeletion">{{ progress.child.pendingDeletion.requestedBy === session.adult?.id ? "Annuler la suppression" : "M'opposer à la suppression" }}</button>
    </div>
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
        <li v-for="(d, i) in days" :key="d.day" tabindex="0" :class="{ 'tip-start': i < 3, 'tip-end': i >= days.length - 3 }">
          <span class="bar" :style="{ height: Math.round((d.seconds / maxSeconds) * 100) + '%' }">
            <span class="tip" aria-hidden="true"><b>{{ shortDay(d.day) }}</b>{{ d.seconds ? duration(d.seconds) + " de jeu" : "Pas de jeu" }}</span>
          </span>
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
        <li v-for="r in rows" :key="r.m.id">
          <p class="muted small">{{ dateTime(r.m.at) }} · {{ chapterOf(catalog, r.m.pack).title }}<template v-if="r.world"> · {{ r.world }}</template></p>
          <p class="question">{{ r.prompt }}</p>
          <div class="answer">
            <p class="diff del">
              <span class="diff-sign" aria-hidden="true">−</span>
              <span class="diff-label">Sa réponse</span>
              <span class="diff-text given"><template v-for="(p, i) in r.given" :key="i"><del v-if="p.changed">{{ p.text }}</del><template v-else>{{ p.text }}</template></template></span>
            </p>
            <p v-if="r.expected" class="diff add">
              <span class="diff-sign" aria-hidden="true">+</span>
              <span class="diff-label">Réponse attendue</span>
              <span class="diff-text expected"><template v-for="(p, i) in r.expected" :key="i"><ins v-if="p.changed">{{ p.text }}</ins><template v-else>{{ p.text }}</template></template></span>
            </p>
          </div>
        </li>
      </ul>
      <button v-if="moreMistakes" type="button" class="btn ghost" :disabled="loadingMore" @click="showMore">{{ loadingMore ? "Chargement…" : "Voir les erreurs plus anciennes" }}</button>
    </section>

    <ChildAccess :child="progress.child" />
  </template>
</template>
