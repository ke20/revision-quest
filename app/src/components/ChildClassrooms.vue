<script setup lang="ts">
// Les classes d'un enfant : l'enseignant de chacune voit sa progression dans les matières de la classe, depuis le
// rattachement. Un parent le rattache avec le code donné par l'enseignant (aperçu de la classe, nom vu par
// l'enseignant, accord explicite) ou l'en retire ; les autres parents sont prévenus par e-mail. Bloqué sur les postes
// d'une classe (5 codes faux) : un nouveau code, choisi sur la page du code, le débloque.
import { computed, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type Child, type ChildClassroom, type Schemas } from "../api/client";
import { MAX_CHILD_CLASSROOMS, MAX_CLASSROOM_CHILDREN, subjectsPhrase, subjectsText } from "../classrooms";
import { joinCode } from "../codes";
import { longDate } from "../progress";
import { sessionExpired } from "../session-expired";

const props = defineProps<{ child: Child }>();
const list = ref<ChildClassroom[]>([...props.child.classrooms]);
const others = computed(() => props.child.guardians.length > 1);

/** La classe dont le retrait attend une confirmation. */
const leaving = ref<string | null>(null);
const typed = ref("");
const codeError = ref("");
/** La classe trouvée par son code (et ce code), avant de rattacher l'enfant. */
const preview = shallowRef<{ code: string; classroom: Schemas["ClassroomPreview"] } | null>(null);
const displayName = ref("");
const nameError = ref("");
const error = ref("");
const done = ref("");
const busy = ref(false);
const full = computed(() => list.value.length >= MAX_CHILD_CLASSROOMS);
const fullClass = "Cette classe a déjà " + MAX_CLASSROOM_CHILDREN + " élèves : elle est complète.";
const unknownCode = "Aucune classe avec ce code. Vérifiez-le auprès de l'enseignant.";

function reset(): void {
  error.value = "";
  done.value = "";
  codeError.value = "";
  nameError.value = "";
}

