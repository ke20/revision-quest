<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { errorMessage } from "./api/client";
import { useSession } from "./stores/session";

const session = useSession();
const router = useRouter();
const logoutError = ref("");

async function logout(): Promise<void> {
  logoutError.value = "";
  const e = await session.logout();
  if (e) {
    logoutError.value = "La déconnexion n'a pas abouti. " + errorMessage(e);
    return;
  }
  await router.push({ name: "login" });
}
</script>

<template>
  <header class="top">
    <RouterLink to="/" class="brand"><span aria-hidden="true">🎓</span> Révision Quest <small>espace parents</small></RouterLink>
    <nav v-if="session.adult" class="who">
      <span class="email">{{ session.adult.email }}</span>
      <RouterLink :to="{ name: 'account' }">Mon compte</RouterLink>
      <button type="button" class="link" @click="logout">Se déconnecter</button>
      <span v-if="logoutError" class="field-error" role="alert">{{ logoutError }}</span>
    </nav>
  </header>
  <main class="page">
    <!-- une autre page pour un autre enfant : sans clé, Vue garderait celle du précédent (même composant) -->
    <RouterView :key="String($route.params.id ?? '')" />
  </main>
  <footer class="foot">
    <a href="/">Ouvrir le jeu</a>
  </footer>
</template>
