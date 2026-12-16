<script setup lang="ts">
// Les six champs d'une note de devoir (matière, jour, note et barème, coefficient, moyenne de la classe, intitulé),
// pour l'ajout comme pour la correction : mêmes bornes, mêmes messages (readGrade dans ../grades).
import type { CatalogSubject } from "../catalog";
import { MAX_LABEL, schoolYearOf, yearFirst, type GradeFields } from "../grades";

defineProps<{
  /** Préfixe des id des champs, unique dans la page (« add », « edit-<id> »). */
  idPrefix: string;
  /** Les messages par champ. */
  errors: Record<string, string>;
  /** Aujourd'hui (AAAA-MM-JJ, à Paris) : la date la plus tardive. */
  today: string;
  /** Les matières du jeu, puis les autres matières du bulletin. */
  subjectGroups: { label: string; items: CatalogSubject[] }[];
}>();
const fields = defineModel<GradeFields>({ required: true });
</script>

<template>
  <div class="field wide">
    <label :for="idPrefix + '-subject'">Matière</label>
    <select :id="idPrefix + '-subject'" v-model="fields.subject" :aria-invalid="!!errors.subject">
      <option value="" disabled>Choisir…</option>
      <optgroup v-for="group in subjectGroups" :key="group.label" :label="group.label">
        <option v-for="s in group.items" :key="s.id" :value="s.id">{{ s.label }}</option>
      </optgroup>
    </select>
    <p v-if="errors.subject" class="field-error">{{ errors.subject }}</p>
  </div>
  <div class="field">
    <label :for="idPrefix + '-date'">Jour du devoir</label>
    <input :id="idPrefix + '-date'" v-model="fields.date" type="date" :max="today" :min="yearFirst(schoolYearOf(today) - 1)" :aria-invalid="!!errors.date" />
    <p v-if="errors.date" class="field-error">{{ errors.date }}</p>
  </div>
  <div class="field">
    <label :for="idPrefix + '-value'">Note</label>
    <span class="mark-input">
      <input :id="idPrefix + '-value'" v-model="fields.value" type="text" inputmode="decimal" autocomplete="off" placeholder="14,5" :aria-invalid="!!errors.value" />
      <span aria-hidden="true">/</span>
      <input :id="idPrefix + '-out-of'" v-model="fields.outOf" type="text" inputmode="decimal" autocomplete="off" aria-label="Barème (sur combien)" :aria-invalid="!!errors.outOf" />
    </span>
    <p v-if="errors.value" class="field-error">{{ errors.value }}</p>
    <p v-if="errors.outOf" class="field-error">{{ errors.outOf }}</p>
  </div>
  <div class="field">
    <label :for="idPrefix + '-coef'">Coefficient</label>
    <input :id="idPrefix + '-coef'" v-model="fields.coefficient" type="text" inputmode="decimal" autocomplete="off" :aria-invalid="!!errors.coefficient" />
    <p v-if="errors.coefficient" class="field-error">{{ errors.coefficient }}</p>
  </div>
  <div class="field">
    <label :for="idPrefix + '-class'">Moyenne de la classe</label>
    <input :id="idPrefix + '-class'" v-model="fields.classAverage" type="text" inputmode="decimal" autocomplete="off" placeholder="facultatif" :aria-invalid="!!errors.classAverage" />
    <p v-if="errors.classAverage" class="field-error">{{ errors.classAverage }}</p>
  </div>
  <div class="field wide">
    <label :for="idPrefix + '-label'">Intitulé <span class="muted small">(facultatif)</span></label>
    <input :id="idPrefix + '-label'" v-model="fields.label" type="text" :maxlength="MAX_LABEL" autocomplete="off" placeholder="Contrôle sur les fractions" :aria-invalid="!!errors.label" />
    <p v-if="errors.label" class="field-error">{{ errors.label }}</p>
  </div>
</template>
