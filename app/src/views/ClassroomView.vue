<script setup lang="ts">
// Une classe, pour son enseignant : son nom, son code pour les parents, ses élèves (rattachés par leurs parents) avec
// leur suivi et leur code (bloqué, à choisir avec l'enseignant), les chapitres de la classe (réussite, exercices les
// plus ratés), les postes de la classe (ordinateurs de l'école), et la suppression de la classe en fin d'année. Le suivi : les matières de la classe, depuis le rattachement de chaque élève, sur la période choisie.
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import { useRouter } from "vue-router";
import { api, apiError, call, errorMessage, type Classroom, type ClassroomDetail, type Schemas } from "../api/client";
import { exerciseOf, loadCatalog, loadPack, type Catalog, type Pack } from "../catalog";
import { classChapters, lastPlayedText, pupilRows, type ClassroomProgress, type PupilRow } from "../classroom-progress";
import { MAX_CLASSROOM_CHILDREN, subjectsPhrase, subjectsText } from "../classrooms";
import { groups } from "../codes";
import ClassroomPosts from "../components/ClassroomPosts.vue";
import PeriodPicker from "../components/PeriodPicker.vue";
import { LEVEL_LABELS } from "../levels";
import { periodQuery, periodText, usePeriod } from "../period";
import { duration, longDate, todayInParis } from "../progress";
import { sessionExpired } from "../session-expired";
import { percent, rateLevel } from "../skills";
import { useClassrooms } from "../stores/classrooms";

const props = defineProps<{ id: string }>();
const classrooms = useClassrooms();
const router = useRouter();
const classroom = shallowRef<ClassroomDetail | null>(null);
const error = ref("");
/** L'action qui attend une confirmation : changer le code, supprimer la classe, retirer un élève (son id). */
const confirming = ref<"code" | "delete" | { child: string } | null>(null);
const renaming = ref(false);
const name = ref("");
const nameError = ref("");
const actionError = ref("");
const done = ref("");
const busy = ref(false);
const SINCE = "depuis le rattachement";
const today = todayInParis();
/** La période du suivi (?jours=) ; le suivi de la période (null pendant un chargement ou après une erreur). */
const period = usePeriod();
const progress = shallowRef<ClassroomProgress | null>(null);
const progressError = ref("");
const catalog = shallowRef<Catalog>({ packs: [] });
/** Les packs déjà lus (énoncés des exercices les plus ratés), par chemin. */
const packs = ref<Record<string, Pack | null>>({});

/** Les chiffres de chaque élève sur la période, par id. */
const rows = computed(() => new Map((progress.value ? pupilRows(progress.value) : []).map((r): [string, PupilRow] => [r.childId, r])));
const chapters = computed(() => (progress.value ? classChapters(progress.value, catalog.value) : []));

onMounted(async () => {
  void loadCatalog().then((c) => { catalog.value = c; });
  const { data, response, error: raw } = await call(api.GET("/classrooms/{classroomId}", { params: { path: { classroomId: props.id } } }));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = e.status === 404 ? "Cette classe n'existe pas, ou vous n'en êtes pas l'enseignant." : errorMessage(e); return; }
  classroom.value = data ?? null;
});

watch(period, async (days, _, onCleanup) => {
  // la période a changé pendant le chargement : cette réponse-ci est ignorée
  let stale = false;
  onCleanup(() => { stale = true; });
  progress.value = null;
  progressError.value = "";
  const query = days === null ? {} : { days };
  const { data, response, error: raw } = await call(api.GET("/classrooms/{classroomId}/progress", { params: { path: { classroomId: props.id }, query } }));
  if (stale) return;
  const e = apiError(response, raw);
  if (e) {
    // une classe inconnue : la page le dit déjà (GET /classrooms/{id})
    if (!sessionExpired(e) && e.status !== 404) progressError.value = "Le suivi de la classe n'a pas pu être chargé. " + errorMessage(e);
    return;
  }
  progress.value = data ?? null;
  for (const c of data?.chapters ?? []) readPack(c.pack);
}, { immediate: true });

