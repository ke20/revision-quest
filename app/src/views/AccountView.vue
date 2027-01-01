<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { api, apiError, call, errorMessage } from "../api/client";
import { ROLE_LABELS, roleChangeable } from "../roles";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";
import { useClassrooms } from "../stores/classrooms";
import { useSession } from "../stores/session";

const session = useSession();
const children = useChildren();
const classrooms = useClassrooms();
const router = useRouter();
const error = ref("");
const sure = ref(false);
const busy = ref(false);
const exporting = ref(false);
const exportError = ref("");

const role = computed(() => session.adult?.role ?? null);
const teacher = computed(() => role.value === "teacher");
/** Ses enfants (parent) ou ses classes (enseignant) : la suppression du compte et le changement de rôle les attendent. */
const listLoaded = computed(() => (teacher.value ? classrooms.loaded : children.loaded));
const changeable = computed(() => listLoaded.value && roleChangeable(children.list.length, classrooms.list.length));

/** Les enfants dont cet adulte est le seul parent : supprimés avec le compte. */
const alone = computed(() => children.list.filter((c) => c.guardians.length === 1));
const shared = computed(() => children.list.filter((c) => c.guardians.length > 1));

onMounted(async () => {
  const e = teacher.value ? await classrooms.load() : await children.load();
  if (e && !sessionExpired(e)) error.value = errorMessage(e);
});

/** Le fichier passe par le client de l'API : une session expirée ramène à la connexion, une erreur s'affiche. */
async function downloadExport(): Promise<void> {
  if (exporting.value) return;
  exporting.value = true;
  exportError.value = "";
  const { data, response, error: raw } = await call(api.GET("/me/export", { parseAs: "blob" }));
  exporting.value = false;
  const e = apiError(response, raw);
  if (e || !data) { if (e && !sessionExpired(e)) exportError.value = errorMessage(e); return; }
  const url = URL.createObjectURL(data);
  const link = document.createElement("a");
  link.href = url;
  link.download = "revision-quest-export.json";
  link.click();
  // le navigateur a commencé le téléchargement : l'adresse temporaire se libère un peu plus tard
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

async function deleteAccount(): Promise<void> {
  // sans la liste, le parent ne saurait pas quels enfants partent avec son compte
  if (busy.value || !sure.value || !listLoaded.value) return;
  busy.value = true;
  error.value = "";
  const { error: e } = await session.deleteAccount();
  busy.value = false;
  if (!e) { await router.push({ name: "login", query: { compte: "supprime" } }); return; }
  if (!sessionExpired(e)) error.value = errorMessage(e);
}
</script>

<template>
  <section class="card narrow">
    <h1>Mon compte</h1>
    <p>Adresse e-mail : <b class="email-value">{{ session.adult?.email }}</b></p>
    <p>
      Type de compte : <b>{{ role ? ROLE_LABELS[role] : "pas encore choisi" }}</b>
      <template v-if="!role"> · <RouterLink :to="{ name: 'role' }">Choisir</RouterLink></template>
      <template v-else-if="changeable"> · <RouterLink :to="{ name: 'role' }">Changer de rôle</RouterLink></template>
    </p>
    <p v-if="role && listLoaded && !changeable" class="muted small">
      {{ teacher ? "Ce compte a des classes" : "Ce compte suit des enfants" }} : son rôle ne change plus. Pour
      {{ teacher ? "suivre vos propres enfants" : "enseigner" }}, ouvrez un second compte avec une autre adresse
      ({{ teacher ? "votre adresse personnelle" : "votre adresse professionnelle" }}).
    </p>

    <h2>Mes données</h2>
    <p class="muted small">
      {{ teacher ? "Votre compte et vos classes" : "Votre compte et les enfants que vous suivez (profils, progression, erreurs, temps de jeu, appareils)" }},
      en un fichier JSON.
    </p>
    <p v-if="exportError" class="note warn" role="alert">{{ exportError }}</p>
    <p><button type="button" class="btn ghost" :disabled="exporting" @click="downloadExport">{{ exporting ? "Préparation…" : "Télécharger mes données" }}</button></p>

    <template v-if="role">
      <h2>Assistant IA</h2>
      <p class="muted small">Branchez votre propre assistant IA (Claude…) pour écrire et modifier vos chapitres.</p>
      <p><RouterLink :to="{ name: 'assistant' }" class="btn ghost">Brancher mon assistant IA</RouterLink></p>
    </template>
  </section>

  <section class="card narrow">
    <h2>Supprimer mon compte</h2>
    <p v-if="!listLoaded && !error" class="muted">Chargement…</p>
    <p v-else-if="!listLoaded" class="note warn" role="alert">{{ error }} La suppression du compte attend la liste de vos {{ teacher ? "classes" : "enfants" }}.</p>
    <template v-else>
      <p>Votre compte et votre session sont supprimés tout de suite. C'est définitif.</p>
      <p v-if="alone.length">
        Supprimés aussi, avec leur progression et leurs appareils (vous êtes leur seul parent) :
        <b>{{ alone.map((c) => c.pseudo).join(", ") }}</b>.
      </p>
      <p v-if="shared.length">
        Gardés, car un autre parent les suit : <b>{{ shared.map((c) => c.pseudo).join(", ") }}</b>.
      </p>
      <p v-if="teacher && classrooms.list.length">
        Vos classes sont supprimées aussi : <b>{{ classrooms.list.map((c) => c.name).join(", ") }}</b>. Les parents de
        leurs élèves en sont prévenus.
      </p>
      <p class="muted small">Pensez à télécharger vos données avant, si vous voulez les garder.</p>
      <label class="check"><input v-model="sure" type="checkbox"> Je comprends que c'est définitif.</label>
      <p v-if="error" class="note warn" role="alert">{{ error }}</p>
      <div class="actions">
        <button type="button" class="btn danger" :disabled="busy || !sure" @click="deleteAccount">{{ busy ? "Suppression…" : "Supprimer mon compte" }}</button>
      </div>
    </template>
  </section>
</template>
