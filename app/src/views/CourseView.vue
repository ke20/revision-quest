<script setup lang="ts">
// Un chapitre : ses informations, son contenu résumé, son téléchargement en JSON (pour le faire modifier par une IA)
// et, s'il est modifiable, sa mise à jour depuis un fichier ou un texte collé, ses destinataires et sa suppression.
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api, apiError, call, errorMessage, type ApiError, type CourseDetail, type Schemas } from "../api/client";
import { forgetCourse, packMarkup } from "../catalog";
import { download, NO_VERSION_WARNING, worldsSummary, type ChapterAnalysis } from "../chapter-import";
import { SUBJECT_LABELS } from "../classrooms";
import ChapterInput from "../components/ChapterInput.vue";
import CourseRecipients from "../components/CourseRecipients.vue";
import PromptBox from "../components/PromptBox.vue";
import { courseErrorText, recipientsText } from "../courses";
import { LEVEL_LABELS } from "../levels";
import { UPDATE_PROMPT } from "../llm-prompts";
import { longDate } from "../progress";
import { sessionExpired } from "../session-expired";

const props = defineProps<{ id: string }>();
const route = useRoute();
const router = useRouter();
const course = shallowRef<CourseDetail | null>(null);
const error = ref("");
const done = ref(route.query.fait === "importe" ? "Chapitre importé." : route.query.fait === "maj" ? "Chapitre mis à jour." : "");
const actionError = ref("");
const busy = ref(false);
const confirming = ref(false);

/** La mise à jour : le chapitre lu (valide, même chemin), son message de refus ou de conflit. */
const analysis = shallowRef<ChapterAnalysis | null>(null);
const updateError = ref("");
const updateKey = ref(0);
/** La version actuelle reçue avec un conflit : la base d'un second envoi, qui remplace en connaissance de cause. */
const conflictVersion = ref<number | null>(null);

const recipients = ref<Schemas["CourseRecipients"]>({ childIds: [], classroomIds: [] });
const recipientsMessage = ref("");
const recipientsError = ref("");

const worlds = computed(() => (course.value ? worldsSummary(course.value.content) : []));
/** Le chapitre lu a le chemin de celui-ci : il peut le remplacer. */
const samePath = computed(() => !!analysis.value?.content && analysis.value.path === course.value?.path);

onMounted(async () => {
  const { data, response, error: raw } = await call(api.GET("/courses/{courseId}", { params: { path: { courseId: props.id } } }));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = e.status === 404 ? "Ce chapitre n'existe pas, ou vous ne le voyez pas." : errorMessage(e); return; }
  if (data) show(data);
});

/** Le chapitre affiché ; ses destinataires deviennent ceux cochés. */
function show(c: CourseDetail): void {
  course.value = c;
  recipients.value = { childIds: c.children.map((x) => x.childId), classroomIds: c.classrooms.map((x) => x.classroomId) };
}

watch(analysis, (a) => {
  updateError.value = "";
  conflictVersion.value = null;
  if (!a?.content || !course.value) return;
  if (a.path === null) updateError.value = `Ce chapitre n'a pas de « path » : pour le mettre à jour, il faut celui de ce chapitre (${course.value.path}). Repartez du fichier téléchargé ci-dessus.`;
  else if (a.path !== course.value.path) updateError.value = `Ce texte est un autre chapitre (path « ${a.path} »), pas celui-ci (« ${course.value.path} »). Pour l'ajouter à part, importez-le depuis « Mes chapitres ».`;
});

