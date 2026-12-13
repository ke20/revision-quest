<script setup lang="ts">
// Les parents d'un enfant (adresses masquées) et les invitations en attente : inviter un autre parent, annuler une
// invitation. Seul l'adulte connecté avec l'adresse invitée peut l'accepter, depuis « Mes enfants ».
import { computed, onMounted, ref } from "vue";
import { api, apiError, call, errorMessage, type Child, type Schemas } from "../api/client";
import { longDate } from "../progress";
import { sessionExpired } from "../session-expired";
import { useSession } from "../stores/session";

/** Le plafond du serveur (Child::MAX_GUARDIANS), invitations en attente comprises. */
const MAX_GUARDIANS = 4;

const props = defineProps<{ child: Child }>();
const session = useSession();
const invitations = ref<Schemas["Invitation"][] | null>(null);
const error = ref("");
const email = ref("");
const fieldError = ref("");
const inviteError = ref("");
const sent = ref("");
const busy = ref(false);

const full = computed(() => props.child.guardians.length + (invitations.value?.length ?? 0) >= MAX_GUARDIANS);

onMounted(async () => {
  const { data, response, error: raw } = await call(api.GET("/children/{childId}/invitations", { params: { path: { childId: props.child.id } } }));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  invitations.value = data ?? [];
});

async function invite(): Promise<void> {
  if (busy.value || !email.value.trim()) return;
  busy.value = true;
  fieldError.value = "";
  inviteError.value = "";
  sent.value = "";
  const { data, response, error: raw } = await call(api.POST("/children/{childId}/invitations", { params: { path: { childId: props.child.id } }, body: { email: email.value.trim() } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e) {
    if (sessionExpired(e)) return;
    if (e.fields.email) fieldError.value = e.fields.email;
    else if (e.type === "/problems/already-guardian") inviteError.value = "Cette adresse suit déjà " + props.child.pseudo + ".";
    else if (e.type === "/problems/too-many-guardians") inviteError.value = props.child.pseudo + " a déjà " + MAX_GUARDIANS + " parents, invitations comprises : c'est le maximum.";
    else inviteError.value = errorMessage(e);
    return;
  }
  if (!data) return;
  // une adresse déjà invitée : la même invitation, renouvelée
  invitations.value = [...(invitations.value ?? []).filter((i) => i.id !== data.id), data];
  sent.value = "Invitation envoyée à " + data.emailHint + ", valable jusqu'au " + longDate(data.expiresAt) + ".";
  email.value = "";
}

async function cancel(id: string): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  inviteError.value = "";
  sent.value = "";
  const { response, error: raw } = await call(api.DELETE("/invitations/{invitationId}", { params: { path: { invitationId: id } } }));
  busy.value = false;
  const e = apiError(response, raw);
  // déjà acceptée, refusée ou échue : elle n'est plus en attente, comme si elle était annulée
  if (e && e.status !== 404) { if (!sessionExpired(e)) inviteError.value = errorMessage(e); return; }
  invitations.value = (invitations.value ?? []).filter((i) => i.id !== id);
}
</script>

<template>
  <section id="parents" class="card">
    <h2>Parents</h2>
    <p class="muted small">Tous les parents ont les mêmes droits. Leurs adresses ne sont montrées qu'en partie.</p>
    <ul class="guardians">
      <li v-for="g in child.guardians" :key="g.adultId">
        <div class="device-main">
          <b class="email">{{ g.emailHint }}</b> <span v-if="g.adultId === session.adult?.id" class="tag">Vous</span>
          <span class="muted small">Depuis le {{ longDate(g.since) }}</span>
        </div>
      </li>
      <li v-for="i in invitations ?? []" :key="i.id">
        <div class="device-main">
          <b class="email">{{ i.emailHint }}</b> <span class="tag warn">Invitation en attente</span>
          <span class="muted small">Valable jusqu'au {{ longDate(i.expiresAt) }}</span>
        </div>
        <p class="row-actions"><button type="button" class="btn ghost small" :disabled="busy" @click="cancel(i.id)">Annuler l'invitation</button></p>
      </li>
    </ul>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>

    <h3>Inviter un autre parent</h3>
    <p v-if="full" class="muted small">{{ child.pseudo }} a déjà {{ MAX_GUARDIANS }} parents, invitations comprises : c'est le maximum.</p>
    <form v-else class="rename" novalidate @submit.prevent="invite">
      <label for="invite-email" class="sr-only">Adresse e-mail du parent à inviter</label>
      <input id="invite-email" v-model="email" type="email" maxlength="254" autocomplete="off" placeholder="adresse@exemple.fr" :aria-invalid="!!fieldError" aria-describedby="invite-help">
      <button type="submit" class="btn small" :disabled="busy || !email.trim()">Inviter</button>
      <p v-if="fieldError" class="field-error" role="alert">{{ fieldError }}</p>
    </form>
    <p id="invite-help" class="muted small">
      Un e-mail part à cette adresse. Connectée avec elle, la personne trouve l'invitation dans l'espace parents, pendant
      7 jours.
    </p>
    <p v-if="inviteError" class="note warn" role="alert">{{ inviteError }}</p>
    <p v-if="sent" class="note ok" role="status">{{ sent }}</p>
  </section>
</template>