function readPack(path: string): void {
  if (path in packs.value) return;
  packs.value[path] = null;
  void loadPack(path).then((pack) => { packs.value = { ...packs.value, [path]: pack }; });
}

/** L'énoncé d'un exercice raté, lu dans son pack. */
const prompt = (pack: string, exercise: string): string => exerciseOf(packs.value[pack] ?? null, exercise)?.prompt ?? "Exercice introuvable (chapitre modifié ou cours personnel).";
/** « 1 élève », « 3 élèves ». */
const plural = (n: number, word: string): string => n + " " + word + (n > 1 ? "s" : "");

/** Une réponse de l'API sur la classe : la page et la liste des classes la prennent. */
function update(c: Classroom, members: Schemas["ClassroomMember"][]): void {
  classroom.value = { ...c, children: members };
  classrooms.put(c);
}

/** Une erreur : fausse si elle n'en est pas une ; une classe déjà supprimée (404) ramène à la liste. */
function failed(e: ReturnType<typeof apiError>): boolean {
  if (!e) return false;
  if (sessionExpired(e)) return true;
  if (e.status === 404) { classrooms.drop(props.id); error.value = "Cette classe n'existe plus."; return true; }
  actionError.value = errorMessage(e);
  return true;
}

function start(action: typeof confirming.value): void {
  confirming.value = action;
  renaming.value = false;
  actionError.value = "";
  done.value = "";
}

function startRename(): void {
  if (!classroom.value) return;
  start(null);
  renaming.value = true;
  name.value = classroom.value.name;
  nameError.value = "";
}

