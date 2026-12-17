<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { errorMessage } from "../api/client";
import { useSession } from "../stores/session";

const session = useSession();
const route = useRoute();
const email = ref("");
const rememberMe = ref(false);
const sending = ref(false);
const sentTo = ref("");
const error = ref("");
const invalidLink = computed(() => route.query.lien === "invalide" && !sentTo.value);
const deleted = computed(() => route.query.compte === "supprime" && !sentTo.value);

async function send(): Promise<void> {
  if (sending.value) return;
  sending.value = true;
  error.value = "";
  const e = await session.requestLink(email.value.trim(), rememberMe.value);
  sending.value = false;
  if (!e) { sentTo.value = email.value.trim(); return; }
  error.value = e.fields.email ?? errorMessage(e);
}
</script>

<template>
  <section class="card narrow">
    <h1>Connexion</h1>
    <p v-if="deleted" class="note ok" role="status">Votre compte est supprimé. Merci d'avoir utilisé Révision Quest.</p>
    <p v-if="invalidLink" class="note warn" role="alert">Ce lien de connexion ne marche plus : il a expiré ou a déjà servi. Demandez-en un nouveau.</p>
    <template v-if="sentTo">
      <p class="note ok" role="status">📬 Un lien de connexion vient de partir à <b>{{ sentTo }}</b>. Il marche une seule fois, pendant 10 minutes.<template v-if="rememberMe"> Vous resterez connecté 30 jours sur l'appareil où vous l'ouvrirez.</template></p>
      <p class="muted">Rien reçu ? Regardez dans les indésirables, ou <button type="button" class="link" @click="sentTo = ''">demandez un autre lien</button>.</p>
    </template>
    <form v-else novalidate @submit.prevent="send">
      <p class="muted">Pas de mot de passe : entrez votre adresse e-mail, vous recevrez un lien pour vous connecter. Le compte se crée à la première connexion.</p>
      <label for="email">Adresse e-mail</label>
      <input id="email" v-model="email" type="email" autocomplete="email" inputmode="email" required maxlength="254" :aria-invalid="!!error" aria-describedby="email-error">
      <p v-if="error" id="email-error" class="field-error" role="alert">{{ error }}</p>
      <label class="check"><input v-model="rememberMe" type="checkbox" aria-describedby="remember-hint"> Rester connecté 30 jours</label>
      <p id="remember-hint" class="muted small">Sur l'appareil où vous ouvrirez le lien. À éviter sur un ordinateur partagé (école, médiathèque).</p>
      <button type="submit" class="btn" :disabled="sending || !email.trim()">{{ sending ? "Envoi…" : "Recevoir un lien" }}</button>
    </form>
  </section>
</template>
