<script setup lang="ts">
// Réussites et points à travailler, sur une période, en deux vues qui ne se mélangent pas : « À travailler » (les
// chapitres à revoir en priorité, puis chaque matière avec ses erreurs regroupées par exercice et ses mondes à refaire)
// et « Réussites » (ce qu'il réussit et ses progrès, pour l'encourager).
import { computed, nextTick, ref, watch } from "vue";
import { api, apiError, call, errorMessage, type MistakeEvent, type WorldRecord } from "../api/client";
import { chapterOf, loadPack, worldTitle, type Catalog, type Pack } from "../catalog";
import { periodQuery } from "../period";
import { duration } from "../progress";
import { sessionExpired } from "../session-expired";
import { byExercise, bySubject, chapterSkills, percent, periodSince, priorities, rateLevel, starWorlds, strengths, subjectOf, TREND_POINTS, trendText, WEAK_RATE, weakWorlds, type ChapterSkill, type ChapterStat, type Period, type View } from "../skills";
import MistakeItem from "./MistakeItem.vue";

/** days : la période, choisie par la page ; stats et error : ses chiffres par chapitre, chargés par la page
    (useChapterStats) ; fixedView : une page dédiée (une seule vue, sans bouton pour changer) ; full : toutes les
    lignes, par pages de 10, et un filtre par matière (sinon un résumé de 3 lignes et un lien « Voir tout »). */
const props = defineProps<{ childId: string; days: Period; stats: ChapterStat[] | null; error: string; worlds: WorldRecord[]; catalog: Catalog; fixedView?: View; full?: boolean }>();
const VIEWS: { value: View; label: string }[] = [{ value: "travailler", label: "🎯 À travailler" }, { value: "reussites", label: "🌟 Réussites" }];

const view = ref<View>(props.fixedView ?? "travailler");
const PAGE = 10;
/** Lignes montrées par liste (page dédiée) ; la matière choisie dans le filtre (null : toutes). */
const counts = ref<Record<string, number>>({});
const subjectFilter = ref<string | null>(null);
const limit = (list: string): number => (props.full ? (counts.value[list] ?? PAGE) : 3);
const more = (list: string): void => { counts.value = { ...counts.value, [list]: limit(list) + PAGE }; };
const packs = ref<Record<string, Pack | null>>({});
/** Les matières et chapitres ouverts. */
const opened = ref(new Set<string>());
/** Les erreurs chargées d'un chapitre ouvert (période en cours). */
const loaded = ref<Record<string, { list: MistakeEvent[]; more: boolean; loading: boolean; error: string }>>({});

const allChapters = computed(() => chapterSkills(props.stats ?? [], props.catalog));
const chapters = computed(() => allChapters.value.filter((c) => subjectFilter.value === null || c.subject === subjectFilter.value));
const filters = computed(() => bySubject(allChapters.value, props.catalog, "reussites").map((s) => ({ id: s.id, label: s.label, icon: s.icon })).sort((a, b) => a.label.localeCompare(b.label, "fr")));
const since = computed(() => periodSince(props.days));
/** Les chapitres de la vue : ceux qui ont quelque chose à travailler, ou quelque chose de réussi. */
const shown = computed(() => chapters.value.filter((c) => (view.value === "travailler"
  ? c.mistakes > 0 || (c.rate !== null && c.rate < WEAK_RATE) || weakWorlds(props.worlds, c.pack).length > 0
  : c.rate !== null || starWorlds(props.worlds, c.pack, since.value).length > 0)));
const subjects = computed(() => bySubject(shown.value, props.catalog, view.value));
const todo = computed(() => priorities(chapters.value, Infinity));
const wins = computed(() => strengths(chapters.value, props.worlds.filter((w) => subjectFilter.value === null || subjectOf(w.pack) === subjectFilter.value), since.value, Infinity));
const measured = computed(() => chapters.value.some((c) => c.rate !== null));
const hasWins = computed(() => wins.value.strong.length + wins.value.rising.length + wins.value.worlds.length > 0);

// d'autres chiffres (la période a changé) : les erreurs chargées étaient celles de l'ancienne période, celles des
// chapitres ouverts se rechargent
watch(() => props.stats, (stats) => {
  loaded.value = {};
  if (!stats) return;
  for (const c of stats) readPack(c.pack);
  if (view.value === "travailler") for (const pack of opened.value) if (pack.includes("/")) void loadMistakes(pack);
}, { immediate: true });

function readPack(path: string): void {
  if (path in packs.value) return;
  packs.value[path] = null;
  void loadPack(path).then((pack) => { packs.value = { ...packs.value, [path]: pack }; });
}

function setView(value: View): void {
  view.value = value;
  // les erreurs ne se chargent que dans « À travailler »
  if (value === "travailler") for (const pack of opened.value) if (pack.includes("/")) void loadMistakes(pack);
}

