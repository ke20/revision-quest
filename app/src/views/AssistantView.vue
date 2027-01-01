<script setup lang="ts">
// « Assistant IA » : les jetons qui branchent l'assistant IA en ligne de l'adulte (claude.ai) sur ses chapitres, par le
// serveur MCP de Révision Quest. Sur le site de développement (*.localhost) seulement, la configuration du serveur MCP
// local (Claude Desktop, Claude Code) pour les tests. Le jeton n'est rendu qu'à sa création : il reste en mémoire le
// temps de le copier, jamais stocké.
import { onMounted, ref, shallowRef } from "vue";
import { api, apiError, call, errorMessage, type AssistantToken, type AssistantTokenCreated } from "../api/client";
import { assistantApiUrl, authorizationHeader, claudeCodeCommand, claudeDesktopConfig, isLocalHost, MAX_ASSISTANT_TOKENS, mcpServerUrl, TOKEN_PLACEHOLDER } from "../assistant";
import PromptBox from "../components/PromptBox.vue";
import { dateTime, longDate } from "../progress";
import { sessionExpired } from "../session-expired";

const tokens = ref<AssistantToken[] | null>(null);
const error = ref("");
const label = ref("");
const labelError = ref("");
const createError = ref("");
const busy = ref(false);
/** Le jeton qui vient d'être créé, avec son secret. */
const created = shallowRef<AssistantTokenCreated | null>(null);
const revoking = ref<string | null>(null);
const revokeError = ref("");
const done = ref("");
const serverUrl = mcpServerUrl(location.origin);
const apiUrl = assistantApiUrl(location.origin);
/** Site de développement (*.localhost) : configuration locale montrée, certificat local accepté par Node. */
const devHost = isLocalHost(location.hostname);

async function load(): Promise<void> {
  const { data, response, error: raw } = await call(api.GET("/me/assistant-tokens"));
  const e = apiError(response, raw);
  if (e) { if (!sessionExpired(e)) error.value = errorMessage(e); return; }
  tokens.value = data ?? [];
}

onMounted(load);

async function create(): Promise<void> {
  if (busy.value || !label.value.trim()) return;
  busy.value = true;
  labelError.value = "";
  createError.value = "";
  done.value = "";
  const { data, response, error: raw } = await call(api.POST("/me/assistant-tokens", { body: { label: label.value.trim() } }));
  busy.value = false;
  const e = apiError(response, raw);
  if (e) {
    if (sessionExpired(e)) return;
    if (e.fields.label) labelError.value = e.fields.label;
    else if (e.type === "/problems/too-many-assistant-tokens") createError.value = `Vous avez déjà ${MAX_ASSISTANT_TOKENS} jetons : révoquez-en un avant d'en créer un autre.`;
    else createError.value = errorMessage(e);
    return;
  }
  if (!data) return;
  created.value = data;
  label.value = "";
  await load();
}

async function revoke(token: AssistantToken): Promise<void> {
  if (busy.value) return;
  busy.value = true;
  revokeError.value = "";
  done.value = "";
  const { response, error: raw } = await call(api.DELETE("/me/assistant-tokens/{tokenId}", { params: { path: { tokenId: token.id } } }));
  busy.value = false;
  const e = apiError(response, raw);
  // déjà révoqué ailleurs : il n'est plus dans la liste, comme voulu
  if (e && e.status !== 404) { if (!sessionExpired(e)) revokeError.value = errorMessage(e); return; }
  revoking.value = null;
  if (created.value?.id === token.id) created.value = null;
  done.value = "Jeton révoqué : l'assistant qui s'en servait n'a plus accès à vos chapitres.";
  await load();
}
</script>

