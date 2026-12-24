<script setup lang="ts">
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { errorMessage } from "./api/client";
import { homeRoute } from "./roles";
import { useSession } from "./stores/session";

const session = useSession();
const router = useRouter();
const logoutError = ref("");
/** L'accueil du rôle ; sans compte chargé, « / » : le garde du routeur redemande le compte et choisit. */
const home = computed(() => (session.adult ? homeRoute(session.adult.role) : "children"));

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
    <RouterLink :to="{ name: home }" class="brand"><span aria-hidden="true">🎓</span> Révision Quest</RouterLink>
    <nav v-if="session.adult" class="who">
      <span class="email">{{ session.adult.email }}</span>
      <RouterLink v-if="session.adult.role === 'parent'" :to="{ name: 'children' }">Mes enfants</RouterLink>
      <RouterLink v-else-if="session.adult.role === 'teacher'" :to="{ name: 'classrooms' }">Mes classes</RouterLink>
      <RouterLink v-if="session.adult.role !== null" :to="{ name: 'courses' }">Mes chapitres</RouterLink>
      <RouterLink :to="{ name: 'account' }">Mon compte</RouterLink>
      <button type="button" class="link" @click="logout">Se déconnecter</button>
      <span v-if="logoutError" class="field-error" role="alert">{{ logoutError }}</span>
    </nav>
  </header>
  <main class="page">
    <!-- une autre page pour un autre enfant ou élève : sans clé, Vue garderait celle du précédent (même composant) -->
    <RouterView :key="String($route.params.id ?? '') + '/' + String($route.params.childId ?? '')" />
  </main>
  <footer class="foot">
    <a href="/">Ouvrir le jeu</a>
  </footer>
</template>