function save(): void {
  const c = course.value;
  if (!c) return;
  const file = download(c);
  const url = URL.createObjectURL(new Blob([file.text], { type: "application/json" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Une erreur d'action : un chapitre supprimé entre-temps (404) le dit à la place de la page. */
function failed(e: ApiError): string {
  if (sessionExpired(e)) return "";
  if (e.status === 404) { error.value = "Ce chapitre n'existe plus."; return ""; }
  return courseErrorText(e) ?? errorMessage(e);
}

async function update(): Promise<void> {
  const c = course.value;
  const content = analysis.value?.content;
  if (busy.value || !c || !content || !samePath.value) return;
  busy.value = true;
  updateError.value = "";
  done.value = "";
  // la version du fichier téléchargé, s'il la porte : un changement fait depuis par un autre adulte donne un conflit
  const baseVersion = conflictVersion.value ?? analysis.value?.version ?? c.version;
  const { data, response, error: raw } = await call(api.PUT("/courses/{courseId}", { params: { path: { courseId: c.id } }, body: { baseVersion, content } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e?.type === "/problems/course-conflict") {
    const current = (raw as Schemas["CourseConflict"]).current;
    forgetCourse(current.id);
    show(current);
    conflictVersion.value = current.version;
    updateError.value = `Un autre adulte a modifié ce chapitre entre-temps : la page montre maintenant sa version ${current.version}, du ${longDate(current.updatedAt)}. Vérifiez-la ; « Mettre à jour le chapitre » la remplacera par le vôtre.`;
    return;
  }
  if (e) {
    const fields = Object.entries(e.fields);
    updateError.value = fields.length ? "Le serveur refuse ce chapitre : " + fields.map(([f, m]) => f + " : " + m).join(" ; ") : failed(e);
    return;
  }
  if (!data) return;
  forgetCourse(data.id);
  show(data);
  analysis.value = null;
  updateKey.value++;
  done.value = "Chapitre mis à jour (version " + data.version + ").";
}

async function saveRecipients(): Promise<void> {
  const c = course.value;
  if (busy.value || !c) return;
  busy.value = true;
  recipientsMessage.value = "";
  recipientsError.value = "";
  const { data, response, error: raw } = await call(api.PUT("/courses/{courseId}/recipients", { params: { path: { courseId: c.id } }, body: recipients.value }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e) {
    const fields = Object.values(e.fields);
    recipientsError.value = fields.length ? fields.join(" ") : failed(e);
    return;
  }
  // 204 : enregistré, mais plus aucun de ses enfants ne le reçoit et il n'en est pas l'auteur
  if (response?.status === 204) {
    forgetCourse(c.id);
    await router.push({ name: "courses", query: { fait: "retire" } });
    return;
  }
  if (!data) return;
  // seulement les destinataires : la version et le contenu affichés restent ceux lus, base d'une mise à jour (un
  // changement fait entre-temps par un autre adulte donne un conflit)
  show({ ...c, children: data.children, classrooms: data.classrooms });
  recipientsMessage.value = "Destinataires enregistrés.";
}

async function remove(): Promise<void> {
  const c = course.value;
  if (busy.value || !c) return;
  busy.value = true;
  const { response, error: raw } = await call(api.DELETE("/courses/{courseId}", { params: { path: { courseId: c.id } } }));
  busy.value = false;
  confirming.value = false;
  const e = apiError(response, raw);
  // déjà supprimé : 404, comme supprimé
  if (e && e.status !== 404) { actionError.value = failed(e); return; }
  forgetCourse(c.id);
  await router.push({ name: "courses", query: { fait: "supprime" } });
}
</script>

<template>
  <section v-if="error" class="card narrow">
    <p class="note warn" role="alert">{{ error }}</p>
    <RouterLink :to="{ name: 'courses' }" class="btn ghost">← Mes chapitres</RouterLink>
  </section>
  <p v-else-if="!course" class="muted">Chargement…</p>
  <template v-else>
    <RouterLink :to="{ name: 'courses' }" class="back">← Mes chapitres</RouterLink>
    <header class="card">
      <div class="child-head">
        <span class="avatar big" aria-hidden="true">{{ course.icon }}</span>
        <div class="child-main">
          <h1>{{ course.title }}</h1>
          <p class="muted">{{ LEVEL_LABELS[course.level] }} · {{ SUBJECT_LABELS[course.subject] }}</p>
        </div>
      </div>
      <p v-if="!course.editable" class="note info">
        <span class="tag">Donné par l'enseignant</span> Ce chapitre est donné à votre enfant par son enseignant : vous
        pouvez le lire et le télécharger, pas le modifier.
      </p>
      <ul class="facts">
        <li>Pour : {{ recipientsText(course) }}</li>
        <li>Modifié le {{ longDate(course.updatedAt) }} (version {{ course.version }})</li>
        <li>Ajouté le {{ longDate(course.createdAt) }} par {{ course.authorHint ?? "un compte supprimé" }}</li>
      </ul>
    </header>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>
    <p v-if="actionError" class="note warn" role="alert">{{ actionError }}</p>

    <section class="card">
      <h2>Contenu</h2>
      <p>{{ course.content.meta.description }}</p>
      <ol class="course-worlds">
        <li v-for="w in worlds" :key="w.id">
          <b>{{ packMarkup(w.title) }}</b>
          <span class="muted small"> · {{ w.exercises }} exercice{{ w.exercises > 1 ? "s" : "" }}</span>
          <span v-if="w.boss" class="tag">Contrôle final</span>
        </li>
      </ol>
      <p class="row-actions">
        <button type="button" class="btn small" @click="save">Télécharger</button>
        <span class="muted small">Le chapitre en JSON, à joindre à une IA pour le faire modifier.</span>
      </p>
    </section>

    <section v-if="course.editable" class="card">
      <h2>Mettre à jour</h2>
      <p class="small">
        Téléchargez le chapitre, joignez le fichier à l'assistant d'IA de votre choix avec cette consigne et ce qu'il
        faut changer, puis collez sa réponse ou choisissez le fichier modifié.
      </p>
      <details class="tips">
        <summary>Consigne pour l'IA</summary>
        <PromptBox id="update-prompt" label="Consigne pour modifier le chapitre" :text="UPDATE_PROMPT" />
      </details>
      <ChapterInput id="update" :key="updateKey" @analyzed="analysis = $event" />
      <p v-if="updateError" class="note warn" role="alert">{{ updateError }}</p>
      <p v-if="samePath && analysis?.version === null && conflictVersion === null" class="note warn">{{ NO_VERSION_WARNING }}</p>
      <button v-if="samePath" type="button" class="btn" :disabled="busy" @click="update">Mettre à jour le chapitre</button>
    </section>

    <section v-if="course.editable" class="card">
      <h2>Destinataires</h2>
      <form novalidate @submit.prevent="saveRecipients">
        <CourseRecipients id="course-recipients" v-model="recipients" :subject="course.subject" />
        <p v-if="recipientsError" class="note warn" role="alert">{{ recipientsError }}</p>
        <p v-if="recipientsMessage" class="note ok" role="status">{{ recipientsMessage }}</p>
        <button type="submit" class="btn" :disabled="busy">Enregistrer les destinataires</button>
      </form>
    </section>

    <section v-if="course.editable" class="card">
      <h2>Supprimer le chapitre</h2>
      <p class="muted small">Pour tous ses destinataires. Les étoiles gagnées restent dans le jeu des enfants.</p>
      <p v-if="confirming" class="confirm">
        <span>Supprimer « {{ course.title }} » ? C'est définitif.</span>
        <button type="button" class="btn ghost small" @click="confirming = false">Annuler</button>
        <button type="button" class="btn small danger" :disabled="busy" @click="remove">Supprimer le chapitre</button>
      </p>
      <p v-else><button type="button" class="btn ghost small" @click="confirming = true">Supprimer le chapitre</button></p>
    </section>
  </template>
</template>
