<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { errorMessage } from "../api/client";
import { useSession } from "../stores/session";

const session = useSession();
const router = useRouter();
const error = ref("");
const busy = ref(false);

async function accept(): Promise<void> {
  busy.value = true;
  const e = await session.acceptPrivacy();
  busy.value = false;
  if (e) { error.value = errorMessage(e); return; }
  await router.push({ name: "children" });
}
</script>

<template>
  <section class="card narrow">
    <h1>Avant de commencer</h1>
    <p>Révision Quest garde le moins de données possible. Voici ce que le serveur conserve, et pourquoi.</p>
    <ul class="facts">
      <li><b>Votre compte</b> : votre adresse e-mail, pour vous envoyer les liens de connexion. Pas de mot de passe.</li>
      <li><b>Chaque enfant</b> : un pseudo (plutôt qu'un prénom, jamais le nom de famille), son niveau et un avatar du jeu.</li>
      <li><b>Sa progression</b>, quand un appareil est relié : étoiles et mondes terminés, la première réponse fausse de chaque exercice et le temps de jeu, pour que vous suiviez ses révisions.</li>
      <li><b>Pas de publicité, pas de revente, pas de suivi</b> en dehors du jeu. Serveur en Europe.</li>
      <li>Vous pouvez <b>tout télécharger ou tout supprimer</b> à tout moment. Un compte sans connexion pendant 2 ans est supprimé, après un e-mail d'avertissement.</li>
    </ul>
    <p v-if="error" class="field-error" role="alert">{{ error }}</p>
    <button type="button" class="btn" :disabled="busy" @click="accept">J'accepte et je continue</button>
  </section>
</template>
