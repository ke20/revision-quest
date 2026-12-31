# Écrire un pack de contenu

Un **pack** = un chapitre de révision (une matière, un niveau, un thème), par exemple
« Anglais 4e — Dear Agony Aunt » ou « Histoire CM2 — La Révolution française ».
Chaque pack est **un seul fichier** `packs/<niveau>/<matiere>/<cours>.js`, chargé par le jeu seulement quand l'élève le choisit.

## 0. Où ranger le fichier et comment le nommer

- **Chemin = identifiant** : le fichier `packs/cm2/histoire/revolution-francaise.js` a pour identifiant
  `cm2/histoire/revolution-francaise` (sans `packs/` ni `.js`). C'est cet identifiant qu'on met dans le pack
  (`path`) et dans le catalogue ; la progression des élèves est enregistrée sous ce nom.
- `<niveau>` = un id de `CATALOG.levels` (`cp`, `ce1`, … `cm2`, `6e` … `terminale`) ;
  `<matiere>` = un id de `CATALOG.subjects` (`anglais`, `histoire`…) ; le validateur le vérifie.
- `<cours>` : minuscules, chiffres et tirets (60 caractères max). **Nommer d'après le contenu de la leçon**,
  pas d'après le titre de la fiche : `giving-advice` (donner des conseils) plutôt que `agony-aunt` ;
  `revolution-francaise` plutôt que `fiche-3`. Il ne commence pas par `perso-` : ce préfixe est celui des chapitres
  donnés par un adulte dans l'espace parents (le validateur refuse un chapitre officiel en `perso-…`, « Mes cours »
  refuse `perso-` suivi d'un identifiant du serveur).
- ⚠️ Renommer ou déplacer un fichier change son identifiant : la progression déjà enregistrée sous l'ancien nom n'est
  plus reprise. Choisir le nom une fois pour toutes.

> ⚠️ **Sécurité** : le jeu charge un pack comme un fichier **JavaScript**. C'est pourquoi un pack suit un
> **format strict** : un commentaire `/* … */` facultatif, puis `window.registerPack(` + **un objet JSON pur** + `);`,
> et rien d'autre. Le validateur lit le fichier **comme du texte** (`JSON.parse`) sans jamais l'exécuter : un fichier
> qui contient autre chose que des données est refusé. Chaque nouveau pack (ou modification) reste **relu par une
> personne de confiance (revue de code) avant d'être fusionné**.

> ✏️ **Sans écrire de code** : l'éditeur de cours (`editeur.html`, lien « ✏️ Créer un cours » en bas de l'accueil, sur
> ordinateur ou tablette) remplit ce format pour toi, avec un aperçu de chaque exercice et les contrôles du validateur
> en direct. « ⬇️ Télécharger » donne le fichier `<cours>.js`, à mettre en place avec `mise run pack:add <fichier.js>`.

Étapes :

1. Écrire `packs/<niveau>/<matiere>/<cours>.js` (format ci-dessous), avec ses infos de catalogue dans `meta`. Le
   catalogue se construit tout seul à partir des fichiers de packs : rien d'autre à modifier. Un fichier écrit ailleurs
   (par exemple téléchargé) se met en place avec `mise run pack:add <fichier.js>`, qui le vérifie avant de le copier.
2. Donner un id à chaque exercice : `mise run pack:ids` (voir « L'id d'un exercice » plus bas).
   Puis vérifier : `mise run validate` (ou `node tools/validate-pack.js packs/<niveau>/<matiere>/<cours>.js`).