// la période change dans l'adresse de la page : le filtre par matière repart de zéro (la matière choisie peut ne plus
// être jouée sur la nouvelle période)
watch(() => props.days, () => { counts.value = {}; subjectFilter.value = null; });

/** Les erreurs d'un chapitre (before : la page d'avant cette date) ; déjà chargées, elles ne se rechargent qu'après un
    échec. */
async function loadMistakes(pack: string, before?: string): Promise<void> {
  const current = loaded.value[pack];
  if (current?.loading || (current && !current.error && !before)) return;
  const stats = props.stats;
  loaded.value[pack] = { list: current?.list ?? [], more: false, loading: true, error: "" };
  const query = { pack, ...(props.days === null ? {} : { days: props.days }), ...(before ? { before } : {}) };
  const { data, response, error: raw } = await call(api.GET("/children/{childId}/mistakes", { params: { path: { childId: props.childId }, query } }));
  // la période a changé pendant le chargement : la réponse est celle de l'ancienne
  if (props.stats !== stats) return;
  const e = apiError(response, raw);
  const list = loaded.value[pack]?.list ?? [];
  if (e) {
    // la liste déjà chargée reste, et le bouton des plus anciennes aussi, pour réessayer
    if (!sessionExpired(e)) loaded.value[pack] = { list, more: before !== undefined, loading: false, error: errorMessage(e) };
    return;
  }
  const page = data?.mistakes ?? [];
  const seen = new Set(list.map((m) => m.id));
  // une page de 200 n'est raccourcie que de sa dernière seconde : bien moins de 200, c'était la dernière
  loaded.value[pack] = { list: [...list, ...page.filter((m) => !seen.has(m.id))], more: page.length >= 100, loading: false, error: "" };
}

/** Une matière ou un chapitre ouvert ou fermé par l'adulte. */
function toggle(key: string, event: Event): void {
  const open = (event.target as HTMLDetailsElement).open;
  const next = new Set(opened.value);
  if (open) next.add(key);
  else next.delete(key);
  opened.value = next;
  if (open && key.includes("/") && view.value === "travailler") void loadMistakes(key);
}

