<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { api, apiError, call, errorMessage } from "../api/client";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";
import { useSession } from "../stores/session";

const session = useSession();
const children = useChildren();
const router = useRouter();
const error = ref("");
const sure = ref(false);
const busy = ref(false);
const exporting = ref(false);
const exportError = ref("");

/** Les enfants dont cet adulte est le seul parent : supprimés avec le compte. */
const alone = computed(() => children.list.filter((c) => c.guardians.length === 1));
const shared = computed(() => children.list.filter((c) => c.guardians.length > 1));

onMounted(async () => {
  const e = await children.load();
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
  if (busy.value || !sure.value || !children.loaded) return;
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

    <h2>Mes données</h2>
    <p class="muted small">
      Votre compte et les enfants que vous suivez (profils, progression, erreurs, temps de jeu, appareils), en un
      fichier JSON.
    </p>
    <p v-if="exportError" class="note warn" role="alert">{{ exportError }}</p>
    <p><button type="button" class="btn ghost" :disabled="exporting" @click="downloadExport">{{ exporting ? "Préparation…" : "Télécharger mes données" }}</button></p>
  </section>

  <section class="card narrow">
    <h2>Supprimer mon compte</h2>
    <p v-if="!children.loaded && !error" class="muted">Chargement…</p>
    <p v-else-if="!children.loaded" class="note warn" role="alert">{{ error }} La suppression du compte attend la liste de vos enfants.</p>
    <template v-else>
      <p>Votre compte et votre session sont supprimés tout de suite. C'est définitif.</p>
      <p v-if="alone.length">
        Supprimés aussi, avec leur progression et leurs appareils (vous êtes leur seul parent) :
        <b>{{ alone.map((c) => c.pseudo).join(", ") }}</b>.
      </p>
      <p v-if="shared.length">
        Gardés, car un autre parent les suit : <b>{{ shared.map((c) => c.pseudo).join(", ") }}</b>.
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