3. Tester dans le navigateur : `mise run dev` (ou `npm start`) → « Choisir un chapitre ».
   Pour relire tout un chapitre : `DEV_MODE=true` dans `.env.local` (hors git ; ou `DEV_MODE=true mise run dev`), puis le bouton 👻 sur la carte (mode fantôme : tous
   les mondes ouverts, chaque exercice avec sa réponse attendue, rien n'est enregistré). Jamais sur le site en ligne.

## 1. Le fichier du pack

```js
/* Pack « La Révolution française » — histoire CM2. Format : voir packs/README.md */
window.registerPack({
  "path": "cm2/histoire/revolution-francaise",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "La Révolution française",
    "description": "Les dates, les acteurs et les grandes idées de 1789.",
    "icon": "🏰",
    "color": "#B45309"
  },
  "documents": [
    { "id": "serment", "title": "Le serment du Jeu de paume", "from": "", "text": "Les **députés** jurent…" }
  ],
  "worlds": []
});
```

- `path` = chemin du fichier sans `packs/` ni `.js`.
- `format` = le format dans lequel le pack est écrit : `1`, la seule valeur acceptée.
- `lang` = langue de l'interface des exercices (voir § 3).
- `meta` = ce que montre le catalogue (voir § 5) : `title` (80 caractères max), `description` (240 max), `icon`
  (un emoji), `color` facultative (sinon la couleur de la matière). Texte simple, sans `**` ni `[[...]]`.
  Niveau et matière n'y sont pas : ce sont les deux premiers morceaux de `path`.
  Champs facultatifs pour les cours de la communauté : `license` (`"CC-BY-SA-4.0"`), `author` (pseudonyme, 40
  caractères max). `basedOn` marque une copie privée d'un cours officiel : un tel pack n'entre pas au catalogue.
- `documents` (facultatif) = textes à lire (lettres, sources, extraits…).
- `worlds` = 4 à 8 mondes, du plus facile au plus difficile (voir « Un monde » plus bas).

Règles :

- `path` : identique au catalogue et à l'emplacement du fichier (`^[a-z0-9-]{1,30}/[a-z0-9-]{1,30}/[a-z0-9-]{1,60}$`).
- `lang` : doit être la même valeur que dans le catalogue ; en cas de différence, c'est le catalogue qui gagne
  (et le validateur signale l'erreur).
- **Format strict** : le fichier appelle `window.registerPack(...)` **une seule fois**, avec du **JSON pur** :
  clés entre guillemets doubles (`"path"`, pas `path`), textes entre guillemets doubles, pas de virgule après le
  dernier élément, pas de commentaire `//` ni de calcul. Seul un commentaire `/* … */` en tête est permis (source du
  cours, notes). Les exemples des sections suivantes sont écrits en abrégé (sans guillemets autour des clés) pour
  être lisibles : dans le fichier, mettre les guillemets.
- `documents` : `{ id, title, from, text }`. `title` sert d'en-tête (« 📬 Le serment du Jeu de paume ») ;
  sans `title`, l'en-tête est fabriqué avec `from`. Les noms `letters` / `letterId` (lettres) sont aussi acceptés.
- **Texte à lire** : tout exercice peut afficher un document avec `docId`. Plusieurs
  questions peuvent porter sur le même texte.
  - Texte court (1 à 3 phrases) : il s'affiche au-dessus de la question.
  - Texte long : ajouter `screen: true` au document. Avant la première question sur ce texte, l'enfant le lit
    seul à l'écran, puis touche « Répondre aux questions ». Chaque question propose ensuite « 📖 Retour au texte »
    (le texte s'ouvre en plein écran, la réponse en cours est gardée). Les questions d'un même texte se suivent.

### Un monde

```js
{
  id: 1,                                  // nombre (ou texte en minuscules/tirets), unique dans le pack
  title: "Les grandes dates",             // court
  subtitle: "Retiens les dates clés",
  subtitleFr: "",                         // aide en français (utile surtout pour les packs "en" et "es")
  icon: "📅",                             // un emoji
  color: "#B45309",                       // couleur du monde (#RRGGBB)
  calculator: false,                      // optionnel : true « Calculatrice autorisée », false « Sans calculatrice »
  lesson: {                               // carte leçon affichée avant les exercices
    title: "1789 : tout change",
    points: ["La Révolution commence en **1789**.", "Une [[constitution|texte qui fixe les règles du pays]] organise le pays."],
    examples: ["14 juillet 1789 : prise de la Bastille."]
  },
  exercises: [ /* 6 à 12 exercices */ ]
}
```

**Calculatrice** (`calculator`) : dès qu'un monde fait calculer (maths, physique-chimie, SVT), dire si la
calculatrice est autorisée (`true`) ou non (`false`). L'élève le voit sur la carte leçon et pendant le jeu (une calculatrice dessinée, barrée en rouge si elle est interdite).
Sans calcul, ne rien mettre. Le boss suit la règle du contrôle de la classe.
Calculatrice autorisée : ne pas écrire le calcul dans la phrase à compléter (« P ≈ 50 × 3,14 ≈ ___ » ne demande plus
que de taper sur la calculatrice). L'exercice porte sur le **choix du calcul** : quelle formule, quel nombre (le diamètre,
pas le rayon), puis le résultat.

Le monde suivant se débloque quand le précédent a assez d'étoiles (sur 5) : 3 par défaut, 2, 4 ou 5 selon le
réglage « difficulté » du joueur. Un monde déjà joué reste ouvert, sauf si le joueur a choisi « À rejouer » dans ses
réglages.
Le **dernier** monde est le **boss** du chapitre (dès 2 mondes) : le contrôle final.

- Il ne contient **que** des exercices `question`, sans `hint` (le validateur le vérifie) : **10 à 20**, ou une
  **réserve** plus grande (40 au plus) avec `"draw": 12` sur le monde (10 à 20) : à chaque partie, 12 questions sont
  tirées au hasard, dans un ordre nouveau. Viser une réserve d'au moins **deux fois** `draw` (conseil du
  validateur), pour que rejouer le boss ne revienne pas à réciter les mêmes réponses. Chaque question doit se suffire
  à elle-même (jamais « la question précédente »).
  Langues : des phrases à traduire depuis le français ; autres matières : des questions à réponse courte.
  **Le boss ne demande que ce que les mondes ont fait pratiquer** (règle du miroir), sinon le contrôle devient
  décourageant :
  1. le sens de chaque mot et de chaque tournure a été vu dans un monde (un mot seulement traduit dans une explication
     ne compte pas) ;
  2. chaque notion de la phrase (be en question, adverbe après be, réponse courte, négation…) a été pratiquée dans au
     moins un exercice, même avec d'autres mots ;
  3. chaque phrase reste proche d'une phrase rencontrée (exemple de leçon ou exercice), avec au plus un petit
     changement enseigné (sujet, adverbe, négation, question) ;
  4. **une subtilité de la langue se fait au moins une fois, la lire ne suffit pas** : une expression qui ne se traduit
     pas mot à mot (en forme = *fit*, faire du sport = *exercise*, avoir faim = *be hungry*, tous les soirs = *every
     evening*) ou un mot peu fréquent est produit ou traduit depuis le français dans un exercice avant le boss. S'il y en
     a plusieurs, un monde « Words to remember » (espagnol : « Palabras para recordar »), `id: "words"`, juste avant le
     boss : leçon avec le mot et le piège (« en forme = **fit** (pas *in form*) »), exercices `question` « Comment
     dit-on « … » en anglais ? » et QCM dont une mauvaise réponse est la traduction mot à mot ;
  5. un piège de structure (*Is* ou *Does*, ser ou estar…) a son exercice dans un monde, et sa leçon explique le choix ;
  6. une variante acceptée dans un monde (*do sport* pour *exercise*) l'est aussi au boss, et n'est jamais une mauvaise
     réponse d'un QCM ;
  7. l'explication de chaque question cite le monde d'où vient la phrase (« (exemple du monde 3) »).
  Pour une langue (`en`, `es`), le validateur signale en conseil chaque mot des réponses du boss jamais vu ailleurs
  (hors petits mots : pronoms, articles, be / have / do…), et les tests l'exigent pour les packs du dépôt. Les autres
  points demandent une relecture : se mettre à la place d'un élève qui vient de finir les mondes.
  Sa leçon commence par la consigne, par exemple « Avec ce que tu as appris, traduis correctement les phrases
  ci-dessous. » ou « Avec ce que tu as appris, réponds correctement aux questions ci-dessous. ».
- Pendant le boss : aucun cœur perdu, un seul essai par question. Le boss se rejoue : la meilleure médaille est gardée.
- À la fin, une **médaille** selon le pourcentage de bonnes réponses : 🍫 Chocolat (0 %), 🪵 Bois (10 %),
  🪨 Pierre (20 %), 🟤 Cuivre (30 %), ⚙️ Fer (40 %), 🥉 Bronze (50 %), 🥈 Argent (60 %), 🥇 Or (70 %),
  💚 Émeraude (80 %), 💎 Diamant (90 %), 🏆 Platine (100 %). La meilleure reste affichée sur la carte.
- **80 %** ou plus valide le chapitre (badge « Chapitre terminé »).

## 2. Les textes : `**gras**`, `[[mot|explication]]` et `fraction(a/b)`

- `**mot**` → mot en gras (surligné de la couleur du monde).
- `[[mot|explication]]` → mot souligné en pointillés ; quand on le touche, une bulle affiche l'explication
  (traduction pour l'anglais 🇫🇷, définition pour les autres matières 💡). Compte pour le badge « Curieux ».
- `fraction(a/b)` → une fraction écrite comme dans un cahier : le numérateur au-dessus, une barre, le dénominateur en
  dessous (`"Léa mange fraction(3/4) de la tarte."`). Toute fraction d'un texte s'écrit ainsi (leçon, exemple,
  consigne, option, explication, indice). Numérateur et dénominateur : courts, non vides, sans `/` ni parenthèses
  (`fraction(3/4)`, `fraction(x/2)`, `fraction(2×3/5)`) ; les espaces autour sont ignorés. Un `20/100` écrit sans
  `fraction(…)` reste tel quel, comme une date (`14/07`) ou une unité (`km/h`). Le validateur refuse un `fraction(`
  mal formé.
- `\n` → retour à la ligne (dans les documents).
- Lignes qui commencent par `- ` (après un `\n`) → liste à puces : pour aérer plusieurs exemples dans un point de
  leçon ou une explication (`"Pour montrer qu'on comprend :\n- [[I understand how you feel|je comprends ce que tu ressens]]\n- …"`).
- Lignes qui commencent par `1. `, `2. `… → étapes numérotées, dès 2 étapes (une ligne `1. …` seule reste telle
  quelle). Une ligne `- ` sous une étape devient une liste à puces dans cette étape :
  `"1. Regarde la fin du verbe :\n- -AR\n- -ER\n2. Trouve le pronom."`.
- **Énumérations en liste à puces, dès 2 éléments** : les plus jeunes lisent mieux une liste qu'une phrase coupée de
  virgules. Une phrase d'introduction qui finit par `:`, puis un élément par ligne. Plusieurs listes dans un même
  point : une ligne d'introduction avant chacune.

  ```js
  "Des **noms** :\n- but\n- navigateur\n- côte"                       // et pas "Des noms : but, navigateur, côte."
  "On convertit d'abord :\n- 1 m = 100 cm\n- 1 km = 1 000 m"          // et pas "… : 1 m = 100 cm ; 1 km = 1 000 m."
  ```

  Le validateur signale (en conseil) une énumération restée dans une phrase.
- Packs de langue (`en`, `es`) : la traduction d'une phrase anglaise ou espagnole se met de préférence en
  `[[phrase|traduction]]` (l'élève réfléchit, puis touche s'il a besoin). Une traduction qui reste entre parenthèses
  `(…)` s'affiche en petit et en gris.
- Pas de HTML : tout est affiché comme du texte (`<b>` s'affiche tel quel).
- **Interdit** dans les champs comparés à la réponse de l'élève : `[[...]]` dans `options` (QCM), `answers` (fill),
  `tokens` (spot), `words` / `distractors` / `alternatives` (order), `pairs` (match), `answers` (question).
  Le validateur le signale.

Champs communs à tous les exercices : `id`, `type`, `prompt` (consigne), `explanation` (affichée après la réponse),
`hint` (optionnel, coûte 3 XP).

**L'id d'un exercice** : un UUID v4 en minuscules (`"id": "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60"`), en premier dans
l'exercice. Il est attribué une fois puis **ne change jamais**, même quand on corrige la question : les erreurs
détaillées des joueurs pointeront vers lui. Il est unique dans tous les packs (le validateur le vérifie).

- On ne l'écrit pas à la main : `mise run pack:ids` en donne un à chaque exercice qui n'en a pas.
- Un générateur qui réécrit un pack sans les id ne les fait pas perdre : `pack:ids` reprend l'id de la version du
  fichier dans git quand il y retrouve l'exercice (même monde et même contenu, ou même monde et même consigne).
  Lancer `pack:ids` juste après le générateur, avant de commiter.
- L'éditeur de cours donne un id à chaque exercice créé ou dupliqué, et garde celui d'un exercice existant.
- Un cours privé (« Mes cours ») peut ne pas en avoir ; un pack du dépôt doit en avoir.

## 3. La langue du pack (`lang`)

| `lang` | Interface des exercices | Pour |
|---|---|---|
| `"fr"` | 100 % français : « Vérifier », « Continuer », « Touche les mots ci-dessous », « Bonne réponse »… | toutes les matières sauf les langues |
| `"en"` | anglais simple + petite aide en français : « Check (Vérifier) », « Tap the words below (touche les mots) »… | packs d'anglais |
| `"es"` | espagnol simple + petite aide en français : « Comprobar (Vérifier) », « Toca las palabras de abajo (touche les mots) »… | packs d'espagnol |

Le contenu (consignes, leçons) est écrit par l'auteur dans la langue voulue ; `lang` ne change que les
boutons et petites aides autour des exercices (textes dans `js/core/i18n.js`).
Les écrans généraux (accueil, catalogue, badges, classement) sont toujours en français.

## 4. Les 7 types d'exercices (+ figures et tableaux)

### `mcq` — QCM

```js
{ type: "mcq", prompt: "En quelle année commence la Révolution française ?",
  options: ["1789", "1492", "1914", "1815"], answer: 0,          // index de la bonne réponse (0 = la 1re)
  explanation: "La Révolution commence en **1789**.", hint: "À la fin du XVIIIe siècle." }
```

2 à 4 options, toutes différentes, une seule bonne. Le jeu les **mélange à chaque affichage** : la bonne réponse change de
lettre d'une partie à l'autre. Ne pas écrire d'option qui dépend de la position (« A et B », « la réponse C »).

**Plusieurs bonnes réponses** : `answer` devient une liste d'index, l'enfant coche des cases. C'est juste seulement
si toutes les bonnes cases sont cochées et aucune autre (pas de demi-point). Il faut au moins une mauvaise option.

```js
{ type: "mcq", prompt: "Qu'emporte Nina ?", options: ["une lampe", "une corde", "un parapluie", "un sandwich"],
  answer: [0, 3], showCount: false, explanation: "…" }
```

Par défaut la consigne annonce le nombre (« Choisis 2 réponses. ») ; `showCount: false` affiche « Plusieurs
réponses possibles » (plus difficile ; une seule bonne réponse est alors permise : `answer: [2]`).

### `sort` — trier dans des boîtes

```js
{ type: "sort", prompt: "Avant ou après 1789 ?",
  categories: [ { id: "avant", label: "👑 Avant" }, { id: "apres", label: "🇫🇷 Après" } ],
  items: [ { text: "Le roi a tous les pouvoirs", cat: "avant" },
           { text: "La Déclaration des droits de l'homme", cat: "apres" } ],
  explanation: "…" }
```

Chaque `item.cat` doit être l'`id` d'une catégorie. 4 à 8 cartes. Deux essais.

### `match` — relier les paires

```js
{ type: "match", prompt: "Relie chaque mot à sa définition.",
  pairs: [ { left: "monarchie", right: "un roi gouverne" },
           { left: "république", right: "le peuple choisit ses dirigeants" } ],
  explanation: "…" }
```

3 à 6 paires (sinon c'est long sur téléphone). Pas de `[[...]]`. 1 erreur tolérée.

### `order` — remettre dans l'ordre

```js
{ type: "order", prompt: "Remets les mots dans l'ordre.",
  words: ["La", "Bastille", "est", "prise", "le", "14", "juillet", "1789", "."],   // ordre correct
  distractors: ["sont"],                    // optionnel : étiquettes pièges à ne pas utiliser
  alternatives: [["Le", "14", "juillet", "1789", ",", "la", "Bastille", "est", "prise", "."]], // optionnel
  translation: "Reformulation ou traduction affichée après la réponse",
  explanation: "…" }
```

Les alternatives n'utilisent que des étiquettes existantes (majuscules/minuscules indifférentes).
Peut servir aussi pour une frise chronologique (une étiquette = un événement).

### `fill` — texte à trou (clavier)

```js
{ type: "fill", prompt: "Complète avec la bonne date.",
  sentence: "La prise de la Bastille a lieu le 14 juillet ___.", answers: ["1789"],
  explanation: "…", hint: "Même année que le début de la Révolution." }
```

Un `___`. `answers` = toutes les réponses acceptées (casse, espaces et apostrophes ’/' ignorés ;
les **accents comptent**). Deux essais.

**Fraction à compléter** : le trou peut être une partie d'une fraction, `fraction(___/100)`, `fraction(73/___)` ou
`fraction(___/___)`. La fraction s'affiche empilée, avec une case pour chaque partie à écrire (Entrée passe à la case
suivante). Chaque réponse acceptée s'écrit `fraction(a/b)`, avec les nombres déjà écrits dans la phrase ; une
fraction égale n'est acceptée que si elle est dans `answers`. Pour faire écrire une fraction, c'est la forme à
utiliser : un élève n'écrit pas « 73/100 » au clavier.

```js
{ type: "fill", prompt: "Écris la fraction.", sentence: "73 centièmes = fraction(___/100)",
  answers: ["fraction(73/100)"], explanation: "73 parts sur 100 : fraction(73/100)." }
```

**Plusieurs trous** : pour écrire un calcul étape par étape comme dans un cahier (mettre au même dénominateur, puis
additionner), une phrase peut avoir 2 à 6 `___`, seuls ou dans des fractions. Chaque `___` est alors une case, et
`answers` a **une entrée par `___`**, dans l'ordre de lecture : un texte (la réponse de cette case) ou une liste (les
réponses acceptées pour cette case). Une case attend un nombre ou un mot, jamais `fraction(…)` : la fraction est écrite
dans la phrase. C'est juste quand toutes les cases sont justes ; après un essai faux, les cases justes restent en vert
et les fausses en rouge. Après deux erreurs, la phrase complétée s'affiche.

```js
{ type: "fill", prompt: "Mets au même dénominateur, puis additionne.",
  sentence: "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)",
  answers: ["3", "2", ["5"]], explanation: "fraction(3/12) + fraction(2/12) = fraction(5/12)." }
```

Avec un seul trou (un `___`, ou une seule fraction à compléter), `answers` garde son sens : la liste des réponses
acceptées.

**Écouter et écrire (`listen`)** : un `fill` peut faire lire un texte par la voix de l'appareil (dictée de mots,
compréhension orale). Deux boutons s'affichent sous la consigne : « 🔊 Écouter » et « 🐢 Plus lentement ».

```js
{ type: "fill", prompt: "Écoute et écris le mot.",
  listen: "dehors",                         // texte lu à voix haute (texte simple, 300 caractères max)
  sentence: "Il joue ___.", answers: ["dehors"],
  hint: "Le contraire de « dedans ».",      // conseillé : aide si la voix est mal comprise
  explanation: "**dehors** : un **s** muet à la fin." }
```

- La langue de la voix est celle du pack (`lang` : voix française, anglaise ou espagnole). Seules les voix **installées sur l'appareil** sont utilisées :
  le texte ne part jamais sur Internet.
- Sans voix sur l'appareil, l'élève voit un message et un bouton « Passer » : l'exercice est neutre (ni XP, ni cœur).
- `listen` : ni `**` ni `[[...]]` (le texte est lu tel quel). Le mot entendu ne doit pas être écrit dans la phrase.

### `spot` — trouver l'erreur

```js
{ type: "spot", prompt: "Touche le mot faux.",
  tokens: ["Louis", "XIV", "est", "guillotiné", "en", "1793", "."], wrongIndex: 1, correction: "XVI",
  explanation: "C'est **Louis XVI** qui est guillotiné en 1793." }
```

`wrongIndex` = position du mot faux (0 = le 1er). Ponctuation dans des étiquettes séparées.

### `question` — question ou phrase à traduire (réponse tapée)

```js
{ type: "question", prompt: "Traduis : « Elle a 12 ans. »",
  answers: ["She is 12.", "She is twelve.", "She is 12 years old.", "She is twelve years old."],
  multiline: true,                 // optionnel : zone de plusieurs lignes (réponse longue, deux phrases)
  explanation: "L'âge se dit avec **be**." }
```

Un seul essai : juste ou faux, la bonne réponse (`answers[0]`) s'affiche après une erreur.

- `answers` : **toutes** les bonnes réponses (15 au plus), texte simple. Une traduction peut souvent s'écrire de
  plusieurs façons : les lister.
- Ne comptent pas : majuscules, espaces, ponctuation (sauf la **barre entre deux nombres** : « 14/07/1789 » n'est pas
  « 14 07 1789 », lister les autres écritures d'une date), et l'accent d'une **majuscule tapée par
  l'élève** (« A la maison » = « à la maison », « Edit » = « Édit » ; mais « Ou » n'est pas « où »). Les autres accents
  comptent, les **traits d'union** aussi (« peut être » n'est pas « peut-être » ; pour un nombre en
  lettres, lister l'orthographe traditionnelle et la rectifiée si les deux sont admises). « 3 000 » = « 3000 », « 3,7 » = « 3.7 » (mais « 2,500 » n'est pas « 2 500 » ; en anglais « 1,000 » = « 1000 »), « cm³ » = « cm3 » = « cm^3 » ; le signe moins compte (−4 n'est pas 4), quelle que soit sa forme (−, -, –) et avec ou sans espace.
- **Expressions de maths** (une réponse avec `+`, `=`, `k(…)`, ou un moins « − » entre deux termes) : les signes et les
  parenthèses **comptent** ; « × » reste facultatif. « 3 × x + 3 » n'est pas « 3(x + 3) », « 5 + (+8) » n'est pas
  « 5 + 8 » : lister chaque écriture admise. Écrire le moins d'une expression avec « − » (U+2212) ; un trait d'union
  sans espaces (« 1643-1715 ») reste un trait d'union.
- Packs `en` : formes courtes et longues équivalentes, inutile de les lister (I'm = I am, don't = do not,
  can't = cannot = can not, he's = he is, 's got = has got, 're, 've, 'll). « I'd » n'est pas automatique.
- Langues : une phrase en français à traduire, avec **seulement** le vocabulaire et les tournures du chapitre.
  Autres matières : une question à réponse **courte et précise** (une date, un nom, un nombre, un mot).
- `listen` n'existe pas sur `question` (utiliser `fill`).
- **Réponse fraction** : quand **toutes** les réponses sont `fraction(a/b)` seules (et sans `multiline`), l'élève
  remplit deux cases empilées, numérateur au-dessus du dénominateur, comme dans un `fill`. C'est la façon de faire
  écrire une fraction dans le contrôle final. Une fraction égale n'est acceptée que si elle est listée.

  ```js
  { type: "question", prompt: "Écris 73 centièmes sous forme de fraction.",
    answers: ["fraction(73/100)"], explanation: "73 parts sur 100 : fraction(73/100)." }
  ```

  Une réponse qui mêle fraction et texte (`"fraction(3/4) de litre"`) garde la case de texte : l'élève tape « 3/4 de
  litre », et la fraction tapée s'affiche empilée sous la case pour l'aider à se relire. Mélanger des réponses
  `fraction(a/b)` seules et d'autres (`"0,75"`) garde aussi la case de texte (le validateur le signale en conseil).
  Dans une réponse tapée, la barre entre deux nombres compte : « 3/4 » n'est ni « 3 4 » ni « 34 ».

### Les figures (géométrie, schémas, cartes, frises, blocs)

Tout exercice peut afficher une **figure** sous sa consigne (`figure: {...}`), et une leçon peut en montrer jusqu'à 6
(`lesson.figures: [...]`). Une figure est une **description en données** : le jeu dessine lui-même le SVG
(`js/exercises/figures.js`). Aucun SVG ni HTML ne vient du pack.

```js
figure: {
  w: 10, h: 6,                     // taille en carreaux (1 à 24) ; x vers la droite, y vers le BAS, [0, 0] en haut à gauche
  grid: true,                      // optionnel : quadrillage
  points: {                        // 128 max ; nom = 1 lettre + 3 caractères max ("A", "D'", "Port")
    A: [1, 3],                     // [x, y] : croix × et nom en haut à droite
    B: [9, 3, "se"],               // position du nom : n, s, e, w, ne, nw, se, sw
    p: [0, 5, "hidden"]            // point d'appui non dessiné (pour faire passer une droite)
  },
  draw: [                          // 60 max, dessinés dans l'ordre
    { segment: ["A", "B"], label: "8 cm" },        // segment [AB] (label au-dessus, optionnel)
    { line: ["A", "p"], label: "(d)" },            // droite (AB) jusqu'aux bords ; labelAt: "start" | "end"
    { ray: ["A", "B"] },                           // demi-droite [AB) d'origine A
    { circle: ["O", "A"] },                        // cercle de centre O passant par A (le rayon = OA)
    { segment: ["E", "H"], dashed: true },         // pointillés (segment, line, ray, circle) : arête cachée, tracé de construction
    { rightAngle: ["A", "T", "C"] },               // petit carré de l'angle droit en T
    { angle: ["B", "A", "C"] },                    // arc de l'angle en A
    { ticks: ["A", "M"], n: 2 },                   // codage de longueurs égales (1 à 3 traits)
    { segment: ["A", "B"], hl: true },             // hl : trait épais, couleur du monde
    { axis: ["O", "Z"], from: 1100, to: 1500, step: 100,   // droite graduée de O à Z (points "hidden")
      every: 1,                                    // optionnel : un nombre sous chaque graduation (2 : une sur deux, 0 : aucun)
      marks: [{ at: 1250 }, { at: 1400, label: "?" }] },   // 6 flèches max, au-dessus ; label par défaut = le nombre
    { arrow: ["A", "B"], label: "divergence" },    // flèche de A vers B (un mouvement) ; dashed, hl et label comme un segment
    { note: ["L"], label: "Lithosphère" },         // un mot centré sur le point L (24 caractères max) : couche d'une coupe, légende
    { area: ["A", "B", "C", "D"], fill: "blue" },  // zone remplie (3 à 20 points), dessinée sous tout le reste
    { area: ["E", "F", "G", "H"], fill: "dark", round: true },  // coins arrondis : un boîtier, un objet
    { circle: ["L", "M"], fill: "red", light: true },  // un disque (une lentille) ; light : allumé, couleur vive et halo
    { arrow: ["L", "R"], light: true },            // un rayon de lumière (segment ou arrow) : trait vif sur une lueur
    { note: ["T"], label: "Émetteur", pill: true } // une étiquette : texte blanc sur la couleur du monde (« 1 » : un rond)
  ],
  alt: "Un segment [AB] de 8 cm.", // description pour les lecteurs d'écran (conseillée)
  caption: "Le segment [AB]",      // optionnel : titre sous la figure
  legend: [                        // optionnel : légende des symboles, sous le schéma (8 lignes max, 40 caractères)
    { fill: "red", label: "chambre magmatique" },  // une couleur de zone (area)
    { arrow: "dashed", label: "remontée du magma" }, // une flèche : "plain", "hl" (couleur du monde) ou "dashed"
    { line: "hl", label: "base de la lithosphère" }, // un trait : mêmes styles
    { symbol: "✱", label: "foyer de séisme" }       // un signe (1 ou 2 caractères) écrit avec note
  ]
}
```

Le validateur vérifie les noms, les coordonnées (dans la figure, cercles compris), les points cités et les champs inconnus.
**Solides en perspective cavalière** : la face avant en vraie grandeur, les arêtes fuyantes en oblique (même décalage
pour toutes, par exemple +2 en x et −1,5 en y), les arêtes cachées en `dashed: true`.
Pour des points alignés ou des droites perpendiculaires, calculer les coordonnées (les vérifier à l'œil ne suffit pas).
Une figure haute pousse les réponses vers le bas : sur téléphone, garder `h` raisonnable (≤ 10, ou environ 0,6 × `w`
pour une figure large, comme un bloc-diagramme de 21 × 12).
Dans le jeu, toucher une figure (ou son bouton 🔍) l'affiche en plein écran ; une figure large y est tournée d'un
quart de tour sur un téléphone en portrait, pour prendre toute la hauteur de l'écran.

**Schémas de sciences** (coupes, mouvements) : `area` pour colorer une couche, `arrow` pour un mouvement ou une
épaisseur, `note` pour écrire le nom d'une couche ou d'une zone sur un point `"hidden"` (sans croix). Couleurs de
`fill` : `blue` (eau), `green`, `sand`, `brown` (roches), `orange`, `red` (roches chaudes, magma), `grey`, `yellow`,
`dark` (un appareil : écrire dessus avec une étiquette `pill`). Pour un schéma à légender, mettre des numéros dans les `note`
(« 1 », « 2 »…) et demander le nom de chaque numéro dans l'exercice. Chaque symbole que le schéma n'écrit pas en toutes lettres (✱, zone
colorée, flèche, pointillés) a sa ligne dans `legend`, sauf celui que l'exercice demande de reconnaître.

**Bloc-diagramme** (schéma en 3D) : la face avant est une coupe ; le dessus et la face de droite sont décalés vers
l'arrière, du même décalage pour tous leurs points (par exemple +0,5 en x et −1,6 en y). Les zones se recouvrent dans
l'ordre de `draw` : dessiner d'abord le dessus et la face de droite, puis la face avant. Une limite qui passe sous une
autre surface (l'axe d'une dorsale sous l'eau) est en `dashed: true`.

**Alterner les représentations** : la leçon montre une seule forme d'une structure, la coupe (2D) ou le
bloc-diagramme (3D) ; les exercices utilisent les deux (un schéma à légender dans chaque forme, une question qui
relie les deux). L'élève apprend ainsi à transposer un schéma qu'il n'a pas vu sous cette forme, comme au contrôle.

**Droite graduée** (`axis`) : graduations de `from` à `to` tous les `step` (40 au plus ; `to − from` multiple de
`step`), nombres écrits à la française (« 1 250 », « 0,5 ») sous les graduations, flèches (`marks`) au-dessus. Les
deux points d'appui sont `"hidden"`. Laisser assez de place entre deux nombres écrits : environ 0,3 carreau par
chiffre (avec `every` pour n'en écrire qu'une partie), et 1,5 carreau de marge à gauche et à droite. Pour un nombre
à trouver, mettre `label: "?"` (sinon la flèche affiche la réponse). Pour des dates, prendre plutôt une frise
(`frise`, ci-dessous).

**Frise chronologique** (`frise`) : pour placer des dates (histoire). La figure n'a alors ni `w`, ni `h`, ni
`points`, ni `draw`, ni `legend` : seulement `frise`, `alt` et `caption`. Le jeu dessine une bande colorée qui se
termine par une pointe (le temps passe), des repères ronds et numérotés au-dessus, les années en dessous, et la liste
des dates sous la figure (même numéro, même couleur).

```js
figure: {
  frise: {
    from: 5, to: 11,               // début et fin : des années (1788, 1816) ou des mois (5 = mai)
    step: 1, every: 4,             // optionnel : une graduation tous les step, une année écrite sur every (0 : aucune)
    periods: [                     // optionnel, 8 max : la bande colorée de from à to, le nom au milieu (24 caractères)
      { from: 5, to: 6, label: "mai" },
      { from: 6, to: 7, label: "juin", fill: "blue" }  // fill : une couleur de zone ; sinon deux tons de la couleur du monde
    ],
    events: [                      // optionnel, 8 max : un repère au-dessus de la bande, à la date at
      { at: 5.13, date: "5 mai", text: "ouverture des États généraux" },  // numéroté 1, 2… dans l'ordre ; listé sous la frise
      { at: 8.1, date: "4 août", text: "abolition des privilèges", hl: true },  // date à retenir : repère plus grand, cerclé d'or, surligné dans la liste
      { at: 7.42, label: "?", date: "14 juillet 1789" }  // repère « ? » (couleur vive, sans numéro) : quel événement ?
    ]
  },
  alt: "Frise de mai à octobre 1789 : 1. 5 mai, ouverture des États généraux ; …",
  caption: "1789, de mai à octobre"
}
```

- `at` est une année décimale (le 14 juillet 1789 : 1789 + 6,4/12 ≈ 1789,53) ou un mois décimal (le 14 juillet : 7,42).
- Sans `periods`, la bande est rayée à chaque graduation : on y lit l'année d'un repère.
- Le nom d'une période tient dans sa case : sur une frise de 28 ans, une période de 4 ans prend 8 caractères environ
  (« Consulat »). Mois abrégés (« juil. », « sept. »). Le validateur signale un nom trop long, des années trop
  serrées (augmenter `every`) et plus de 3 repères trop proches.
- Un repère `label: "?"` porte sa `date` quand on demande l'événement (la liste montre la date et un blanc), ou son
  `text` quand on demande la date ; jamais les deux. Montrer la date à chaque fois aide à la retenir.
- `hl: true` met en avant les dates à savoir par cœur : 3 au plus par frise, sinon aucune ne ressort.

**Schéma en blocs** (`chain`) : des blocs l'un sous l'autre, reliés par des flèches (chaîne d'énergie, chaîne
d'information, étapes d'un procédé). Comme pour une frise, seulement `chain`, `alt` et `caption`. Chaque bloc a un
bandeau de la couleur du monde avec son nom en blanc (le mot à connaître), et dessous, en petit, ses exemples.

```js
figure: {
  chain: {
    blocks: [                      // 2 à 6 blocs
      { label: "Alimenter", detail: "batterie, prise", icon: "🔋" },  // label 20 caractères, detail 36, icon : un emoji
      { label: "?", detail: "relais" },  // un nom à trouver : bandeau rose, sans icon (ce serait un indice)
      { label: "Convertir", detail: "moteur, lampe, vérin", icon: "🔄" }
    ]
  },                               // sans links : une flèche vers le bas entre deux blocs
  alt: "La chaîne d'énergie : alimenter (batterie, prise), « ? » (relais), convertir (moteur, lampe, vérin).",
  caption: "La chaîne d'énergie"
}
```

Des échanges dans les deux sens (schéma de principe d'un système automatisé) : `links` donne une liaison par
intervalle, `down` (flèche vers le bas, à gauche) et `up` (vers le haut, à droite), chacune `true` ou le mot écrit à
côté (16 caractères) ; un mot de 1 ou 2 caractères (« 1 », « 2 »…) s'écrit dans une pastille, pour un exercice où
l'on nomme les flèches. `parts` coupe le bas d'un bloc en 2 ou 3 noms côte à côte (à la place de `detail`).

```js
chain: {
  blocks: [{ label: "Partie commande", icon: "🧠" },
           { label: "Partie opérative", parts: ["Actionneur", "Capteur"], icon: "⚙️" }],
  links: [{ down: "ordre", up: "compte rendu" }]  // la flèche « ordre » arrive sur l'actionneur, « compte rendu » part du capteur
}
```

**Dessin au crayon** (`sketch: true`) : pour un schéma de cours (une coupe, un bloc-diagramme, un montage, un
algorigramme), animé ou non, qui n'a pas besoin de la précision d'une figure de géométrie. Le jeu le dessine comme à
la main : traits fins de crayon à papier qui tremblent un peu, zones colorées au crayon de couleur (hachures sur un
lavis léger) avec leur contour tracé tout seul (inutile de dessiner leurs côtés), pointes de flèches ouvertes, lettres
plus fines, légende hachurée elle aussi. Une zone arrondie, un disque ou un cercle sont aussi redessinés à la main ; un
disque allumé (`light`) garde sa couleur vive et son halo, une étiquette (`pill`) sa couleur, avec un contour au crayon.
Le dessin est le même à chaque fois, et ce qui apparaît dans une animation (une flèche, un feu) ne fait pas trembler le
reste. Le joueur choisit ce style dans ⚙️ Réglages (« ✏️ Schémas de cours : Dessinés au crayon ») ; par défaut, les
schémas restent nets. Une frise et une chaîne suivent ce réglage sans rien écrire. Pas sur une carte ; jamais pour une figure
de géométrie à mesurer (sans `sketch`, elle reste nette).

**Figure animée** (`frames`) : pour montrer un mécanisme qui se déroule (une écluse qui fait passer un bateau, un
volcan qui entre en éruption). Une figure ordinaire (`points`, `draw`) avec des étapes : chaque étape déplace des
points depuis l'étape d'avant et dit ce qui se passe. Le jeu fait glisser les points d'une étape à l'autre, en boucle,
avec la phrase de l'étape sous le dessin (« 3/15 On ouvre les portes amont ») et un bouton ⏸ / ▶. Une animation de
cours sert à comprendre un mécanisme abstrait : elle démarre toujours seule, même si l'appareil demande moins
d'animations ou si le joueur a choisi « Animations : Aucune » (ces réglages visent la décoration). ⏸ l'arrête.

```js
figure: {
  w: 16, h: 9, points: { …, b1: [1, 2, "hidden"], … }, draw: [ … ],
  frames: [                        // 2 à 20 étapes
    { caption: "Le bateau arrive en amont." },                       // étape 1 : les points de la figure
    { caption: "Le bateau entre dans le sas.", points: { b1: [7, 2] } }  // 90 caractères ; points : [x, y] dans la figure
  ],
  alt: "Animation : …"             // décrit toute l'histoire (les lecteurs d'écran ne voient pas l'animation)
}
```

- Faire apparaître ou disparaître : une flèche dont les deux points se rejoignent, un cercle dont le rayon devient
  nul ou une zone aplatie (tous ses points sur une ligne) ne se dessinent pas ; en glissant, ils grandissent ou
  rétrécissent (l'eau qui coule par une vanne, une porte qui se lève, un feu qui passe du rouge au vert).
- La figure de base doit rester un dessin valide (pas deux points au même endroit) : cacher dans l'étape 1.
- Plutôt dans une leçon : dans un exercice, l'animation distrait.

**Carte du monde** (`map`) : quand la position compte (où sont les séismes et les volcans, d'où part un flux de
migrants ou de touristes, le commerce triangulaire, un zoom sur les Caraïbes). Le jeu dessine la mer et les terres,
puis la figure par-dessus. Les points s'écrivent `[longitude, latitude]` en degrés : est et nord positifs, ouest et sud
négatifs (Paris : `[2.35, 48.85]`).

```js
figure: {
  map: "world",                    // fond de carte : les terres du monde, sans l'Antarctique
  view: [-110, -40, 30, 70],       // optionnel : [lonMin, latMin, lonMax, latMax] ; sans view, le monde entier
  w: 12,                           // largeur en carreaux ; la hauteur se calcule (ni h ni grid sur une carte)
  points: {
    Isl: [-19, 64.5, "hidden"],    // [longitude, latitude] : l'Islande
    Mex: [-99.1, 19.4, "s"],       // un point visible : croix et nom (Mexico)
    Sen: [-15, 14.5, "hidden"],
    Esp: [-3.7, 40.4, "hidden"]
  },
  draw: [
    { note: ["Isl"], label: "✱" },                 // un séisme : un signe sur un point caché
    { arrow: ["Sen", "Esp"], hl: true }            // un flux de migrants
  ],
  legend: [{ symbol: "✱", label: "séisme" }, { arrow: "hl", label: "flux de migrants" }],
  alt: "Atlantique : un séisme en Islande, un flux de migrants du Sénégal vers l'Espagne."
}
```

- Tous les tracés marchent sur une carte (`segment`, `arrow`, `area`, `note`, `circle`, `line`…). Le fond ne compte
  pas dans les 128 points ni les 60 tracés.
- Le validateur vérifie les longitudes (−180 à 180), les latitudes (−90 à 90) et que chaque point est dans `view`
  (sans `view` : latitudes de −58 à 84).
- Hauteur : monde en `w: 24` → 9,7 carreaux ; `view` de l'exemple en `w: 12` → 9,8 ; Caraïbes `[-90, 8, -58, 28]` en
  `w: 15` → 9,9. Au-delà de 10, le validateur conseille de réduire `w`.
- Projection équirectangulaire : méridiens et parallèles droits, formes justes au milieu de `view`, étirées vers les
  pôles. Pas de carte centrée sur le Pacifique (`view` reste entre −180 et 180).
- Côtes simplifiées ([Natural Earth](https://www.naturalearthdata.com/) au 1:110 000 000, domaine public) : les
  petites îles manquent (Petites Antilles, La Réunion, Mayotte, Tahiti…) ; les placer avec un point ou une `note`.

### Les tableaux (conversions, numération…)

Une leçon peut montrer jusqu'à 3 tableaux (`lesson.tables: [...]`) et tout exercice peut en afficher un sous sa
consigne (`table: {...}`). Comme les figures, c'est une **description en données** dessinée par le jeu
(`js/exercises/figures.js`, `buildTable`) : aucun HTML ne vient du pack.

```js
table: {
  rows: [                                          // 8 lignes max ; chaque ligne couvre le même nombre de colonnes (12 max)
    [{ text: "m³", span: 3 }, { text: "dm³", span: 3, hl: true }, { text: "cm³", span: 3, hl: true }],
    ["", "", "kL", "hL", "daL", { text: "L", hl: true }, "dL", "cL", { text: "mL", hl: true }],
    ["", "", "", "", "", "", "", "", ""]           // ligne vide : là où l'élève place les chiffres
  ],
  head: 2,                         // nombre de lignes d'en-tête (1 par défaut)
  groups: 3,                       // optionnel : trait épais toutes les 3 colonnes (unités cubes)
  caption: "1 dm³ = 1 L et 1 cm³ = 1 mL",          // optionnel : légende sous le tableau
  alt: "Tableau de conversion des volumes…"        // description pour les lecteurs d'écran (conseillée)
}
```

Une cellule = un texte (`"kL"`) ou `{ text, span, hl }` : `span` = nombre de colonnes couvertes, `hl` = surlignée de
la couleur du monde. Texte simple (20 caractères max, sans `**` ni `[[...]]`).
Un tableau qui donne la réponse (« 1 L = ? ») ne va pas sur l'exercice : le garder pour la leçon.

## 5. Ajouter le pack au catalogue

Le catalogue (`packs/catalog.js`) n'est **pas dans git** : il est construit à partir des fichiers de packs.
`mise run dev` (et les tests) le construisent à chaque chargement de la page : un pack ajouté ou modifié apparaît en
rechargeant. La CI l'écrit avant de publier le jeu.

```bash
mise run pack:add ~/Téléchargements/revolution-francaise.js   # vérifie un pack et le met à sa place dans packs/
mise run catalog                                               # écrit packs/catalog.js (pour un autre serveur que mise run dev)
```

`pack:add` lit le pack sans l'exécuter (format strict), le vérifie en entier avec le catalogue tel qu'il sera, puis
le copie dans `packs/<path>.js` ; s'il y en a déjà un différent, il faut ajouter `--replace`. En cas de refus, rien
n'est écrit. Un pack écrit directement dans `packs/` n'a pas besoin de `pack:add` : `mise run validate` le vérifie.

Ce que le catalogue contient, et d'où ça vient :

| Dans le catalogue | Source |
|---|---|
| `subjects`, `levels` | `packs/levels-subjects.json`, écrit à la main |
| un chapitre | `packs/<niveau>/<matiere>/<cours>.js` : `meta`, `lang`, nombre de mondes |
| un chapitre « par groupes » | `packs/<niveau>/<matiere>/<cours>/chapter.json` + un fichier par groupe |

Entrée générée pour un chapitre :

```js
{
  "path": "cm2/histoire/revolution-francaise",   // <niveau>/<matiere>/<cours> : le fichier est packs/<path>.js
  "title": "La Révolution française",            // title, description, icon, color : repris de meta
  "description": "Les dates, les acteurs et les grandes idées de 1789.",
  "icon": "🏰",
  "color": "#B45309",
  "lang": "fr",
  "worldCount": 6                                // nombre de mondes (étoiles max = worldCount × 5)
}
```

Les chapitres y sont rangés par chemin. Une nouvelle matière ou un nouveau niveau se déclare dans
`packs/levels-subjects.json` (matière : `{ "id", "label", "icon", "color" }` ; niveau : `{ "id", "label", "order" }`).
La liste `gradeSubjects` du même fichier (même forme qu'une matière) donne les matières du bulletin sans chapitre
dans le jeu (EPS, langues anciennes…) : elles servent aux notes saisies par les parents, jamais à un chapitre.
`covers` y regroupe des matières de `subjects` notées ensemble (histoire, géographie et EMC) : elles gardent leurs
chapitres séparés, et les notes ne connaissent que la matière commune.
Le catalogue (`packs/catalog.js`) les reprend dans `gradeSubjects`.
Toute autre matière de `subjects` ou de `gradeSubjects` est aussi une matière des notes : une matière ajoutée (identifiant
de 30 caractères au plus) s'ajoute au même rang dans l'énumération `GradeSubject` de l'API
(`api/src/Domain/Grade/GradeSubject.php`), du contrat (`oas/schemas/grade.yaml`) et de l'espace parents
(`GRADE_SUBJECTS`, `app/src/grades.ts`). `GradeSubjectsTest` compare l'API, le contrat et ce fichier
(`mise run qa:back`) ; `app/tests/unit/grades.test.ts` compare l'espace parents à ce fichier (`mise run qa:app`).

### Chapitre « par groupes » (même cours, plusieurs niveaux de difficulté)

Pour un cours décliné en groupes (par exemple une dictée avec un groupe 1, 2 et 3), on écrit **un fichier par groupe**
dans un dossier du nom du cours, plus un fichier `chapter.json` avec les infos du chapitre et la liste des groupes.
Le chapitre n'a pas de fichier `.js` à lui, et les fichiers de groupe n'ont pas de `meta` :

```json
{
  "title": "Dictée · La statue de la Liberté",
  "description": "Mots à apprendre, homophones, accords et nombres en lettres de la dictée 8.",
  "icon": "🗽",
  "color": "#7C3AED",
  "groups": [
    { "id": "g1", "label": "Groupe 1", "difficulty": 1 },
    { "id": "g2", "label": "Groupe 2", "difficulty": 2 },
    { "id": "g3", "label": "Groupe 3", "difficulty": 3 }
  ]
}
```

`packs/cm2/francais/dictee-statue-de-la-liberte/chapter.json`, avec `g1.js`, `g2.js` et `g3.js` à côté. La langue
et le nombre de mondes de chaque groupe sont lus dans son fichier (tous les groupes ont la même `lang`). De 1 à 20
groupes, dans l'ordre d'affichage.

- `id` du groupe : minuscules, chiffres, tirets (30 max) ; le fichier est `packs/<path>/<id>.js` et son `path` est
  `"<path>/<id>"` (ex. `path: "cm2/francais/dictee-statue-de-la-liberte/g2"`).
- `label` : nom affiché ; `difficulty` (optionnel) : 1 à 5, affiché en points ●●○.
- Le catalogue montre **une carte** (étoiles de tous les groupes additionnées) ; elle ouvre l'écran « Choisis ton groupe ».
- Chaque groupe est un pack à part : sa propre carte des mondes, sa progression, son classement.
  ⚠️ Comme pour un pack, renommer un groupe change son identifiant (la progression n'est plus reprise).
Les packs de test ne vont pas dans `packs/` : ils vivent dans `tests/fixtures/packs/` et les tests e2e les servent
par routage Playwright (entrée de catalogue injectée), le jeu publié ne les connaît pas.

## 6. Vérifier

```bash
node tools/validate-pack.js packs/cm2/histoire/revolution-francaise.js
node tools/validate-pack.js --all          # tout le catalogue + fichiers oubliés (sous-dossiers compris)
node tools/validate-pack.js packs/cm2/francais/dictee-statue-de-la-liberte/g1.js   # un groupe
```

`ERREUR` = à corriger (le pack ne marcherait pas bien) ; `conseil` = amélioration suggérée.

## 7. Check-list qualité

- [ ] **Consignes simples** : une phrase, un verbe d'action (« Relie », « Touche », « Complète », « Range »).
      Vocabulaire du niveau visé (pour un CM2 : phrases courtes, pas de mots savants sans `[[mot|explication]]`).
- [ ] **Explications courtes** (1 à 2 phrases) qui disent *pourquoi*, avec le mot-clé en `**gras**`.
- [ ] **Énumérations en liste à puces** (dès 2 éléments), dans les leçons et les explications.
- [ ] **Leçon** : 2 à 4 points maximum, 1 à 3 exemples. On doit pouvoir la lire en 30 secondes.
- [ ] **Progression du plus facile au plus difficile** : reconnaître (QCM, relier) → classer / ordonner →
      produire (texte à trou, trouver l'erreur) → boss en `question` (dernier monde).
- [ ] 6 à 12 exercices par monde, types variés, une seule notion nouvelle par monde.
- [ ] Les mauvaises réponses des QCM sont plausibles (pas de réponse absurde), une seule est juste.
- [ ] Contenu exact et vérifié avec le cours de l'élève (dates, orthographe, accents).
- [ ] Pas de données personnelles, pas de lien externe, pas d'image distante.
- [ ] Chaque exercice a son id (`mise run pack:ids`), jamais modifié ensuite.
- [ ] `node tools/validate-pack.js --all` → « Tout est bon ✅ ».
- [ ] Revue de code faite : le fichier ne contient que `window.registerPack({...})` avec du JSON pur (format strict).
- [ ] Testé en vrai sur téléphone (390 px) : tout se lit sans défiler sur le côté.
