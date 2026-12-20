<script setup lang="ts">
// Relier les appareils d'un enfant, en trois étapes (son code, sa carte, le jeu), cet appareil-ci directement (le jeu
// s'ouvre avec un code à usage unique déjà tapé), un code parent à usage unique, les appareils reliés.
import { computed, onMounted, onUnmounted, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type Child, type Device, type PairingCode } from "../api/client";
import { groups, minutesLeft as left } from "../codes";
import { dateTime } from "../progress";
import { sessionExpired } from "../session-expired";

const props = defineProps<{ child: Child }>();
const devices = ref<Device[] | null>(null);
const error = ref("");
const pairing = shallowRef<PairingCode | null>(null);
const pairingError = ref("");
const hereError = ref("");
const now = ref(Date.now());
/** L'appareil en cours de renommage, et son nouveau nom. */
const renaming = ref<string | null>(null);
const label = ref("");
const labelError = ref("");
/** L'appareil dont le retrait attend une confirmation. */
const removing = ref<string | null>(null);
const busy = ref(false);
let timer = 0;

const minutesLeft = computed(() => (pairing.value ? left(pairing.value.expiresAt, now.value) : 0));

function fail(e: ReturnType<typeof apiError>, target: { value: string }): boolean {
  if (!e) return false;
  if (!sessionExpired(e)) target.value = errorMessage(e);
  return true;
}

onMounted(async () => {
  timer = window.setInterval(() => { now.value = Date.now(); }, 15000);
  const { data, response, error: raw } = await call(api.GET("/children/{childId}/devices", { params: { path: { childId: props.child.id } } }));
  if (!fail(apiError(response, raw), error) && data) devices.value = data;
});
onUnmounted(() => window.clearInterval(timer));

async function createPairing(): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  pairingError.value = "";
  const { data, response, error: raw } = await call(api.POST("/children/{childId}/pairing-codes", { params: { path: { childId: props.child.id } } }));
  busy.value = false;
  if (fail(apiError(response, raw), pairingError) || !data) return;
  pairing.value = data;
  now.value = Date.now();
}

/** Cet appareil-ci : le jeu (même site) s'ouvre avec un code à usage unique, déjà tapé dans « Me connecter ». */
async function linkHere(): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  hereError.value = "";
  const { data, response, error: raw } = await call(api.POST("/children/{childId}/pairing-codes", { params: { path: { childId: props.child.id } } }));
  if (fail(apiError(response, raw), hereError) || !data) { busy.value = false; return; }
  window.location.assign("/#relier=" + data.code);
}

function startRename(d: Device): void {
  renaming.value = d.id;
  label.value = d.label;
  labelError.value = "";
  removing.value = null;
}

async function rename(d: Device): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  labelError.value = "";
  const { data, response, error: raw } = await call(api.PATCH("/devices/{deviceId}", { params: { path: { deviceId: d.id } }, body: { label: label.value.trim() } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) labelError.value = e.fields.label ?? errorMessage(e); return; }
  if (data && devices.value) devices.value = devices.value.map((x) => (x.id === d.id ? data : x));
  renaming.value = null;
}

async function remove(d: Device): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  const { response, error: raw } = await call(api.DELETE("/devices/{deviceId}", { params: { path: { deviceId: d.id } } }));
  busy.value = false;
  removing.value = null;
  if (fail(apiError(response, raw), error)) return;
  if (devices.value) devices.value = devices.value.filter((x) => x.id !== d.id);
}
</script>

