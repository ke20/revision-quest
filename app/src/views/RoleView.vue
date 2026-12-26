<script setup lang="ts">
// Le choix du rôle : à la première connexion (après la politique de confidentialité), ou depuis « Mon compte » tant que
// le compte n'a ni enfant ni classe. Un compte est parent ou enseignant, jamais les deux.
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { errorMessage } from "../api/client";
import { homeRoute, type Role } from "../roles";
import { sessionExpired } from "../session-expired";
import { useSession } from "../stores/session";

const session = useSession();
const router = useRouter();
const error = ref("");
const busy = ref(false);
const current = computed(() => session.adult?.role ?? null);

async function choose(role: Role): Promise<void> {
  if (busy.value) return;
  if (role === current.value) { await router.push({ name: homeRoute(role) }); return; }
  busy.value = true;
  error.value = "";
  const e = await session.chooseRole(role);
  busy.value = false;
  if (!e) { await router.push({ name: homeRoute(role) }); return; }
  if (sessionExpired(e)) return;
  error.value = e.type === "/problems/role-locked"
    ? "Votre compte suit déjà un enfant, a déjà une classe ou a écrit un chapitre : son rôle ne change plus. Pour l'autre rôle, ouvrez un second compte avec une autre adresse."
    : errorMessage(e);
}
</script>

<template>
  <section class="card narrow">
    <h1>{{ current ? "Changer de rôle" : "Vous êtes…" }}</h1>
    <p>Un compte sert à un seul rôle : suivre ses enfants, ou suivre ses classes.</p>
    <div class="roles">
      <button type="button" class="role-choice" :aria-pressed="current === 'parent'" :disabled="busy" @click="choose('parent')">
        <span class="role-title">Je suis parent</span>
        <span class="role-text">Je crée le profil de mes enfants, je suis leur progression et je les rattache à leurs classes.</span>
      </button>
      <button type="button" class="role-choice" :aria-pressed="current === 'teacher'" :disabled="busy" @click="choose('teacher')">
        <span class="role-title">Je suis enseignant</span>
        <span class="role-text">Je crée mes classes ; les parents y rattachent leurs enfants, et je vois leur progression dans les matières de la classe.</span>
      </button>
    </div>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p class="muted small">
      Conseil : votre adresse professionnelle pour enseigner, votre adresse personnelle pour vos enfants. Le rôle se
      change tant que vous n'avez créé ni enfant ni classe. Un enseignant qui est aussi parent ouvre un second compte,
      avec une autre adresse.
    </p>
  </section>
</template>
