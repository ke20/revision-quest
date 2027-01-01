# Le format d'un chapitre

Le contenu d'un chapitre est un objet JSON, clés dans cet ordre : `format`, `lang`, `meta`, `documents`
(facultatif), `worlds`. Rien d'autre : le chemin (`path`) et la version sont tenus par le serveur.

- `format` : `1`, la seule valeur acceptée.
- `lang` : la langue des boutons du jeu (voir plus bas).
- `meta` : ce que montre le catalogue.
- `documents` (facultatif) : des textes à lire (voir `guide("documents")`).
- `worlds` : les mondes, du plus facile au plus difficile (voir `guide("lecon")`).

## Le chemin

Un chapitre de l'espace parents a pour chemin `<niveau>/<matiere>/perso-<id>` : niveau et matière, donnés à
`nouveau_chapitre`, ne changent plus ensuite (ils gardent les étoiles des élèves et servent aux filtres par matière).
Le serveur fixe `perso-<id>` à l'enregistrement.

Niveaux : `cp`, `ce1`, `ce2`, `cm1`, `cm2`, `6e`, `5e`, `4e`, `3e`, `2nde`, `1re`, `terminale`.
Matières : `anglais`, `espagnol`, `francais`, `maths`, `histoire`, `geographie`, `emc`, `sciences`,
`physique-chimie`, `technologie`, `svt`.

## `meta`

- `title` (80 caractères au plus), `description` (240 au plus), `icon` (un emoji) : obligatoires.
- `color` facultative, au format `"#RRGGBB"` (sinon la couleur de la matière).
- `author` facultatif : un pseudonyme de 1 à 40 caractères, montré dans le jeu. `license` : seulement
  `"CC-BY-SA-4.0"`.
- Texte simple : ni `**` ni `[[...]]`. Aucune autre clé.

```json
{ "title": "Les états de l'eau", "description": "Solide, liquide, gazeux : les états de l'eau et leurs changements.", "icon": "💧", "color": "#0284C7" }
```

## La langue (`lang`)

| `lang` | Boutons du jeu | Pour |
|---|---|---|
| `"fr"` | en français | toutes les matières sauf les langues |
| `"en"` | en anglais simple, avec une petite aide en français | les chapitres d'anglais |
| `"es"` | en espagnol simple, avec une petite aide en français | les chapitres d'espagnol |

`lang` ne change que les boutons et les petites aides autour des exercices. Consignes, leçons et explications sont
en français simple, pour un élève du niveau du cours. Dans un chapitre d'anglais ou d'espagnol, les mots et phrases
à apprendre sont dans cette langue, avec leur traduction en français.

## La mise en forme des textes

- `**mot**` : en gras (toujours fermé), surligné de la couleur du monde.
- `[[mot|explication]]` : un mot souligné ; touché, il affiche une bulle (traduction pour une langue, définition
  sinon). Toujours complet.
- `fraction(a/b)` : une fraction écrite comme dans un cahier. Toute fraction d'un texte s'écrit ainsi (voir
  `guide("fractions")`).
- `"\n"` : retour à la ligne. Une ligne qui commence par `- ` : liste à puces. Des lignes `1. `, `2. `… : des étapes
  numérotées (dès 2 étapes), avec des lignes `- ` dessous pour une liste dans une étape.
- **Énumérations en liste à puces, dès 2 éléments** : une phrase d'introduction qui finit par `:`, puis un élément
  par ligne (`"Des **noms** :\n- but\n- navigateur\n- côte"`, et pas `"Des noms : but, navigateur, côte."`). Le serveur
  le conseille quand une énumération reste dans une phrase.
- Chapitres d'anglais ou d'espagnol : la traduction d'une phrase se met de préférence en `[[phrase|traduction]]`.
  Une traduction entre parenthèses s'affiche en petit et en gris.
- Pas de HTML : tout s'affiche comme du texte.
- **Jamais de `[[...]]`** dans ce qui est comparé à la réponse de l'élève : `options`, `answers`, `tokens`, `words`,
  `distractors`, `alternatives`, `pairs`.

## Qualité

