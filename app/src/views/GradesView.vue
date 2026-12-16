<script setup lang="ts">
// Les notes d'un enfant, saisies par ses parents à partir de la 6e : notes des devoirs et moyennes du bulletin, sur
// une année scolaire découpée en trimestres, semestres ou d'un seul tenant. Le serveur calcule les moyennes et la
// tendance ; la page les montre par matière (graphique, moyennes de chaque période) et dans un tableau. Avant la 6e,
// les notes déjà saisies restent lisibles et supprimables.
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, shallowRef } from "vue";
import { useRouter } from "vue-router";
import { api, apiError, call, errorMessage, type ApiError, type Child } from "../api/client";
import { loadCatalog, type Catalog } from "../catalog";
import GradeChart from "../components/GradeChart.vue";
import GradeFields from "../components/GradeFields.vue";
import OverallChart from "../components/OverallChart.vue";
import {
  comparedText, dayLong, dayShort, defaultEnds, editableYear, GRADE_SUBJECTS, gradeSubjectInfo, hasGradeData, hasGrades,
  isGameSubject, KIND_LABELS, markText, num, periodCount, periodName, readGrade, readReport, schoolYearOf, trendInfo,
  yearFirst, yearLabel, yearLast, type Grade, type GradeBook, type GradeFields as Fields, type GradeSubject, type PeriodKind,
  type SubjectSummary,
} from "../grades";
import { LEVEL_LABELS } from "../levels";
import { todayInParis } from "../progress";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";

const props = defineProps<{ id: string }>();
const children = useChildren();
const router = useRouter();
/** Le jour, relu quand la page revient au premier plan (un onglet resté ouvert passe minuit). */
const today = ref(todayInParis());
const refreshToday = (): void => { if (document.visibilityState === "visible") today.value = todayInParis(); };
const child = shallowRef<Child | null>(null);
const book = shallowRef<GradeBook | null>(null);
const catalog = shallowRef<Catalog>({ packs: [] });
const error = ref("");
const status = ref("");

/** Les notes se saisissent et se corrigent à partir de la 6e, sur l'année en cours et la précédente. Une note se
    supprime sur toute année (comme le serveur). */
const sixthOrLater = computed(() => !!child.value && hasGrades(child.value.level));
const editable = computed(() => sixthOrLater.value && !!book.value && editableYear(book.value.year, today.value));
/** Avant la 6e, les notes et les moyennes du bulletin déjà saisies se suppriment encore, sur toute année (comme le
    serveur). */
const kept = computed(() => !sixthOrLater.value && !!book.value && hasGradeData(book.value));
const reportDeletable = computed(() => kept.value || (sixthOrLater.value && !editable.value));
const kind = computed<PeriodKind>(() => book.value?.periods.kind ?? "trimester");
/** Les années du sélecteur, avec l'année affichée même quand ses dernières données viennent d'être effacées. */
const years = computed(() => {
  const b = book.value;
  if (!b) return [];
  return b.years.includes(b.year) ? b.years : [...b.years, b.year].sort((x, y) => y - x);
});
const empty = computed(() => !!book.value && !book.value.grades.length && !book.value.reportAverages.length);
/** Les matières du jeu, puis les autres matières du bulletin. */
const subjectGroups = computed(() => {
  const all = GRADE_SUBJECTS.map((id) => gradeSubjectInfo(catalog.value, id));
  return [
    { label: "Matières du jeu", items: all.filter((s) => isGameSubject(catalog.value, s.id)) },
    { label: "Autres matières", items: all.filter((s) => !isGameSubject(catalog.value, s.id)) },
  ];
});
const info = (id: string) => gradeSubjectInfo(catalog.value, id);
const gradesOf = (subject: string): Grade[] => (book.value?.grades ?? []).filter((g) => g.subject === subject);
const reportOf = (subject: string, period: number) => book.value?.reportAverages.find((r) => r.subject === subject && r.period === period) ?? null;

onUnmounted(() => { document.removeEventListener("visibilitychange", refreshToday); });

