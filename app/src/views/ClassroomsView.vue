<script setup lang="ts">
// Les classes de l'adulte (enseignant) et la création d'une classe : son nom et ses matières, fixées une fois pour
// toutes (ce sont celles que les parents acceptent en rattachant leur enfant).
import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api, call, errorMessage, type Schemas } from "../api/client";
import { MAX_CLASSROOMS, pupils, SUBJECT_LABELS, SUBJECTS, subjectsText, type Subject } from "../classrooms";
import { groups } from "../codes";
import { sessionExpired } from "../session-expired";
import { useClassrooms } from "../stores/classrooms";

const classrooms = useClassrooms();
const router = useRouter();
const route = useRoute();
const error = ref("");
const done = computed(() => (route.query.fait === "supprimee" ? "Classe supprimée." : ""));

const name = ref("");
const all = ref(false);
const chosen = ref<Subject[]>([]);
const nameError = ref("");
const subjectsError = ref("");
const createError = ref("");
const busy = ref(false);
const ready = computed(() => name.value.trim() !== "" && (all.value || chosen.value.length > 0));

/** Les invitations de parent reçues à cette adresse : un compte enseignant ne peut pas les accepter. */
const invitations = ref<Schemas["ReceivedInvitation"][]>([]);

onMounted(async () => {
  const e = await classrooms.load();
  if (e && !sessionExpired(e)) error.value = errorMessage(e);
  // une simple note : si elle ne se charge pas, la page reste utilisable sans elle
  const { data, response } = await call(api.GET("/me/invitations"));
  if (response?.ok && data) invitations.value = data;
});

async function create(): Promise<void> {
  if (busy.value || !ready.value) return;
  busy.value = true;
  nameError.value = "";
  subjectsError.value = "";
  createError.value = "";
  // les matières dans l'ordre du jeu, quel que soit l'ordre des clics
  const subjects = all.value ? null : SUBJECTS.filter((s) => chosen.value.includes(s));
  const { classroom, error: e } = await classrooms.create({ name: name.value.trim(), subjects });
  busy.value = false;
  if (classroom) { await router.push({ name: "classroom", params: { id: classroom.id } }); return; }
  if (!e || sessionExpired(e)) return;
  if (e.fields.name || e.fields.subjects) {
    nameError.value = e.fields.name ?? "";
    subjectsError.value = e.fields.subjects ?? "";
  } else if (e.type === "/problems/too-many-classrooms") createError.value = "Vous avez déjà " + MAX_CLASSROOMS + " classes : c'est le maximum par compte.";
  else createError.value = errorMessage(e);
}
</script>

<template>
  <section>
    <h1>Mes classes</h1>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>
    <p v-if="invitations.length" class="note warn">
      {{ invitations.length > 1 ? invitations.length + " invitations à suivre un enfant attendent" : "Une invitation à suivre un enfant attend" }}
      à cette adresse (de {{ [...new Set(invitations.map((i) => i.invitedByHint))].join(", ") }}). Un compte enseignant ne
      suit pas d'enfant : demandez à être invité à votre adresse personnelle, puis connectez-vous avec elle.
    </p>
    <p class="note info">
      Créez une classe, puis donnez son code aux parents de vos élèves (dans le cahier de liaison, par exemple). Chaque
      parent y rattache son enfant depuis son espace, avec le nom que vous verrez. Vous voyez la progression des élèves
      dans les matières de la classe, à partir de leur rattachement.
    </p>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!classrooms.loaded" class="muted">Chargement…</p>
    <ul v-else-if="classrooms.list.length" class="children">
      <li v-for="c in classrooms.list" :key="c.id">
        <RouterLink :to="{ name: 'classroom', params: { id: c.id } }" class="child-card">
          <span class="child-main">
            <b>{{ c.name }}</b>
            <small>{{ subjectsText(c.subjects) }} · {{ pupils(c.childCount) }} · code <span class="code">{{ groups(c.joinCode) }}</span></small>
          </span>
          <span class="chev" aria-hidden="true">›</span>
        </RouterLink>
      </li>
    </ul>
    <p v-else class="muted">Pas encore de classe.</p>

    <section v-if="classrooms.loaded" class="card new-classroom">
      <h2>Nouvelle classe</h2>
      <p v-if="classrooms.list.length >= MAX_CLASSROOMS" class="muted">{{ MAX_CLASSROOMS }} classes au plus par compte.</p>
      <form v-else novalidate @submit.prevent="create">
        <label for="classroom-name">Nom de la classe</label>
        <input id="classroom-name" v-model="name" type="text" maxlength="60" autocomplete="off" placeholder="CM2 B, 5e B — anglais…" :aria-invalid="!!nameError" aria-describedby="classroom-name-help">
        <p v-if="nameError" class="field-error" role="alert">{{ nameError }}</p>
        <p id="classroom-name-help" class="muted small">Jamais le nom de l'école.</p>

        <fieldset class="subjects" aria-describedby="subjects-help">
          <legend>Matières</legend>
          <label class="check"><input v-model="all" type="checkbox"> Toutes les matières (professeur des écoles)</label>
          <template v-if="!all">
            <label v-for="s in SUBJECTS" :key="s" class="check"><input v-model="chosen" type="checkbox" :value="s"> {{ SUBJECT_LABELS[s] }}</label>
          </template>
        </fieldset>
        <p v-if="subjectsError" class="field-error" role="alert">{{ subjectsError }}</p>
        <p id="subjects-help" class="muted small">
          Vous ne verrez que les chapitres de ces matières. Elles ne changent plus ensuite : ce sont celles que les
          parents acceptent en rattachant leur enfant.
        </p>
        <p v-if="createError" class="note warn" role="alert">{{ createError }}</p>
        <button type="submit" class="btn" :disabled="busy || !ready">Créer la classe</button>
      </form>
    </section>
  </section>
</template>
