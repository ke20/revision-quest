# AGENTS.md

Révision Quest : jeu web de révision (HTML, CSS, JavaScript sans build) et, en cours, une API Symfony qui synchronise
la progression. Présentation : `README.md`. Commandes, tests et CI : `CONTRIBUTING.md`.

## Où travailler

- `js/`, `css/`, `*.html` : le jeu. Lire `js/AGENTS.md` avant d'y toucher.
- `packs/` : un chapitre par fichier. Lire `packs/AGENTS.md` avant d'écrire ou de corriger un chapitre.
- `oas/` : le contrat OpenAPI de l'API, qui change avant le code. Lire `oas/AGENTS.md` avant d'y toucher.
- `api/` : l'API Symfony. Lire `api/AGENTS.md` avant d'y toucher.
- `app/` : l'espace parents (Vue 3, Vite, TypeScript), servi sous `/suivi`. Lire `app/AGENTS.md` avant d'y toucher.
- `mcp/` : le serveur MCP de l'assistant IA de l'adulte, TypeScript lancé par Node. Lire `mcp/README.md` avant d'y
  toucher.

## Règles

- Tout est en français : interface, documentation, messages d'erreur, commits.
- Commentaires, descriptions (migrations, contrat) et documentation interne : factuels sur ce que fait le code, sans
  parler du passé ni de l'avenir (étapes, « pas encore », « avant », « plus tard »). Seuls les textes pour
  l'utilisateur (interface, e-mails, commits) peuvent le faire.
- Commits : une ligne, Conventional Commits en français (`feat: …`, `fix: …`), sans ligne `Co-Authored-By`.
  Committer seulement quand on le demande.
- Les fichiers `.env*` (`.env` compris) ne se lisent pas. `.env.local` et les secrets ne se commitent pas.
- Une tâche est finie quand la QA de ce qui a changé passe : `mise run qa:front` (jeu, packs), `mise run qa:app`
  (espace parents), `mise run mcp:qa` (serveur MCP), `mise run qa:back` (API, contrat) ou `mise run qa` (tout). Le style, les types et les
  couches sont vérifiés par ces outils : les corriger plutôt que les contourner.
- Tests de bout en bout (Playwright) : la CI les lance, et rien n'est publié sans une CI verte. En local, seulement
  sur demande (échec en CI, changement qui risque de les casser), en ciblant les fichiers concernés :
  `mise run test:e2e -- tests/e2e/<fichier>.spec.js`.