<template>
  <section class="card narrow">
    <p><RouterLink :to="{ name: 'account' }">‹ Mon compte</RouterLink></p>
    <h1>Assistant IA</h1>
    <p>
      Branchez votre propre assistant IA (claude.ai…) sur vos chapitres : il lit les règles d'écriture,
      crée ou modifie un chapitre pas à pas, le vérifie, puis l'enregistre dans « Mes chapitres ».
    </p>
    <ul class="assistant-rights">
      <li><b>Il peut</b> lire vos chapitres, en créer et les modifier.</li>
      <li>
        <b>Il ne peut pas</b> voir vos enfants ni vos classes, donner un chapitre, ni en supprimer un (il peut retirer
        des mondes ou des exercices en le modifiant). Vous choisissez à qui donner un chapitre dans « Mes chapitres ».
      </li>
    </ul>
    <p class="muted small">Il se branche avec un jeton, valable 90 jours, que vous créez plus bas.</p>
  </section>

  <section class="card narrow assistant-online">
    <h2>claude.ai (ou un autre assistant en ligne)</h2>
    <p class="small">Rien à installer. Le forfait gratuit de claude.ai permet un connecteur personnalisé.</p>
    <p v-if="created" class="note warn">
      Jeton « {{ created.label }} » créé : copiez l'en-tête maintenant, il n'est montré qu'une fois. Perdu, il suffit
      d'en créer un autre.
    </p>
    <PromptBox id="assistant-url" label="URL du serveur" :text="serverUrl" :rows="1" copied="Adresse copiée." />
    <p class="assistant-header-name">En-tête à ajouter : nom <code>Authorization</code></p>
    <PromptBox v-if="created" id="assistant-header" label="Valeur de l'en-tête" :text="authorizationHeader(created.token)" :rows="2" copied="En-tête copié." />
    <p v-else class="small">
      Valeur : <code>{{ authorizationHeader(TOKEN_PLACEHOLDER) }}</code>
      <span class="muted">— créez un jeton plus bas pour l'avoir en entier.</span>
    </p>
    <h3>Dans claude.ai</h3>
    <ol class="assistant-steps small">
      <li>Paramètres, Connecteurs, « Ajouter un connecteur personnalisé ».</li>
      <li>Un nom (Révision Quest), puis l'URL du serveur ci-dessus.</li>
      <li>« Ajouter un en-tête supplémentaire » : <code>Authorization</code>, et la valeur <code>Bearer …</code> ci-dessus.</li>
      <li>Méthode de connexion : « Aucune connexion », puis « Ajouter ».</li>
      <li>Dans une conversation, activez le connecteur Révision Quest (menu des outils), puis demandez votre chapitre.</li>
    </ol>

    <details v-if="devHost" class="assistant-advanced">
      <summary>Avancé : Claude Desktop ou Claude Code sur votre ordinateur</summary>
      <template v-if="created">
        <p class="small assistant-setup">
          Le serveur de l'assistant (dossier <code>mcp</code> de Révision Quest) se lance sur votre ordinateur avec
          Node.js 22.18 ou plus récent. Récupérez le dépôt de Révision Quest, lancez <code>npm ci</code> dans son
          dossier <code>mcp</code>, puis suivez <code>mcp/README.md</code>.
        </p>
        <h3>Claude Desktop</h3>
        <p class="small">
          Réglages, Développeur, Modifier la configuration. Ajoutez ce bloc au fichier
          <code>claude_desktop_config.json</code>, puis relancez Claude Desktop.
        </p>
        <PromptBox id="assistant-desktop" label="Configuration de Claude Desktop" :text="claudeDesktopConfig(apiUrl, created.token, devHost)" :rows="12" copied="Configuration copiée." />
        <h3>Claude Code</h3>
        <p class="small">Dans un terminal :</p>
        <PromptBox id="assistant-code" label="Commande pour Claude Code" :text="claudeCodeCommand(apiUrl, created.token, devHost)" :rows="4" copied="Commande copiée." />
        <p class="muted small">
          Remplacez <code>&lt;chemin&gt;</code> par le dossier où se trouve Révision Quest sur votre ordinateur.
        </p>
      </template>
      <p v-else class="muted small">Créez un jeton plus bas : la configuration à coller s'affiche ici.</p>
    </details>

    <p v-if="created"><button type="button" class="btn ghost" @click="created = null">J'ai copié, masquer</button></p>
  </section>

  <section class="card narrow">
    <h2>Mes jetons</h2>
    <p v-if="done" class="note ok" role="status">{{ done }}</p>
    <p v-if="error" class="note warn" role="alert">{{ error }}</p>
    <p v-else-if="!tokens" class="muted">Chargement…</p>
    <p v-else-if="!tokens.length" class="muted">Aucun jeton pour l'instant.</p>
    <ul v-else class="devices assistant-tokens">
      <li v-for="t in tokens" :key="t.id">
        <div class="device-main">
          <b>{{ t.label }}</b>
          <span class="muted small">
            Créé le {{ longDate(t.createdAt) }} · {{ t.lastUsedAt ? "dernier usage le " + dateTime(t.lastUsedAt) : "jamais utilisé" }} ·
            expire le {{ longDate(t.expiresAt) }}
          </span>
        </div>
        <p v-if="revoking === t.id" class="confirm">
          <span>Révoquer ce jeton ? L'assistant qui s'en sert n'aura plus accès à vos chapitres.</span>
          <button type="button" class="btn ghost small" @click="revoking = null">Annuler</button>
          <button type="button" class="btn small danger" :disabled="busy" @click="revoke(t)">Révoquer</button>
        </p>
        <p v-else class="row-actions">
          <button type="button" class="btn ghost small" @click="revoking = t.id; revokeError = ''">Révoquer</button>
        </p>
        <p v-if="revoking === t.id && revokeError" class="note warn" role="alert">{{ revokeError }}</p>
      </li>
    </ul>

    <template v-if="tokens">
      <h3>Nouveau jeton</h3>
      <p v-if="tokens.length >= MAX_ASSISTANT_TOKENS" class="muted">
        {{ MAX_ASSISTANT_TOKENS }} jetons au plus : révoquez-en un pour en créer un autre.
      </p>
      <form v-else novalidate @submit.prevent="create">
        <label for="assistant-label">Nom du jeton</label>
        <input id="assistant-label" v-model="label" type="text" maxlength="60" autocomplete="off" placeholder="Claude sur mon ordinateur" :aria-invalid="!!labelError" aria-describedby="assistant-label-help">
        <p v-if="labelError" class="field-error" role="alert">{{ labelError }}</p>
        <p id="assistant-label-help" class="muted small">Pour le reconnaître dans la liste : l'assistant, l'ordinateur.</p>
        <p v-if="createError" class="note warn" role="alert">{{ createError }}</p>
        <button type="submit" class="btn" :disabled="busy || !label.trim()">Créer un jeton</button>
      </form>
    </template>
  </section>
</template>
