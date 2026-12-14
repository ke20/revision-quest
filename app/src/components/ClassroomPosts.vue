<script setup lang="ts">
// Les postes de la classe : les ordinateurs de l'école où les élèves ouvrent leur partie (leur nom dans la liste de la
// classe, puis leur propre code). L'enseignant en prépare un avec un code à taper dans le jeu (10 minutes, une seule
// fois) et retire ceux qui ne servent plus. Un poste peut porter plusieurs classes.
import { computed, onMounted, onUnmounted, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type ClassroomPost, type PostCode } from "../api/client";
import { groups, minutesLeft as left } from "../codes";
import { dateTime } from "../progress";
import { sessionExpired } from "../session-expired";

const props = defineProps<{ classroomId: string }>();
const posts = ref<ClassroomPost[] | null>(null);
const error = ref("");
const code = shallowRef<PostCode | null>(null);
const codeError = ref("");
const now = ref(Date.now());
/** Le poste dont le retrait attend une confirmation. */
const removing = ref<string | null>(null);
const done = ref("");
const busy = ref(false);
let timer = 0;

const minutesLeft = computed(() => (code.value ? left(code.value.expiresAt, now.value) : 0));

onMounted(() => {
  timer = window.setInterval(() => { now.value = Date.now(); }, 15000);
  void load();
});
onUnmounted(() => window.clearInterval(timer));

async function load(): Promise<void> {
  error.value = "";
  const { data, response, error: raw } = await call(api.GET("/classrooms/{classroomId}/devices", { params: { path: { classroomId: props.classroomId } } }));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = "La liste des postes n'a pas pu être chargée. " + errorMessage(e); return; }
  posts.value = data ?? [];
}

async function prepare(): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  codeError.value = "";
  done.value = "";
  const { data, response, error: raw } = await call(api.POST("/classrooms/{classroomId}/post-codes", { params: { path: { classroomId: props.classroomId } } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e) {
    if (sessionExpired(e)) return;
    codeError.value = e.status === 429 ? "Vous avez créé beaucoup de codes de poste : réessayez dans une heure." : errorMessage(e);
    return;
  }
  code.value = data ?? null;
  now.value = Date.now();
}

async function remove(p: ClassroomPost): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  const { response, error: raw } = await call(api.DELETE("/classrooms/{classroomId}/devices/{deviceId}", { params: { path: { classroomId: props.classroomId, deviceId: p.deviceId } } }));
  busy.value = false;
  removing.value = null;
  const e = apiError(response, raw);
  // déjà retiré : 404, comme retiré
  if (e && e.status !== 404) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  if (posts.value) posts.value = posts.value.filter((x) => x.deviceId !== p.deviceId);
  done.value = "« " + p.label + " » ne sert plus à la classe.";
}
</script>

<template>
  <section id="postes" class="card">
    <h2>Postes de la classe</h2>
    <p class="muted small">
      Les ordinateurs de l'école où vos élèves ouvrent leur partie : chacun touche son nom dans la liste de la classe,
      puis tape son propre code. Un poste peut servir à plusieurs classes : chaque enseignant le prépare une fois pour
      la sienne.
    </p>

    <h3>Préparer un poste</h3>
    <ol class="small steps">
      <li>Sur l'ordinateur de l'école, ouvrez le jeu Révision Quest.</li>
      <li>Choisissez « Poste de classe ».</li>
      <li>Tapez le code ci-dessous : valable 10 minutes, une seule fois (un code par ordinateur).</li>
    </ol>
    <p v-if="code && minutesLeft > 0" class="pairing" role="status">
      <span class="pairing-code">{{ groups(code.code) }}</span>
      <span class="muted small">Encore {{ minutesLeft }} min</span>
    </p>
    <p v-else-if="code" class="muted small">Ce code a expiré : créez-en un autre.</p>
    <p v-if="codeError" class="note warn" role="alert">{{ codeError }}</p>
    <p class="row-actions">
      <button type="button" class="btn small" :class="{ ghost: code }" :disabled="busy" @click="prepare">{{ code ? "Nouveau code" : "Créer un code de poste" }}</button>
      <button v-if="code" type="button" class="btn small ghost" @click="load">Actualiser la liste</button>
    </p>

    <h3>Postes préparés</h3>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!posts" class="muted">Chargement…</p>
    <p v-else-if="!posts.length" class="muted">Aucun poste pour l'instant.</p>
    <ul v-else class="devices">
      <li v-for="p in posts" :key="p.deviceId">
        <div class="device-main">
          <b>{{ p.label }}</b>
          <span class="muted small">Préparé le {{ dateTime(p.addedAt) }} · {{ p.lastUsedAt ? "dernière partie le " + dateTime(p.lastUsedAt) : "pas encore utilisé" }}</span>
        </div>
        <p v-if="removing === p.deviceId" class="confirm">
          <span>Retirer ce poste de la classe ? Vos élèves ne pourront plus y ouvrir leur partie ; il garde ses autres classes.</span>
          <button type="button" class="btn ghost small" @click="removing = null">Annuler</button>
          <button type="button" class="btn small danger" :disabled="busy" @click="remove(p)">Retirer</button>
        </p>
        <p v-else class="row-actions"><button type="button" class="btn ghost small" @click="removing = p.deviceId; done = ''">Retirer</button></p>
      </li>
    </ul>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>
  </section>
</template>
