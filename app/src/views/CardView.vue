<script setup lang="ts">
import { computed, onMounted, ref, shallowRef } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api, apiError, call, errorMessage, type Child, type LoginCard } from "../api/client";
import { cardLink, groups, PIN_CARD } from "../codes";
import { loadQr, qrDrawing, type QrDrawing } from "../qr";
import { sessionExpired } from "../session-expired";
import { useChildren } from "../stores/children";

const props = defineProps<{ id: string }>();
const children = useChildren();
const router = useRouter();
const route = useRoute();
const child = shallowRef<Child | null>(null);
/** La carte créée : son secret n'est connu qu'ici, le temps de l'imprimer. */
const card = shallowRef<LoginCard | null>(null);
const qr = shallowRef<QrDrawing | null>(null);
const copies = ref(10);
const error = ref("");
const done = ref("");
const busy = ref(false);
const confirmRevoke = ref(false);
const host = location.host;
const pinSaved = computed(() => route.query.code === "1" || route.query.code === "type");
/** Le nouveau code n'est pas du même type que l'ancien : une carte déjà imprimée annonce le mauvais clavier. */
const kindChanged = computed(() => route.query.code === "type");

onMounted(async () => {
  const { child: found, error: e } = await children.get(props.id);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  if (!found) { await router.replace({ name: "children" }); return; }
  child.value = found;
});

async function create(): Promise<void> {
  if (!child.value || busy.value) return;
  busy.value = true;
  error.value = "";
  done.value = "";
  const [lib, res] = await Promise.all([loadQr(), call(api.POST("/children/{childId}/login-card", { params: { path: { childId: child.value.id } } }))]);
  busy.value = false;
  const e = apiError(res.response, res.error);
  if (e) {
    if (!sessionExpired(e)) error.value = e.type === "/problems/pin-not-set" ? "Choisissez d'abord le code de l'enfant : la carte ne sert qu'avec lui." : errorMessage(e);
    return;
  }
  if (!res.data) return;
  if (!lib) { error.value = "Le QR code n'a pas pu être dessiné. Rechargez la page, puis créez une nouvelle carte."; return; }
  card.value = res.data;
  qr.value = qrDrawing(lib, cardLink(location.origin, res.data.secret));
}

async function revoke(): Promise<void> {
  if (!child.value || busy.value) return;
  busy.value = true;
  error.value = "";
  const { response, error: raw } = await call(api.DELETE("/children/{childId}/login-card", { params: { path: { childId: child.value.id } } }));
  busy.value = false;
  confirmRevoke.value = false;
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  card.value = null;
  qr.value = null;
  done.value = "Carte désactivée : elle ne relie plus aucun appareil. Les appareils déjà reliés le restent.";
}

function print(): void {
  window.print();
}
</script>

<template>
  <section class="card narrow no-print">
    <p v-if="!child && error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!child" class="muted">Chargement…</p>
    <template v-else>
      <h1>La carte de {{ child.pseudo }}</h1>
      <p v-if="kindChanged" class="note ok" role="status">
        Code enregistré, d'un autre type que l'ancien&nbsp;: créez une nouvelle carte, l'ancienne annonce encore l'ancien type.
      </p>
      <p v-else-if="pinSaved" class="note ok" role="status">Code enregistré. Créez maintenant la carte de connexion.</p>
      <p>
        Avec sa carte et son code, {{ child.pseudo }} relie seul n'importe quel appareil : il scanne le QR code (téléphone,
        tablette) ou tape le code court (ordinateur). La carte ne porte ni nom de famille ni école.
      </p>

      <template v-if="!child.hasPin">
        <p class="note warn">Choisissez d'abord son code avec lui : une carte perdue ne suffit pas sans ce code.</p>
        <div class="actions">
          <RouterLink :to="{ name: 'child-pin', params: { id: child.id } }" class="btn">Choisir son code</RouterLink>
        </div>
      </template>
      <template v-else-if="!card">
        <p class="muted small">Si une carte existe déjà, elle cessera de marcher ; les appareils déjà reliés le restent.</p>
        <p v-if="done" class="note ok" role="status">{{ done }}</p>
        <p v-if="error" class="note warn" role="alert">{{ error }}</p>
        <div class="actions">
          <RouterLink :to="{ name: 'child', params: { id: child.id } }" class="btn ghost">Retour</RouterLink>
          <button type="button" class="btn" :disabled="busy" @click="create">{{ busy ? "Création…" : "Créer la carte" }}</button>
        </div>
      </template>
      <template v-else>
        <p class="note warn">Imprimez-la maintenant : elle ne s'affichera plus. Perdue, il suffit d'en créer une nouvelle.</p>
      </template>
    </template>
  </section>

  <section v-if="child && card && qr" class="card print-area">
    <div class="no-print head-row">
      <label for="copies" class="inline">Nombre de cartes sur la page
        <select id="copies" v-model.number="copies">
          <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
        </select>
      </label>
      <button type="button" class="btn" @click="print">Imprimer ou enregistrer en PDF</button>
    </div>
    <p class="no-print muted small">Format carte de visite (85 × 55 mm), jusqu'à 10 par page A4. Pour un PDF : « Enregistrer au format PDF » dans la fenêtre d'impression.</p>
    <div class="sheet">
      <article v-for="n in copies" :key="n" class="login-card" :class="{ extra: n > 1 }">
        <svg class="lc-qr" :viewBox="'0 0 ' + qr.size + ' ' + qr.size" role="img" aria-label="QR code de la carte" shape-rendering="crispEdges">
          <rect :width="qr.size" :height="qr.size" fill="#fff" />
          <path :d="qr.path" fill="#000" />
        </svg>
        <div class="lc-text">
          <p class="lc-who"><span aria-hidden="true">{{ child.avatar }}</span> {{ child.pseudo }}</p>
          <p class="lc-scan">Scanne-moi pour retrouver ta partie</p>
          <p class="lc-code">{{ groups(card.code) }}</p>
          <p class="lc-kind">{{ PIN_CARD[child.pinKind] }}</p>
          <p class="lc-help">Sur un ordinateur&nbsp;: {{ host }}, «&nbsp;Me connecter avec ma carte&nbsp;», puis tape ce code.</p>
        </div>
      </article>
    </div>
  </section>

  <section v-if="child?.hasPin" class="card narrow no-print">
    <h2>Carte perdue ?</h2>
    <p class="muted small">La désactiver : plus aucun appareil ne se relie avec elle. Après 5 codes faux de suite, elle se désactive seule.</p>
    <p v-if="!confirmRevoke"><button type="button" class="btn ghost small" :disabled="busy" @click="confirmRevoke = true">Désactiver la carte</button></p>
    <p v-else class="confirm">
      <span>Désactiver la carte de {{ child.pseudo }} ?</span>
      <button type="button" class="btn ghost small" @click="confirmRevoke = false">Annuler</button>
      <button type="button" class="btn small danger" :disabled="busy" @click="revoke">Désactiver</button>
    </p>
  </section>
</template>
