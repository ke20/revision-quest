<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from "vue";
import { useRouter } from "vue-router";
import { errorMessage, type Child } from "../api/client";
import { PIN_EMOJI, PIN_HELP, pictures, pinComplete } from "../codes";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";

const props = defineProps<{ id: string }>();
const children = useChildren();
const router = useRouter();
const child = shallowRef<Child | null>(null);
/** Les images ou les chiffres tapés, un par case. */
const typed = ref<string[]>([]);
const text = ref("");
const error = ref("");
const busy = ref(false);

const kind = computed(() => child.value?.pinKind ?? "digits");
const size = computed(() => pictures(kind.value));
const pin = computed(() => (kind.value === "mixed" ? text.value.trim() : typed.value.join("")));
const ready = computed(() => pinComplete(kind.value, pin.value));

onMounted(async () => {
  const { child: found, error: e } = await children.get(props.id);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  if (!found) { await router.replace({ name: "children" }); return; }
  child.value = found;
});

function press(key: string): void {
  const max = size.value || 6;
  if (typed.value.length < max) typed.value = [...typed.value, key];
  error.value = "";
}

async function save(): Promise<void> {
  if (!child.value || busy.value || !ready.value) return;
  busy.value = true;
  error.value = "";
  const e = await children.setPin(child.value.id, pin.value);
  busy.value = false;
  if (!e) { await router.push({ name: "child-card", params: { id: child.value.id }, query: { code: "1" } }); return; }
  if (sessionExpired(e)) return;
  error.value = e.fields.pin ?? errorMessage(e);
  typed.value = [];
  text.value = "";
}
</script>

<template>
  <section class="card narrow">
    <p v-if="!child && error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!child" class="muted">Chargement…</p>
    <template v-else>
      <h1>Le code de {{ child.pseudo }}</h1>
      <p>
        À choisir avec {{ child.pseudo }} : il le tape pour relier un appareil avec sa carte, et pour retrouver sa partie
        sur un appareil partagé. Le même à la maison et à l'école.
      </p>
      <p v-if="child.hasPin" class="note warn">Un code existe déjà : le nouveau le remplace.</p>
      <p class="muted small">{{ PIN_HELP[kind] }} Ni un même symbole répété, ni une suite (1234).</p>

      <form novalidate @submit.prevent="save">
        <template v-if="kind === 'mixed'">
          <label for="pin">Code</label>
          <input id="pin" v-model="text" type="text" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" :aria-invalid="!!error" @input="error = ''">
        </template>
        <template v-else>
          <p class="pin-typed" aria-live="polite" :aria-label="'Code tapé : ' + (typed.join(' ') || 'rien')">
            <span v-for="i in size || Math.max(4, typed.length)" :key="i" class="pin-slot" :class="{ on: i <= typed.length }">{{ typed[i - 1] ?? "" }}</span>
          </p>
          <div class="pin-keys" :class="{ digits: !size }">
            <template v-if="size">
              <button v-for="e in PIN_EMOJI" :key="e" type="button" class="pin-key" :aria-label="e" @click="press(e)">{{ e }}</button>
            </template>
            <template v-else>
              <button v-for="d in ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']" :key="d" type="button" class="pin-key" @click="press(d)">{{ d }}</button>
            </template>
          </div>
          <p class="pin-erase"><button type="button" class="btn ghost small" :disabled="!typed.length" @click="typed = typed.slice(0, -1)">⌫ Effacer</button></p>
        </template>
        <p v-if="error" class="field-error" role="alert">{{ error }}</p>
        <div class="actions">
          <RouterLink :to="{ name: 'child', params: { id: child.id } }" class="btn ghost">Annuler</RouterLink>
          <button type="submit" class="btn" :disabled="busy || !ready">{{ busy ? "Enregistrement…" : "Enregistrer le code" }}</button>
        </div>
      </form>
    </template>
  </section>
</template>
