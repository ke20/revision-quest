<script setup lang="ts">
// À qui donner un chapitre : un parent coche ses enfants ; un enseignant coche ses classes qui ont la matière du
// chapitre, ou des élèves de ces classes.
import { computed, onMounted, ref, watch } from "vue";
import { api, apiError, call, errorMessage, type ClassroomDetail, type Schemas } from "../api/client";
import type { Subject } from "../classrooms";
import { hasSubject } from "../courses";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";
import { useClassrooms } from "../stores/classrooms";
import { useSession } from "../stores/session";

const props = defineProps<{ id: string; subject: Subject | null }>();
const model = defineModel<Schemas["CourseRecipients"]>({ required: true });

const session = useSession();
const children = useChildren();
const classrooms = useClassrooms();
const teacher = computed(() => session.adult?.role === "teacher");
const error = ref("");
/** Les classes lues avec leurs élèves, par id. */
const details = ref<Record<string, ClassroomDetail>>({});

/** Les classes qui ont la matière du chapitre. */
const shown = computed(() => (props.subject === null ? [] : classrooms.list.filter((c) => hasSubject(c, props.subject as Subject))));

onMounted(async () => {
  const e = teacher.value ? (classrooms.loaded ? null : await classrooms.load()) : children.loaded ? null : await children.load();
  if (e && !sessionExpired(e)) error.value = "La liste n'a pas pu être chargée. " + errorMessage(e);
});

/** Les lectures de classes en cours ou faites, par id : chaque classe est lue une fois. */
const reading = new Map<string, Promise<void>>();
/** Les élèves des classes proposées. */
function loadDetails(list: { id: string }[]): Promise<void[]> {
  return Promise.all(list.map((c) => {
    const known = reading.get(c.id);
    if (known) return known;
    const p = call(api.GET("/classrooms/{classroomId}", { params: { path: { classroomId: c.id } } })).then(({ data, response, error: raw }) => {
      const e = apiError(response, raw);
      if (e) { reading.delete(c.id); if (!sessionExpired(e)) error.value = "Les élèves n'ont pas pu être chargés. " + errorMessage(e); return; }
      if (data) details.value = { ...details.value, [c.id]: data };
    });
    reading.set(c.id, p);
    return p;
  }));
}

watch(shown, (list) => { void loadDetails(list); }, { immediate: true });

// une matière changée : les classes qui ne l'ont plus ne sont plus cochées, ni les élèves qui ne sont dans aucune classe
// proposée (enseignant ; les enfants d'un parent ne dépendent pas de la matière)
watch(() => props.subject, async () => {
  if (!teacher.value) return;
  const list = shown.value;
  await loadDetails(list);
  const ids = new Set(list.map((c) => c.id));
  const pupils = new Set(list.flatMap((c) => (details.value[c.id]?.children ?? []).map((m) => m.childId)));
  const classroomIds = model.value.classroomIds.filter((id) => ids.has(id));
  const childIds = model.value.childIds.filter((id) => pupils.has(id));
  if (classroomIds.length !== model.value.classroomIds.length || childIds.length !== model.value.childIds.length) model.value = { ...model.value, classroomIds, childIds };
});

function toggle(kind: "childIds" | "classroomIds", id: string, on: boolean): void {
  const list = model.value[kind].filter((x) => x !== id);
  const next = { ...model.value, [kind]: on ? [...list, id] : list };
  // toute la classe : ses élèves ne sont plus cochés un par un (une seule écriture : le modèle se relit au rendu suivant)
  if (kind === "classroomIds" && on) {
    const pupils = new Set((details.value[id]?.children ?? []).map((m) => m.childId));
    next.childIds = next.childIds.filter((x) => !pupils.has(x));
  }
  model.value = next;
}
</script>

<template>
  <fieldset class="recipients" :aria-describedby="id + '-help'">
    <legend>Donner le chapitre à</legend>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <template v-if="!teacher">
      <p v-if="children.loaded && !children.list.length" :id="id + '-help'" class="muted small">Pas encore d'enfant : ajoutez son profil dans « Mes enfants ».</p>
      <template v-else>
        <label v-for="c in children.list" :key="c.id" class="check">
          <input type="checkbox" :checked="model.childIds.includes(c.id)" @change="toggle('childIds', c.id, ($event.target as HTMLInputElement).checked)"> {{ c.avatar }} {{ c.pseudo }}
        </label>
        <p :id="id + '-help'" class="muted small">Le chapitre arrivera bientôt dans le jeu de chaque enfant coché, sur ses appareils.</p>
      </template>
    </template>
    <template v-else>
      <p v-if="subject === null" :id="id + '-help'" class="muted small">Choisissez d'abord la matière.</p>
      <p v-else-if="classrooms.loaded && !shown.length" :id="id + '-help'" class="muted small">Aucune de vos classes n'a cette matière.</p>
      <template v-else>
        <div v-for="c in shown" :key="c.id" class="recipient-class">
          <label class="check">
            <input type="checkbox" :checked="model.classroomIds.includes(c.id)" @change="toggle('classroomIds', c.id, ($event.target as HTMLInputElement).checked)"> <b>Toute la classe {{ c.name }}</b>
          </label>
          <div v-if="details[c.id]?.children.length && !model.classroomIds.includes(c.id)" class="recipient-pupils">
            <label v-for="m in details[c.id]?.children" :key="m.childId" class="check">
              <input type="checkbox" :checked="model.childIds.includes(m.childId)" @change="toggle('childIds', m.childId, ($event.target as HTMLInputElement).checked)"> {{ m.displayName }}
            </label>
          </div>
        </div>
        <p :id="id + '-help'" class="muted small">Seules vos classes qui ont la matière du chapitre sont proposées. Sans toute la classe, cochez des élèves.</p>
      </template>
    </template>
  </fieldset>
</template>