onMounted(async () => {
  document.addEventListener("visibilitychange", refreshToday);
  void loadCatalog().then((c) => { catalog.value = c; });
  const { child: found, error: e } = await children.get(props.id);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  if (!found) { await router.replace({ name: "children" }); return; }
  child.value = found;
  await loadBook(null);
});

/** Le numéro de la dernière lecture du carnet : une réponse plus ancienne est ignorée. */
let loads = 0;

/** Le carnet d'une année (null : l'année scolaire en cours). Faux si la lecture échoue. */
async function loadBook(year: number | null): Promise<boolean> {
  const mine = ++loads;
  const r = await call(api.GET("/children/{childId}/grades", { params: { path: { childId: props.id }, query: year === null ? {} : { year } } }));
  if (mine !== loads) return true;
  const e = apiError(r.response, r.error);
  if (e || !r.data) { if (e && !sessionExpired(e)) error.value = failure(e); return false; }
  book.value = r.data;
  error.value = "";
  resetPeriods();
  report.period = Math.min(report.period, periodCount(r.data.periods.kind));
  fillReport(); // le formulaire du bulletin suit l'année et le découpage relus
  return true;
}

function failure(e: ApiError): string {
  if (e.type === "/problems/grades-unavailable") return "Les notes commencent en 6e.";
  if (e.type === "/problems/too-many-grades") return "Cette année a déjà 400 notes, le maximum.";
  if (e.status === 404) return "Ce profil n'existe pas, ou vous n'en êtes pas le parent.";
  return errorMessage(e);
}

async function changeYear(event: Event): Promise<void> {
  status.value = "";
  const select = event.target as HTMLSelectElement;
  // lecture échouée : le sélecteur revient à l'année affichée
  if (!(await loadBook(Number(select.value))) && book.value) select.value = String(book.value.year);
}

// --- ajouter : une note de devoir, ou une moyenne du bulletin ---

const mode = ref<"grade" | "report">("grade");
const addBox = ref<HTMLElement | null>(null);

const blankGrade = (): Fields => ({ subject: "", date: today.value, value: "", outOf: "20", coefficient: "1", classAverage: "", label: "" });
const added = reactive<Fields>(blankGrade());
const addErrors = ref<Record<string, string>>({});
const busy = ref(false);

/** Les messages du serveur par champ ; le reste en message général. */
function serverErrors(e: ApiError, errors: Record<string, string>): string {
  Object.assign(errors, e.fields);
  return Object.keys(e.fields).length ? "" : failure(e);
}

const addError = ref("");
async function addGrade(): Promise<void> {
  if (busy.value) return;
  const { grade: g, errors } = readGrade(added, today.value);
  addErrors.value = errors;
  addError.value = "";
  status.value = "";
  if (!g) return;
  busy.value = true;
  const { classAverage, label, ...rest } = g;
  const body = { ...rest, ...(classAverage === null ? {} : { classAverage }), ...(label === null ? {} : { label }) };
  const r = await call(api.POST("/children/{childId}/grades", { params: { path: { childId: props.id } }, body }));
  busy.value = false;
  const e = apiError(r.response, r.error);
  if (e) { if (!sessionExpired(e)) { const fields: Record<string, string> = {}; addError.value = serverErrors(e, fields); addErrors.value = fields; } return; }
  const subject = info(g.subject).label;
  Object.assign(added, { ...blankGrade(), subject: g.subject, outOf: added.outOf });
  await loadBook(schoolYearOf(g.date));
  status.value = "Note ajoutée en " + subject + ".";
}

const report = reactive<{ subject: GradeSubject | ""; period: number; value: string; classAverage: string }>({ subject: "", period: 1, value: "", classAverage: "" });
const reportErrors = ref<Record<string, string>>({});
const reportError = ref("");
const existingReport = computed(() => (report.subject ? reportOf(report.subject, report.period) : null));

