<script setup lang="ts">
// L'enseignant choisit un nouveau code avec un élève de sa classe (code oublié, ou bloqué après 5 codes faux sur les
// postes de la classe), sans le parent. C'est le code de l'enfant, le même à la maison : ses parents sont prévenus.
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import { api, apiError, call, errorMessage, type ClassroomDetail, type Schemas } from "../api/client";
import { PIN_HELP, pinComplete } from "../codes";
import PinPad from "../components/PinPad.vue";
import { sessionExpired } from "../session-expired";

const props = defineProps<{ id: string; childId: string }>();
const classroom = shallowRef<ClassroomDetail | null>(null);
const pupil = shallowRef<Schemas["ClassroomMember"] | null>(null);
const pin = ref("");
const error = ref("");
/** La page ne peut pas servir : classe ou élève introuvable, ou chargement impossible. */
const missing = ref("");
const saved = ref(false);
const busy = ref(false);

const kind = computed(() => pupil.value?.pinKind ?? "digits");
const ready = computed(() => pinComplete(kind.value, pin.value));

// taper efface l'erreur ; le code vidé après un refus la garde
watch(pin, (value) => { if (value) error.value = ""; });

onMounted(async () => {
  const { data, response, error: raw } = await call(api.GET("/classrooms/{classroomId}", { params: { path: { classroomId: props.id } } }));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) missing.value = e.status === 404 ? "Cette classe n'existe pas, ou vous n'en êtes pas l'enseignant." : errorMessage(e); return; }
  classroom.value = data ?? null;
  pupil.value = data?.children.find((m) => m.childId === props.childId) ?? null;
  if (!pupil.value) missing.value = "Cet enfant n'est pas (ou plus) dans cette classe.";
});

async function save(): Promise<void> {
  if (!pupil.value || busy.value || !ready.value) return;
  busy.value = true;
  error.value = "";
  const { response, error: raw } = await call(api.PUT("/classrooms/{classroomId}/children/{childId}/pin", { params: { path: { classroomId: props.id, childId: props.childId } }, body: { pin: pin.value } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (!e) { saved.value = true; return; }
  if (sessionExpired(e)) return;
  if (e.status === 404) { missing.value = "Cet enfant n'est plus dans cette classe."; return; }
  if (e.status === 429) { error.value = "Trop de changements de code pour cet élève aujourd'hui : réessayez demain."; pin.value = ""; return; }
  error.value = e.fields.pin ?? errorMessage(e);
  pin.value = "";
}
</script>

<template>
  <section class="card narrow">
    <template v-if="missing">
      <p class="note warn" role="alert">{{ missing }}</p>
      <RouterLink :to="classroom ? { name: 'classroom', params: { id } } : { name: 'classrooms' }" class="btn ghost">{{ classroom ? "← " + classroom.name : "← Mes classes" }}</RouterLink>
    </template>
    <p v-else-if="!pupil || !classroom" class="muted">Chargement…</p>
    <template v-else-if="saved">
      <h1>Nouveau code enregistré</h1>
      <p class="note ok" role="status">
        {{ pupil.displayName }} peut ouvrir sa partie sur les postes de la classe avec ce code<template v-if="pupil.blocked"> : il est débloqué</template>.
        C'est aussi son code à la maison ; ses parents sont prévenus par e-mail.
      </p>
      <RouterLink :to="{ name: 'classroom', params: { id } }" class="btn">← {{ classroom.name }}</RouterLink>
    </template>
    <template v-else>
      <h1>Nouveau code pour {{ pupil.displayName }}</h1>
      <p>
        À choisir avec {{ pupil.displayName }}, sans ses parents : il le tape pour ouvrir sa partie sur les postes de la
        classe. C'est son code, le même à la maison ; ses parents sont prévenus par e-mail.
      </p>
      <p v-if="pupil.blocked" class="note warn">Bloqué après 5 codes faux de suite sur un poste de la classe : le nouveau code le débloque.</p>
      <p v-else-if="pupil.hasPin" class="note warn">Un code existe déjà : le nouveau le remplace, à la maison aussi.</p>
      <p class="muted small">{{ PIN_HELP[kind] }} Ni un même symbole répété, ni une suite (1234).</p>

      <form novalidate @submit.prevent="save">
        <PinPad v-model="pin" :kind="kind" :invalid="!!error" />
        <p v-if="error" class="field-error" role="alert">{{ error }}</p>
        <div class="actions">
          <RouterLink :to="{ name: 'classroom', params: { id } }" class="btn ghost">Annuler</RouterLink>
          <button type="submit" class="btn" :disabled="busy || !ready">{{ busy ? "Enregistrement…" : "Enregistrer le code" }}</button>
        </div>
      </form>
    </template>
  </section>
</template>