<template>
  <section id="appareils" class="card">
    <h2>Jouer avec son compte</h2>
    <p class="muted small">
      Un appareil relié garde la partie de {{ child.pseudo }} sur votre compte : vous suivez ses progrès ici, et il la
      retrouve sur ses autres appareils.
    </p>
    <ol class="access-steps">
      <li :class="{ done: child.hasPin }">
        <h3>Son code secret</h3>
        <p class="muted small">
          {{ child.hasPin ? "Choisi." : "À choisir avec lui." }} Il le tape pour se connecter avec sa carte, et pour jouer
          sur un appareil partagé (une tablette de la fratrie, un poste de l'école).
        </p>
        <p class="row-actions">
          <RouterLink :to="{ name: 'child-pin', params: { id: child.id } }" class="btn small" :class="{ ghost: child.hasPin }">{{ child.hasPin ? "Changer son code" : "Choisir son code" }}</RouterLink>
        </p>
      </li>
      <li>
        <h3>Sa carte de connexion</h3>
        <p class="muted small">
          À imprimer : un QR code à scanner (téléphone, tablette) et un code court à taper (ordinateur).
          <template v-if="!child.hasPin">Elle se crée une fois le code secret choisi.</template>
        </p>
        <p v-if="child.hasPin" class="row-actions">
          <RouterLink :to="{ name: 'child-card', params: { id: child.id } }" class="btn small">Créer et imprimer sa carte</RouterLink>
        </p>
      </li>
      <li :class="{ done: !!devices?.length }">
        <h3>Dans le jeu, sur son appareil</h3>
        <p class="muted small">
          Ouvrir le jeu, toucher «&nbsp;🪪 Me connecter avec ma carte&nbsp;» (sur l'accueil, ou dans «&nbsp;Changer de joueur&nbsp;»), puis
          «&nbsp;J'ai ma carte&nbsp;» : il scanne le QR code ou tape le code court, puis son code secret.
        </p>
        <p class="muted small">Vous êtes sur son appareil, dans le navigateur où il joue&nbsp;? Reliez-le d'ici, sans carte.</p>
        <p class="row-actions">
          <button type="button" class="btn small" :disabled="busy" @click="linkHere">Relier cet appareil-ci</button>
        </p>
        <p v-if="hereError" class="note warn" role="alert">{{ hereError }}</p>
      </li>
    </ol>
    <details class="access-pairing" :open="!!pairing">
      <summary>Sans carte : un code à usage unique</summary>
      <p class="muted small">
        Dans le jeu : «&nbsp;🪪 Me connecter avec ma carte&nbsp;», puis «&nbsp;Mon parent m'a donné un code&nbsp;». Valable 10 minutes, une
        seule fois.
      </p>
      <p v-if="pairing && minutesLeft > 0" class="pairing" role="status">
        <span class="pairing-code">{{ groups(pairing.code) }}</span>
        <span class="muted small">Encore {{ minutesLeft }} min</span>
      </p>
      <p v-else-if="pairing" class="muted small">Ce code a expiré.</p>
      <p v-if="pairingError" class="note warn" role="alert">{{ pairingError }}</p>
      <p><button type="button" class="btn small ghost" :disabled="busy" @click="createPairing">{{ pairing ? "Nouveau code" : "Créer un code" }}</button></p>
    </details>
    <h3>Appareils reliés</h3>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!devices" class="muted">Chargement…</p>
    <p v-else-if="!devices.length" class="muted">Aucun appareil relié pour l'instant.</p>
    <ul v-else class="devices">
      <li v-for="d in devices" :key="d.id">
        <form v-if="renaming === d.id" class="rename" novalidate @submit.prevent="rename(d)">
          <label :for="'label-' + d.id" class="sr-only">Nom de l'appareil</label>
          <input :id="'label-' + d.id" v-model="label" type="text" maxlength="40" autocomplete="off" :aria-invalid="!!labelError">
          <button type="button" class="btn ghost small" @click="renaming = null">Annuler</button>
          <button type="submit" class="btn small" :disabled="busy || !label.trim()">Enregistrer</button>
          <p v-if="labelError" class="field-error" role="alert">{{ labelError }}</p>
        </form>
        <template v-else>
          <div class="device-main">
            <b>{{ d.label }}</b> <span v-if="d.shared" class="tag">Poste partagé</span>
            <span class="muted small">Relié le {{ dateTime(d.createdAt) }} · {{ d.lastSyncAt ? "dernière synchro le " + dateTime(d.lastSyncAt) : "jamais synchronisé" }}</span>
          </div>
          <p v-if="removing === d.id" class="confirm">
            <span>Retirer cet appareil ? Il ne synchronisera plus la progression de vos enfants ; le jeu y reste jouable.</span>
            <button type="button" class="btn ghost small" @click="removing = null">Annuler</button>
            <button type="button" class="btn small danger" :disabled="busy" @click="remove(d)">Retirer</button>
          </p>
          <p v-else class="row-actions">
            <button type="button" class="btn ghost small" @click="startRename(d)">Renommer</button>
            <button type="button" class="btn ghost small" @click="removing = d.id; renaming = null">Retirer</button>
          </p>
        </template>
      </li>
    </ul>
  </section>
</template>
