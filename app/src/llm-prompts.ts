// Les consignes à copier dans l'IA de l'adulte : écrire un chapitre depuis son cours, ou modifier un chapitre
// téléchargé. Les règles citées sont celles qui bloquent dans js/core/pack-rules.js (et packs/README.md) ; l'exemple
// complet passe ces règles (tests/unit/llm-prompts.test.ts). Un cours long ou qui couvre plusieurs notions donne
// plusieurs chapitres (MAX_CHAPTERS au plus), lus ensemble par l'import (analyzeAll).
import { MAX_CHAPTERS } from "./chapter-import";
import { SUBJECTS } from "./classrooms";
import { LEVELS } from "./levels";

/** Un chapitre complet et valide : un monde avec les 7 types d'exercices, puis le contrôle final (boss). */
export const CREATE_EXAMPLE = {
  format: 1,
  lang: "fr",
  meta: { title: "Les états de l'eau", description: "Solide, liquide, gazeux : les états de l'eau et leurs changements.", icon: "💧", color: "#0284C7" },
  worlds: [
    {
      id: 1,
      title: "Les trois états",
      icon: "🧊",
      color: "#0284C7",
      lesson: {
        title: "Solide, liquide, gazeux",
        points: ["L'eau existe sous trois **états** :\n- solide (la glace)\n- liquide\n- gazeux (la vapeur d'eau)", "La glace [[fond|passe de l'état solide à l'état liquide]] à **0 °C**.", "L'eau bout à **100 °C**."],
        examples: ["Un glaçon au soleil devient de l'eau liquide."],
      },
      exercises: [
        { type: "mcq", prompt: "Dans quel état est la glace ?", options: ["solide", "liquide", "gazeux"], answer: 0, explanation: "La glace est de l'eau à l'état **solide**." },
        {
          type: "sort", prompt: "Range chaque exemple selon son état.",
          categories: [{ id: "solide", label: "🧊 Solide" }, { id: "liquide", label: "💧 Liquide" }, { id: "gazeux", label: "☁️ Gazeux" }],
          items: [{ text: "un glaçon", cat: "solide" }, { text: "le jus d'orange", cat: "liquide" }, { text: "la vapeur d'eau", cat: "gazeux" }, { text: "un caillou", cat: "solide" }],
          explanation: "Un solide garde sa forme ; un liquide prend la forme du récipient ; un gaz occupe tout l'espace.",
        },
        {
          type: "match", prompt: "Relie chaque changement d'état à son nom.",
          pairs: [{ left: "fusion", right: "de solide à liquide" }, { left: "solidification", right: "de liquide à solide" }, { left: "vaporisation", right: "de liquide à gazeux" }],
          explanation: "La **fusion** fait fondre, la **solidification** fait geler, la **vaporisation** fait s'évaporer.",
        },
        { type: "order", prompt: "Remets les mots dans l'ordre.", words: ["La", "glace", "fond", "à", "0", "°C", "."], translation: "À 0 °C, la glace devient de l'eau liquide.", explanation: "La glace fond à **0 °C**." },
        { type: "fill", prompt: "Complète avec le bon nombre.", sentence: "L'eau bout à ___ °C.", answers: ["100"], hint: "C'est un nombre rond.", explanation: "L'eau bout à **100 °C**." },
        { type: "spot", prompt: "Touche le mot faux.", tokens: ["La", "vapeur", "d'eau", "est", "solide", "."], wrongIndex: 4, correction: "gazeuse", explanation: "La vapeur d'eau est de l'eau à l'état **gazeux**." },
        { type: "question", prompt: "Comment appelle-t-on le passage de l'état liquide à l'état solide ?", answers: ["la solidification", "solidification"], explanation: "C'est la **solidification** : l'eau gèle." },
      ],
    },
    {
      id: 2,
      title: "Contrôle final",
      icon: "🏆",
      color: "#7C3AED",
      lesson: { title: "Le contrôle", points: ["Avec ce que tu as appris, réponds correctement aux questions ci-dessous."], examples: [] },
      exercises: [
        { type: "question", prompt: "Dans quel état est un glaçon ?", answers: ["solide", "l'état solide"], explanation: "Un glaçon est **solide** (monde 1)." },
        { type: "question", prompt: "Dans quel état est la vapeur d'eau ?", answers: ["gazeux", "l'état gazeux"], explanation: "La vapeur d'eau est **gazeuse** (monde 1)." },
        { type: "question", prompt: "À quelle température la glace fond-elle, en °C ?", answers: ["0", "0 °C"], explanation: "La glace fond à **0 °C** (monde 1)." },
        { type: "question", prompt: "À quelle température l'eau bout-elle, en °C ?", answers: ["100", "100 °C"], explanation: "L'eau bout à **100 °C** (monde 1)." },
        { type: "question", prompt: "Comment s'appelle le passage de l'état solide à l'état liquide ?", answers: ["la fusion", "fusion"], explanation: "C'est la **fusion** (monde 1)." },
        { type: "question", prompt: "Comment s'appelle le passage de l'état liquide à l'état solide ?", answers: ["la solidification", "solidification"], explanation: "C'est la **solidification** (monde 1)." },
        { type: "question", prompt: "Comment s'appelle le passage de l'état liquide à l'état gazeux ?", answers: ["la vaporisation", "vaporisation"], explanation: "C'est la **vaporisation** (monde 1)." },
        { type: "question", prompt: "Dans quel état est le jus d'orange ?", answers: ["liquide", "l'état liquide"], explanation: "Le jus d'orange est **liquide** (monde 1)." },
        { type: "question", prompt: "Combien d'états de l'eau as-tu appris ?", answers: ["3", "trois"], explanation: "L'eau a **trois** états (monde 1)." },
        { type: "question", prompt: "Que devient la glace quand elle fond ?", answers: ["de l'eau liquide", "l'eau liquide", "de l'eau", "liquide"], explanation: "En fondant, la glace devient de l'**eau liquide** (monde 1)." },
      ],
    },
  ],
};