/** Le formulaire de la moyenne du bulletin, rempli avec celle déjà saisie pour cette matière et cette période. */
function fillReport(): void {
  const r = existingReport.value;
  report.value = r ? num(r.value) : "";
  report.classAverage = r && r.classAverage !== null ? num(r.classAverage) : "";
  reportErrors.value = {};
  reportError.value = "";
}

/** Ouvre la moyenne du bulletin d'une matière et d'une période, depuis sa carte. */
async function editReport(subject: GradeSubject, period: number): Promise<void> {
  mode.value = "report";
  report.subject = subject;
  report.period = period;
  fillReport();
  await nextTick();
  addBox.value?.scrollIntoView({ block: "start" });
  addBox.value?.querySelector<HTMLInputElement>("#report-value")?.focus();
}

async function saveReport(): Promise<void> {
  if (busy.value || !book.value) return;
  const { report: read, errors } = readReport(report.subject, report.value, report.classAverage);
  reportErrors.value = errors;
  reportError.value = "";
  status.value = "";
  if (!read) return;
  busy.value = true;
  const { subject, value, classAverage } = read;
  const path = { childId: props.id, year: book.value.year, period: report.period, subject };
  const r = await call(api.PUT("/children/{childId}/report-averages/{year}/{period}/{subject}", { params: { path }, body: { value, ...(classAverage === null ? {} : { classAverage }) } }));
  busy.value = false;
  const e = apiError(r.response, r.error);
  if (e) {
    if (sessionExpired(e)) return;
    const fields: Record<string, string> = {};
    const general = serverErrors(e, fields);
    // période ou année refusée : le découpage a changé, ou l'année ne se modifie plus ; le carnet est relu
    const stale = fields.period ?? fields.year ?? "";
    if (stale) await loadBook(book.value.year);
    reportError.value = general || stale;
    reportErrors.value = fields;
    return;
  }
  const done = "Moyenne du bulletin enregistrée : " + info(subject).label + ", " + periodName(kind.value, report.period, true) + ".";
  await loadBook(book.value.year);
  status.value = done;
}

async function removeReport(): Promise<void> {
  if (busy.value || !book.value || !report.subject) return;
  busy.value = true;
  status.value = "";
  const path = { childId: props.id, year: book.value.year, period: report.period, subject: report.subject };
  const r = await call(api.DELETE("/children/{childId}/report-averages/{year}/{period}/{subject}", { params: { path } }));
  busy.value = false;
  const e = apiError(r.response, r.error);
  if (e) { if (!sessionExpired(e)) reportError.value = failure(e); return; }
  const done = "Moyenne du bulletin effacée : " + info(report.subject).label + ", " + periodName(kind.value, report.period, true) + ".";
  await loadBook(book.value.year);
  status.value = done;
}

/** Efface une moyenne du bulletin depuis sa carte : avant la 6e, ou sur une année qui ne se modifie plus. */
async function removeReportFromCard(subject: GradeSubject, period: number): Promise<void> {
  if (busy.value || !book.value) return;
  busy.value = true;
  status.value = "";
  const r = await call(api.DELETE("/children/{childId}/report-averages/{year}/{period}/{subject}", { params: { path: { childId: props.id, year: book.value.year, period, subject } } }));
  busy.value = false;
  const e = apiError(r.response, r.error);
  if (e) { if (!sessionExpired(e)) error.value = failure(e); return; }
  await loadBook(book.value.year);
  status.value = "Moyenne du bulletin effacée : " + info(subject).label + ", " + periodName(kind.value, period, true) + ".";
}

// --- corriger ou supprimer une note ---

const editing = ref<string | null>(null);
const edited = reactive<Fields>(blankGrade());
const editErrors = ref<Record<string, string>>({});
const editError = ref("");
const deleting = ref<string | null>(null);

function startEdit(g: Grade): void {
  editing.value = g.id;
  deleting.value = null;
  Object.assign(edited, { subject: g.subject, date: g.date, value: num(g.value), outOf: num(g.outOf), coefficient: num(g.coefficient), classAverage: g.classAverage === null ? "" : num(g.classAverage), label: g.label ?? "" });
  editErrors.value = {};
  editError.value = "";
}