- Consignes simples : une phrase, un verbe d'action (« Relie », « Touche », « Complète », « Range »).
- Explications courtes (1 ou 2 phrases) qui disent pourquoi, avec le mot-clé en gras.
- Progression du plus facile au plus difficile : reconnaître (QCM, relier), classer ou ordonner, produire (texte à
  trou, trouver l'erreur), puis le contrôle final en `question`.
- Contenu exact et vérifié avec le cours (dates, orthographe, accents). Pas de donnée personnelle, de lien externe
  ni d'image distante. Reformuler les textes d'un manuel.
- Le vocabulaire du cours d'abord. Un mot ou une tournure hors du cours entre seulement s'il sert au quotidien, en
  petite quantité, marqué « ➕ Extra » dans la leçon et dans la consigne de ses exercices ; le contrôle final ne le
  demande jamais.

## Exemple complet

Un monde avec les 7 types d'exercices, puis le contrôle final. Les exercices n'ont pas d'id : le serveur les donne.

```json
{
  "format": 1,
  "lang": "fr",
  "meta": { "title": "Les états de l'eau", "description": "Solide, liquide, gazeux : les états de l'eau et leurs changements.", "icon": "💧", "color": "#0284C7" },
  "worlds": [
    {
      "id": 1,
      "title": "Les trois états",
      "icon": "🧊",
      "color": "#0284C7",
      "lesson": {
        "title": "Solide, liquide, gazeux",
        "points": ["L'eau existe sous trois **états** :\n- solide (la glace)\n- liquide\n- gazeux (la vapeur d'eau)", "La glace [[fond|passe de l'état solide à l'état liquide]] à **0 °C**.", "L'eau bout à **100 °C**."],
        "examples": ["Un glaçon au soleil devient de l'eau liquide."]
      },
      "exercises": [
        { "type": "mcq", "prompt": "Dans quel état est la glace ?", "options": ["solide", "liquide", "gazeux"], "answer": 0, "explanation": "La glace est de l'eau à l'état **solide**." },
        {
          "type": "sort", "prompt": "Range chaque exemple selon son état.",
          "categories": [{ "id": "solide", "label": "🧊 Solide" }, { "id": "liquide", "label": "💧 Liquide" }, { "id": "gazeux", "label": "☁️ Gazeux" }],
          "items": [{ "text": "un glaçon", "cat": "solide" }, { "text": "le jus d'orange", "cat": "liquide" }, { "text": "la vapeur d'eau", "cat": "gazeux" }, { "text": "un caillou", "cat": "solide" }],
          "explanation": "Un solide garde sa forme ; un liquide prend la forme du récipient ; un gaz occupe tout l'espace."
        },
        {
          "type": "match", "prompt": "Relie chaque changement d'état à son nom.",
          "pairs": [{ "left": "fusion", "right": "de solide à liquide" }, { "left": "solidification", "right": "de liquide à solide" }, { "left": "vaporisation", "right": "de liquide à gazeux" }],
          "explanation": "La **fusion** fait fondre, la **solidification** fait geler, la **vaporisation** fait s'évaporer."
        },
        { "type": "order", "prompt": "Remets les mots dans l'ordre.", "words": ["La", "glace", "fond", "à", "0", "°C", "."], "translation": "À 0 °C, la glace devient de l'eau liquide.", "explanation": "La glace fond à **0 °C**." },
        { "type": "fill", "prompt": "Complète avec le bon nombre.", "sentence": "L'eau bout à ___ °C.", "answers": ["100"], "hint": "C'est un nombre rond.", "explanation": "L'eau bout à **100 °C**." },
        { "type": "spot", "prompt": "Touche le mot faux.", "tokens": ["La", "vapeur", "d'eau", "est", "solide", "."], "wrongIndex": 4, "correction": "gazeuse", "explanation": "La vapeur d'eau est de l'eau à l'état **gazeux**." },
        { "type": "question", "prompt": "Comment appelle-t-on le passage de l'état liquide à l'état solide ?", "answers": ["la solidification", "solidification"], "explanation": "C'est la **solidification** : l'eau gèle." }
      ]
    },
    {
      "id": 2,
      "title": "Contrôle final",
      "icon": "🏆",
      "color": "#7C3AED",
      "lesson": { "title": "Le contrôle", "points": ["Avec ce que tu as appris, réponds correctement aux questions ci-dessous."], "examples": [] },
      "exercises": [
        { "type": "question", "prompt": "Dans quel état est un glaçon ?", "answers": ["solide", "l'état solide"], "explanation": "Un glaçon est **solide** (monde 1)." },
        { "type": "question", "prompt": "Dans quel état est la vapeur d'eau ?", "answers": ["gazeux", "l'état gazeux"], "explanation": "La vapeur d'eau est **gazeuse** (monde 1)." },
        { "type": "question", "prompt": "À quelle température la glace fond-elle, en °C ?", "answers": ["0", "0 °C"], "explanation": "La glace fond à **0 °C** (monde 1)." },
        { "type": "question", "prompt": "À quelle température l'eau bout-elle, en °C ?", "answers": ["100", "100 °C"], "explanation": "L'eau bout à **100 °C** (monde 1)." },
        { "type": "question", "prompt": "Comment s'appelle le passage de l'état solide à l'état liquide ?", "answers": ["la fusion", "fusion"], "explanation": "C'est la **fusion** (monde 1)." },
        { "type": "question", "prompt": "Comment s'appelle le passage de l'état liquide à l'état solide ?", "answers": ["la solidification", "solidification"], "explanation": "C'est la **solidification** (monde 1)." },
        { "type": "question", "prompt": "Comment s'appelle le passage de l'état liquide à l'état gazeux ?", "answers": ["la vaporisation", "vaporisation"], "explanation": "C'est la **vaporisation** (monde 1)." },
        { "type": "question", "prompt": "Dans quel état est le jus d'orange ?", "answers": ["liquide", "l'état liquide"], "explanation": "Le jus d'orange est **liquide** (monde 1)." },
        { "type": "question", "prompt": "Combien d'états de l'eau as-tu appris ?", "answers": ["3", "trois"], "explanation": "L'eau a **trois** états (monde 1)." },
        { "type": "question", "prompt": "Que devient la glace quand elle fond ?", "answers": ["de l'eau liquide", "l'eau liquide", "de l'eau", "liquide"], "explanation": "En fondant, la glace devient de l'**eau liquide** (monde 1)." }
      ]
    }
  ]
}
```
