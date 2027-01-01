# Le contrôle final (le boss)

Dès 2 mondes, le **dernier** monde est le contrôle final du chapitre. Un chapitre d'un seul monde n'en a pas.

## Les règles

- Il ne contient **que** des exercices `question`, sans `hint` : **10 à 20**.
- Ou une **réserve** plus grande (40 au plus) avec `"draw": 12` sur le monde (de 10 à 20) : à chaque partie,
  `draw` questions sont tirées au hasard, dans un ordre nouveau. Viser une réserve d'au moins deux fois `draw`, pour
  que rejouer ne revienne pas à réciter les mêmes réponses. `draw` n'existe que sur le dernier monde.
- Chaque question se suffit à elle-même (jamais « la question précédente »).
- Langues : des phrases à traduire depuis le français ; autres matières : des questions à réponse courte.
- Sa leçon donne seulement la consigne : « Avec ce que tu as appris, réponds correctement aux questions
  ci-dessous. » (ou « … traduis correctement les phrases ci-dessous. » pour une langue).
- Pendant le contrôle : aucun cœur perdu, un seul essai par question. À la fin, une médaille selon le pourcentage de
  bonnes réponses ; 80 % ou plus valide le chapitre.

## La règle du miroir

Le contrôle final ne demande que ce que les mondes ont fait pratiquer, sinon il devient décourageant :

1. le sens de chaque mot et de chaque tournure a été vu dans un monde (un mot seulement traduit dans une explication
   ne compte pas) ;
2. chaque notion de la question a été pratiquée dans au moins un exercice, même avec d'autres mots ;
3. chaque phrase reste proche d'une phrase rencontrée (exemple de leçon ou exercice), avec au plus un petit
   changement enseigné ;
4. une subtilité de la langue se fait au moins une fois, la lire ne suffit pas : une expression qui ne se traduit pas
   mot à mot (en forme = *fit*, avoir faim = *be hungry*) ou un mot peu fréquent est produit ou traduit depuis le
   français dans un exercice avant le contrôle. S'il y en a plusieurs, un monde « Words to remember » (espagnol :
   « Palabras para recordar »), `"id": "words"`, juste avant le contrôle final : leçon avec le mot et le piège,
   exercices `question` « Comment dit-on « … » en anglais ? » et QCM dont une mauvaise réponse est la traduction mot
   à mot ;
5. un piège de structure (*Is* ou *Does*, ser ou estar…) a son exercice dans un monde, et sa leçon explique le choix ;
6. une variante acceptée dans un monde l'est aussi au contrôle, et n'est jamais une mauvaise réponse d'un QCM ;
7. l'explication de chaque question cite le monde d'où elle vient (« (monde 3) »).

Pour un chapitre `en` ou `es`, le serveur signale en conseil chaque mot des réponses du contrôle jamais vu dans les
autres mondes (hors petits mots : pronoms, articles, be / have / do…).

## Avec ce serveur

- Écrire le contrôle final **en dernier**. Tant que le dernier monde a un exercice qui n'est pas une question, le
  serveur le traite comme un monde ordinaire : « contrôle final manquant » reste à compléter avant d'enregistrer.
- Une fois le contrôle final commencé (dernier monde fait de questions), un monde ajouté sans position se place
  juste avant lui.
- Moins de 10 questions : à compléter avant d'enregistrer. Plus de 20 sans `draw`, une question avec `hint`, un autre
  type qu'une question : refusé.
- Une réponse fraction : voir `guide("fractions")`.

## Exemple

```json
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
```
