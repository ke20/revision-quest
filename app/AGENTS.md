# AGENTS.md (app/)

L'espace parents : Vue 3, Vite, TypeScript, Vue Router, Pinia. Construit dans `dist/`, servi sous `/suivi` par Caddy
(`../api/frankenphp/Caddyfile`), sur le domaine du jeu et de l'API. Commandes : `../CONTRIBUTING.md` (`mise run
qa:app`, `app:watch`, `app:e2e`, `app:e2e:api`).

## API

- Le client est typé par le contrat : `src/api/schema.d.ts` est généré depuis `../oas/` (`npm run api:types`, pas
  dans git). Un écart entre le code et le contrat est une erreur de types : changer le contrat d'abord.
- Tous les appels passent par `api` (`src/api/client.ts`) et `call()` : une panne réseau rend une erreur de statut 0,
  jamais une promesse rejetée. `apiError()` lit les Problem Details (`violations` → message par champ).
- Une réponse 401 en cours de page : `sessionExpired()` ramène à la connexion.

## Écrans

- Un écran par fichier dans `src/views/`, routé dans `src/router.ts`. Sans session : `/connexion` ; politique de
  confidentialité pas acceptée : `/confidentialite` d'abord (le serveur refuse sinon toute action sur un enfant).
- Ce qui se calcule sans Vue (regroupements, dates, durées, réponse attendue et diff) vit dans un module TypeScript
  testé par Vitest (`src/progress.ts`, `src/catalog.ts`, `src/answers.ts`, `src/skills.ts` : seuils des priorités et
  des réussites, `src/charts.ts` : données des graphiques, `src/grades.ts` : années scolaires, périodes et
  graphique des notes).
- Graphiques : SVG ou HTML dessinés à la main (`src/components/*Chart.vue`, `ActivityCalendar.vue`), sans
  bibliothèque ; chacun a son équivalent en texte (tableau, légende, `aria-label`).
- La réponse attendue d'une erreur se lit dans le pack, au format de la réponse donnée que le jeu envoie
  (`js/exercises/types/*.js`) : un nouveau type d'exercice ou un format de `given` qui change se suit dans
  `src/answers.ts`.
- Les chapitres se lisent comme dans le jeu (`/packs/catalog.js`, `/packs/<chemin>.js`) : leur texte s'affiche en
  texte (`plainText()`, interpolation de Vue), jamais par `v-html` (interdit par ESLint).
- CSP dans `index.html` : scripts, styles et appels du même site seulement, aucun style ni script inline.
- Le QR code de la carte de connexion se dessine avec la bibliothèque du jeu (`/js/vendor/qrcodegen.js`, chargée
  comme script par `src/qr.ts`). Le secret de la carte n'est rendu qu'à sa création : il reste en mémoire, jamais
  stocké. Impression : `@media print` dans `src/styles.css` (`.no-print`).
- Chapitres des adultes (`/chapitres`) : vérifiés par les règles des packs du jeu (`/js/core/pack-rules.js`, chargé
  comme script par `src/pack-rules.ts`) ; un fichier `.js` au format strict se lit par `parseStrict`, jamais exécuté.
  Lecture, mise en forme et téléchargement : `src/chapter-import.ts` ; le serveur MCP recopie sa mise en forme et ses
  contrôles (`../mcp/src/rules.ts`, alignement vérifié par `mcp/tests/sync.test.ts`) : les changer ensemble. Les
  consignes pour une IA (`src/llm-prompts.ts`) ont un exemple complet vérifié par Vitest contre ces règles : une règle
  des packs qui change se reporte dans la consigne et dans le guide du serveur MCP (`../mcp/guide/`).
- Charte du jeu (Fredoka, violet), plus sobre : pas de décor ni d'animation. Rien ne déborde sur un téléphone.
- Textes en français, vouvoiement pour l'adulte.

## Tests

- Unitaires : Vitest, `tests/unit/`.
- De bout en bout, API simulée : Playwright, `tests/e2e/`, bureau et téléphone. L'API simulée (`tests/e2e/api.ts`)
  renvoie des objets typés par le contrat ; un appel non prévu fait échouer le test, une erreur dans la console aussi.
- Parcours contre la vraie API : `tests/api/` (Docker, e-mails lus dans Mailpit). Le compte créé est supprimé à la fin.