/** Un texte à trou dont le trou est une fraction à compléter (vérifié par Vitest contre les règles des packs). */
export const FRACTION_FILL_EXAMPLE = {
  type: "fill",
  prompt: "Écris la fraction qui correspond.",
  sentence: "73 centièmes = fraction(___/100)",
  answers: ["fraction(73/100)"],
  explanation: "73 centièmes, c'est 73 parts sur 100 : fraction(73/100).",
};

/** Un texte à plusieurs trous : un calcul écrit étape par étape, une réponse par ___ (vérifié par Vitest). */
export const MULTI_FILL_EXAMPLE = {
  type: "fill",
  prompt: "Mets au même dénominateur, puis additionne.",
  sentence: "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)",
  answers: ["3", "2", "5"],
  explanation: "Le dénominateur commun est 12 : fraction(3/12) + fraction(2/12) = fraction(5/12).",
};

/** Une question du contrôle final dont la réponse est une fraction : deux cases empilées (vérifié par Vitest). */
export const FRACTION_QUESTION_EXAMPLE = {
  type: "question",
  prompt: "Écris 73 centièmes sous forme de fraction.",
  answers: ["fraction(73/100)"],
  explanation: "73 centièmes, c'est 73 parts sur 100 : fraction(73/100) (monde 1).",
};

const one = (type: string): string => JSON.stringify(CREATE_EXAMPLE.worlds[0]?.exercises.find((e) => e.type === type));

