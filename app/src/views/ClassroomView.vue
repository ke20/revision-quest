<script setup lang="ts">
// Une classe, pour son enseignant : son nom, son code pour les parents, ses élèves (rattachés par leurs parents), et
// la suppression de la classe en fin d'année.
import { onMounted, ref, shallowRef } from "vue";
import { useRouter } from "vue-router";
import { api, apiError, call, errorMessage, type Classroom, type ClassroomDetail, type Schemas } from "../api/client";
import { MAX_CLASSROOM_CHILDREN, subjectsText } from "../classrooms";
import { groups } from "../codes";
import { LEVEL_LABELS } from "../levels";
import { longDate } from "../progress";
import { sessionExpired } from "../session-expired";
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

onMounted(async () => {
  const { data, response, error: raw } = await call(api.GET("/classrooms/{classroomId}", { params: { path: { classroomId: props.id } } }));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = e.status === 404 ? "Cette classe n'existe pas, ou vous n'en êtes pas l'enseignant." : errorMessage(e); return; }
  classroom.value = data ?? null;
});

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

    <section class="card">
      <h2>Élèves ({{ classroom.children.length }} / {{ MAX_CLASSROOM_CHILDREN }})</h2>
      <p v-if="!classroom.children.length" class="muted">Aucun élève pour l'instant : donnez le code aux parents.</p>
      <ul v-else class="guardians">
        <li v-for="m in classroom.children" :key="m.childId">
          <div class="device-main">
            <b>{{ m.displayName }}</b> <span class="tag">{{ LEVEL_LABELS[m.level] }}</span>
            <span class="muted small">Rattaché par ses parents le {{ longDate(m.joinedAt) }}</span>
          </div>
          <p v-if="typeof confirming === 'object' && confirming?.child === m.childId" class="confirm">
            <span>Retirer {{ m.displayName }} de la classe ? Vous ne verrez plus sa progression ; ses parents sont prévenus par e-mail.</span>
            <button type="button" class="btn ghost small" @click="confirming = null">Annuler</button>
            <button type="button" class="btn small danger" :disabled="busy" @click="removeChild(m)">Retirer</button>
          </p>
          <p v-else class="row-actions"><button type="button" class="btn ghost small" @click="start({ child: m.childId })">Retirer de la classe</button></p>
        </li>
      </ul>
    </section>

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
