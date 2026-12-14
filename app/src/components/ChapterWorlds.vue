<script setup lang="ts">
// Les chapitres et leurs mondes, avec leur meilleur résultat (étoiles, bonnes réponses) : la page de l'enfant (parent)
// et celle d'un élève (enseignant). La page choisit les mondes (ceux de la période) et les phrases.
import { computed, ref, watch } from "vue";
import type { WorldRecord } from "../api/client";
import { chapterOf, inPackOrder, loadPack, worldTitle, type Catalog, type Pack } from "../catalog";
import { byChapter, dateTime, stars } from "../progress";

/** caption : la phrase sous le titre ; empty : la phrase sans aucun chapitre. */
const props = defineProps<{ worlds: WorldRecord[]; catalog: Catalog; caption: string; empty: string }>();
const chapters = computed(() => byChapter(props.worlds));
/** Les packs déjà lus (titres des mondes), par chemin. */
const packs = ref<Record<string, Pack | null>>({});

watch(chapters, (list) => {
  for (const c of list) {
    if (c.path in packs.value) continue;
    packs.value[c.path] = null;
    void loadPack(c.path).then((pack) => { packs.value = { ...packs.value, [c.path]: pack }; });
  }
}, { immediate: true });
</script>

<template>
  <section class="card">
    <h2>Chapitres</h2>
    <p class="muted small">{{ caption }}</p>
    <p v-if="!chapters.length" class="muted">{{ empty }}</p>
    <details v-for="c in chapters" :key="c.path" class="chapter">
      <summary>
        <span class="chapter-icon" aria-hidden="true">{{ chapterOf(catalog, c.path).icon }}</span>
        <span class="chapter-main">
          <b>{{ chapterOf(catalog, c.path).title }}</b>
          <small>{{ c.completed }}<template v-if="chapterOf(catalog, c.path).worldCount"> / {{ chapterOf(catalog, c.path).worldCount }}</template> monde{{ c.completed > 1 ? "s" : "" }} terminé{{ c.completed > 1 ? "s" : "" }} · ⭐ {{ c.stars }} · {{ dateTime(c.updatedAt) }}</small>
        </span>
      </summary>
      <ul class="worlds">
        <li v-for="w in inPackOrder(c.worlds, packs[c.path] ?? null)" :key="w.world">
          <span>{{ worldTitle(packs[c.path] ?? null, w.world) }}</span>
          <span class="stars" :aria-label="w.stars + ' étoiles sur 5'">{{ stars(w.stars) }}</span>
          <span class="muted small">{{ Math.round(w.accuracy * 100) }} % de bonnes réponses{{ w.completed ? "" : " · pas terminé" }}</span>
        </li>
      </ul>
    </details>
  </section>
</template>