/** Écrire un chapitre depuis le cours de l'adulte, collé à la fin. */
export const CREATE_PROMPT = `Tu écris un chapitre de révision pour Révision Quest, un jeu éducatif pour les élèves du CP à la terminale. Mon cours est à la fin de ce message : transforme-le en chapitre, au format décrit ci-dessous.

## Ta réponse
- Réponds seulement par le JSON du chapitre (ou des chapitres, voir « Un ou plusieurs chapitres ») : aucune phrase avant ou après, aucun commentaire.
- JSON pur : clés et textes entre guillemets doubles, pas de virgule après le dernier élément.
- Clés, dans cet ordre : "format", "lang", "meta", "documents" (facultatif), "worlds". Rien d'autre ("path" seulement pour plusieurs chapitres).
- "format": 1.
- Aucun "id" dans les exercices : ils sont ajoutés à l'import.
- Reste fidèle au cours : pas de fait qui n'y est pas, ni d'erreur.

## Un ou plusieurs chapitres
- Un seul chapitre le plus souvent : réponds par un objet JSON { … }, comme l'exemple complet à la fin.
- Plusieurs chapitres, ${MAX_CHAPTERS} au plus, si le cours couvre plusieurs notions distinctes (par exemple les fractions et la géométrie), ou s'il faudrait plus de 7 mondes, sans compter le contrôle final, pour tout faire pratiquer : un chapitre par notion ou par partie du cours. Sinon, un seul.
- Plusieurs chapitres : réponds par un tableau JSON [ { … }, { … } ], en un seul bloc. Chaque chapitre est complet, avec ses mondes et son contrôle final, et commence par "path", avant "format".
- "path" : "<niveau>/<matière>/<nom>", le même niveau et la même matière pour tous les chapitres, un <nom> différent pour chacun (minuscules, chiffres et tirets, 60 caractères au plus). Exemple : [ { "path": "cm1/sciences/etats-de-l-eau", "format": 1, … }, { "path": "cm1/sciences/cycle-de-l-eau", "format": 1, … } ].
- Niveaux : ${LEVELS.join(", ")}. Matières : ${SUBJECTS.join(", ")}.

## Langue
- "lang" : "fr" pour toutes les matières ; "en" pour un chapitre d'anglais, "es" pour un chapitre d'espagnol (les boutons du jeu sont alors dans cette langue, avec une aide en français).
- Consignes, leçons et explications en français simple, pour un élève du niveau du cours. Dans un chapitre d'anglais ou d'espagnol, les mots et phrases à apprendre sont dans cette langue, avec leur traduction en français.

## "meta"
- "title" (80 caractères au plus), "description" (240 au plus), "icon" (un emoji). "color" facultative, au format "#RRGGBB".
- Texte simple dans "meta" : ni ** ni [[...]]. Aucune autre clé.

## Mise en forme des textes
- **mot** : en gras (toujours fermé). [[mot|explication]] : un mot expliqué dans une bulle (toujours complet).
- "\\n" : retour à la ligne ; une ligne qui commence par "- " : liste à puces.
- fraction(a/b) : une fraction écrite comme dans un cahier, le numérateur au-dessus du dénominateur. Toute fraction d'un texte (leçon, exemple, consigne, option, explication) s'écrit ainsi : "fraction(3/4) de la tarte", jamais "3/4". Numérateur et dénominateur courts, sans / ni parenthèses. Une date (14/07) ou une unité (km/h) reste écrite telle quelle.
- Jamais de [[...]] dans ce qui est comparé à la réponse de l'élève : "options", "answers", "tokens", "words", "distractors", "alternatives", "pairs".
- Pas de HTML.

## Les mondes ("worlds")
- Au moins un monde, du plus facile au plus difficile. Conseillé : 4 à 8 mondes, de 6 à 12 exercices chacun, une notion par monde.
- Un monde : "id" (un nombre, ou un texte en minuscules, chiffres et tirets ; unique dans le chapitre), "title", "icon" (un emoji), "color" ("#RRGGBB"), "lesson" (la carte leçon : "title", "points" : 2 à 4 phrases courtes, "examples" : 1 à 3 exemples), "exercises" (au moins un).
- Dès 2 mondes, le dernier est le contrôle final : de 10 à 20 exercices, tous de type "question", sans "hint". Chaque question se suffit à elle-même et ne demande que ce que les autres mondes ont fait pratiquer. Sa leçon donne seulement la consigne (« Avec ce que tu as appris, réponds correctement aux questions ci-dessous. »).

## Les exercices
Chaque exercice a "type", "prompt" (la consigne, une phrase) et "explanation" (affichée après la réponse : pourquoi, en 1 ou 2 phrases). "hint" (un indice) est facultatif, jamais dans le contrôle final. Les 7 types :

- "mcq", QCM : "options" (2 à 4, toutes différentes, aucune vide), "answer" = l'index de la bonne réponse (0 pour la première). Plusieurs bonnes réponses : "answer" devient une liste d'index, avec au moins une mauvaise option. Le jeu mélange les options : aucune ne dépend de sa place (« A et B »).
${one("mcq")}
- "sort", trier dans des boîtes : "categories" (au moins 2, chacune avec "id" unique et "label"), "items" (au moins 2, chacun avec "text" et "cat", l'id d'une catégorie).
${one("sort")}
- "match", relier des paires : "pairs" (au moins 2, 6 au plus conseillé), chacune avec "left" et "right" ; pas deux "left" ni deux "right" identiques.
${one("match")}
- "order", remettre dans l'ordre : "words" (au moins 2 étiquettes, dans le bon ordre), "distractors" facultatifs (étiquettes en trop), "alternatives" facultatives (autres ordres justes, avec les mêmes étiquettes), "translation" (la phrase reformulée ou traduite).
${one("order")}
- "fill", texte à trou : "sentence" avec un "___", "answers" (toutes les réponses acceptées ; les accents comptent).
${one("fill")}
  Pour faire écrire une fraction, ne demande jamais de taper « 73/100 » : le trou est dans la fraction, fraction(___/100), fraction(73/___) ou fraction(___/___) (l'élève remplit le numérateur, le dénominateur ou les deux), un seul trou par phrase. Chaque réponse s'écrit alors fraction(a/b), avec les nombres déjà écrits dans la phrase ; une fraction égale (fraction(146/200)) n'est acceptée que si tu l'ajoutes à "answers".
${JSON.stringify(FRACTION_FILL_EXAMPLE)}
  Plusieurs trous, pour un calcul en plusieurs étapes (mettre au même dénominateur, puis additionner) : 2 à 6 "___", seuls ou dans des fractions. "answers" a alors une entrée par "___", dans l'ordre de lecture : un texte, ou une liste des réponses acceptées pour ce trou (["5", "cinq"]). Un trou attend un nombre ou un mot, jamais fraction(…). Avec un seul trou, "answers" reste la liste des réponses acceptées.
${JSON.stringify(MULTI_FILL_EXAMPLE)}
- "spot", trouver l'erreur : "tokens" (les mots de la phrase, la ponctuation à part), "wrongIndex" (la place du mot faux, 0 pour le premier), "correction". Une seule erreur ; la phrase corrigée est juste.
${one("spot")}
- "question", réponse tapée : "answers" (de 1 à 15 réponses acceptées, toutes différentes, réponses courtes : un mot, un nombre, une date). Majuscules, espaces et ponctuation ne comptent pas, sauf la barre entre deux nombres (14/07/1789 n'est pas « 14 07 1789 ») : ajoute les autres écritures d'une date dans "answers".
${one("question")}
  Réponse fraction (le contrôle final peut en demander) : si toutes les réponses de "answers" sont fraction(a/b) seules, l'élève remplit deux cases, numérateur et dénominateur. Écris alors chaque réponse acceptée fraction(a/b), sans autre texte ni "multiline" ; une fraction égale n'est acceptée que si elle est dans "answers".
${JSON.stringify(FRACTION_QUESTION_EXAMPLE)}

## Les documents (facultatif)
Des textes à lire : "documents": [{ "id": "texte-1", "title": "…", "text": "…" }], chaque "id" unique. Un exercice affiche un document avec "docId": "texte-1".

## Exemple complet
${JSON.stringify(CREATE_EXAMPLE, null, 2)}

Voici mon cours :
`;