async function look(): Promise<void> {
  if (busy.value || !typed.value.trim()) return;
  reset();
  leaving.value = null;
  const code = joinCode(typed.value);
  if (!code) { codeError.value = "Le code a 6 caractères, lettres et chiffres (sans 0, O, 1 ni I)."; return; }
  busy.value = true;
  const { data, response, error: raw } = await call(api.GET("/classroom-codes/{joinCode}", { params: { path: { joinCode: code } } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e) {
    if (sessionExpired(e)) return;
    if (e.status === 404) codeError.value = unknownCode;
    else error.value = errorMessage(e);
    return;
  }
  if (!data) return;
  preview.value = { code, classroom: data };
  displayName.value = "";
}

function cancel(): void {
  preview.value = null;
  reset();
}

async function join(): Promise<void> {
  const p = preview.value;
  if (!p || busy.value || !displayName.value.trim()) return;
  reset();
  busy.value = true;
  const { data, response, error: raw } = await call(api.POST("/children/{childId}/classrooms", { params: { path: { childId: props.child.id } }, body: { joinCode: p.code, displayName: displayName.value.trim() } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e) {
    if (sessionExpired(e)) return;
    if (e.fields.displayName) nameError.value = e.fields.displayName;
    else if (e.type === "/problems/display-name-taken") nameError.value = "Ce nom est déjà pris dans la classe. Ajoutez une initiale, par exemple.";
    else if (e.status === 404 || e.fields.joinCode) { preview.value = null; codeError.value = unknownCode; }
    else if (e.type === "/problems/already-in-classroom") error.value = props.child.pseudo + " est déjà dans cette classe.";
    else if (e.type === "/problems/classroom-full") error.value = fullClass;
    else if (e.type === "/problems/child-in-too-many-classrooms") error.value = props.child.pseudo + " est déjà dans " + MAX_CHILD_CLASSROOMS + " classes : c'est le maximum.";
    else error.value = errorMessage(e);
    return;
  }
  if (!data) return;
  list.value = [...list.value.filter((c) => c.classroomId !== data.classroomId), data];
  done.value = props.child.pseudo + " fait maintenant partie de « " + data.name + " ».";
  preview.value = null;
  typed.value = "";
}

async function leave(c: ChildClassroom): Promise<void> {
  if (busy.value) return;
  reset();
  busy.value = true;
  const { response, error: raw } = await call(api.DELETE("/children/{childId}/classrooms/{classroomId}", { params: { path: { childId: props.child.id, classroomId: c.classroomId } } }));
  busy.value = false;
  leaving.value = null;
  const e = apiError(response, raw);
  // déjà retiré (par l'enseignant, ou classe supprimée) : 404, comme retiré
  if (e && e.status !== 404) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  list.value = list.value.filter((x) => x.classroomId !== c.classroomId);
  done.value = props.child.pseudo + " ne fait plus partie de « " + c.name + " ».";
}
</script>

<template>
  <section id="classes" class="card">
    <h2>Classes</h2>
    <p class="muted small">
      L'enseignant d'une classe voit la progression de {{ child.pseudo }} dans les matières de la classe, depuis le
      rattachement, sous le nom que vous avez choisi.
    </p>
    <p v-if="!list.length" class="muted">Aucune classe.</p>
    <ul v-else class="guardians">
      <li v-for="c in list" :key="c.classroomId">
        <div class="device-main">
          <b>{{ c.name }}</b> <span class="tag">{{ subjectsText(c.subjects) }}</span>
          <span class="muted small">Enseignant : <span class="email">{{ c.teacherHint }}</span> · vu comme « {{ c.displayName }} » · depuis le {{ longDate(c.joinedAt) }}</span>
        </div>
        <p v-if="c.blocked" class="note warn small">
          Bloqué sur les postes de cette classe (5 codes faux) :
          <RouterLink :to="{ name: 'child-pin', params: { id: child.id } }">choisissez un nouveau code avec lui</RouterLink>.
        </p>
        <p v-if="leaving === c.classroomId" class="confirm">
          <span>Retirer {{ child.pseudo }} de « {{ c.name }} » ? L'enseignant ne verra plus sa progression.<template v-if="others"> Les autres parents sont prévenus par e-mail.</template></span>
          <button type="button" class="btn ghost small" @click="leaving = null">Annuler</button>
          <button type="button" class="btn small danger" :disabled="busy" @click="leave(c)">Retirer</button>
        </p>
        <p v-else class="row-actions"><button type="button" class="btn ghost small" @click="leaving = c.classroomId; reset()">Retirer de cette classe</button></p>
      </li>
    </ul>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>

    <h3>Rattacher à une classe</h3>
    <p v-if="full" class="muted small">{{ child.pseudo }} est déjà dans {{ MAX_CHILD_CLASSROOMS }} classes : c'est le maximum.</p>
    <form v-else-if="!preview" class="rename" novalidate @submit.prevent="look">
      <label for="join-code" class="sr-only">Code de la classe</label>
      <input id="join-code" v-model="typed" type="text" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="K7P-2QX" :aria-invalid="!!codeError" aria-describedby="join-code-help">
      <button type="submit" class="btn small" :disabled="busy || !typed.trim()">Voir la classe</button>
      <p v-if="codeError" class="field-error" role="alert">{{ codeError }}</p>
    </form>
    <p v-if="!full && !preview" id="join-code-help" class="muted small">Le code de 6 caractères donné par l'enseignant.</p>

    <div v-if="preview" class="classroom-preview">
      <p><b>{{ preview.classroom.name }}</b> <span class="tag">{{ subjectsText(preview.classroom.subjects) }}</span></p>
      <p class="muted small">Enseignant : <span class="email">{{ preview.classroom.teacherHint }}</span></p>
      <template v-if="preview.classroom.full">
        <p class="note warn" role="alert">{{ fullClass }}</p>
        <p class="row-actions"><button type="button" class="btn ghost small" @click="cancel">Annuler</button></p>
      </template>
      <form v-else novalidate @submit.prevent="join">
        <label for="display-name">Nom que verra l'enseignant</label>
        <input id="display-name" v-model="displayName" type="text" maxlength="30" autocomplete="off" placeholder="Prénom et initiale : Léo B." :aria-invalid="!!nameError" aria-describedby="display-name-help">
        <p v-if="nameError" class="field-error" role="alert">{{ nameError }}</p>
        <p id="display-name-help" class="muted small">Son prénom et une initiale, par exemple ; jamais le nom de famille. Vu par l'enseignant et sur les postes de la classe ; unique dans la classe.</p>
        <p class="note info">
          L'enseignant ({{ preview.classroom.teacherHint }}) verra la progression de {{ child.pseudo }}
          {{ subjectsPhrase(preview.classroom.subjects) }} à partir d'aujourd'hui, étoiles déjà obtenues comprises.<template v-if="others"> Les autres parents seront prévenus.</template>
        </p>
        <div class="actions">
          <button type="button" class="btn ghost" @click="cancel">Annuler</button>
          <button type="submit" class="btn" :disabled="busy || !displayName.trim()">Rattacher {{ child.pseudo }}</button>
        </div>
      </form>
    </div>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
  </section>
</template>