async function saveEdit(g: Grade): Promise<void> {
  if (busy.value || !book.value) return;
  const { grade: fields, errors } = readGrade(edited, today.value);
  editErrors.value = errors;
  editError.value = "";
  status.value = "";
  if (!fields) return;
  busy.value = true;
  const r = await call(api.PATCH("/children/{childId}/grades/{gradeId}", { params: { path: { childId: props.id, gradeId: g.id } }, body: fields }));
  busy.value = false;
  const e = apiError(r.response, r.error);
  if (e) { if (!sessionExpired(e)) { const f: Record<string, string> = {}; editError.value = serverErrors(e, f); editErrors.value = f; } return; }
  editing.value = null;
  const year = schoolYearOf(fields.date); // une date changée peut ranger la note dans une autre année
  const moved = year !== book.value.year;
  await loadBook(year);
  status.value = moved ? "Note corrigée, rangée dans l'année " + yearLabel(year) + "." : "Note corrigée.";
}

async function removeGrade(g: Grade): Promise<void> {
  if (busy.value || !book.value) return;
  busy.value = true;
  status.value = "";
  error.value = "";
  const r = await call(api.DELETE("/children/{childId}/grades/{gradeId}", { params: { path: { childId: props.id, gradeId: g.id } } }));
  busy.value = false;
  const e = apiError(r.response, r.error);
  if (e) {
    if (sessionExpired(e)) return;
    if (e.status === 404) { deleting.value = null; await loadBook(book.value.year); } // déjà supprimée : la liste est relue
    error.value = e.status === 404 ? "Cette note avait déjà été supprimée." : failure(e);
    return;
  }
  deleting.value = null;
  await loadBook(book.value.year);
  status.value = "Note supprimée.";
}

// --- périodes de l'année ---

const periodKind = ref<PeriodKind>("trimester");
const ends = ref<string[]>([]);
const periodsError = ref("");
/** Changer de découpage efface les moyennes du bulletin de l'année (le serveur le fait). */
const clearsReports = computed(() => !!book.value && periodKind.value !== book.value.periods.kind ? book.value.reportAverages.length : 0);

function resetPeriods(): void {
  if (!book.value) return;
  periodKind.value = book.value.periods.kind;
  ends.value = [...book.value.periods.ends];
  periodsError.value = "";
}

function chooseKind(k: PeriodKind): void {
  periodKind.value = k;
  ends.value = book.value ? defaultEnds(book.value.year, k) : [];
}

function setEnd(i: number, event: Event): void {
  const next = [...ends.value];
  next[i] = (event.target as HTMLInputElement).value;
  ends.value = next;
}

async function savePeriods(): Promise<void> {
  if (busy.value || !book.value) return;
  const year = book.value.year;
  const defaults = defaultEnds(year, periodKind.value);
  const body = ends.value.join() === defaults.join() ? { kind: periodKind.value } : { kind: periodKind.value, ends: ends.value };
  busy.value = true;
  status.value = "";
  periodsError.value = "";
  const r = await call(api.PUT("/children/{childId}/grade-years/{year}", { params: { path: { childId: props.id, year } }, body }));
  busy.value = false;
  const e = apiError(r.response, r.error);
  if (e) { if (!sessionExpired(e)) periodsError.value = e.fields.ends ?? e.fields.kind ?? failure(e); return; }
  await loadBook(year);
  status.value = "Périodes enregistrées.";
}

// --- affichage ---

/** Le dernier mois de la moyenne générale (le mois en cours, ou celui de la dernière note). */
const current = computed(() => book.value?.overall[book.value.overall.length - 1] ?? null);

/** « Trimestres (fin le 30 nov., 15 mars, 30 juin), dates par défaut ». */
const periodsText = computed(() => {
  const p = book.value?.periods;
  if (!p) return "";
  return KIND_LABELS[p.kind] + (p.ends.length ? " (fin le " + p.ends.map(dayShort).join(", ") + ")" : "") + (p.custom ? "" : ", dates par défaut");
});