/** Modifier un chapitre téléchargé (fichier joint), avec les changements demandés à la fin. */
export const UPDATE_PROMPT = `Tu modifies un chapitre de révision de Révision Quest, un jeu éducatif. Je te joins son fichier JSON, et je te dis à la fin de ce message ce qu'il faut changer.

## Ta réponse
- Réponds seulement par le JSON complet du chapitre modifié, dans le même format que le fichier joint : aucune phrase avant ou après, aucun commentaire.
- Garde "path", "version" et "format" tels quels.
- Garde l'"id" de chaque monde, de chaque exercice et de chaque document qui existe déjà, même si tu changes son contenu : les étoiles et les erreurs des élèves y sont attachées.
- N'invente jamais d'id pour un élément qui existe, ne change jamais un id, ne le recopie jamais sur un autre élément.
- Un nouvel exercice n'a pas d'"id" : il est ajouté à l'import. Un nouveau monde ou un nouveau document prend un "id" qui n'existe pas encore dans le chapitre.
- Un nouveau monde se place avant le contrôle final, qui reste le dernier monde.

## Les règles du chapitre
- 7 types d'exercices : "mcq", "sort", "match", "order", "fill", "spot", "question", chacun avec "prompt" et "explanation".
- Dès 2 mondes, le dernier est le contrôle final : de 10 à 20 exercices "question", sans "hint".
- Texte simple dans "meta" (ni ** ni [[...]]) ; jamais de [[...]] dans "options", "answers", "tokens", "words", "distractors", "alternatives", "pairs".
- Une fraction s'écrit fraction(a/b) (numérateur et dénominateur courts, sans / ni parenthèses). Pour faire écrire une fraction : un "fill" avec le trou dans la fraction (fraction(___/100)) et des réponses écrites fraction(73/100), ou, dans le contrôle final, une "question" dont toutes les réponses sont fraction(a/b) seules (deux cases à remplir).
- Un "fill" peut avoir plusieurs trous (2 à 6, un calcul étape par étape) : "answers" a alors une entrée par "___", dans l'ordre (un texte, ou une liste de réponses acceptées pour ce trou), jamais fraction(…) dans une entrée.
- Reste fidèle au cours : pas de fait inventé, ni d'erreur.

Ce qu'il faut changer :
`;
