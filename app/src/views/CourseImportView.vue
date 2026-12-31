<script setup lang="ts">
// Importer un chapitre : la consigne à donner à une IA, puis le chapitre collé ou choisi dans un fichier, vérifié par les
// règles des packs du jeu, son niveau, sa matière et ses destinataires. Un chapitre déjà dans l'espace (même chemin)
// se met à jour au lieu d'être créé une seconde fois. Un texte de plusieurs chapitres donne une liste : niveau et
// matière par chapitre, destinataires communs, puis les chapitres sans erreur créés un par un ; un chapitre déjà dans
// l'espace n'en fait partie qu'ajouté comme nouveau, ou se traite seul puis revient à la liste. Un chapitre ajouté ou mis
// à jour depuis la page le reste quand le texte est vérifié de nouveau : il n'est pas renvoyé.
import { computed, markRaw, onMounted, ref, shallowRef, watch } from "vue";
import { useRouter } from "vue-router";
import { api, apiError, call, errorMessage, type ApiError, type Course, type Level, type Schemas } from "../api/client";
import { forgetCourse } from "../catalog";
import { knownCourse, NO_VERSION_WARNING, type ChapterAnalysis } from "../chapter-import";
import { SUBJECT_LABELS, SUBJECTS, type Subject } from "../classrooms";
import ChapterInput from "../components/ChapterInput.vue";
import CourseRecipients from "../components/CourseRecipients.vue";
import PromptBox from "../components/PromptBox.vue";
import { courseErrorText, MAX_COURSES } from "../courses";
import { LEVEL_LABELS, LEVELS } from "../levels";
import { CREATE_PROMPT } from "../llm-prompts";
import { longDate } from "../progress";
import { sessionExpired } from "../session-expired";
import { useSession } from "../stores/session";

/** Un chapitre d'un texte qui en contient plusieurs, et ce que l'adulte en fait. */
interface Item {
  analysis: ChapterAnalysis;
  level: Level | "";
  subject: Subject | "";
  /** Créer un nouveau chapitre même si celui-ci est déjà dans l'espace. */
  asNew: boolean;
  /** Le résultat de son envoi : ajouté, mis à jour (traité seul), refusé par le serveur (avec la raison), ou pas
      envoyé (plafond atteint). */
  result: { kind: "added" } | { kind: "updated" } | { kind: "refused"; reason: string } | { kind: "stopped" } | null;
}

const router = useRouter();
const teacher = computed(() => useSession().adult?.role === "teacher");
const courses = ref<Course[]>([]);
const listError = ref("");
const analysis = shallowRef<ChapterAnalysis | null>(null);
const level = ref<Level | "">("");
const subject = ref<Subject | "">("");
const recipients = ref<Schemas["CourseRecipients"]>({ childIds: [], classroomIds: [] });
/** Créer un nouveau chapitre même si celui-ci est déjà dans l'espace. */
const asNew = ref(false);
const busy = ref(false);
const fieldErrors = ref<Record<string, string>>({});
const sendError = ref("");
/** La version actuelle reçue avec un conflit : la base d'un second envoi, qui remplace en connaissance de cause. */
const conflictVersion = ref<number | null>(null);
/** Les chapitres d'un texte qui en contient plusieurs (vide sinon). */
const items = ref<Item[]>([]);
/** Le chapitre de la liste traité seul : la page le montre comme s'il avait été collé seul. */
const aloneItem = shallowRef<Item | null>(null);
const alone = computed(() => aloneItem.value !== null);
/** Les chapitres ajoutés ou mis à jour depuis cette page, par contenu (voir doneKey) → id du chapitre de l'espace. */
const done = new Map<string, { kind: "added" | "updated"; id: string }>();
const batchError = ref("");

