<script setup lang="ts">
// Le clavier du code d'un enfant, selon son type (images, chiffres, lettres et chiffres) : la page du code du parent
// et celle de l'enseignant le partagent. Le code tapé remonte par v-model ; un code remis à "" vide les cases.
import { computed, ref, watch } from "vue";
import { PIN_EMOJI, pictures, type PinKind } from "../codes";

const props = defineProps<{ kind: PinKind; invalid?: boolean }>();
const pin = defineModel<string>({ required: true });
/** Les images ou les chiffres tapés, un par case. */
const typed = ref<string[]>([]);
const text = ref("");
const size = computed(() => pictures(props.kind));

watch([typed, text], () => { pin.value = props.kind === "mixed" ? text.value.trim() : typed.value.join(""); });
watch(pin, (value) => { if (value === "") { typed.value = []; text.value = ""; } });

function press(key: string): void {
  const max = size.value || 6;
  if (typed.value.length < max) typed.value = [...typed.value, key];
}
</script>

<template>
  <template v-if="kind === 'mixed'">
    <label for="pin">Code</label>
    <input id="pin" v-model="text" type="text" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" :aria-invalid="invalid">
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
</template>
