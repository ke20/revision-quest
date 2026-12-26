<script setup lang="ts">
// Importer un chapitre : la consigne à donner à une IA, puis le chapitre collé ou choisi dans un fichier, vérifié par les
// règles des packs du jeu, son niveau, sa matière et ses destinataires. Un chapitre déjà dans l'espace (même chemin)
// se met à jour au lieu d'être créé une seconde fois.
import { computed, onMounted, ref, shallowRef } from "vue";
import { useRouter } from "vue-router";
import { api, apiError, call, errorMessage, type ApiError, type Course, type Level, type Schemas } from "../api/client";
import { knownCourse, NO_VERSION_WARNING, type ChapterAnalysis } from "../chapter-import";
import { SUBJECT_LABELS, SUBJECTS, type Subject } from "../classrooms";
import ChapterInput from "../components/ChapterInput.vue";
import CourseRecipients from "../components/CourseRecipients.vue";
import PromptBox from "../components/PromptBox.vue";
import { courseErrorText } from "../courses";
import { LEVEL_LABELS, LEVELS } from "../levels";
import { CREATE_PROMPT } from "../llm-prompts";
import { longDate } from "../progress";
import { sessionExpired } from "../session-expired";

const router = useRouter();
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

/** Le chapitre de l'espace qui a le même chemin. */
const known = computed(() => knownCourse(analysis.value?.path ?? null, courses.value));
const updating = computed(() => !!known.value?.editable && !asNew.value);
const ready = computed(() => !!analysis.value?.content && (updating.value || (level.value !== "" && subject.value !== "")));
/** Les erreurs du serveur sur d'autres champs que le niveau, la matière et les destinataires. */
const otherErrors = computed(() => Object.entries(fieldErrors.value).filter(([f]) => f !== "level" && f !== "subject" && !f.startsWith("recipients")));
const recipientsError = computed(() => Object.entries(fieldErrors.value).find(([f]) => f.startsWith("recipients"))?.[1] ?? "");

onMounted(async () => {
  const { data, response, error: raw } = await call(api.GET("/courses"));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) listError.value = "Vos chapitres n'ont pas pu être chargés : un chapitre déjà importé ne sera pas reconnu. " + errorMessage(e); return; }
  courses.value = data ?? [];
});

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
  await router.push({ name: "course", params: { id: data.id }, query: { fait: "importe" } });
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
      les lit), puis envoyez. L'IA répond par le chapitre, en JSON.
    </p>
    <PromptBox id="create-prompt" label="Consigne pour l'IA" :text="CREATE_PROMPT" />
    <p class="muted small">Relisez le chapitre avec l'enfant : une IA peut se tromper.</p>
  </section>

  <section class="card">
    <h2>2. Coller le chapitre</h2>
    <ChapterInput id="import" @analyzed="analyzed" />
  </section>

  <section v-if="analysis?.content" class="card">
    <h2>3. Ajouter le chapitre</h2>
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
</template>
