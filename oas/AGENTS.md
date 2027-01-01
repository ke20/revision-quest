# AGENTS.md (oas/)

Le contrat OpenAPI 3.1 de l'API, écrit avant le code : `api/` est testé contre lui. Structure et commandes :
`README.md`. Le lint (`mise run oas:lint`) vérifie la forme ; ce fichier garde les choix qu'il ne voit pas.

## Conventions

- Adresses sous `/api/…`, même domaine que le jeu, sans numéro de version : l'API sert seulement le jeu et son
  front. Un changement reste compatible avec la version précédente (voir « Déploiement sans interruption » dans
  `../api/AGENTS.md`).
- Champs JSON en camelCase, identifiants en UUID v4, dates en ISO 8601 UTC (la sauvegarde garde les millisecondes du
  jeu).
- Erreurs en Problem Details (RFC 9457, `application/problem+json`), avec `violations` pour la validation.
- Deux identifications par cookie HttpOnly : `rq_session` (adulte, lien e-mail, rouverte par `rq_remember` si
  l'adulte a choisi « Rester connecté 30 jours ») et `rq_device` (appareil relié). Les requêtes qui modifient
  acceptent seulement du JSON et vérifient l'en-tête `Origin`.
- Le jeton d'assistant (`assistantToken`, en-tête `Authorization: Bearer`) : seulement sur les routes qui le déclarent
  dans `security`, sans cookie ni `Origin`, et sans aucune donnée d'enfant dans les réponses.
- Une ressource invisible pour l'appelant répond 404, pour ne pas révéler qu'elle existe.
- Données d'un enfant réduites au minimum : pseudo, niveau, avatar de la liste du jeu, progression, et ses notes
  (facultatives, à partir de la 6e, saisies par un parent, lues par le jeu sur un appareil familial seulement, jamais
  par l'enseignant).
- Textes en français. Une valeur YAML qui contient « : » se met entre guillemets.
- Une exception au lint va dans `.redocly.lint-ignore.yaml`, avec sa raison.

## La sauvegarde partagée

`schemas/profile-save.yaml` reprend `normalizeProfile` de `js/core/engine/normalize.js` (sans l'identité locale) :
mêmes champs, mêmes formats, mêmes limites. Un changement du format de sauvegarde du jeu change ce schéma dans la même
Pull Request. L'API le lit tel quel pour vérifier chaque `putSave` (`ContractSchema`) : un changement s'y voit tout
de suite. `examples/profile-save.json` est une sauvegarde écrite par le moteur : l'API la vérifie contre le schéma
(`ProfileSaveExampleTest`), le jeu la relit à l'identique (`tests/unit/contract.test.js`). Les erreurs détaillées et
le temps de jeu passent par `POST /children/{childId}/events`, jamais par la sauvegarde.
