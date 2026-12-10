<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { errorMessage } from "../api/client";
import { LEVEL_LABELS } from "../levels";
import { sessionExpired } from "../session-expired";
import { MAX_CHILDREN, useChildren } from "../stores/children";

const children = useChildren();
const error = ref("");
const route = useRoute();
const done = computed(() => (route.query.fait === "supprime" ? "Profil supprimé." : route.query.fait === "retire" ? "Vous ne suivez plus cet enfant." : ""));

onMounted(async () => {
  const e = await children.load();
  if (e && !sessionExpired(e)) error.value = errorMessage(e);
});
</script>

<template>
  <section>
    <div class="head-row">
      <h1>Mes enfants</h1>
      <RouterLink v-if="children.list.length < MAX_CHILDREN" :to="{ name: 'child-new' }" class="btn">＋ Ajouter un enfant</RouterLink>
    </div>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>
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