const periodNumbers = computed(() => Array.from({ length: periodCount(kind.value) }, (_, i) => i + 1));
/** La période d'une matière (moyenne, classe, source). */
const periodOfSummary = (s: SubjectSummary, period: number) => s.periods.find((p) => p.period === period) ?? null;
const gradeLine = (g: Grade): string => markText(g.value, g.outOf) + (g.coefficient !== 1 ? " · coef. " + num(g.coefficient) : "") + (g.classAverage !== null ? " · classe " + markText(g.classAverage, g.outOf) : "");
</script>

<template>
  <section v-if="!child && error" class="card narrow">
    <p class="note warn" role="alert">{{ error }}</p>
    <RouterLink to="/" class="btn ghost">← Mes enfants</RouterLink>
  </section>
  <p v-else-if="!child" class="muted">Chargement…</p>
  <template v-else>
    <RouterLink :to="{ name: 'child', params: { id: child.id } }" class="back">← {{ child.pseudo }}</RouterLink>
    <div class="head-row">
      <h1>Les notes de {{ child.pseudo }}</h1>
      <label v-if="book && years.length > 1" class="inline">
        Année
        <select :value="book.year" @change="changeYear">
          <option v-for="y in years" :key="y" :value="y">{{ yearLabel(y) }}</option>
        </select>
      </label>
      <span v-else-if="book" class="muted">{{ yearLabel(book.year) }}</span>
    </div>

    <section v-if="!sixthOrLater && book && !kept" class="card">
      <p>Les notes commencent en 6e : {{ child.pseudo }} est en {{ LEVEL_LABELS[child.level] }}.</p>
      <RouterLink :to="{ name: 'child', params: { id: child.id } }" class="btn ghost">← Retour au suivi</RouterLink>
    </section>
    <template v-else>
      <p v-if="kept" class="note warn">
        Les notes commencent en 6e : celles déjà saisies restent visibles et peuvent être supprimées.
      </p>
      <p v-else-if="sixthOrLater" class="note info">
        Facultatif : notez ici les notes de {{ child.pseudo }} pour suivre leur évolution. {{ child.pseudo }} les voit
        dans le jeu sur un appareil familial relié, jamais sur un ordinateur de l'école. Son enseignant ne les voit pas.
      </p>
      <p v-if="error" class="note warn" role="alert">{{ error }}</p>
      <p v-if="status" class="note ok" role="status">{{ status }}</p>
      <p v-if="!book && !error" class="muted">Chargement…</p>

      <template v-if="book">
        <p v-if="sixthOrLater && !editable" class="note warn">Les années avant {{ yearLabel(schoolYearOf(today) - 1) }} ne se modifient plus : leurs notes et moyennes du bulletin peuvent encore être supprimées.</p>

        <section v-if="book.overall.length" class="card" aria-labelledby="overall-title">
          <div class="head-row">
            <h2 id="overall-title">Moyenne générale</h2>
            <span v-if="current?.runningAverage != null" class="overall-figures">
              <span>Depuis septembre : <b>{{ num(current.runningAverage) }}</b></span>
              <span v-if="current.runningClassAverage !== null" class="muted">classe {{ num(current.runningClassAverage) }}<template v-if="comparedText(current.runningAverage, current.runningComparableAverage, child.pseudo)"> · {{ comparedText(current.runningAverage, current.runningComparableAverage, child.pseudo) }}</template></span>
            </span>
          </div>
          <OverallChart :overall="book.overall" :year="book.year" :pseudo="child.pseudo" />
          <p class="muted small">
            La moyenne des matières, chacune comptant autant, à partir des notes des devoirs seulement : les moyennes du
            bulletin n'y entrent pas.
          </p>
        </section>

        <section v-if="editable" ref="addBox" class="card" aria-labelledby="add-title">
          <h2 id="add-title">Ajouter</h2>
          <div class="seg" role="group" aria-label="Ce que vous ajoutez">
            <button type="button" class="seg-btn" :aria-pressed="mode === 'grade'" @click="mode = 'grade'">Une note de devoir</button>
            <button type="button" class="seg-btn" :aria-pressed="mode === 'report'" @click="mode = 'report'; fillReport()">Une moyenne du bulletin</button>
          </div>

          <form v-if="mode === 'grade'" class="grade-form" novalidate @submit.prevent="addGrade">
            <GradeFields v-model="added" id-prefix="add" :errors="addErrors" :today="today" :subject-groups="subjectGroups" />
            <p v-if="addError" class="field-error wide" role="alert">{{ addError }}</p>
            <div class="actions wide">
              <button type="submit" class="btn" :disabled="busy">{{ busy ? "Enregistrement…" : "Ajouter la note" }}</button>
            </div>
          </form>

          <form v-else class="grade-form" novalidate @submit.prevent="saveReport">
            <p class="muted small wide">
              La moyenne recopiée du bulletin, sur 20 : elle remplace pour cette période la moyenne calculée à partir des
              notes.
            </p>
            <div class="field wide">
              <label for="report-subject">Matière</label>
              <select id="report-subject" v-model="report.subject" :aria-invalid="!!reportErrors.subject" @change="fillReport">
                <option value="" disabled>Choisir…</option>
                <optgroup v-for="group in subjectGroups" :key="group.label" :label="group.label">
                  <option v-for="s in group.items" :key="s.id" :value="s.id">{{ s.label }}</option>
                </optgroup>
              </select>
              <p v-if="reportErrors.subject" class="field-error">{{ reportErrors.subject }}</p>
            </div>
            <div v-if="kind !== 'none'" class="field">
              <label for="report-period">Période</label>
              <select id="report-period" v-model.number="report.period" @change="fillReport">
                <option v-for="p in periodNumbers" :key="p" :value="p">{{ periodName(kind, p, true) }}</option>
              </select>
            </div>
            <div class="field">
              <label for="report-value">Moyenne sur 20</label>
              <input id="report-value" v-model="report.value" type="text" inputmode="decimal" autocomplete="off" placeholder="13,25" :aria-invalid="!!reportErrors.value" />
              <p v-if="reportErrors.value" class="field-error">{{ reportErrors.value }}</p>
            </div>
            <div class="field">
              <label for="report-class">Moyenne de la classe</label>
              <input id="report-class" v-model="report.classAverage" type="text" inputmode="decimal" autocomplete="off" placeholder="facultatif" :aria-invalid="!!reportErrors.classAverage" />
              <p v-if="reportErrors.classAverage" class="field-error">{{ reportErrors.classAverage }}</p>
            </div>
            <p v-if="reportError" class="field-error wide" role="alert">{{ reportError }}</p>
            <div class="actions wide">
              <button v-if="existingReport" type="button" class="btn ghost" :disabled="busy" @click="removeReport">Effacer cette moyenne</button>
              <button type="submit" class="btn" :disabled="busy">{{ busy ? "Enregistrement…" : existingReport ? "Changer la moyenne" : "Enregistrer la moyenne" }}</button>
            </div>
          </form>
        </section>

        <p v-if="empty" class="note info">Pas encore de note pour {{ yearLabel(book.year) }}.</p>

        <section v-if="book.subjects.length" class="card" aria-labelledby="table-title">
          <h2 id="table-title">Moyennes sur 20</h2>
          <div class="table-wrap">
            <table class="grade-table">
              <thead>
                <tr>
                  <th scope="col">Matière</th>
                  <th v-for="p in periodNumbers" :key="p" scope="col">{{ kind === "none" ? "Moyenne" : periodName(kind, p) }}</th>
                  <th v-if="kind !== 'none'" scope="col">Année</th>
                  <th scope="col">Tendance</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="s in book.subjects" :key="s.subject">
                  <th scope="row"><span aria-hidden="true">{{ info(s.subject).icon }}</span> {{ info(s.subject).label }}</th>
                  <td v-for="p in periodNumbers" :key="p">
                    <template v-if="periodOfSummary(s, p)?.average != null">
                      <b>{{ num(periodOfSummary(s, p)?.average ?? 0) }}</b>
                      <span v-if="periodOfSummary(s, p)?.source === 'report'" class="tag">bulletin</span>
                      <span v-if="periodOfSummary(s, p)?.classAverage != null" class="muted small cell-class">classe {{ num(periodOfSummary(s, p)?.classAverage ?? 0) }}<template v-if="comparedText(periodOfSummary(s, p)?.average ?? null, periodOfSummary(s, p)?.comparableAverage ?? null, child.pseudo)"> · {{ comparedText(periodOfSummary(s, p)?.average ?? null, periodOfSummary(s, p)?.comparableAverage ?? null, child.pseudo) }}</template></span>
                    </template>
                    <span v-else class="muted">—</span>
                  </td>
                  <td v-if="kind !== 'none'"><b v-if="s.yearAverage !== null">{{ num(s.yearAverage) }}</b><span v-else class="muted">—</span></td>
                  <td>
                    <span v-if="trendInfo(s.trend)" class="trend" :class="trendInfo(s.trend)?.cls"><span aria-hidden="true">{{ trendInfo(s.trend)?.arrow }}</span> {{ trendInfo(s.trend)?.text }}</span>
                    <span v-else class="muted small">—</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="muted small">
            Tendance : les 3 dernières notes comparées aux 3 d'avant (à partir de 4 notes). La moyenne du bulletin, si
            vous l'avez saisie, remplace celle des notes de la période.
          </p>
        </section>

        <section v-for="s in book.subjects" :key="s.subject" class="card subject-grades" :aria-labelledby="'subject-' + s.subject">
          <div class="head-row">
            <h2 :id="'subject-' + s.subject"><span aria-hidden="true">{{ info(s.subject).icon }}</span> {{ info(s.subject).label }}</h2>
            <span class="subject-figures">
              <span v-if="s.yearAverage !== null">Moyenne de l'année : <b>{{ num(s.yearAverage) }}</b></span>
              <span v-if="trendInfo(s.trend)" class="trend" :class="trendInfo(s.trend)?.cls"><span aria-hidden="true">{{ trendInfo(s.trend)?.arrow }}</span> {{ trendInfo(s.trend)?.text }}</span>
            </span>
          </div>
          <GradeChart v-if="gradesOf(s.subject).length" :grades="gradesOf(s.subject)" :periods="book.periods" :year="book.year" :color="info(s.subject).color" :pseudo="child.pseudo" :subject="info(s.subject).label" />
          <p v-else class="muted small">Seulement des moyennes du bulletin, pas de note de devoir.</p>

          <ul class="period-averages">
            <li v-for="p in s.periods" :key="p.period">
              <span class="period-name">{{ kind === "none" ? "Année" : periodName(kind, p.period) }}</span>
              <span v-if="p.average !== null"><b>{{ num(p.average) }}</b><span v-if="p.source === 'report'" class="tag">bulletin</span></span>
              <span v-else class="muted">—</span>
              <span v-if="p.classAverage !== null" class="muted small">classe {{ num(p.classAverage) }}<template v-if="comparedText(p.average, p.comparableAverage, child.pseudo)"> · {{ comparedText(p.average, p.comparableAverage, child.pseudo) }}</template></span>
              <button v-if="reportDeletable && reportOf(s.subject, p.period)" type="button" class="link small" :disabled="busy" @click="removeReportFromCard(s.subject, p.period)">effacer le bulletin<span class="sr-only"> : {{ info(s.subject).label }}, {{ periodName(kind, p.period, true) }}</span></button>
              <button v-if="editable" type="button" class="link small" @click="editReport(s.subject, p.period)">{{ reportOf(s.subject, p.period) ? "modifier le bulletin" : "+ bulletin" }}<span class="sr-only"> : {{ info(s.subject).label }}, {{ periodName(kind, p.period, true) }}</span></button>
            </li>
          </ul>

          <details v-if="gradesOf(s.subject).length" class="grade-list">
            <summary>Les notes ({{ gradesOf(s.subject).length }})</summary>
            <ul>
              <li v-for="g in gradesOf(s.subject)" :key="g.id">
                <template v-if="editing === g.id">
                  <form class="grade-form" novalidate @submit.prevent="saveEdit(g)">
                    <GradeFields v-model="edited" :id-prefix="'edit-' + g.id" :errors="editErrors" :today="today" :subject-groups="subjectGroups" />
                    <p v-if="editError" class="field-error wide" role="alert">{{ editError }}</p>
                    <div class="actions wide">
                      <button type="button" class="btn ghost small" @click="editing = null">Annuler</button>
                      <button type="submit" class="btn small" :disabled="busy">Enregistrer</button>
                    </div>
                  </form>
                </template>
                <template v-else>
                  <span class="grade-main">
                    <span class="grade-date">{{ dayShort(g.date) }}</span>
                    <span class="grade-label">{{ g.label ?? "Devoir" }}</span>
                    <b>{{ gradeLine(g) }}</b>
                  </span>
                  <span v-if="deleting === g.id" class="confirm">
                    <span>Supprimer cette note ({{ g.label ?? "devoir" }} du {{ dayLong(g.date) }}) ?</span>
                    <button type="button" class="btn danger small" :disabled="busy" @click="removeGrade(g)">Supprimer</button>
                    <button type="button" class="btn ghost small" @click="deleting = null">Annuler</button>
                  </span>
                  <span v-else class="row-actions">
                    <button v-if="editable" type="button" class="btn ghost small" @click="startEdit(g)">Modifier<span class="sr-only"> : {{ g.label ?? "devoir" }} du {{ dayLong(g.date) }}</span></button>
                    <button type="button" class="btn ghost small" @click="deleting = g.id; editing = null">Supprimer<span class="sr-only"> : {{ g.label ?? "devoir" }} du {{ dayLong(g.date) }}</span></button>
                  </span>
                </template>
              </li>
            </ul>
          </details>
        </section>

        <details v-if="sixthOrLater" class="card periods">
          <summary><b>Périodes de l'année</b> : {{ periodsText }}</summary>
          <form v-if="editable" novalidate @submit.prevent="savePeriods">
            <div class="seg" role="group" aria-label="Découpage de l'année">
              <button v-for="k in (['trimester', 'semester', 'none'] as const)" :key="k" type="button" class="seg-btn" :aria-pressed="periodKind === k" @click="chooseKind(k)">{{ KIND_LABELS[k] }}</button>
            </div>
            <div v-if="ends.length" class="period-ends">
              <div v-for="(end, i) in ends" :key="i" class="field">
                <label :for="'end-' + i">Fin du {{ periodName(periodKind, i + 1, true) }}</label>
                <input :id="'end-' + i" :value="end" type="date" :min="yearFirst(book.year)" :max="yearLast(book.year)" @change="setEnd(i, $event)" />
              </div>
            </div>
            <p v-else class="muted small">Une seule période : l'année entière.</p>
            <p v-if="clearsReports" class="note warn">
              Changer de découpage efface {{ clearsReports > 1 ? "les " + clearsReports + " moyennes" : "la moyenne" }} du
              bulletin {{ clearsReports > 1 ? "saisies" : "saisie" }} pour {{ yearLabel(book.year) }}. Les notes restent.
            </p>
            <p v-if="periodsError" class="field-error" role="alert">{{ periodsError }}</p>
            <div class="actions">
              <button type="button" class="btn ghost" @click="chooseKind(periodKind)">Dates par défaut</button>
              <button type="submit" class="btn" :disabled="busy">Enregistrer les périodes</button>
            </div>
          </form>
        </details>
      </template>
    </template>
  </template>
</template>
