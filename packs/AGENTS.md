# AGENTS.md (packs/)

Un fichier = un chapitre. Le format (pack, mondes, exercices, figures, tableaux, boss, langues) est décrit dans
`README.md`, le guide des parents et enseignants : le lire en entier avant d'écrire ou de corriger un chapitre. Une
règle utile aussi à un humain va dans ce guide ; ce fichier garde la démarche et les pièges. Une règle des packs qui
change se reporte aussi dans la consigne pour une IA de `/suivi` (`app/src/llm-prompts.ts`) et dans le guide du
serveur MCP (`mcp/guide/`, exemples vérifiés par `mise run mcp:qa`).

## Écrire

- Le chemin `packs/<niveau>/<matiere>/<cours>.js` identifie la progression des joueurs, comme l'id de chaque
  exercice : une fois publiés, ils restent fixes.
- Produire le fichier par un script (hors du dépôt) qui écrit le format strict : un commentaire `/* … */` d'en-tête
  avec la source du cours, puis `window.registerPack(` + JSON indenté (caractères non ASCII gardés) + `);`.
- Le document source reste dans `resources/` (hors git). Le pack et ses commentaires ne nomment aucun enfant,
  enseignant ou école.
- Chaque fait douteux (date, chiffre, définition) se vérifie. Une erreur du cours ou de l'élève reste hors du pack.
- Reformuler les textes d'un manuel ; un auteur ancien (domaine public) peut être cité tel quel.
- Le vocabulaire du cours d'abord, pour ne pas perdre l'élève. Un mot ou une tournure hors du cours entre seulement
  s'il sert au quotidien, en petite quantité, marqué « ➕ Extra » dans la leçon et dans la consigne de ses exercices ;
  le boss ne le demande jamais.

## Pièges

- QCM : le jeu mélange les options, donc aucune option ne dépend de sa position (« A et B »).
- `spot` : la phrase contient exactement une erreur, et devient entièrement juste une fois le mot corrigé.
- Fractions : toujours `fraction(a/b)` dans un texte, jamais `3/4` nu. Faire écrire une fraction : un `fill` dont le
  trou est dans la fraction (`fraction(___/100)`), ou un `question` (le seul type du boss) dont **toutes** les
  réponses sont `fraction(a/b)` seules : l'élève remplit deux cases empilées. Jamais un `___` simple où il tape
  « 73/100 ».
- Calcul en plusieurs étapes (dénominateur commun, puis somme) : un `fill` à plusieurs trous, une réponse par `___`
  dans l'ordre (`"answers": ["3", "2", "5"]`), plutôt que plusieurs exercices qui redonnent chacun l'étape d'avant.
- Figures : coordonnées calculées (alignement, angle droit, milieu), points d'appui `"hidden"` pour faire passer une
  droite, `alt` toujours rempli, `h` ≤ 10 (environ 0,6 × `w` pour une figure large) pour garder les réponses à
  l'écran.
- Tableaux : affichés dans les exercices du monde où la méthode s'apprend, plus ensuite, et sur aucun exercice dont
  ils donnent la réponse. Espace insécable dans les nombres affichés (« 1 000 »).

## Faire évoluer le format

La clé `format`, juste après `path`, dit dans quel format un contenu est écrit. Le format courant est
`PackRules.FORMAT`, égal au `maximum` de `format` dans `oas/schemas/course.yaml` (`tests/unit/contract.test.js`).

- Elle est obligatoire dans `packs/` (`mise run validate`) et dans l'API ; l'éditeur l'écrit dans chaque brouillon.
- Absente = 1, accepté seulement pour un contenu gardé hors du dépôt : « Mes cours », fichier ou lien `.cours`,
  fichier `.js` ouvert dans l'éditeur, brouillon. `MyCourses` ne l'ajoute pas : l'empreinte du cours changerait, et un
  cours proposé à tous passerait pour modifié.
- Un champ renommé, retiré ou dont le sens change augmente `format`, avec une étape de mise à niveau de n vers n+1.
  Les étapes s'enchaînent, et un seul lecteur suffit, celui du format courant. Chaque étape est écrite en JS et en
  PHP, et vérifiée par les mêmes fixtures.
- Un champ facultatif ajouté ne change pas `format`.
- Nouveau format : deux déploiements. D'abord le jeu et le serveur le lisent, ensuite seulement quelque chose l'écrit.
  Un onglet ancien ignore un cours qu'il refuse et le perd à sa prochaine écriture de « Mes cours ».
- Champ facultatif : les mêmes deux déploiements là où une clé inconnue est retirée (racine, par `MyCourses`, et par
  `/suivi` à l'import et au téléchargement : `CONTENT_KEYS` de `app/src/chapter-import.ts`, comparé au contrat par
  Vitest, et recopié par `mcp/src/rules.ts`) ou refusée (`meta`, figure, tableau par `PackRules` ; racine et `meta` par le contrat, 400). Dans un document, un monde,
  une leçon ou un exercice, elle est conservée et sans effet : un seul suffit.

## Vérifier

1. `mise run pack:ids` : donne un id aux nouveaux exercices et reprend ceux de la version git.
2. `mise run validate` : aucune `ERREUR`.
3. Un pack avec figures : capture à 390 px de chaque figure, relue (étiquettes qui se chevauchent, point mal placé).
4. `mise run qa:front` : vert, y compris le contrôle du vocabulaire des bosses de langue.