async function rename(): Promise<void> {
  const c = classroom.value;
  if (!c || busy.value || !name.value.trim()) return;
  busy.value = true;
  nameError.value = "";
  const { data, response, error: raw } = await call(api.PATCH("/classrooms/{classroomId}", { params: { path: { classroomId: c.id } }, body: { name: name.value.trim() } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e?.fields.name) { nameError.value = e.fields.name; return; }
  if (failed(e) || !data) return;
  update(data, c.children);
  renaming.value = false;
}

async function renewCode(): Promise<void> {
  const c = classroom.value;
  if (!c || busy.value) return;
  busy.value = true;
  const { data, response, error: raw } = await call(api.POST("/classrooms/{classroomId}/join-code", { params: { path: { classroomId: c.id } } }));
  busy.value = false;
  confirming.value = null;
  if (failed(apiError(response, raw)) || !data) return;
  update(data, c.children);
  done.value = "Nouveau code : " + groups(data.joinCode) + ". L'ancien ne marche plus.";
}

async function removeChild(member: Schemas["ClassroomMember"]): Promise<void> {
  const c = classroom.value;
  if (!c || busy.value) return;
  busy.value = true;
  const { response, error: raw } = await call(api.DELETE("/classrooms/{classroomId}/children/{childId}", { params: { path: { classroomId: c.id, childId: member.childId } } }));
  busy.value = false;
  confirming.value = null;
  const e = apiError(response, raw);
  // déjà parti (son parent l'a retiré) : 404, comme retiré
  if (e && e.status !== 404) { if (!sessionExpired(e)) actionError.value = errorMessage(e); return; }
  const members = c.children.filter((m) => m.childId !== member.childId);
  update({ ...c, childCount: members.length }, members);
  done.value = member.displayName + " ne fait plus partie de la classe. Ses parents sont prévenus.";
}

async function remove(): Promise<void> {
  const c = classroom.value;
  if (!c || busy.value) return;
  busy.value = true;
  const { response, error: raw } = await call(api.DELETE("/classrooms/{classroomId}", { params: { path: { classroomId: c.id } } }));
  busy.value = false;
  confirming.value = null;
  const e = apiError(response, raw);
  // déjà supprimée : 404, comme supprimée
  if (e && e.status !== 404) { if (!sessionExpired(e)) actionError.value = errorMessage(e); return; }
  classrooms.drop(c.id);
  await router.push({ name: "classrooms", query: { fait: "supprimee" } });
}
</script>

<template>
  <section v-if="error" class="card narrow">
    <p class="note warn" role="alert">{{ error }}</p>
    <RouterLink :to="{ name: 'classrooms' }" class="btn ghost">← Mes classes</RouterLink>
  </section>
  <p v-else-if="!classroom" class="muted">Chargement…</p>
  <template v-else>
    <RouterLink :to="{ name: 'classrooms' }" class="back">← Mes classes</RouterLink>
    <header class="card">
      <form v-if="renaming" class="rename" novalidate @submit.prevent="rename">
        <label for="classroom-name" class="sr-only">Nom de la classe</label>
        <input id="classroom-name" v-model="name" type="text" maxlength="60" autocomplete="off" :aria-invalid="!!nameError">
        <button type="button" class="btn ghost small" @click="renaming = false">Annuler</button>
        <button type="submit" class="btn small" :disabled="busy || !name.trim()">Enregistrer</button>
        <p v-if="nameError" class="field-error" role="alert">{{ nameError }}</p>
      </form>
      <div v-else class="head-row">
        <h1>{{ classroom.name }}</h1>
        <button type="button" class="btn ghost small" @click="startRename">Renommer</button>
      </div>
      <p class="muted">{{ subjectsText(classroom.subjects) }}</p>
    </header>
    <p v-if="actionError" class="note warn" role="alert">{{ actionError }}</p>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>

    <section class="card">
      <h2>Code pour les parents</h2>
      <p class="pairing"><span class="pairing-code">{{ groups(classroom.joinCode) }}</span></p>
      <p class="muted small">
        À donner aux parents de vos élèves : chacun rattache son enfant depuis son espace parents (page de l'enfant,
        « Classes »), avec le nom que vous verrez.
      </p>
      <p v-if="confirming === 'code'" class="confirm">
        <span>Changer le code ? L'ancien ne marchera plus ; les élèves déjà rattachés restent.</span>
        <button type="button" class="btn ghost small" @click="confirming = null">Annuler</button>
        <button type="button" class="btn small" :disabled="busy" @click="renewCode">Changer le code</button>
      </p>
      <p v-else><button type="button" class="btn ghost small" @click="start('code')">Changer le code</button></p>
    </section>

    <div class="period-bar">
      <PeriodPicker v-model="period" all-label="Depuis le rattachement" />
    </div>
    <p class="muted small">
      Vous voyez la progression de vos élèves {{ subjectsPhrase(classroom.subjects) }}, depuis que leurs parents les ont
      rattachés à la classe, {{ periodText(period, SINCE) }}.
    </p>
    <p v-if="progressError" class="note warn" role="alert">{{ progressError }}</p>

    <section class="card">
      <h2>Élèves ({{ classroom.children.length }} / {{ MAX_CLASSROOM_CHILDREN }})</h2>
      <p v-if="!classroom.children.length" class="muted">Aucun élève pour l'instant : donnez le code aux parents.</p>
      <ul v-else class="guardians pupils">
        <li v-for="m in classroom.children" :key="m.childId">
          <div class="device-main">
            <RouterLink :to="{ name: 'pupil', params: { id: classroom.id, childId: m.childId }, query: { jours: periodQuery(period) } }"><b>{{ m.displayName }}</b></RouterLink>
            <span class="tag">{{ LEVEL_LABELS[m.level] }}</span>
            <span v-if="m.blocked" class="tag warn">Bloqué : 5 codes faux</span>
            <span v-else-if="!m.hasPin" class="tag warn">Pas de code</span>
            <span v-if="rows.get(m.childId)" class="pupil-figures small">
              <template v-if="rows.get(m.childId)?.lastPlayedOn === null">Pas encore joué</template>
              <template v-else>
                Dernier jeu : {{ lastPlayedText(rows.get(m.childId)?.lastPlayedOn ?? null, today) }} ·
                {{ duration(rows.get(m.childId)?.seconds ?? 0) }} de jeu ·
                <b :class="'rate ' + rateLevel(rows.get(m.childId)?.rate ?? null)">{{ percent(rows.get(m.childId)?.rate ?? null) }}</b> de réussite
                <span v-if="rows.get(m.childId)?.toReinforce" class="tag warn">{{ plural(rows.get(m.childId)?.toReinforce ?? 0, "chapitre") }} à renforcer</span>
              </template>
            </span>
            <span class="muted small">Rattaché par ses parents le {{ longDate(m.joinedAt) }}</span>
          </div>
          <p v-if="typeof confirming === 'object' && confirming?.child === m.childId" class="confirm">
            <span>Retirer {{ m.displayName }} de la classe ? Vous ne verrez plus sa progression ; ses parents sont prévenus par e-mail.</span>
            <button type="button" class="btn ghost small" @click="confirming = null">Annuler</button>
            <button type="button" class="btn small danger" :disabled="busy" @click="removeChild(m)">Retirer</button>
          </p>
          <p v-else class="row-actions">
            <RouterLink :to="{ name: 'pupil-pin', params: { id: classroom.id, childId: m.childId } }" class="btn small" :class="{ ghost: !m.blocked && m.hasPin }">{{ m.hasPin ? "Choisir un nouveau code" : "Choisir son code" }}</RouterLink>
            <button type="button" class="btn ghost small" @click="start({ child: m.childId })">Retirer de la classe</button>
          </p>
        </li>
      </ul>
    </section>

    <section v-if="classroom.children.length" class="card">
      <h2>Chapitres de la classe</h2>
      <p class="muted small">Les chapitres joués {{ periodText(period, SINCE) }}, les plus difficiles d'abord : la réussite compte toutes les réponses des élèves ensemble.</p>
      <p v-if="!progress && !progressError" class="muted">Chargement…</p>
      <p v-else-if="progress && !chapters.length" class="muted">Aucun chapitre joué {{ periodText(period, SINCE) }}.</p>
      <details v-for="c in chapters" :key="c.pack" class="chapter-skill class-chapter">
        <summary>
          <span class="chapter-icon" aria-hidden="true">{{ c.chapter.icon }}</span>
          <span class="chapter-main">
            <b>{{ c.chapter.title }}</b>
            <small>{{ plural(c.children, "élève") }} · {{ plural(c.mistakes, "erreur") }} · {{ duration(c.seconds) }} de jeu</small>
          </span>
          <span class="figures"><b :class="'rate ' + rateLevel(c.rate)">{{ percent(c.rate) }}</b><small>de réussite</small></span>
        </summary>
        <div class="chapter-body">
          <template v-if="c.missed.length">
            <p class="small"><b>Les plus ratés par la classe :</b></p>
            <ul class="mistakes">
              <li v-for="m in c.missed" :key="m.exercise">
                <p class="question">{{ prompt(c.pack, m.exercise) }}</p>
                <p class="muted small">Raté par {{ plural(m.children, "élève") }} ({{ plural(m.mistakes, "erreur") }})</p>
              </li>
            </ul>
          </template>
          <p v-else class="muted small">Aucune erreur {{ periodText(period, SINCE) }}.</p>
        </div>
      </details>
    </section>

    <ClassroomPosts :classroom-id="classroom.id" />

    <section class="card">
      <h2>Supprimer la classe</h2>
      <p class="muted small">
        En fin d'année, par exemple. Les élèves gardent leur progression ; vous ne la voyez plus, et leurs parents sont
        prévenus par e-mail.
      </p>
      <p v-if="confirming === 'delete'" class="confirm">
        <span>Supprimer « {{ classroom.name }} » ? C'est définitif.</span>
        <button type="button" class="btn ghost small" @click="confirming = null">Annuler</button>
        <button type="button" class="btn small danger" :disabled="busy" @click="remove">Supprimer la classe</button>
      </p>
      <p v-else><button type="button" class="btn ghost small" @click="start('delete')">Supprimer la classe</button></p>
    </section>
  </template>
</template>
