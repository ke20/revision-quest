<script setup lang="ts">
import { useRouter } from "vue-router";
import { useSession } from "./stores/session";

const session = useSession();
const router = useRouter();

async function logout(): Promise<void> {
  await session.logout();
  await router.push({ name: "login" });
}
</script>

<template>
  <header class="top">
    <RouterLink to="/" class="brand"><span aria-hidden="true">🎓</span> Révision Quest <small>espace parents</small></RouterLink>
    <nav v-if="session.adult" class="who">
      <span class="email">{{ session.adult.email }}</span>
      <button type="button" class="link" @click="logout">Se déconnecter</button>
    </nav>
  </header>
  <main class="page">
    <RouterView />
  </main>
  <footer class="foot">
    <a href="/">Ouvrir le jeu</a>
  </footer>
</template>
