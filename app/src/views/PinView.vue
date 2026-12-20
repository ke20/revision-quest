<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import { useRouter } from "vue-router";
import { errorMessage, type Child } from "../api/client";
import { PIN_HELP, pinComplete, pinKindForLevel } from "../codes";
import PinPad from "../components/PinPad.vue";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";

const props = defineProps<{ id: string }>();
const children = useChildren();
const router = useRouter();
const child = shallowRef<Child | null>(null);
const pin = ref("");
const error = ref("");
const busy = ref(false);

// un nouveau code prend le type du niveau actuel (le serveur le vérifie), pas forcément celui du code d'avant
const kind = computed(() => (child.value ? pinKindForLevel(child.value.level) : "digits"));
const ready = computed(() => pinComplete(kind.value, pin.value));
/** Les classes où l'enfant est bloqué (5 codes faux sur leurs postes) : le nouveau code l'y débloque. */
const blockedIn = computed(() => child.value?.classrooms.filter((c) => c.blocked).map((c) => "« " + c.name + " »") ?? []);

// taper efface l'erreur ; le code vidé après un refus la garde
watch(pin, (value) => { if (value) error.value = ""; });

onMounted(async () => {
  // toujours relu : le blocage dans une classe change hors de cette page (postes, enseignant)
  const e = await children.load();
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  const found = children.byId(props.id);
  if (!found) { await router.replace({ name: "children" }); return; }
  child.value = found;
});

async function save(): Promise<void> {
  if (!child.value || busy.value || !ready.value) return;
  busy.value = true;
  error.value = "";
  // une carte déjà imprimée annonce le type du code d'avant
  const kindChanged = child.value.hasPin && child.value.pinKind !== kind.value;
  const e = await children.setPin(child.value.id, pin.value);
  busy.value = false;
  if (!e) { await router.push({ name: "child-card", params: { id: child.value.id }, query: { code: kindChanged ? "type" : "1" } }); return; }
  if (sessionExpired(e)) return;
  error.value = e.fields.pin ?? errorMessage(e);
  pin.value = "";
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
      <p v-if="blockedIn.length" class="note warn">
        {{ child.pseudo }} est bloqué sur les postes de {{ blockedIn.join(", ") }} (5 codes faux) : le nouveau code l'y
        débloque.
      </p>
      <p v-else-if="child.classrooms.length" class="muted small">Un nouveau code le débloque aussi sur les postes de ses classes, s'il y était bloqué.</p>
      <p v-if="child.hasPin" class="note warn">Un code existe déjà : le nouveau le remplace.</p>
      <p class="muted small">{{ PIN_HELP[kind] }} Ni un même symbole répété, ni une suite (1234).</p>

      <form novalidate @submit.prevent="save">
        <PinPad v-model="pin" :kind="kind" :invalid="!!error" />
        <p v-if="error" class="field-error" role="alert">{{ error }}</p>
        <div class="actions">
          <RouterLink :to="{ name: 'child', params: { id: child.id } }" class="btn ghost">Annuler</RouterLink>
          <button type="submit" class="btn" :disabled="busy || !ready">{{ busy ? "Enregistrement…" : "Enregistrer le code" }}</button>
        </div>
      </form>
    </template>
  </section>
</template>