const anchor = (pack: string): string => "chapitre-" + pack.replace(/\//g, "-");

/** « Voir » depuis les priorités ou les réussites : la matière et le chapitre s'ouvrent, la page y descend. */
async function reveal(c: ChapterSkill): Promise<void> {
  if (subjectFilter.value !== null && subjectFilter.value !== c.subject) subjectFilter.value = null;
  opened.value = new Set([...opened.value, c.subject, c.pack]);
  if (view.value === "travailler") void loadMistakes(c.pack);
  await nextTick();
  const el = document.getElementById(anchor(c.pack));
  el?.scrollIntoView({ block: "start" });
  el?.querySelector("summary")?.focus();
}

function olderMistakes(pack: string): void {
  const list = loaded.value[pack]?.list ?? [];
  const last = list[list.length - 1];
  if (last) void loadMistakes(pack, last.at);
}

defineExpose({ reveal });

/** « 1 erreur », « 3 erreurs » ; many : le pluriel quand il ne suffit pas d'un « s » final (« mondes réussis »). */
const plural = (n: number, word: string, many = word + "s"): string => n + " " + (n > 1 ? many : word);

const stars = (n: number): string => "⭐".repeat(n);
/** Les mondes réussis d'une matière pendant la période. */
const subjectStars = (packs: ChapterSkill[]): number => packs.reduce((n, c) => n + starWorlds(props.worlds, c.pack, since.value).length, 0);
</script>

<template>
  <section class="card skills" aria-labelledby="skills-title">
    <h2 id="skills-title">{{ fixedView ? "Chapitre par chapitre" : "Réussites et points à travailler" }}</h2>
    <div v-if="!fixedView" class="skills-controls">
      <div class="seg views" role="group" aria-label="Afficher">
        <button v-for="v in VIEWS" :key="v.value" type="button" class="seg-btn" :aria-pressed="view === v.value" @click="setView(v.value)">{{ v.label }}</button>
      </div>
    </div>

    <div v-if="full && filters.length > 1" class="seg filters" role="group" aria-label="Matière">
      <button type="button" class="seg-btn" :aria-pressed="subjectFilter === null" @click="subjectFilter = null">Toutes</button>
      <button v-for="f in filters" :key="f.id" type="button" class="seg-btn" :aria-pressed="subjectFilter === f.id" @click="subjectFilter = f.id">{{ f.icon }} {{ f.label }}</button>
    </div>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!stats" class="muted">Chargement…</p>
    <p v-else-if="!chapters.length" class="muted">Rien joué sur cette période.</p>
    <template v-else>
      <p v-if="!measured" class="note info small">
        La réussite se mesure avec les parties jouées depuis la dernière mise à jour du jeu.
        <span v-if="view === 'travailler'">En attendant, le classement suit les erreurs.</span>
      </p>

      <!-- À travailler : seulement les difficultés -->
      <template v-if="view === 'travailler'">
        <div class="focus-card todo">
          <h3>🎯 À travailler en priorité</h3>
          <ol v-if="todo.length" class="focus-list">
            <li v-for="c in todo.slice(0, limit('todo'))" :key="c.pack">
              <button type="button" class="link focus-name" @click="reveal(c)">{{ c.chapter.icon }} {{ c.chapter.title }}</button>
              <span class="muted small">
                <template v-if="c.rate !== null">{{ percent(c.rate) }} de réussite · </template>{{ plural(c.mistakes, "erreur") }}
                <span v-if="c.trend !== null && c.trend <= -TREND_POINTS" class="trend down"> · en baisse : {{ trendText(c.trend) }}</span>
              </span>
            </li>
          </ol>
          <p v-else class="muted small">Rien d'urgent sur cette période. 👏</p>
          <button v-if="full && todo.length > limit('todo')" type="button" class="btn ghost small" @click="more('todo')">Voir plus ({{ todo.length - limit("todo") }})</button>
          <RouterLink v-if="!full" class="see-all" :to="{ name: 'child-work', params: { id: childId }, query: { jours: periodQuery(days) } }">Voir tout ce qui est à travailler →</RouterLink>
        </div>

        <h3>Par matière</h3>
        <p v-if="!subjects.length" class="muted small">Aucune erreur sur cette période.</p>
        <details v-for="s in subjects" :key="s.id" class="subject" :open="opened.has(s.id)" @toggle="toggle(s.id, $event)">
          <summary>
            <span class="subject-icon" aria-hidden="true">{{ s.icon }}</span>
            <span class="subject-main">
              <b>{{ s.label }}</b>
              <span v-if="s.rate !== null" class="meter" aria-hidden="true"><span class="meter-fill" :class="rateLevel(s.rate)" :style="{ width: Math.round(s.rate * 100) + '%' }"></span></span>
            </span>
            <span class="figures">
              <b :class="'rate ' + rateLevel(s.rate)">{{ percent(s.rate) }}</b>
              <small>{{ plural(s.mistakes, "erreur") }}</small>
            </span>
          </summary>
          <details v-for="c in s.chapters" :id="anchor(c.pack)" :key="c.pack" class="chapter-skill" :open="opened.has(c.pack)" @toggle="toggle(c.pack, $event)">
            <summary>
              <span class="chapter-icon" aria-hidden="true">{{ c.chapter.icon }}</span>
              <span class="chapter-main">
                <b>{{ c.chapter.title }}</b>
                <small>
                  <template v-if="c.rate !== null">{{ percent(c.rate) }} de réussite · </template>{{ plural(c.mistakes, "erreur") }}
                  <span v-if="c.trend !== null && c.trend <= -TREND_POINTS" class="trend down"> · en baisse : {{ trendText(c.trend) }}</span>
                </small>
                <span v-if="c.repeated" class="tag warn">{{ plural(c.repeated, "exercice") }} raté{{ c.repeated > 1 ? "s" : "" }} plusieurs fois</span>
              </span>
            </summary>
            <div class="chapter-body">
              <p v-if="weakWorlds(worlds, c.pack).length" class="small">
                <b>Mondes à refaire :</b>
                <template v-for="(w, i) in weakWorlds(worlds, c.pack)" :key="w.world">{{ i ? ", " : " " }}{{ worldTitle(packs[c.pack] ?? null, w.world) }} ({{ w.completed ? stars(w.stars) || "0 étoile" : "pas terminé" }})</template>
              </p>
              <p v-if="!loaded[c.pack] || (loaded[c.pack]?.loading && !loaded[c.pack]?.list.length)" class="muted small">Chargement…</p>
              <ul v-else-if="loaded[c.pack]?.list.length" class="mistakes">
                <MistakeItem v-for="g in byExercise(loaded[c.pack]?.list ?? [])" :key="g.exercise" :mistake="g.latest" :pack="packs[c.pack] ?? null" :count="g.count" />
              </ul>
              <p v-else-if="!loaded[c.pack]?.error" class="muted small">Aucune erreur sur cette période.</p>
              <p v-if="loaded[c.pack]?.error" class="note warn" role="alert">{{ loaded[c.pack]?.error }}</p>
              <button v-if="loaded[c.pack]?.error && !loaded[c.pack]?.list.length" type="button" class="btn ghost small" @click="loadMistakes(c.pack)">Réessayer</button>
              <button v-if="loaded[c.pack]?.more" type="button" class="btn ghost small" :disabled="loaded[c.pack]?.loading" @click="olderMistakes(c.pack)">Voir les erreurs plus anciennes</button>
            </div>
          </details>
        </details>
      </template>

      <!-- Réussites : seulement ce qu'il réussit, pour l'encourager -->
      <template v-else>
        <div class="focus-card win">
          <h3>🌟 Ses réussites</h3>
          <ul v-if="hasWins" class="focus-list">
            <li v-for="c in wins.strong.slice(0, limit('strong'))" :key="'s' + c.pack">
              <button type="button" class="link focus-name" @click="reveal(c)">{{ c.chapter.icon }} {{ c.chapter.title }}</button>
              <span class="muted small">{{ percent(c.rate) }} de réussite</span>
            </li>
            <li v-for="c in wins.rising.slice(0, limit('rising'))" :key="'r' + c.pack">
              <button type="button" class="link focus-name" @click="reveal(c)">{{ c.chapter.icon }} {{ c.chapter.title }}</button>
              <span class="trend up small">En progrès : {{ trendText(c.trend) }}</span>
            </li>
            <li v-for="w in wins.worlds.slice(0, limit('worlds'))" :key="'w' + w.pack + w.world">
              <span class="focus-name">{{ worldTitle(packs[w.pack] ?? null, w.world) }}</span>
              <span class="muted small"><span :aria-label="w.stars + ' étoiles sur 5'">{{ stars(w.stars) }}</span> · {{ chapterOf(catalog, w.pack).title }}</span>
            </li>
          </ul>
          <p v-else class="muted small">Pas encore de réussite marquante sur cette période : quelques parties de plus et elles viendront.</p>
          <button v-if="full && (wins.strong.length > limit('strong') || wins.rising.length > limit('rising') || wins.worlds.length > limit('worlds'))" type="button" class="btn ghost small" @click="more('strong'); more('rising'); more('worlds')">Voir plus</button>
          <RouterLink v-if="!full" class="see-all" :to="{ name: 'child-wins', params: { id: childId }, query: { jours: periodQuery(days) } }">Voir toutes ses réussites →</RouterLink>
        </div>

        <h3>Par matière</h3>
        <p v-if="!subjects.length" class="muted small">Pas encore de réussite mesurée sur cette période.</p>
        <details v-for="s in subjects" :key="s.id" class="subject" :open="opened.has(s.id)" @toggle="toggle(s.id, $event)">
          <summary>
            <span class="subject-icon" aria-hidden="true">{{ s.icon }}</span>
            <span class="subject-main">
              <b>{{ s.label }}</b>
              <span v-if="s.rate !== null" class="meter" aria-hidden="true"><span class="meter-fill good" :style="{ width: Math.round(s.rate * 100) + '%' }"></span></span>
            </span>
            <span class="figures">
              <b class="rate good">{{ percent(s.rate) }}</b>
              <small>{{ subjectStars(s.chapters) ? plural(subjectStars(s.chapters), "monde réussi", "mondes réussis") : duration(s.chapters.reduce((n, c) => n + c.seconds, 0)) + " de jeu" }}</small>
            </span>
          </summary>
          <details v-for="c in s.chapters" :id="anchor(c.pack)" :key="c.pack" class="chapter-skill" :open="opened.has(c.pack)" @toggle="toggle(c.pack, $event)">
            <summary>
              <span class="chapter-icon" aria-hidden="true">{{ c.chapter.icon }}</span>
              <span class="chapter-main">
                <b>{{ c.chapter.title }}</b>
                <small>
                  <template v-if="c.rate !== null">{{ percent(c.rate) }} de réussite · </template>{{ duration(c.seconds) }} de jeu
                  <span v-if="c.trend !== null && c.trend >= TREND_POINTS" class="trend up"> · en progrès : {{ trendText(c.trend) }}</span>
                </small>
                <span v-if="starWorlds(worlds, c.pack, since).length" class="tag ok">{{ plural(starWorlds(worlds, c.pack, since).length, "monde réussi", "mondes réussis") }}</span>
              </span>
            </summary>
            <div class="chapter-body">
              <ul v-if="starWorlds(worlds, c.pack, since).length" class="won-worlds">
                <li v-for="w in starWorlds(worlds, c.pack, since)" :key="w.world">
                  <span :aria-label="w.stars + ' étoiles sur 5'">{{ stars(w.stars) }}</span> {{ worldTitle(packs[c.pack] ?? null, w.world) }}
                </li>
              </ul>
              <p v-else class="muted small">Pas encore de monde à 4 ou 5 étoiles sur cette période.</p>
            </div>
          </details>
        </details>
      </template>
    </template>
  </section>
</template>
