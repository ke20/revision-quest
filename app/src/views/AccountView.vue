<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { errorMessage } from "../api/client";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";
import { useSession } from "../stores/session";

const session = useSession();
const children = useChildren();
const router = useRouter();
const error = ref("");
const sure = ref(false);
const busy = ref(false);

/** Les enfants dont cet adulte est le seul parent : supprimés avec le compte. */
const alone = computed(() => children.list.filter((c) => c.guardians.length === 1));
const shared = computed(() => children.list.filter((c) => c.guardians.length > 1));

onMounted(async () => {
  const e = await children.load();
  if (e && !sessionExpired(e)) error.value = errorMessage(e);
});

async function deleteAccount(): Promise<void> {
  if (busy.value || !sure.value) return;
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
      Tout ce que le serveur garde sur vous et sur les enfants que vous suivez (profils, progression, erreurs, temps de
      jeu, appareils), en un fichier JSON.
    </p>
    <p><a href="/api/me/export" download="revision-quest-export.json" class="btn ghost">Télécharger mes données</a></p>
  </section>

  <section class="card narrow">
    <h2>Supprimer mon compte</h2>
    <p v-if="!children.loaded && !error" class="muted">Chargement…</p>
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
