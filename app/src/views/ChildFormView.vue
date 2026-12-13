<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { errorMessage, type Avatar, type Child, type Level } from "../api/client";
import { AVATARS, LEVEL_LABELS, LEVELS } from "../levels";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";

const props = defineProps<{ id?: string }>();
const children = useChildren();
const router = useRouter();
const form = reactive<{ pseudo: string; level: Level; avatar: Avatar }>({ pseudo: "", level: "cm2", avatar: "🦊" });
const fields = ref<Record<string, string>>({});
const error = ref("");
const busy = ref(false);
const editing = computed(() => !!props.id);
/** Le profil modifié, pour sa suppression. */
const child = ref<Child | null>(null);
/** « remove » : supprimer le profil ; « leave » : ne plus le suivre ; en attente de confirmation. */
const confirming = ref<"remove" | "leave" | null>(null);
const removeError = ref("");
const others = computed(() => (child.value?.guardians.length ?? 1) - 1);

onMounted(async () => {
  if (!props.id) return;
  const { child: found, error: e } = await children.get(props.id);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  if (!found) { await router.replace({ name: "children" }); return; }
  Object.assign(form, { pseudo: found.pseudo, level: found.level, avatar: found.avatar });
  child.value = found;
});

async function confirm(): Promise<void> {
  if (!child.value || busy.value || !confirming.value) return;
  busy.value = true;
  removeError.value = "";
  const id = child.value.id;
  if (confirming.value === "leave") {
    const e = await children.leave(id);
    busy.value = false;
    if (!e) { await router.push({ name: "children", query: { fait: "retire" } }); return; }
    if (!sessionExpired(e)) removeError.value = e.type === "/problems/last-guardian" ? "Vous êtes son seul parent : supprimez plutôt le profil." : errorMessage(e);
    return;
  }
  const { pending, error: e } = await children.remove(id);
  busy.value = false;
  if (e) { if (!sessionExpired(e)) removeError.value = errorMessage(e); return; }
  if (pending) await router.push({ name: "child", params: { id } });
  else await router.push({ name: "children", query: { fait: "supprime" } });
}

async function save(): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  fields.value = {};
  error.value = "";
  const body = { pseudo: form.pseudo.trim(), level: form.level, avatar: form.avatar };
  const { child, error: e } = props.id ? await children.update(props.id, body) : await children.create(body);
  busy.value = false;
  if (child) { await router.push({ name: "child", params: { id: child.id } }); return; }
  if (!e || sessionExpired(e)) return;
  if (e.type === "/problems/too-many-children") error.value = "Vous suivez déjà 20 enfants : c'est le maximum par compte.";
  else if (Object.keys(e.fields).length) fields.value = e.fields;
  else error.value = errorMessage(e);
}
</script>

<template>
  <section class="card narrow">
    <h1>{{ editing ? "Modifier le profil" : "Nouveau profil" }}</h1>
    <form novalidate @submit.prevent="save">
      <label for="pseudo">Pseudo</label>
      <input id="pseudo" v-model="form.pseudo" type="text" maxlength="20" required autocomplete="off" :aria-invalid="!!fields.pseudo" aria-describedby="pseudo-help pseudo-error">
      <p id="pseudo-help" class="muted small">Plutôt un surnom que le prénom, jamais le nom de famille. Il s'affiche dans le jeu.</p>
      <p v-if="fields.pseudo" id="pseudo-error" class="field-error" role="alert">{{ fields.pseudo }}</p>

      <label for="level">Classe</label>
      <select id="level" v-model="form.level" :aria-invalid="!!fields.level">
        <option v-for="level in LEVELS" :key="level" :value="level">{{ LEVEL_LABELS[level] }}</option>
      </select>
      <p v-if="fields.level" class="field-error" role="alert">{{ fields.level }}</p>

      <fieldset class="avatars">
        <legend>Avatar</legend>
        <label v-for="avatar in AVATARS" :key="avatar" class="avatar-choice" :class="{ on: form.avatar === avatar }">
          <input v-model="form.avatar" type="radio" name="avatar" :value="avatar" class="sr-only">
          <span aria-hidden="true">{{ avatar }}</span>
          <span class="sr-only">Avatar {{ avatar }}</span>
        </label>
      </fieldset>
      <p v-if="fields.avatar" class="field-error" role="alert">{{ fields.avatar }}</p>

      <p v-if="error" class="note warn" role="alert">{{ error }}</p>
      <div class="actions">
        <RouterLink :to="props.id ? { name: 'child', params: { id: props.id } } : { name: 'children' }" class="btn ghost">Annuler</RouterLink>
        <button type="submit" class="btn" :disabled="busy || !form.pseudo.trim()">{{ busy ? "Enregistrement…" : editing ? "Enregistrer" : "Créer le profil" }}</button>
      </div>
    </form>
  </section>

  <section v-if="child" class="card narrow">
    <h2>Supprimer le profil</h2>
    <p class="muted small">
      Profil, progression, erreurs, temps de jeu et appareils reliés : tout est effacé, définitivement. Le jeu reste
      jouable sur ses appareils, sans synchro.
      <template v-if="others"> Les autres parents sont prévenus par e-mail et peuvent s'y opposer pendant 14 jours.</template>
    </p>
    <p v-if="removeError" class="note warn" role="alert">{{ removeError }}</p>
    <p v-if="confirming" class="confirm">
      <span v-if="confirming === 'remove'">Supprimer le profil de {{ child.pseudo }} ?</span>
      <span v-else>Ne plus suivre {{ child.pseudo }} ? Les autres parents le gardent.</span>
      <button type="button" class="btn ghost small" @click="confirming = null">Annuler</button>
      <button type="button" class="btn small danger" :disabled="busy" @click="confirm">{{ confirming === "remove" ? "Supprimer" : "Ne plus suivre" }}</button>
    </p>
    <p v-else class="row-actions">
      <button type="button" class="btn ghost small" @click="confirming = 'remove'">Supprimer le profil</button>
      <button v-if="others" type="button" class="btn ghost small" @click="confirming = 'leave'">Ne plus suivre cet enfant</button>
    </p>
  </section>
</template>