/** Le chapitre de l'espace qui a le même chemin. */
const known = computed(() => knownCourse(analysis.value?.path ?? null, courses.value));
const updating = computed(() => !!known.value?.editable && !asNew.value);
const ready = computed(() => !!analysis.value?.content && (updating.value || (level.value !== "" && subject.value !== "")));
/** Les erreurs du serveur sur d'autres champs que le niveau, la matière et les destinataires. */
const otherErrors = computed(() => Object.entries(fieldErrors.value).filter(([f]) => f !== "level" && f !== "subject" && !f.startsWith("recipients")));
const recipientsError = computed(() => Object.entries(fieldErrors.value).find(([f]) => f.startsWith("recipients"))?.[1] ?? "");

const knownOf = (item: Item): Course | null => knownCourse(item.analysis.path, courses.value);
/** Le chapitre est déjà ajouté ou mis à jour. */
const isDone = (item: Item): boolean => item.result?.kind === "added" || item.result?.kind === "updated";
/** Un contenu sans ses id : une nouvelle analyse du même texte donne d'autres id aux exercices qui n'en avaient pas. */
const doneKey = (content: NonNullable<ChapterAnalysis["content"]>): string => JSON.stringify(content, (k, v: unknown) => (k === "id" ? undefined : v));
function remember(content: NonNullable<ChapterAnalysis["content"]>, kind: "added" | "updated", id: string): void {
  done.set(doneKey(content), { kind, id });
}
function clearRecipients(): void {
  recipients.value = { childIds: [], classroomIds: [] };
}
/** Un chapitre de la liste à créer : sans erreur, pas encore ajouté, nouveau (ou ajouté comme nouveau), niveau et
    matière choisis. */
const readyOf = (item: Item): boolean => !!item.analysis.content && !isDone(item) && (!knownOf(item)?.editable || item.asNew) && item.level !== "" && item.subject !== "";
const toAdd = computed(() => items.value.filter(readyOf));
const added = computed(() => items.value.filter((i) => i.result?.kind === "added").length);
/** Les matières des chapitres à ajouter : un enseignant ne donne plusieurs chapitres à ses classes que d'une même matière. */
const subjects = computed(() => [...new Set(items.value.filter((i) => readyOf(i) && i.subject !== "").map((i) => i.subject as Subject))]);
const mixedSubjects = computed(() => teacher.value && subjects.value.length > 1);
const doneRoute = computed(() => ({ name: "courses", query: { fait: "importes", nombre: String(added.value) } }));

// les destinataires cochés pour d'autres chapitres ou une autre matière ne passent pas d'un formulaire à l'autre : un
// enseignant n'enverrait sinon des classes qui n'ont pas la matière
watch(mixedSubjects, (mixed) => { if (mixed) clearRecipients(); });
watch(updating, clearRecipients);

/** « 2 mondes · 17 exercices ». */
const size = (a: ChapterAnalysis): string => `${a.worlds} monde${a.worlds > 1 ? "s" : ""} · ${a.exercises} exercice${a.exercises > 1 ? "s" : ""}`;
/** « Ajouter les 2 chapitres », « Ajouter 1 chapitre ». */
const addLabel = (n: number): string => (n > 1 ? `Ajouter les ${n} chapitres` : n === 1 ? "Ajouter 1 chapitre" : "Ajouter les chapitres");

onMounted(async () => {
  const { data, response, error: raw } = await call(api.GET("/courses"));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) listError.value = "Vos chapitres n'ont pas pu être chargés : un chapitre déjà importé ne sera pas reconnu. " + errorMessage(e); return; }
  courses.value = data ?? [];
});

/** Les chapitres lus : un seul se traite comme avant (création ou mise à jour), plusieurs donnent la liste. */
function analyzedAll(results: ChapterAnalysis[] | null): void {
  const wasList = items.value.length > 0 && !alone.value;
  aloneItem.value = null;
  batchError.value = "";
  const several = results && results.length > 1 ? results : null;
  items.value = several
    ? several.map((a) => {
      const before = a.content ? done.get(doneKey(a.content)) : undefined;
      return { analysis: markRaw(a), level: a.level ?? "", subject: a.subject ?? "", asNew: false, result: before ? { kind: before.kind } : null };
    })
    : [];
  if (wasList !== !!several) clearRecipients();
  analyzed(several ? null : results?.[0] ?? null);
}

