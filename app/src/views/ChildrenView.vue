<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { api, apiError, call, errorMessage, type Schemas } from "../api/client";
import { LEVEL_LABELS } from "../levels";
import { dateTime } from "../progress";
import { sessionExpired } from "../session-expired";
import { MAX_CHILDREN, MAX_GUARDIANS, useChildren } from "../stores/children";

const children = useChildren();
const error = ref("");
const route = useRoute();
const done = computed(() => (route.query.fait === "supprime" ? "Profil supprimé." : route.query.fait === "retire" ? "Vous ne suivez plus cet enfant." : ""));
/** Les invitations reçues à l'adresse du compte. */
const invitations = ref<Schemas["ReceivedInvitation"][]>([]);
const invitationError = ref("");
const joined = ref("");
const busy = ref(false);

onMounted(async () => {
  void loadInvitations();
  const e = await children.load();
  if (e && !sessionExpired(e)) error.value = errorMessage(e);
});

async function loadInvitations(): Promise<void> {
  const { data, response, error: raw } = await call(api.GET("/me/invitations"));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) invitationError.value = errorMessage(e); return; }
  invitations.value = data ?? [];
}

async function accept(invitation: Schemas["ReceivedInvitation"]): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  invitationError.value = "";
  joined.value = "";
  const { child, error: e } = await children.accept(invitation.id);
  busy.value = false;
  if (child) { joined.value = "Vous suivez maintenant " + child.pseudo + "."; drop(invitation.id); return; }
  if (!e || sessionExpired(e)) return;
  if (e.status === 404) { invitationError.value = "Cette invitation n'est plus valable."; drop(invitation.id); }
  else if (e.type === "/problems/too-many-children") invitationError.value = "Vous suivez déjà " + MAX_CHILDREN + " enfants : c'est le maximum par compte.";
  else if (e.type === "/problems/too-many-guardians") invitationError.value = invitation.child.pseudo + " a déjà " + MAX_GUARDIANS + " parents : c'est le maximum.";
  else invitationError.value = errorMessage(e);
}

async function refuse(invitation: Schemas["ReceivedInvitation"]): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  invitationError.value = "";
  joined.value = "";
  const { response, error: raw } = await call(api.DELETE("/invitations/{invitationId}", { params: { path: { invitationId: invitation.id } } }));
  busy.value = false;
  const e = apiError(response, raw);
  // déjà retirée ou échue : elle n'est plus là, comme refusée
  if (e && e.status !== 404) { if (!sessionExpired(e)) invitationError.value = errorMessage(e); return; }
  drop(invitation.id);
}

function drop(id: string): void {
  invitations.value = invitations.value.filter((i) => i.id !== id);
}
</script>

<template>
  <section>
    <div class="head-row">
      <h1>Mes enfants</h1>
      <RouterLink v-if="children.list.length < MAX_CHILDREN" :to="{ name: 'child-new' }" class="btn">＋ Ajouter un enfant</RouterLink>
    </div>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>
    <section v-if="invitations.length" class="card invitations" aria-labelledby="invitations-title">
      <h2 id="invitations-title">Invitations reçues</h2>
      <ul class="guardians">
        <li v-for="i in invitations" :key="i.id">
          <div class="device-main">
            <b>{{ i.child.avatar }} {{ i.child.pseudo }}</b>
            <span class="muted small">{{ i.invitedByHint }} vous invite à suivre sa progression, avec les mêmes droits. Valable jusqu'au {{ dateTime(i.expiresAt) }}.</span>
          </div>
          <p class="row-actions">
            <button type="button" class="btn small" :disabled="busy" @click="accept(i)">Accepter</button>
            <button type="button" class="btn ghost small" :disabled="busy" @click="refuse(i)">Refuser</button>
          </p>
        </li>
      </ul>
    </section>
    <p v-if="invitationError" class="note warn" role="alert">{{ invitationError }}</p>
    <p v-if="joined" class="note ok" role="status">{{ joined }}</p>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!children.loaded" class="muted">Chargement…</p>
    <div v-else-if="!children.list.length" class="card empty">
      <p>Pas encore de profil. Créez celui de votre enfant, puis reliez son appareil pour suivre ses révisions.</p>
    </div>
    <ul v-else class="children">
      <li v-for="child in children.list" :key="child.id">
        <RouterLink :to="{ name: 'child', params: { id: child.id } }" class="child-card">
          <span class="avatar" aria-hidden="true">{{ child.avatar }}</span>
          <span class="child-main">
            <b>{{ child.pseudo }}</b>
            <small>{{ LEVEL_LABELS[child.level] }}<template v-if="child.guardians.length > 1"> · {{ child.guardians.length }} parents</template></small>
          </span>
          <span v-if="child.pendingDeletion" class="tag warn">Suppression demandée</span>
          <span class="chev" aria-hidden="true">›</span>
        </RouterLink>
      </li>
    </ul>
    <p v-if="children.list.length >= MAX_CHILDREN" class="muted">{{ MAX_CHILDREN }} profils au plus par compte.</p>
  </section>
</template>
