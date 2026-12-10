<script setup lang="ts">
// Les jours joués de la dernière année (53 semaines, 26 sur un téléphone) : une colonne par semaine, une case par jour,
// plus foncée quand il a joué plus longtemps. Le début du suivi (profil créé) ressort. Il ne suit pas la période de la page : c'est l'habitude de jeu.
import { computed, onMounted, onUnmounted, ref } from "vue";
import { calendar, MAX_WEEKS, mondays, monthName, type DayRow } from "../charts";
import { duration, shortDay, todayInParis } from "../progress";

const props = defineProps<{ days: DayRow[]; today: string; createdAt: string }>();
/** Sur un téléphone, moins de semaines : des cases assez grandes pour être touchées. */
const narrow = ref(false);
let media: MediaQueryList | null = null;
const update = (): void => { narrow.value = !!media?.matches; };
onMounted(() => { media = window.matchMedia("(max-width: 640px)"); update(); media.addEventListener("change", update); });
onUnmounted(() => media?.removeEventListener("change", update));

const weeks = computed(() => mondays(props.today, narrow.value ? 26 : MAX_WEEKS));
const columns = computed(() => calendar(props.days, weeks.value, props.today));
/** Le début du suivi : le jour (à Paris) où le profil a été créé. Le jeu n'envoie rien avant la liaison de
    l'appareil : un premier jour de jeu reçu ne serait pas sa vraie première partie. */
const start = computed(() => todayInParis(new Date(props.createdAt)));
const shown = computed(() => props.days.filter((d) => d.day >= (weeks.value[0] ?? "")).length);
/** Le mois au-dessus de la première semaine qui le commence (pas sur la première colonne si le mois change dès la
    suivante : les deux noms se chevaucheraient). */
const months = computed(() => weeks.value.map((w, i) => {
  if (i === 0) return w.slice(5, 7) === weeks.value[1]?.slice(5, 7) ? monthName(w) : "";
  return w.slice(5, 7) !== weeks.value[i - 1]?.slice(5, 7) ? monthName(w) : "";
}));
const visible = (day: string): boolean => day >= (weeks.value[0] ?? "") && day <= props.today;
const WEEKDAYS = ["lun.", "", "mer.", "", "ven.", "", "dim."];
</script>

<template>
  <figure class="chart">
    <figcaption class="chart-title">
      Jours de jeu
      <span class="muted small">({{ shown }} jour{{ shown > 1 ? "s" : "" }} {{ narrow ? "sur les 6 derniers mois" : "sur les 12 derniers mois" }})</span>
    </figcaption>
    <div class="calendar" :style="{ gridTemplateColumns: '2.2rem repeat(' + columns.length + ', minmax(0, 14px))' }" role="img" :aria-label="shown + ' jours de jeu'">
      <span class="cal-corner"></span>
      <span v-for="(m, i) in months" :key="'m' + i" class="cal-month">{{ m }}</span>
      <template v-for="(label, row) in WEEKDAYS" :key="'r' + row">
        <span class="cal-weekday">{{ label }}</span>
        <span v-for="(col, i) in columns" :key="i + '-' + row" class="cal-day" :class="['l' + col[row]?.level, { future: col[row]?.future, 'tip-left': i < 3, edge: i >= columns.length - 3, begin: col[row]?.day === start }]">
          <span v-if="col[row] && !col[row]?.future" class="tip" aria-hidden="true">
            <b>{{ shortDay(col[row]?.day ?? "") }}</b>{{ col[row]?.seconds ? duration(col[row]?.seconds ?? 0) + " de jeu" : "Pas de jeu" }}
            <template v-if="col[row]?.day === start"><br>Début du suivi</template>
          </span>
        </span>
      </template>
    </div>
    <p class="cal-legend muted small">
      <span aria-hidden="true">Moins <span class="cal-day l0"></span><span class="cal-day l1"></span><span class="cal-day l2"></span><span class="cal-day l3"></span><span class="cal-day l4"></span> Plus</span>
      <span v-if="visible(start)"><span class="cal-day l0 begin" aria-hidden="true"></span> Début du suivi le {{ shortDay(start) }} {{ monthName(start) }}</span>
    </p>
  </figure>
</template>