/** Un chapitre de la liste, déjà dans l'espace, traité seul (mis à jour, ou ajouté comme nouveau). */
function updateAlone(item: Item): void {
  aloneItem.value = item;
  clearRecipients();
  analyzed(item.analysis);
}

function backToList(): void {
  aloneItem.value = null;
  clearRecipients();
  analyzed(null);
}

function analyzed(result: ChapterAnalysis | null): void {
  analysis.value = result;
  asNew.value = false;
  conflictVersion.value = null;
  fieldErrors.value = {};
  sendError.value = "";
  if (result?.level) level.value = result.level;
  if (result?.subject) subject.value = result.subject;
}

function failed(e: ApiError): void {
  if (sessionExpired(e)) return;
  fieldErrors.value = e.fields;
  sendError.value = Object.keys(e.fields).length ? "" : courseErrorText(e) ?? errorMessage(e);
}

async function create(): Promise<void> {
  const content = analysis.value?.content;
  if (busy.value || !content || level.value === "" || subject.value === "") return;
  busy.value = true;
  fieldErrors.value = {};
  sendError.value = "";
  const body = { level: level.value, subject: subject.value, content, recipients: recipients.value };
  const { data, response, error: raw } = await call(api.POST("/courses", { body }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e || !data) { if (e) failed(e); return; }
  remember(content, "added", data.id);
  forgetCourse(data.id);
  const item = aloneItem.value;
  if (item) { item.result = { kind: "added" }; backToList(); return; }
  await router.push({ name: "course", params: { id: data.id }, query: { fait: "importe" } });
}

/** La raison d'un refus du serveur, pour un chapitre de la liste. */
function refusal(e: ApiError): string {
  const fields = Object.entries(e.fields);
  return fields.length ? fields.map(([f, m]) => `${f} : ${m}`).join(" ; ") : courseErrorText(e) ?? errorMessage(e);
}

/** Les chapitres prêts de la liste, créés un par un. Le plafond de chapitres atteint arrête l'envoi ; un autre refus
    passe au chapitre suivant. Tous ajoutés : retour à « Mes chapitres » ; sinon la page montre le résultat de chacun. */
async function createAll(): Promise<void> {
  const list = toAdd.value;
  if (busy.value || !list.length) return;
  busy.value = true;
  batchError.value = "";
  const sent = mixedSubjects.value ? { childIds: [], classroomIds: [] } : recipients.value;
  let refused = 0, stopped = false, expired = false;
  for (const [n, item] of list.entries()) {
    const content = item.analysis.content;
    if (!content || item.level === "" || item.subject === "") continue;
    const body = { level: item.level, subject: item.subject, content, recipients: sent };
    const { data, response, error: raw } = await call(api.POST("/courses", { body }));
    const e = apiError(response, raw);
    if (!e && data) { item.result = { kind: "added" }; remember(content, "added", data.id); forgetCourse(data.id); continue; }
    if (e && sessionExpired(e)) { expired = true; break; }
    if (e?.type === "/problems/too-many-courses") {
      for (const rest of list.slice(n)) rest.result = { kind: "stopped" };
      stopped = true;
      batchError.value = "Ajout arrêté. " + refusal(e);
      break;
    }
    refused++;
    item.result = { kind: "refused", reason: e ? refusal(e) : "réponse vide du serveur" };
  }
  busy.value = false;
  if (expired) return;
  if (!stopped && !refused) { await router.push(doneRoute.value); return; }
  if (refused) batchError.value = (batchError.value ? batchError.value + " " : "") + (refused > 1 ? `${refused} chapitres refusés par le serveur : la raison est sous chacun.` : "Un chapitre refusé par le serveur : la raison est sous lui.");
}

async function update(): Promise<void> {
  const content = analysis.value?.content;
  const course = known.value;
  if (busy.value || !content || !course) return;
  busy.value = true;
  fieldErrors.value = {};
  sendError.value = "";
  // la version du fichier téléchargé, s'il la porte (celle donnée à l'IA), sinon celle de la liste lue à l'ouverture
  const baseVersion = conflictVersion.value ?? analysis.value?.version ?? course.version;
  const { data, response, error: raw } = await call(api.PUT("/courses/{courseId}", { params: { path: { courseId: course.id } }, body: { baseVersion, content } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e?.type === "/problems/course-conflict") {
    const current = (raw as Schemas["CourseConflict"]).current;
    // la version actuelle devient la base : un second clic remplace le chapitre en connaissance de cause
    courses.value = courses.value.map((c) => (c.id === current.id ? current : c));
    conflictVersion.value = current.version;
    sendError.value = `Un autre adulte a modifié ce chapitre entre-temps (version ${current.version}, le ${longDate(current.updatedAt)}). Ouvrez-le pour voir ses changements, ou cliquez de nouveau sur « Mettre à jour ce chapitre » pour le remplacer par le vôtre.`;
    return;
  }
  if (e || !data) { if (e) failed(e); return; }
  forgetCourse(data.id);
  courses.value = courses.value.map((c) => (c.id === data.id ? data : c));
  const item = aloneItem.value;
  if (item) { remember(content, "updated", data.id); item.result = { kind: "updated" }; backToList(); return; }
  await router.push({ name: "course", params: { id: data.id }, query: { fait: "maj" } });
}
</script>

<template>
  <RouterLink :to="{ name: 'courses' }" class="back">← Mes chapitres</RouterLink>
  <h1>Importer un chapitre</h1>

  <section class="card">
    <h2>1. Faire écrire le chapitre par une IA</h2>
    <p class="small">
      Copiez cette consigne dans l'assistant d'IA de votre choix, collez votre cours à la fin (texte, ou photo si l'IA
      les lit), puis envoyez. L'IA répond par le chapitre en JSON, ou par plusieurs chapitres (5 au plus) pour un
      cours long ou qui couvre plusieurs notions.
    </p>
    <PromptBox id="create-prompt" label="Consigne pour l'IA" :text="CREATE_PROMPT" />
    <p class="muted small">Relisez le chapitre avec l'enfant : une IA peut se tromper.</p>
  </section>

  <section class="card">
    <h2>2. Coller le chapitre</h2>
    <ChapterInput id="import" multiple @analyzed-all="analyzedAll" />
  </section>

  <section v-if="analysis?.content" class="card">
    <h2>3. Ajouter le chapitre</h2>
    <p v-if="alone">
      <button type="button" class="btn ghost small" @click="backToList">← Revenir aux {{ items.length }} chapitres</button>
    </p>
    <p class="chapter-found">
      <span class="avatar" aria-hidden="true">{{ analysis.content.meta.icon }}</span>
      <span>
        <b>{{ analysis.content.meta.title }}</b><br>
        <small class="muted">
          {{ analysis.worlds }} monde{{ analysis.worlds > 1 ? "s" : "" }} · {{ analysis.exercises }} exercice{{ analysis.exercises > 1 ? "s" : "" }}<template v-if="analysis.addedIds"> · {{ analysis.addedIds }} identifiant{{ analysis.addedIds > 1 ? "s" : "" }} d'exercice ajouté{{ analysis.addedIds > 1 ? "s" : "" }}</template>
        </small>
      </span>
    </p>
    <p v-if="listError" class="note warn">{{ listError }}</p>

    <template v-if="updating && known">
      <p class="note info">
        Ce chapitre est déjà dans votre espace : « {{ known.title }} » (version {{ known.version }}, modifié le
        {{ longDate(known.updatedAt) }}). Le mettre à jour garde ses destinataires et les étoiles des enfants.
      </p>
      <p v-if="analysis.version === null && conflictVersion === null" class="note warn">{{ NO_VERSION_WARNING }}</p>
      <p v-if="sendError" class="note warn" role="alert">{{ sendError }}</p>
      <p class="row-actions">
        <button type="button" class="btn" :disabled="busy" @click="update">Mettre à jour ce chapitre</button>
        <button type="button" class="btn ghost small" @click="asNew = true">Créer plutôt un nouveau chapitre</button>
      </p>
    </template>
    <form v-else novalidate @submit.prevent="create">
      <p v-if="known && !known.editable" class="note info">
        Ce chapitre vous a été donné par un enseignant : vous ne pouvez pas le modifier, mais vous pouvez en créer une copie.
      </p>
      <label for="course-level">Niveau</label>
      <select id="course-level" v-model="level" :aria-invalid="!!fieldErrors.level">
        <option value="" disabled>Choisir…</option>
        <option v-for="l in LEVELS" :key="l" :value="l">{{ LEVEL_LABELS[l] }}</option>
      </select>
      <p v-if="fieldErrors.level" class="field-error" role="alert">{{ fieldErrors.level }}</p>
      <label for="course-subject">Matière</label>
      <select id="course-subject" v-model="subject" :aria-invalid="!!fieldErrors.subject">
        <option value="" disabled>Choisir…</option>
        <option v-for="s in SUBJECTS" :key="s" :value="s">{{ SUBJECT_LABELS[s] }}</option>
      </select>
      <p v-if="fieldErrors.subject" class="field-error" role="alert">{{ fieldErrors.subject }}</p>
      <p class="muted small">Niveau et matière ne changent plus ensuite.</p>
      <CourseRecipients id="import-recipients" v-model="recipients" :subject="subject || null" />
      <p v-if="recipientsError" class="field-error" role="alert">{{ recipientsError }}</p>
      <div v-if="otherErrors.length" class="note warn" role="alert">
        <p><b>Le serveur refuse ce chapitre :</b></p>
        <ul class="error-list">
          <li v-for="[field, message] in otherErrors" :key="field">{{ field }} : {{ message }}</li>
        </ul>
      </div>
      <p v-if="sendError" class="note warn" role="alert">{{ sendError }}</p>
      <button type="submit" class="btn" :disabled="busy || !ready">Ajouter le chapitre</button>
    </form>
  </section>

  <section v-if="items.length && !alone" class="card">
    <h2>3. Ajouter les chapitres</h2>
    <p v-if="listError" class="note warn">{{ listError }}</p>
    <ol class="import-list">
      <li v-for="(item, i) in items" :key="i" class="import-item">
        <p class="chapter-found">
          <span class="avatar" aria-hidden="true">{{ item.analysis.content?.meta.icon ?? "📄" }}</span>
          <span>
            <b>{{ item.analysis.title ?? "Chapitre " + (i + 1) }}</b><br>
            <small class="muted">
              {{ item.level ? LEVEL_LABELS[item.level] : "Niveau à choisir" }} · {{ item.subject ? SUBJECT_LABELS[item.subject] : "matière à choisir" }} · {{ size(item.analysis) }}<template v-if="item.analysis.addedIds"> · {{ item.analysis.addedIds }} identifiant{{ item.analysis.addedIds > 1 ? "s" : "" }} d'exercice ajouté{{ item.analysis.addedIds > 1 ? "s" : "" }}</template>
            </small>
          </span>
        </p>
        <p v-if="item.result?.kind === 'added'" class="note ok">Ajouté.</p>
        <p v-else-if="item.result?.kind === 'updated'" class="note ok">Mis à jour.</p>
        <p v-else-if="item.result?.kind === 'refused'" class="note warn">Refusé : {{ item.result.reason }}</p>
        <p v-else-if="item.result?.kind === 'stopped'" class="note warn">Pas ajouté : limite de {{ MAX_COURSES }} chapitres atteinte.</p>
        <div v-if="item.analysis.errors.length" class="note warn">
          <p><b>{{ item.analysis.errors.length > 1 ? item.analysis.errors.length + " erreurs empêchent l'ajout de ce chapitre :" : "Une erreur empêche l'ajout de ce chapitre :" }}</b></p>
          <ul class="error-list">
            <li v-for="(e, j) in item.analysis.errors" :key="j">{{ e }}</li>
          </ul>
        </div>
        <details v-if="item.analysis.warnings.length" class="tips">
          <summary>{{ item.analysis.warnings.length > 1 ? item.analysis.warnings.length + " conseils" : "Un conseil" }} (n'empêchent pas l'ajout)</summary>
          <ul class="error-list small">
            <li v-for="(w, j) in item.analysis.warnings" :key="j">{{ w }}</li>
          </ul>
        </details>
        <template v-if="item.analysis.content && !isDone(item)">
          <div v-if="knownOf(item)?.editable && !item.asNew" class="note info">
            <p>
              Déjà dans votre espace : « {{ knownOf(item)?.title }} » (version {{ knownOf(item)?.version }}). Il n'est pas
              ajouté avec les autres : ajoutez-le comme un nouveau chapitre, ou mettez-le à jour seul.
            </p>
            <p class="row-actions">
              <button type="button" class="btn ghost small" :disabled="busy" @click="item.asNew = true">L'ajouter comme nouveau chapitre</button>
              <button type="button" class="btn ghost small" :disabled="busy" @click="updateAlone(item)">Le mettre à jour seul</button>
            </p>
          </div>
          <template v-else>
            <p v-if="knownOf(item) && !knownOf(item)?.editable" class="note info">Donné par un enseignant : ce chapitre sera ajouté comme une copie.</p>
            <div class="import-fields">
              <div>
                <label :for="'import-' + i + '-level'">Niveau</label>
                <select :id="'import-' + i + '-level'" v-model="item.level" :disabled="busy">
                  <option value="" disabled>Choisir…</option>
                  <option v-for="l in LEVELS" :key="l" :value="l">{{ LEVEL_LABELS[l] }}</option>
                </select>
              </div>
              <div>
                <label :for="'import-' + i + '-subject'">Matière</label>
                <select :id="'import-' + i + '-subject'" v-model="item.subject" :disabled="busy">
                  <option value="" disabled>Choisir…</option>
                  <option v-for="s in SUBJECTS" :key="s" :value="s">{{ SUBJECT_LABELS[s] }}</option>
                </select>
              </div>
            </div>
          </template>
        </template>
      </li>
    </ol>
    <p class="muted small">Niveau et matière ne changent plus ensuite.</p>
    <p v-if="mixedSubjects" class="note info">
      Ces chapitres n'ont pas tous la même matière : ils seront ajoutés sans destinataire. Donnez-les ensuite à vos
      classes depuis la page de chacun, ou choisissez la même matière pour tous.
    </p>
    <CourseRecipients v-else id="import-recipients" v-model="recipients" :subject="subjects[0] ?? null" />
    <p v-if="batchError" class="note warn" role="alert">{{ batchError }}</p>
    <p class="muted small" role="status">
      {{ toAdd.length > 1 ? toAdd.length + " chapitres" : toAdd.length + " chapitre" }} sur {{ items.length }} {{ toAdd.length > 1 ? "seront ajoutés" : "sera ajouté" }}.
    </p>
    <p class="row-actions">
      <button type="button" class="btn" :disabled="busy || !toAdd.length" @click="createAll">{{ addLabel(toAdd.length) }}</button>
      <RouterLink v-if="added && !busy" :to="doneRoute" class="btn ghost">Voir Mes chapitres ({{ added }} ajouté{{ added > 1 ? "s" : "" }})</RouterLink>
    </p>
  </section>
</template>
