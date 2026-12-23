/* Pack « Informer, s'informer : la presse et la voix passive » — français 4e
   (path: 4e/francais/presse-et-voix-passive). Format : voir packs/README.md.
   Source : cahier de français de 4e, séquence II « Informer, s'informer, déformer » : fiche sur la
   structure d'un article de presse, article de quotidien annoté, revue de presse, fiche « Lecture de la
   photographie de presse », tableau de l'échelle des plans, analyse d'une photo de la Libération de Paris,
   questionnaire sur les algorithmes et la bulle filtrante, fiche « La voix passive » et tableau « être vu ». */
window.registerPack({
  "path": "4e/francais/presse-et-voix-passive",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Informer, s'informer : la presse et la voix passive",
    "description": "La structure d'un article (titraille, chapeau, 5W, chute), les médias, la photo de presse, l'échelle des plans et la voix passive.",
    "icon": "📰",
    "color": "#0F766E"
  },
  "documents": [
    {
      "id": "chapeau-alpiniste",
      "title": "Un chapeau d'article",
      "from": "",
      "text": "Le 15 mai, dans le massif du Mont-Blanc, une alpiniste de 40 ans a gravi l'Aiguille Verte pour se lancer un défi."
    },
    {
      "id": "chapeau-handball",
      "title": "Un chapeau d'article",
      "from": "",
      "text": "Mardi soir, au stade de Nantes, une équipe de collégiens a remporté la finale du tournoi de handball grâce à une défense solide."
    }
  ],
  "worlds": [
    {
      "id": "titraille",
      "title": "La titraille",
      "subtitle": "Titre, surtitre, sous-titre",
      "icon": "🗞️",
      "color": "#0F766E",
      "lesson": {
        "title": "Le haut de l'article",
        "points": [
          "La **titraille** regroupe :\n- le **surtitre**, au-dessus du titre (où ? quand ?)\n- le **titre**\n- le **sous-titre**, sous le titre (comment ? pourquoi ?)",
          "Le **titre** est court et attire l'attention. Il peut être :\n- **informatif** : il résume l'article de façon objective\n- **accrocheur** : il surprend ou amuse\n- **partisan** : il montre l'opinion de celui qui écrit",
          "La **rubrique** (Sport, Éducation, Culture…) range l'article dans une partie du journal."
        ],
        "examples": [
          "Titres :\n- informatif : « Tremblement de terre ce matin en Haïti »\n- accrocheur : « La fin du monde est-elle arrivée ? »\n- partisan : « Accident causé par un automobiliste très imprudent »"
        ]
      },
      "exercises": [
        {
          "id": "76c34753-a96b-48f3-a4c4-be62dbebef14",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "titre informatif",
              "right": "résume l'article de façon objective"
            },
            {
              "left": "titre accrocheur",
              "right": "surprend ou amuse le lecteur"
            },
            {
              "left": "titre partisan",
              "right": "montre l'opinion du journaliste"
            },
            {
              "left": "surtitre",
              "right": "au-dessus du titre"
            },
            {
              "left": "sous-titre",
              "right": "sous le titre"
            }
          ],
          "explanation": "Le titre peut être **informatif**, **accrocheur** ou **partisan** ; le surtitre et le sous-titre l'entourent."
        },
        {
          "id": "05022bd8-adb4-4185-a0f1-8709293b1644",
          "type": "mcq",
          "prompt": "Titre + surtitre + sous-titre, c'est…",
          "options": [
            "la chute",
            "le chapeau",
            "la légende",
            "la titraille"
          ],
          "answer": 3,
          "explanation": "Le titre, le surtitre et le sous-titre forment la **titraille**."
        },
        {
          "id": "2bb74001-60c3-4c22-95bc-897c0a68f548",
          "type": "sort",
          "prompt": "Range chaque titre.",
          "categories": [
            {
              "id": "info",
              "label": "📰 Informatif"
            },
            {
              "id": "accro",
              "label": "🎣 Accrocheur"
            },
            {
              "id": "parti",
              "label": "🗣️ Partisan"
            }
          ],
          "items": [
            {
              "text": "Une tempête frappe la Bretagne cette nuit",
              "cat": "info"
            },
            {
              "text": "Le collège ouvre une nouvelle cantine",
              "cat": "info"
            },
            {
              "text": "Les chats ont-ils pris le pouvoir sur Internet ?",
              "cat": "accro"
            },
            {
              "text": "Incroyable : il traverse la Manche en pyjama",
              "cat": "accro"
            },
            {
              "text": "Encore une décision absurde de la mairie",
              "cat": "parti"
            },
            {
              "text": "Un match honteux pour une équipe sans courage",
              "cat": "parti"
            }
          ],
          "explanation": "Un titre **informatif** donne les faits ; un titre **accrocheur** pose une question ou surprend ; un titre **partisan** juge (absurde, honteux)."
        },
        {
          "id": "2d2091c4-daff-459c-9bad-c7d80820ca80",
          "type": "mcq",
          "prompt": "À quelles questions répond souvent le surtitre ?",
          "options": [
            "Comment ? Pourquoi ?",
            "Qui ? Quoi ?",
            "Où ? Quand ?"
          ],
          "answer": 2,
          "explanation": "Le **surtitre**, au-dessus du titre, dit souvent **où** et **quand**."
        },
        {
          "id": "26c6cf2c-8510-4584-a58a-5167328c5220",
          "type": "mcq",
          "prompt": "À quelles questions répond souvent le sous-titre ?",
          "options": [
            "Où ? Quand ?",
            "Qui ? Quoi ?",
            "Comment ? Pourquoi ?"
          ],
          "answer": 2,
          "explanation": "Le **sous-titre**, sous le titre, explique **comment** et **pourquoi**."
        },
        {
          "id": "2a2ac44f-13b9-48b7-b7ee-008916426c0a",
          "type": "mcq",
          "prompt": "« ÉDUCATION », écrit en petit en haut d'un article, c'est…",
          "options": [
            "le chapeau",
            "le titre",
            "la chute",
            "la rubrique"
          ],
          "answer": 3,
          "explanation": "La **rubrique** dit dans quelle partie du journal se trouve l'article."
        },
        {
          "id": "88631181-a648-4db3-947e-8e3fea8edf0f",
          "type": "mcq",
          "prompt": "« Encore une décision absurde de la mairie » : quel mot montre l'opinion du journaliste ?",
          "options": [
            "décision",
            "mairie",
            "absurde"
          ],
          "answer": 2,
          "explanation": "**Absurde** est un jugement : c'est un titre **partisan**."
        },
        {
          "id": "b7e65061-32e3-408c-aba7-131afd3210dc",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La titraille, c'est le surtitre, le titre et le ___.",
          "answers": [
            "sous-titre"
          ],
          "explanation": "La titraille :\n- le **surtitre**\n- le **titre**\n- le **sous-titre**",
          "hint": "Il se trouve sous le titre."
        },
        {
          "id": "491acb16-d000-44d4-aef6-3006a8602a16",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "titre",
            "partisan",
            "résume",
            "l'article",
            "de",
            "façon",
            "objective",
            "."
          ],
          "wrongIndex": 2,
          "correction": "informatif",
          "explanation": "C'est le titre **informatif** qui est objectif ; le titre partisan donne une opinion."
        }
      ]
    },
    {
      "id": "chapeau-5w",
      "title": "Le chapeau et les 5W",
      "subtitle": "Qui ? Quoi ? Quand ? Où ? Pourquoi ?",
      "icon": "❓",
      "color": "#0369A1",
      "lesson": {
        "title": "Le chapeau",
        "points": [
          "Le **chapeau** (ou chapô) est un texte court, en gras, en haut de l'article. Il résume l'essentiel et accroche le lecteur : on dit qu'il **coiffe** l'article.",
          "Il répond aux **5W** :\n- **Who** : qui ?\n- **What** : quoi ?\n- **When** : quand ?\n- **Where** : où ?\n- **Why** : pourquoi ? (ou **How** : comment ?)"
        ],
        "examples": [
          "« Le 15 mai, dans le massif du Mont-Blanc, une alpiniste de 40 ans a gravi l'Aiguille Verte pour se lancer un défi. »\n- qui : une alpiniste de 40 ans\n- quoi : elle a gravi l'Aiguille Verte\n- quand : le 15 mai\n- où : dans le massif du Mont-Blanc\n- pourquoi : pour se lancer un défi"
        ]
      },
      "exercises": [
        {
          "id": "618ef752-27dc-4d05-863a-333a9c30211e",
          "type": "match",
          "prompt": "Relie chaque W à sa question.",
          "pairs": [
            {
              "left": "Who",
              "right": "Qui ?"
            },
            {
              "left": "What",
              "right": "Quoi ?"
            },
            {
              "left": "When",
              "right": "Quand ?"
            },
            {
              "left": "Where",
              "right": "Où ?"
            },
            {
              "left": "Why",
              "right": "Pourquoi ?"
            }
          ],
          "explanation": "Les **5W** viennent de l'anglais :\n- who\n- what\n- when\n- where\n- why"
        },
        {
          "id": "da8fd1cb-7527-4f05-98d1-a4771aa24cdc",
          "type": "mcq",
          "prompt": "Où trouve-t-on le chapeau ?",
          "options": [
            "À la fin de l'article",
            "Sous la photo",
            "Au milieu de l'article, entre deux paragraphes",
            "En haut de l'article, en gras"
          ],
          "answer": 3,
          "explanation": "Le chapeau est **en haut**, en **gras** : il « coiffe » l'article."
        },
        {
          "id": "f8747458-d1df-4e65-a8c1-b8b4d24bbcaa",
          "type": "mcq",
          "prompt": "À quoi sert le chapeau ?",
          "options": [
            "À donner l'opinion du journaliste",
            "À expliquer la photo",
            "À conclure l'article",
            "À résumer l'essentiel et accrocher le lecteur"
          ],
          "answer": 3,
          "explanation": "Le chapeau **résume** l'information et donne envie de lire la suite."
        },
        {
          "id": "12138332-3667-4841-887c-0b72bbb30fb1",
          "type": "match",
          "prompt": "Relie chaque morceau du chapeau à sa question.",
          "pairs": [
            {
              "left": "une alpiniste de 40 ans",
              "right": "Qui ?"
            },
            {
              "left": "a gravi l'Aiguille Verte",
              "right": "Quoi ?"
            },
            {
              "left": "le 15 mai",
              "right": "Quand ?"
            },
            {
              "left": "dans le massif du Mont-Blanc",
              "right": "Où ?"
            },
            {
              "left": "pour se lancer un défi",
              "right": "Pourquoi ?"
            }
          ],
          "explanation": "Un bon chapeau répond aux **5W** en une ou deux phrases."
        },
        {
          "id": "0c8137c2-1cfd-4347-87a4-405c9e89794e",
          "type": "mcq",
          "prompt": "Quel groupe répond à « Quand ? » ?",
          "options": [
            "une équipe de collégiens",
            "au stade de Nantes",
            "Mardi soir",
            "grâce à une défense solide"
          ],
          "answer": 2,
          "explanation": "**Mardi soir** dit quand l'événement a eu lieu.",
          "docId": "chapeau-handball"
        },
        {
          "id": "57ff11e9-3023-4a97-9c95-ecc6309157b3",
          "type": "mcq",
          "prompt": "Quel groupe répond à « Comment ? » ?",
          "options": [
            "Mardi soir",
            "la finale du tournoi",
            "grâce à une défense solide",
            "au stade de Nantes"
          ],
          "answer": 2,
          "explanation": "**Grâce à une défense solide** explique comment l'équipe a gagné.",
          "docId": "chapeau-handball"
        },
        {
          "id": "fb3b8622-a3eb-4376-803f-c21f33e374f3",
          "type": "mcq",
          "prompt": "Quel groupe répond à « Où ? » ?",
          "options": [
            "au stade de Nantes",
            "une équipe de collégiens",
            "Mardi soir",
            "grâce à une défense solide"
          ],
          "answer": 0,
          "explanation": "**Au stade de Nantes** dit où l'événement a eu lieu.",
          "docId": "chapeau-handball"
        },
        {
          "id": "d92e524e-9c9b-404d-a0b7-c50bbc6c3b40",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Le chapeau répond aux ___ : qui, quoi, quand, où, pourquoi.",
          "answers": [
            "5W",
            "5 W",
            "cinq W"
          ],
          "explanation": "Les **5W** :\n- who : qui ?\n- what : quoi ?\n- when : quand ?\n- where : où ?\n- why : pourquoi ?"
        },
        {
          "id": "fb3ae2b9-c538-4c22-95d9-86fc2211f704",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "chapeau",
            "est",
            "un",
            "texte",
            "court",
            ",",
            "en",
            "gras",
            ",",
            "qui",
            "conclut",
            "l'",
            "article",
            "."
          ],
          "wrongIndex": 11,
          "correction": "résume",
          "explanation": "Le chapeau **résume** l'article ; c'est la chute qui le conclut."
        }
      ]
    },
    {
      "id": "corps",
      "title": "Le corps de l'article",
      "subtitle": "Accroche, intertitres, chute",
      "icon": "📝",
      "color": "#7C3AED",
      "lesson": {
        "title": "Le corps de l'article",
        "points": [
          "Le **corps** de l'article contient :\n- une **accroche** : 1 ou 2 phrases pour retenir le lecteur\n- des **intertitres** : quelques mots en gras qui découpent un long article\n- une **chute** : une conclusion courte qui élargit ou ouvre sur un autre sujet",
          "La **pyramide inversée** : l'article commence par les informations les plus importantes et finit par les moins importantes.",
          "Une **photo** ne fait pas qu'illustrer : elle complète l'article (elle informe, explique, émeut). Elle a toujours une **légende**.",
          "L'**angle** est la façon de traiter le sujet. Quelques formes d'article :\n- la brève\n- le reportage\n- l'interview\n- l'éditorial"
        ]
      },
      "exercises": [
        {
          "id": "e0a181c4-2ba1-4d50-aa87-4fee3426ffcf",
          "type": "match",
          "prompt": "Relie chaque partie à son rôle.",
          "pairs": [
            {
              "left": "accroche",
              "right": "retient l'attention au début"
            },
            {
              "left": "intertitre",
              "right": "découpe un long article"
            },
            {
              "left": "chute",
              "right": "termine l'article en l'ouvrant"
            },
            {
              "left": "légende",
              "right": "accompagne la photo"
            }
          ],
          "explanation": "Accroche au début, intertitres au milieu, **chute** à la fin ; la **légende** va avec la photo."
        },
        {
          "id": "f1803993-e134-4713-aeff-b42e052e2583",
          "type": "order",
          "prompt": "Remets les parties de l'article dans l'ordre, du haut vers le bas.",
          "words": [
            "titre",
            "chapeau",
            "accroche",
            "intertitre",
            "chute"
          ],
          "translation": "titre → chapeau → accroche → intertitre → chute",
          "explanation": "Du haut vers le bas :\n- le **titre**\n- le **chapeau**\n- l'**accroche**\n- les **intertitres**\n- la **chute**"
        },
        {
          "id": "b45006c6-1238-4d8f-8f86-3ef0b0f9c098",
          "type": "mcq",
          "prompt": "Avec la pyramide inversée, par quoi commence l'article ?",
          "options": [
            "La conclusion",
            "L'opinion du journaliste",
            "Les informations les plus importantes",
            "Les détails"
          ],
          "answer": 2,
          "explanation": "**Pyramide inversée** : l'essentiel d'abord, les détails ensuite."
        },
        {
          "id": "d8e55835-864e-4bed-a16d-e613168cb93b",
          "type": "sort",
          "prompt": "Début ou fin de l'article ?",
          "categories": [
            {
              "id": "debut",
              "label": "⬆️ Début"
            },
            {
              "id": "fin",
              "label": "⬇️ Fin"
            }
          ],
          "items": [
            {
              "text": "le chapeau",
              "cat": "debut"
            },
            {
              "text": "l'accroche",
              "cat": "debut"
            },
            {
              "text": "l'essentiel de l'information",
              "cat": "debut"
            },
            {
              "text": "la chute",
              "cat": "fin"
            },
            {
              "text": "les détails moins importants",
              "cat": "fin"
            },
            {
              "text": "l'ouverture vers un autre sujet",
              "cat": "fin"
            }
          ],
          "explanation": "L'essentiel est au **début** (pyramide inversée) ; la **chute** ouvre vers un autre sujet à la fin."
        },
        {
          "id": "17819f2e-a5fc-47e2-969c-ff0e86d819b3",
          "type": "mcq",
          "prompt": "Une photo de presse est toujours accompagnée…",
          "options": [
            "d'une chute",
            "d'un titre partisan",
            "d'un intertitre",
            "d'une légende"
          ],
          "answer": 3,
          "explanation": "Une photo de presse a **toujours** une **légende**."
        },
        {
          "id": "7ca9af7b-8d9f-4832-a669-16c5f4bac44e",
          "type": "mcq",
          "prompt": "Qu'est-ce que l'angle d'un article ?",
          "options": [
            "La longueur de l'article",
            "L'inclinaison de la photo",
            "L'endroit où l'article est placé",
            "La façon de traiter le sujet"
          ],
          "answer": 3,
          "explanation": "Un même sujet peut être traité sous des **angles** différents."
        },
        {
          "id": "9aea045f-5409-4584-a2e1-712004dc86b4",
          "type": "mcq",
          "prompt": "Lesquelles sont des formes d'article ?",
          "options": [
            "le chapeau",
            "l'interview",
            "la brève",
            "l'éditorial",
            "la légende"
          ],
          "answer": [
            2,
            1,
            3
          ],
          "explanation": "Brève, interview, éditorial, reportage sont des **formes d'article** ; le chapeau et la légende sont des parties."
        },
        {
          "id": "321402c0-2151-4180-88ce-4093689cff84",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La ___ est une conclusion courte qui termine l'article.",
          "answers": [
            "chute"
          ],
          "explanation": "La **chute** termine l'article et peut ouvrir sur un autre sujet."
        },
        {
          "id": "0efc56cb-e532-4ce2-a81b-e725482bc036",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "intertitres",
            "sont",
            "des",
            "mots",
            "en",
            "gras",
            "qui",
            "concluent",
            "l'",
            "article",
            "."
          ],
          "wrongIndex": 8,
          "correction": "découpent",
          "explanation": "Les **intertitres** découpent l'article en paragraphes ; la chute le conclut."
        }
      ]
    },
    {
      "id": "s-informer",
      "title": "S'informer",
      "subtitle": "Médias, algorithmes, infox",
      "icon": "📡",
      "color": "#B45309",
      "lesson": {
        "title": "S'informer sans se faire déformer",
        "points": [
          "On s'informe par plusieurs **médias** :\n- la radio\n- la télévision\n- la presse écrite (journaux, magazines)\n- les sites et applis\n- les réseaux sociaux",
          "Un journal paraît :\n- chaque jour : un **quotidien**\n- chaque semaine : un **hebdomadaire**\n- chaque mois : un **mensuel**\nIl est **national** (toute la France) ou **régional** (une région).",
          "Les **algorithmes** des réseaux sociaux proposent des contenus proches de ce qu'on a déjà regardé : on s'enferme dans une **bulle filtrante** et on ne voit plus d'autres avis.",
          "Sur Internet, personne ne vérifie tout : une **infox** (fausse information) circule vite. Pour vérifier :\n- chercher la source\n- regarder la date\n- comparer avec d'autres médias"
        ],
        "examples": [
          "Libération est un quotidien national ; Ouest-France est un quotidien régional."
        ]
      },
      "exercises": [
        {
          "id": "8a487c18-c72b-4eaf-9d07-825db8163dc2",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "quotidien",
              "right": "paraît chaque jour"
            },
            {
              "left": "hebdomadaire",
              "right": "paraît chaque semaine"
            },
            {
              "left": "mensuel",
              "right": "paraît chaque mois"
            },
            {
              "left": "national",
              "right": "diffusé dans toute la France"
            },
            {
              "left": "régional",
              "right": "diffusé dans une région"
            }
          ],
          "explanation": "**Quotidien**, **hebdomadaire**, **mensuel** : le rythme. **National**, **régional** : la zone de diffusion."
        },
        {
          "id": "2a78e36a-6b75-4f95-8651-11871a11a190",
          "type": "sort",
          "prompt": "Journal national ou régional ?",
          "categories": [
            {
              "id": "nat",
              "label": "🇫🇷 National"
            },
            {
              "id": "reg",
              "label": "📍 Régional"
            }
          ],
          "items": [
            {
              "text": "Le Monde",
              "cat": "nat"
            },
            {
              "text": "Libération",
              "cat": "nat"
            },
            {
              "text": "Le Figaro",
              "cat": "nat"
            },
            {
              "text": "Ouest-France",
              "cat": "reg"
            },
            {
              "text": "La Voix du Nord",
              "cat": "reg"
            },
            {
              "text": "Le Progrès",
              "cat": "reg"
            }
          ],
          "explanation": "Un journal **régional** parle surtout d'une région (Ouest, Nord, Lyon) ; un journal **national**, de toute la France."
        },
        {
          "id": "9af1cbe1-bc25-40cb-936e-6a3eb147238a",
          "type": "mcq",
          "prompt": "Ouest-France est un quotidien…",
          "options": [
            "national",
            "régional",
            "hebdomadaire"
          ],
          "answer": 1,
          "explanation": "Ouest-France paraît chaque jour dans l'Ouest de la France : c'est un quotidien **régional**."
        },
        {
          "id": "03b64230-1922-45ef-b12e-01d63efa953d",
          "type": "mcq",
          "prompt": "Qu'est-ce qu'une bulle filtrante ?",
          "options": [
            "Une appli de messagerie",
            "Un filtre qui bloque les fausses informations",
            "On ne voit plus que des contenus proches de ce qu'on aime déjà",
            "Un journal pour enfants"
          ],
          "answer": 2,
          "explanation": "Les algorithmes nous enferment dans une **bulle filtrante** : on ne voit plus d'autres avis."
        },
        {
          "id": "8bf07840-2b4c-4439-9f82-f213c7acc30e",
          "type": "mcq",
          "prompt": "Qui choisit les vidéos proposées sur un réseau social ?",
          "options": [
            "Un journaliste qui vérifie chaque vidéo",
            "Un algorithme",
            "Le gouvernement",
            "Le professeur"
          ],
          "answer": 1,
          "explanation": "Un **algorithme** (un programme) propose des vidéos proches de celles qu'on a regardées."
        },
        {
          "id": "a3c2df33-b2f7-4895-8a6c-b70453e154f7",
          "type": "mcq",
          "prompt": "Une infox, c'est…",
          "options": [
            "une information du jour",
            "une brève",
            "un intertitre",
            "une fausse information présentée comme vraie"
          ],
          "answer": 3,
          "explanation": "**Infox** = information + intox : une fausse information."
        },
        {
          "id": "0dd833b5-c7d8-4a57-b2be-f41e492750c2",
          "type": "mcq",
          "prompt": "Pour vérifier une information, que fais-tu ?",
          "options": [
            "regarder la date",
            "compter les « j'aime »",
            "la partager tout de suite",
            "chercher la source",
            "comparer avec d'autres médias"
          ],
          "answer": [
            3,
            0,
            4
          ],
          "explanation": "Source, date, comparaison : les trois réflexes pour **vérifier**. Le nombre de « j'aime » ne prouve rien."
        },
        {
          "id": "075b7dd5-13cb-4f9c-aece-a11d8df569af",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un journal qui paraît chaque semaine est un ___.",
          "answers": [
            "hebdomadaire"
          ],
          "explanation": "**Hebdomadaire** : chaque semaine."
        },
        {
          "id": "dea0558d-ad3d-4c59-87d5-423fb07a7e02",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "journal",
            "quotidien",
            "paraît",
            "une",
            "fois",
            "par",
            "semaine",
            "."
          ],
          "wrongIndex": 7,
          "correction": "jour",
          "explanation": "Un **quotidien** paraît chaque **jour**."
        }
      ]
    },
    {
      "id": "photo",
      "title": "Lire une photo de presse",
      "subtitle": "Champ, angle, lignes, lumière",
      "icon": "📷",
      "color": "#BE123C",
      "lesson": {
        "title": "Lire une photo de presse",
        "points": [
          "Le **champ** est ce qu'on voit sur la photo. Le **hors-champ** est ce qui est en dehors mais qu'on devine (un regard tourné vers l'extérieur). Le **cadrage** change le message : un **recadrage** peut le déformer.",
          "Le **premier plan** (devant) attire l'œil ; l'**arrière-plan** (au fond) montre l'environnement.",
          "L'**angle de vue** :\n- **plongée** (vu d'en haut) : le sujet paraît écrasé\n- **contre-plongée** (vu d'en bas) : le sujet paraît grand, puissant ou menaçant\n- **à hauteur** : effet de proximité et de réalisme",
          "Les **lignes de force** guident l'œil :\n- verticales : la vie\n- horizontales : le calme\n- obliques : le mouvement, le drame\n- courbes : la douceur\nLe **contre-jour** fait des silhouettes ; le **noir et blanc** donne un effet esthétique ou expressif."
        ],
        "examples": [
          "Pour analyser une photo :\n1. l'auteur, la date, le lieu\n2. une description rapide\n3. les termes techniques (plans, angle, lignes, lumière)\n4. une phrase de conclusion"
        ],
        "figures": [
          {
            "w": 16,
            "h": 9,
            "points": {
              "p0": [
                0.2,
                8.4,
                "hidden"
              ],
              "p1": [
                7.6,
                8.4,
                "hidden"
              ],
              "p2": [
                0.3,
                3.05,
                "hidden"
              ],
              "p3": [
                2.2,
                3.05,
                "hidden"
              ],
              "p4": [
                2.2,
                8.4,
                "hidden"
              ],
              "p5": [
                0.3,
                8.4,
                "hidden"
              ],
              "p6": [
                1.3,
                2.5,
                "hidden"
              ],
              "p7": [
                1.75,
                2.5,
                "hidden"
              ],
              "p8": [
                5.4,
                3.5,
                "hidden"
              ],
              "p9": [
                1.75,
                2.5,
                "hidden"
              ],
              "p10": [
                5.4,
                8.4,
                "hidden"
              ],
              "p11": [
                5.79,
                3.96,
                "hidden"
              ],
              "p12": [
                5.72,
                4.2,
                "hidden"
              ],
              "p13": [
                5.52,
                4.35,
                "hidden"
              ],
              "p14": [
                5.28,
                4.35,
                "hidden"
              ],
              "p15": [
                5.08,
                4.2,
                "hidden"
              ],
              "p16": [
                5.01,
                3.96,
                "hidden"
              ],
              "p17": [
                5.08,
                3.72,
                "hidden"
              ],
              "p18": [
                5.28,
                3.6,
                "hidden"
              ],
              "p19": [
                5.52,
                3.6,
                "hidden"
              ],
              "p20": [
                5.72,
                3.72,
                "hidden"
              ],
              "p21": [
                4.78,
                4.56,
                "hidden"
              ],
              "p22": [
                4.97,
                4.61,
                "hidden"
              ],
              "p23": [
                4.68,
                6,
                "hidden"
              ],
              "p24": [
                4.49,
                5.95,
                "hidden"
              ],
              "p25": [
                6.02,
                4.56,
                "hidden"
              ],
              "p26": [
                5.83,
                4.61,
                "hidden"
              ],
              "p27": [
                6.12,
                6,
                "hidden"
              ],
              "p28": [
                6.31,
                5.95,
                "hidden"
              ],
              "p29": [
                4.78,
                4.51,
                "hidden"
              ],
              "p30": [
                6.02,
                4.51,
                "hidden"
              ],
              "p31": [
                5.93,
                6.14,
                "hidden"
              ],
              "p32": [
                4.87,
                6.14,
                "hidden"
              ],
              "p33": [
                4.87,
                6.1,
                "hidden"
              ],
              "p34": [
                5.93,
                6.1,
                "hidden"
              ],
              "p35": [
                5.88,
                8.26,
                "hidden"
              ],
              "p36": [
                5.5,
                8.26,
                "hidden"
              ],
              "p37": [
                5.4,
                6.48,
                "hidden"
              ],
              "p38": [
                5.3,
                8.26,
                "hidden"
              ],
              "p39": [
                4.92,
                8.26,
                "hidden"
              ],
              "p40": [
                5.74,
                4.06,
                "hidden"
              ],
              "p41": [
                5.67,
                4.27,
                "hidden"
              ],
              "p42": [
                5.5,
                4.4,
                "hidden"
              ],
              "p43": [
                5.3,
                4.4,
                "hidden"
              ],
              "p44": [
                5.13,
                4.27,
                "hidden"
              ],
              "p45": [
                5.06,
                4.06,
                "hidden"
              ],
              "p46": [
                5.13,
                3.84,
                "hidden"
              ],
              "p47": [
                5.3,
                3.71,
                "hidden"
              ],
              "p48": [
                5.5,
                3.71,
                "hidden"
              ],
              "p49": [
                5.67,
                3.84,
                "hidden"
              ],
              "p50": [
                8.3,
                4.6,
                "hidden"
              ],
              "p51": [
                9.3,
                4.6,
                "hidden"
              ],
              "p52": [
                9.6,
                0.6,
                "hidden"
              ],
              "p53": [
                15.6,
                0.6,
                "hidden"
              ],
              "p54": [
                15.6,
                8.4,
                "hidden"
              ],
              "p55": [
                9.6,
                8.4,
                "hidden"
              ],
              "p56": [
                13.48,
                2.56,
                "hidden"
              ],
              "p57": [
                13.29,
                3.07,
                "hidden"
              ],
              "p58": [
                12.86,
                3.34,
                "hidden"
              ],
              "p59": [
                12.34,
                3.34,
                "hidden"
              ],
              "p60": [
                11.91,
                3.07,
                "hidden"
              ],
              "p61": [
                11.72,
                2.56,
                "hidden"
              ],
              "p62": [
                11.86,
                1.88,
                "hidden"
              ],
              "p63": [
                12.31,
                1.15,
                "hidden"
              ],
              "p64": [
                12.89,
                1.15,
                "hidden"
              ],
              "p65": [
                13.34,
                1.88,
                "hidden"
              ],
              "p66": [
                11.34,
                3.7,
                "hidden"
              ],
              "p67": [
                11.73,
                3.78,
                "hidden"
              ],
              "p68": [
                11.52,
                5.57,
                "hidden"
              ],
              "p69": [
                11.21,
                5.52,
                "hidden"
              ],
              "p70": [
                13.86,
                3.7,
                "hidden"
              ],
              "p71": [
                13.47,
                3.78,
                "hidden"
              ],
              "p72": [
                13.68,
                5.57,
                "hidden"
              ],
              "p73": [
                13.99,
                5.52,
                "hidden"
              ],
              "p74": [
                11.32,
                3.62,
                "hidden"
              ],
              "p75": [
                13.88,
                3.62,
                "hidden"
              ],
              "p76": [
                13.37,
                5.73,
                "hidden"
              ],
              "p77": [
                11.83,
                5.73,
                "hidden"
              ],
              "p78": [
                11.83,
                5.68,
                "hidden"
              ],
              "p79": [
                13.37,
                5.68,
                "hidden"
              ],
              "p80": [
                12.93,
                7.73,
                "hidden"
              ],
              "p81": [
                12.67,
                7.73,
                "hidden"
              ],
              "p82": [
                12.6,
                6.08,
                "hidden"
              ],
              "p83": [
                12.53,
                7.73,
                "hidden"
              ],
              "p84": [
                12.27,
                7.73,
                "hidden"
              ],
              "p85": [
                13.34,
                2.78,
                "hidden"
              ],
              "p86": [
                13.18,
                3.2,
                "hidden"
              ],
              "p87": [
                12.82,
                3.43,
                "hidden"
              ],
              "p88": [
                12.38,
                3.43,
                "hidden"
              ],
              "p89": [
                12.02,
                3.2,
                "hidden"
              ],
              "p90": [
                11.86,
                2.78,
                "hidden"
              ],
              "p91": [
                11.98,
                2.27,
                "hidden"
              ],
              "p92": [
                12.36,
                1.86,
                "hidden"
              ],
              "p93": [
                12.84,
                1.86,
                "hidden"
              ],
              "p94": [
                13.22,
                2.27,
                "hidden"
              ],
              "p95": [
                12.42,
                2.73,
                "hidden"
              ],
              "p96": [
                12.35,
                2.82,
                "hidden"
              ],
              "p97": [
                12.25,
                2.78,
                "hidden"
              ],
              "p98": [
                12.24,
                2.67,
                "hidden"
              ],
              "p99": [
                12.35,
                2.64,
                "hidden"
              ],
              "p100": [
                12.97,
                2.73,
                "hidden"
              ],
              "p101": [
                12.9,
                2.82,
                "hidden"
              ],
              "p102": [
                12.8,
                2.78,
                "hidden"
              ],
              "p103": [
                12.8,
                2.67,
                "hidden"
              ],
              "p104": [
                12.91,
                2.64,
                "hidden"
              ],
              "p105": [
                12.24,
                7.73,
                "hidden"
              ],
              "p106": [
                12.57,
                7.73,
                "hidden"
              ],
              "p107": [
                12.57,
                7.85,
                "hidden"
              ],
              "p108": [
                12.21,
                7.85,
                "hidden"
              ],
              "p109": [
                12.96,
                7.73,
                "hidden"
              ],
              "p110": [
                12.63,
                7.73,
                "hidden"
              ],
              "p111": [
                12.63,
                7.85,
                "hidden"
              ],
              "p112": [
                12.99,
                7.85,
                "hidden"
              ],
              "p113": [
                9.6,
                0.6,
                "hidden"
              ],
              "p114": [
                15.6,
                0.6,
                "hidden"
              ],
              "p115": [
                15.6,
                0.6,
                "hidden"
              ],
              "p116": [
                15.6,
                8.4,
                "hidden"
              ],
              "p117": [
                15.6,
                8.4,
                "hidden"
              ],
              "p118": [
                9.6,
                8.4,
                "hidden"
              ],
              "p119": [
                9.6,
                8.4,
                "hidden"
              ],
              "p120": [
                9.6,
                0.6,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "p0",
                  "p1"
                ]
              },
              {
                "area": [
                  "p2",
                  "p3",
                  "p4",
                  "p5"
                ],
                "fill": "grey"
              },
              {
                "note": [
                  "p6"
                ],
                "label": "📷"
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ],
                "dashed": true
              },
              {
                "area": [
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p25",
                  "p26",
                  "p27",
                  "p28"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p29",
                  "p30",
                  "p31",
                  "p32"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p33",
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45",
                  "p46",
                  "p47",
                  "p48",
                  "p49"
                ],
                "fill": "sand"
              },
              {
                "arrow": [
                  "p50",
                  "p51"
                ],
                "hl": true
              },
              {
                "area": [
                  "p52",
                  "p53",
                  "p54",
                  "p55"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "p56",
                  "p57",
                  "p58",
                  "p59",
                  "p60",
                  "p61",
                  "p62",
                  "p63",
                  "p64",
                  "p65"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p66",
                  "p67",
                  "p68",
                  "p69"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p70",
                  "p71",
                  "p72",
                  "p73"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p74",
                  "p75",
                  "p76",
                  "p77"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p78",
                  "p79",
                  "p80",
                  "p81",
                  "p82",
                  "p83",
                  "p84"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p85",
                  "p86",
                  "p87",
                  "p88",
                  "p89",
                  "p90",
                  "p91",
                  "p92",
                  "p93",
                  "p94"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p95",
                  "p96",
                  "p97",
                  "p98",
                  "p99"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p100",
                  "p101",
                  "p102",
                  "p103",
                  "p104"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p105",
                  "p106",
                  "p107",
                  "p108"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p109",
                  "p110",
                  "p111",
                  "p112"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p113",
                  "p114"
                ]
              },
              {
                "segment": [
                  "p115",
                  "p116"
                ]
              },
              {
                "segment": [
                  "p117",
                  "p118"
                ]
              },
              {
                "segment": [
                  "p119",
                  "p120"
                ]
              }
            ],
            "alt": "Le photographe, en haut d'un mur, vise une personne vers le bas. Sur la photo, la tête paraît grosse, les pieds tout petits : la personne semble écrasée.",
            "caption": "Plongée : vu d'en haut, le sujet paraît écrasé"
          },
          {
            "w": 16,
            "h": 9,
            "points": {
              "p0": [
                0.2,
                8.4,
                "hidden"
              ],
              "p1": [
                7.6,
                8.4,
                "hidden"
              ],
              "p2": [
                1.3,
                4.4,
                "hidden"
              ],
              "p3": [
                0.7,
                8.4,
                "hidden"
              ],
              "p4": [
                1.3,
                4.4,
                "hidden"
              ],
              "p5": [
                1.3,
                8.4,
                "hidden"
              ],
              "p6": [
                1.3,
                4.4,
                "hidden"
              ],
              "p7": [
                1.9,
                8.4,
                "hidden"
              ],
              "p8": [
                1.3,
                4.05,
                "hidden"
              ],
              "p9": [
                1.75,
                4.05,
                "hidden"
              ],
              "p10": [
                5.4,
                3.5,
                "hidden"
              ],
              "p11": [
                1.75,
                4.05,
                "hidden"
              ],
              "p12": [
                5.4,
                8.4,
                "hidden"
              ],
              "p13": [
                5.79,
                3.96,
                "hidden"
              ],
              "p14": [
                5.72,
                4.2,
                "hidden"
              ],
              "p15": [
                5.52,
                4.35,
                "hidden"
              ],
              "p16": [
                5.28,
                4.35,
                "hidden"
              ],
              "p17": [
                5.08,
                4.2,
                "hidden"
              ],
              "p18": [
                5.01,
                3.96,
                "hidden"
              ],
              "p19": [
                5.08,
                3.72,
                "hidden"
              ],
              "p20": [
                5.28,
                3.6,
                "hidden"
              ],
              "p21": [
                5.52,
                3.6,
                "hidden"
              ],
              "p22": [
                5.72,
                3.72,
                "hidden"
              ],
              "p23": [
                4.78,
                4.56,
                "hidden"
              ],
              "p24": [
                4.97,
                4.61,
                "hidden"
              ],
              "p25": [
                4.68,
                6,
                "hidden"
              ],
              "p26": [
                4.49,
                5.95,
                "hidden"
              ],
              "p27": [
                6.02,
                4.56,
                "hidden"
              ],
              "p28": [
                5.83,
                4.61,
                "hidden"
              ],
              "p29": [
                6.12,
                6,
                "hidden"
              ],
              "p30": [
                6.31,
                5.95,
                "hidden"
              ],
              "p31": [
                4.78,
                4.51,
                "hidden"
              ],
              "p32": [
                6.02,
                4.51,
                "hidden"
              ],
              "p33": [
                5.93,
                6.14,
                "hidden"
              ],
              "p34": [
                4.87,
                6.14,
                "hidden"
              ],
              "p35": [
                4.87,
                6.1,
                "hidden"
              ],
              "p36": [
                5.93,
                6.1,
                "hidden"
              ],
              "p37": [
                5.88,
                8.26,
                "hidden"
              ],
              "p38": [
                5.5,
                8.26,
                "hidden"
              ],
              "p39": [
                5.4,
                6.48,
                "hidden"
              ],
              "p40": [
                5.3,
                8.26,
                "hidden"
              ],
              "p41": [
                4.92,
                8.26,
                "hidden"
              ],
              "p42": [
                5.74,
                4.06,
                "hidden"
              ],
              "p43": [
                5.67,
                4.27,
                "hidden"
              ],
              "p44": [
                5.5,
                4.4,
                "hidden"
              ],
              "p45": [
                5.3,
                4.4,
                "hidden"
              ],
              "p46": [
                5.13,
                4.27,
                "hidden"
              ],
              "p47": [
                5.06,
                4.06,
                "hidden"
              ],
              "p48": [
                5.13,
                3.84,
                "hidden"
              ],
              "p49": [
                5.3,
                3.71,
                "hidden"
              ],
              "p50": [
                5.5,
                3.71,
                "hidden"
              ],
              "p51": [
                5.67,
                3.84,
                "hidden"
              ],
              "p52": [
                8.3,
                4.6,
                "hidden"
              ],
              "p53": [
                9.3,
                4.6,
                "hidden"
              ],
              "p54": [
                9.6,
                0.6,
                "hidden"
              ],
              "p55": [
                15.6,
                0.6,
                "hidden"
              ],
              "p56": [
                15.6,
                6.22,
                "hidden"
              ],
              "p57": [
                9.6,
                6.22,
                "hidden"
              ],
              "p58": [
                9.6,
                6.22,
                "hidden"
              ],
              "p59": [
                15.6,
                6.22,
                "hidden"
              ],
              "p60": [
                15.6,
                8.4,
                "hidden"
              ],
              "p61": [
                9.6,
                8.4,
                "hidden"
              ],
              "p62": [
                13.15,
                1.65,
                "hidden"
              ],
              "p63": [
                13.05,
                1.98,
                "hidden"
              ],
              "p64": [
                12.77,
                2.19,
                "hidden"
              ],
              "p65": [
                12.43,
                2.19,
                "hidden"
              ],
              "p66": [
                12.15,
                1.98,
                "hidden"
              ],
              "p67": [
                12.05,
                1.65,
                "hidden"
              ],
              "p68": [
                12.15,
                1.31,
                "hidden"
              ],
              "p69": [
                12.43,
                1.15,
                "hidden"
              ],
              "p70": [
                12.77,
                1.15,
                "hidden"
              ],
              "p71": [
                13.05,
                1.31,
                "hidden"
              ],
              "p72": [
                11.73,
                2.49,
                "hidden"
              ],
              "p73": [
                12,
                2.55,
                "hidden"
              ],
              "p74": [
                11.59,
                4.5,
                "hidden"
              ],
              "p75": [
                11.33,
                4.43,
                "hidden"
              ],
              "p76": [
                13.47,
                2.49,
                "hidden"
              ],
              "p77": [
                13.2,
                2.55,
                "hidden"
              ],
              "p78": [
                13.61,
                4.5,
                "hidden"
              ],
              "p79": [
                13.87,
                4.43,
                "hidden"
              ],
              "p80": [
                11.73,
                2.42,
                "hidden"
              ],
              "p81": [
                13.47,
                2.42,
                "hidden"
              ],
              "p82": [
                13.34,
                4.7,
                "hidden"
              ],
              "p83": [
                11.86,
                4.7,
                "hidden"
              ],
              "p84": [
                11.86,
                4.63,
                "hidden"
              ],
              "p85": [
                13.34,
                4.63,
                "hidden"
              ],
              "p86": [
                13.27,
                7.65,
                "hidden"
              ],
              "p87": [
                12.73,
                7.65,
                "hidden"
              ],
              "p88": [
                12.6,
                5.17,
                "hidden"
              ],
              "p89": [
                12.47,
                7.65,
                "hidden"
              ],
              "p90": [
                11.93,
                7.65,
                "hidden"
              ],
              "p91": [
                13.07,
                1.78,
                "hidden"
              ],
              "p92": [
                12.98,
                2.08,
                "hidden"
              ],
              "p93": [
                12.75,
                2.26,
                "hidden"
              ],
              "p94": [
                12.45,
                2.26,
                "hidden"
              ],
              "p95": [
                12.22,
                2.08,
                "hidden"
              ],
              "p96": [
                12.13,
                1.78,
                "hidden"
              ],
              "p97": [
                12.22,
                1.49,
                "hidden"
              ],
              "p98": [
                12.45,
                1.3,
                "hidden"
              ],
              "p99": [
                12.75,
                1.3,
                "hidden"
              ],
              "p100": [
                12.98,
                1.49,
                "hidden"
              ],
              "p101": [
                12.49,
                1.75,
                "hidden"
              ],
              "p102": [
                12.44,
                1.81,
                "hidden"
              ],
              "p103": [
                12.38,
                1.79,
                "hidden"
              ],
              "p104": [
                12.38,
                1.71,
                "hidden"
              ],
              "p105": [
                12.44,
                1.69,
                "hidden"
              ],
              "p106": [
                12.83,
                1.75,
                "hidden"
              ],
              "p107": [
                12.79,
                1.81,
                "hidden"
              ],
              "p108": [
                12.73,
                1.79,
                "hidden"
              ],
              "p109": [
                12.73,
                1.71,
                "hidden"
              ],
              "p110": [
                12.79,
                1.69,
                "hidden"
              ],
              "p111": [
                11.86,
                7.65,
                "hidden"
              ],
              "p112": [
                12.53,
                7.65,
                "hidden"
              ],
              "p113": [
                12.53,
                7.85,
                "hidden"
              ],
              "p114": [
                11.73,
                7.85,
                "hidden"
              ],
              "p115": [
                13.34,
                7.65,
                "hidden"
              ],
              "p116": [
                12.67,
                7.65,
                "hidden"
              ],
              "p117": [
                12.67,
                7.85,
                "hidden"
              ],
              "p118": [
                13.47,
                7.85,
                "hidden"
              ],
              "p119": [
                9.6,
                0.6,
                "hidden"
              ],
              "p120": [
                15.6,
                0.6,
                "hidden"
              ],
              "p121": [
                15.6,
                0.6,
                "hidden"
              ],
              "p122": [
                15.6,
                8.4,
                "hidden"
              ],
              "p123": [
                15.6,
                8.4,
                "hidden"
              ],
              "p124": [
                9.6,
                8.4,
                "hidden"
              ],
              "p125": [
                9.6,
                8.4,
                "hidden"
              ],
              "p126": [
                9.6,
                0.6,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "p0",
                  "p1"
                ]
              },
              {
                "segment": [
                  "p2",
                  "p3"
                ]
              },
              {
                "segment": [
                  "p4",
                  "p5"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "note": [
                  "p8"
                ],
                "label": "📷"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ],
                "dashed": true
              },
              {
                "area": [
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20",
                  "p21",
                  "p22"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p23",
                  "p24",
                  "p25",
                  "p26"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p27",
                  "p28",
                  "p29",
                  "p30"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p31",
                  "p32",
                  "p33",
                  "p34"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p42",
                  "p43",
                  "p44",
                  "p45",
                  "p46",
                  "p47",
                  "p48",
                  "p49",
                  "p50",
                  "p51"
                ],
                "fill": "sand"
              },
              {
                "arrow": [
                  "p52",
                  "p53"
                ],
                "hl": true
              },
              {
                "area": [
                  "p54",
                  "p55",
                  "p56",
                  "p57"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p58",
                  "p59",
                  "p60",
                  "p61"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p62",
                  "p63",
                  "p64",
                  "p65",
                  "p66",
                  "p67",
                  "p68",
                  "p69",
                  "p70",
                  "p71"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p72",
                  "p73",
                  "p74",
                  "p75"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p76",
                  "p77",
                  "p78",
                  "p79"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p80",
                  "p81",
                  "p82",
                  "p83"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p84",
                  "p85",
                  "p86",
                  "p87",
                  "p88",
                  "p89",
                  "p90"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p91",
                  "p92",
                  "p93",
                  "p94",
                  "p95",
                  "p96",
                  "p97",
                  "p98",
                  "p99",
                  "p100"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p101",
                  "p102",
                  "p103",
                  "p104",
                  "p105"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p106",
                  "p107",
                  "p108",
                  "p109",
                  "p110"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p111",
                  "p112",
                  "p113",
                  "p114"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p115",
                  "p116",
                  "p117",
                  "p118"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p119",
                  "p120"
                ]
              },
              {
                "segment": [
                  "p121",
                  "p122"
                ]
              },
              {
                "segment": [
                  "p123",
                  "p124"
                ]
              },
              {
                "segment": [
                  "p125",
                  "p126"
                ]
              }
            ],
            "alt": "Le photographe, sur un pied à la hauteur des yeux, vise une personne droit devant. Sur la photo, la personne a ses vraies proportions.",
            "caption": "À hauteur : proximité et réalisme"
          },
          {
            "w": 16,
            "h": 9,
            "points": {
              "p0": [
                0.2,
                8.4,
                "hidden"
              ],
              "p1": [
                7.6,
                8.4,
                "hidden"
              ],
              "p2": [
                1.3,
                8.05,
                "hidden"
              ],
              "p3": [
                1.75,
                8.05,
                "hidden"
              ],
              "p4": [
                5.4,
                3.5,
                "hidden"
              ],
              "p5": [
                1.75,
                8.05,
                "hidden"
              ],
              "p6": [
                5.4,
                8.4,
                "hidden"
              ],
              "p7": [
                5.79,
                3.96,
                "hidden"
              ],
              "p8": [
                5.72,
                4.2,
                "hidden"
              ],
              "p9": [
                5.52,
                4.35,
                "hidden"
              ],
              "p10": [
                5.28,
                4.35,
                "hidden"
              ],
              "p11": [
                5.08,
                4.2,
                "hidden"
              ],
              "p12": [
                5.01,
                3.96,
                "hidden"
              ],
              "p13": [
                5.08,
                3.72,
                "hidden"
              ],
              "p14": [
                5.28,
                3.6,
                "hidden"
              ],
              "p15": [
                5.52,
                3.6,
                "hidden"
              ],
              "p16": [
                5.72,
                3.72,
                "hidden"
              ],
              "p17": [
                4.78,
                4.56,
                "hidden"
              ],
              "p18": [
                4.97,
                4.61,
                "hidden"
              ],
              "p19": [
                4.68,
                6,
                "hidden"
              ],
              "p20": [
                4.49,
                5.95,
                "hidden"
              ],
              "p21": [
                6.02,
                4.56,
                "hidden"
              ],
              "p22": [
                5.83,
                4.61,
                "hidden"
              ],
              "p23": [
                6.12,
                6,
                "hidden"
              ],
              "p24": [
                6.31,
                5.95,
                "hidden"
              ],
              "p25": [
                4.78,
                4.51,
                "hidden"
              ],
              "p26": [
                6.02,
                4.51,
                "hidden"
              ],
              "p27": [
                5.93,
                6.14,
                "hidden"
              ],
              "p28": [
                4.87,
                6.14,
                "hidden"
              ],
              "p29": [
                4.87,
                6.1,
                "hidden"
              ],
              "p30": [
                5.93,
                6.1,
                "hidden"
              ],
              "p31": [
                5.88,
                8.26,
                "hidden"
              ],
              "p32": [
                5.5,
                8.26,
                "hidden"
              ],
              "p33": [
                5.4,
                6.48,
                "hidden"
              ],
              "p34": [
                5.3,
                8.26,
                "hidden"
              ],
              "p35": [
                4.92,
                8.26,
                "hidden"
              ],
              "p36": [
                5.74,
                4.06,
                "hidden"
              ],
              "p37": [
                5.67,
                4.27,
                "hidden"
              ],
              "p38": [
                5.5,
                4.4,
                "hidden"
              ],
              "p39": [
                5.3,
                4.4,
                "hidden"
              ],
              "p40": [
                5.13,
                4.27,
                "hidden"
              ],
              "p41": [
                5.06,
                4.06,
                "hidden"
              ],
              "p42": [
                5.13,
                3.84,
                "hidden"
              ],
              "p43": [
                5.3,
                3.71,
                "hidden"
              ],
              "p44": [
                5.5,
                3.71,
                "hidden"
              ],
              "p45": [
                5.67,
                3.84,
                "hidden"
              ],
              "p46": [
                8.3,
                4.6,
                "hidden"
              ],
              "p47": [
                9.3,
                4.6,
                "hidden"
              ],
              "p48": [
                9.6,
                0.6,
                "hidden"
              ],
              "p49": [
                15.6,
                0.6,
                "hidden"
              ],
              "p50": [
                15.6,
                7.78,
                "hidden"
              ],
              "p51": [
                9.6,
                7.78,
                "hidden"
              ],
              "p52": [
                9.6,
                7.78,
                "hidden"
              ],
              "p53": [
                15.6,
                7.78,
                "hidden"
              ],
              "p54": [
                15.6,
                8.4,
                "hidden"
              ],
              "p55": [
                9.6,
                8.4,
                "hidden"
              ],
              "p56": [
                13.05,
                1.35,
                "hidden"
              ],
              "p57": [
                12.98,
                1.55,
                "hidden"
              ],
              "p58": [
                12.75,
                1.69,
                "hidden"
              ],
              "p59": [
                12.45,
                1.69,
                "hidden"
              ],
              "p60": [
                12.22,
                1.55,
                "hidden"
              ],
              "p61": [
                12.15,
                1.35,
                "hidden"
              ],
              "p62": [
                12.26,
                1.19,
                "hidden"
              ],
              "p63": [
                12.47,
                1.15,
                "hidden"
              ],
              "p64": [
                12.73,
                1.15,
                "hidden"
              ],
              "p65": [
                12.94,
                1.19,
                "hidden"
              ],
              "p66": [
                11.81,
                1.91,
                "hidden"
              ],
              "p67": [
                12.05,
                1.96,
                "hidden"
              ],
              "p68": [
                11.44,
                3.78,
                "hidden"
              ],
              "p69": [
                11.14,
                3.71,
                "hidden"
              ],
              "p70": [
                13.39,
                1.91,
                "hidden"
              ],
              "p71": [
                13.15,
                1.96,
                "hidden"
              ],
              "p72": [
                13.76,
                3.78,
                "hidden"
              ],
              "p73": [
                14.06,
                3.71,
                "hidden"
              ],
              "p74": [
                11.81,
                1.86,
                "hidden"
              ],
              "p75": [
                13.39,
                1.86,
                "hidden"
              ],
              "p76": [
                13.47,
                3.99,
                "hidden"
              ],
              "p77": [
                11.73,
                3.99,
                "hidden"
              ],
              "p78": [
                11.74,
                3.92,
                "hidden"
              ],
              "p79": [
                13.46,
                3.92,
                "hidden"
              ],
              "p80": [
                13.62,
                7.58,
                "hidden"
              ],
              "p81": [
                12.8,
                7.58,
                "hidden"
              ],
              "p82": [
                12.6,
                4.51,
                "hidden"
              ],
              "p83": [
                12.4,
                7.58,
                "hidden"
              ],
              "p84": [
                11.58,
                7.58,
                "hidden"
              ],
              "p85": [
                12.99,
                1.43,
                "hidden"
              ],
              "p86": [
                12.93,
                1.61,
                "hidden"
              ],
              "p87": [
                12.73,
                1.74,
                "hidden"
              ],
              "p88": [
                12.47,
                1.74,
                "hidden"
              ],
              "p89": [
                12.27,
                1.61,
                "hidden"
              ],
              "p90": [
                12.21,
                1.43,
                "hidden"
              ],
              "p91": [
                12.3,
                1.27,
                "hidden"
              ],
              "p92": [
                12.49,
                1.19,
                "hidden"
              ],
              "p93": [
                12.71,
                1.19,
                "hidden"
              ],
              "p94": [
                12.9,
                1.27,
                "hidden"
              ],
              "p95": [
                12.51,
                1.41,
                "hidden"
              ],
              "p96": [
                12.47,
                1.44,
                "hidden"
              ],
              "p97": [
                12.42,
                1.43,
                "hidden"
              ],
              "p98": [
                12.42,
                1.39,
                "hidden"
              ],
              "p99": [
                12.47,
                1.37,
                "hidden"
              ],
              "p100": [
                12.79,
                1.41,
                "hidden"
              ],
              "p101": [
                12.76,
                1.44,
                "hidden"
              ],
              "p102": [
                12.7,
                1.43,
                "hidden"
              ],
              "p103": [
                12.7,
                1.39,
                "hidden"
              ],
              "p104": [
                12.76,
                1.37,
                "hidden"
              ],
              "p105": [
                11.47,
                7.58,
                "hidden"
              ],
              "p106": [
                12.5,
                7.58,
                "hidden"
              ],
              "p107": [
                12.5,
                7.85,
                "hidden"
              ],
              "p108": [
                11.25,
                7.85,
                "hidden"
              ],
              "p109": [
                13.73,
                7.58,
                "hidden"
              ],
              "p110": [
                12.7,
                7.58,
                "hidden"
              ],
              "p111": [
                12.7,
                7.85,
                "hidden"
              ],
              "p112": [
                13.95,
                7.85,
                "hidden"
              ],
              "p113": [
                9.6,
                0.6,
                "hidden"
              ],
              "p114": [
                15.6,
                0.6,
                "hidden"
              ],
              "p115": [
                15.6,
                0.6,
                "hidden"
              ],
              "p116": [
                15.6,
                8.4,
                "hidden"
              ],
              "p117": [
                15.6,
                8.4,
                "hidden"
              ],
              "p118": [
                9.6,
                8.4,
                "hidden"
              ],
              "p119": [
                9.6,
                8.4,
                "hidden"
              ],
              "p120": [
                9.6,
                0.6,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "p0",
                  "p1"
                ]
              },
              {
                "note": [
                  "p2"
                ],
                "label": "📷"
              },
              {
                "segment": [
                  "p3",
                  "p4"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ],
                "dashed": true
              },
              {
                "area": [
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p25",
                  "p26",
                  "p27",
                  "p28"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p29",
                  "p30",
                  "p31",
                  "p32",
                  "p33",
                  "p34",
                  "p35"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45"
                ],
                "fill": "sand"
              },
              {
                "arrow": [
                  "p46",
                  "p47"
                ],
                "hl": true
              },
              {
                "area": [
                  "p48",
                  "p49",
                  "p50",
                  "p51"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p52",
                  "p53",
                  "p54",
                  "p55"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p56",
                  "p57",
                  "p58",
                  "p59",
                  "p60",
                  "p61",
                  "p62",
                  "p63",
                  "p64",
                  "p65"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p66",
                  "p67",
                  "p68",
                  "p69"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p70",
                  "p71",
                  "p72",
                  "p73"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p74",
                  "p75",
                  "p76",
                  "p77"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p78",
                  "p79",
                  "p80",
                  "p81",
                  "p82",
                  "p83",
                  "p84"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p85",
                  "p86",
                  "p87",
                  "p88",
                  "p89",
                  "p90",
                  "p91",
                  "p92",
                  "p93",
                  "p94"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p95",
                  "p96",
                  "p97",
                  "p98",
                  "p99"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p100",
                  "p101",
                  "p102",
                  "p103",
                  "p104"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p105",
                  "p106",
                  "p107",
                  "p108"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p109",
                  "p110",
                  "p111",
                  "p112"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p113",
                  "p114"
                ]
              },
              {
                "segment": [
                  "p115",
                  "p116"
                ]
              },
              {
                "segment": [
                  "p117",
                  "p118"
                ]
              },
              {
                "segment": [
                  "p119",
                  "p120"
                ]
              }
            ],
            "alt": "Le photographe, au ras du sol, vise une personne vers le haut. Sur la photo, les jambes paraissent immenses et la tête petite, sur fond de ciel : la personne semble grande et puissante.",
            "caption": "Contre-plongée : vu d'en bas, le sujet paraît puissant"
          }
        ]
      },
      "exercises": [
        {
          "id": "3855d7c6-8b9d-40e7-8595-01007ee59a64",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "champ",
              "right": "ce qu'on voit sur la photo"
            },
            {
              "left": "hors-champ",
              "right": "ce qui est en dehors mais qu'on devine"
            },
            {
              "left": "premier plan",
              "right": "ce qui est devant"
            },
            {
              "left": "arrière-plan",
              "right": "ce qui est au fond"
            },
            {
              "left": "cadrage",
              "right": "ce que le photographe garde dans l'image"
            }
          ],
          "explanation": "Le **champ** est visible, le **hors-champ** se devine ; le **premier plan** est devant, l'**arrière-plan** au fond."
        },
        {
          "id": "a0f8d90a-2cd9-4250-bffd-b1220701e027",
          "type": "mcq",
          "prompt": "Le photographe vise comme sur le schéma. Quel est l'angle de vue ?",
          "figure": {
            "w": 9,
            "h": 7.6,
            "points": {
              "p0": [
                0.5,
                7.2,
                "hidden"
              ],
              "p1": [
                7.9,
                7.2,
                "hidden"
              ],
              "p2": [
                0.6,
                2.45,
                "hidden"
              ],
              "p3": [
                2.5,
                2.45,
                "hidden"
              ],
              "p4": [
                2.5,
                7.2,
                "hidden"
              ],
              "p5": [
                0.6,
                7.2,
                "hidden"
              ],
              "p6": [
                1.6,
                1.9,
                "hidden"
              ],
              "p7": [
                2.05,
                1.9,
                "hidden"
              ],
              "p8": [
                5.7,
                2.9,
                "hidden"
              ],
              "p9": [
                2.05,
                1.9,
                "hidden"
              ],
              "p10": [
                5.7,
                7.2,
                "hidden"
              ],
              "p11": [
                6.04,
                3.31,
                "hidden"
              ],
              "p12": [
                5.98,
                3.52,
                "hidden"
              ],
              "p13": [
                5.81,
                3.65,
                "hidden"
              ],
              "p14": [
                5.59,
                3.65,
                "hidden"
              ],
              "p15": [
                5.42,
                3.52,
                "hidden"
              ],
              "p16": [
                5.36,
                3.31,
                "hidden"
              ],
              "p17": [
                5.42,
                3.11,
                "hidden"
              ],
              "p18": [
                5.59,
                3,
                "hidden"
              ],
              "p19": [
                5.81,
                3,
                "hidden"
              ],
              "p20": [
                5.98,
                3.11,
                "hidden"
              ],
              "p21": [
                5.15,
                3.84,
                "hidden"
              ],
              "p22": [
                5.32,
                3.88,
                "hidden"
              ],
              "p23": [
                5.07,
                5.1,
                "hidden"
              ],
              "p24": [
                4.9,
                5.06,
                "hidden"
              ],
              "p25": [
                6.25,
                3.84,
                "hidden"
              ],
              "p26": [
                6.08,
                3.88,
                "hidden"
              ],
              "p27": [
                6.33,
                5.1,
                "hidden"
              ],
              "p28": [
                6.5,
                5.06,
                "hidden"
              ],
              "p29": [
                5.15,
                3.8,
                "hidden"
              ],
              "p30": [
                6.25,
                3.8,
                "hidden"
              ],
              "p31": [
                6.16,
                5.23,
                "hidden"
              ],
              "p32": [
                5.24,
                5.23,
                "hidden"
              ],
              "p33": [
                5.24,
                5.18,
                "hidden"
              ],
              "p34": [
                6.16,
                5.18,
                "hidden"
              ],
              "p35": [
                6.12,
                7.07,
                "hidden"
              ],
              "p36": [
                5.78,
                7.07,
                "hidden"
              ],
              "p37": [
                5.7,
                5.52,
                "hidden"
              ],
              "p38": [
                5.62,
                7.07,
                "hidden"
              ],
              "p39": [
                5.28,
                7.07,
                "hidden"
              ],
              "p40": [
                5.99,
                3.4,
                "hidden"
              ],
              "p41": [
                5.94,
                3.58,
                "hidden"
              ],
              "p42": [
                5.79,
                3.7,
                "hidden"
              ],
              "p43": [
                5.61,
                3.7,
                "hidden"
              ],
              "p44": [
                5.46,
                3.58,
                "hidden"
              ],
              "p45": [
                5.41,
                3.4,
                "hidden"
              ],
              "p46": [
                5.46,
                3.21,
                "hidden"
              ],
              "p47": [
                5.61,
                3.1,
                "hidden"
              ],
              "p48": [
                5.79,
                3.1,
                "hidden"
              ],
              "p49": [
                5.94,
                3.21,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "p0",
                  "p1"
                ]
              },
              {
                "area": [
                  "p2",
                  "p3",
                  "p4",
                  "p5"
                ],
                "fill": "grey"
              },
              {
                "note": [
                  "p6"
                ],
                "label": "📷"
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ],
                "dashed": true
              },
              {
                "area": [
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p25",
                  "p26",
                  "p27",
                  "p28"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p29",
                  "p30",
                  "p31",
                  "p32"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p33",
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45",
                  "p46",
                  "p47",
                  "p48",
                  "p49"
                ],
                "fill": "sand"
              }
            ],
            "alt": "Un photographe en haut d'un mur vise une personne vers le bas."
          },
          "options": [
            "la plongée",
            "à hauteur",
            "la contre-plongée"
          ],
          "answer": 0,
          "explanation": "Vu **d'en haut** : c'est une **plongée**, le sujet paraît écrasé."
        },
        {
          "id": "46784a62-b936-4a22-9300-4a8864fb3115",
          "type": "mcq",
          "prompt": "Voici la photo obtenue. Quel est l'angle de vue ?",
          "figure": {
            "w": 8,
            "h": 6,
            "points": {
              "p0": [
                1.6,
                0.2,
                "hidden"
              ],
              "p1": [
                6.4,
                0.2,
                "hidden"
              ],
              "p2": [
                6.4,
                5.35,
                "hidden"
              ],
              "p3": [
                1.6,
                5.35,
                "hidden"
              ],
              "p4": [
                1.6,
                5.35,
                "hidden"
              ],
              "p5": [
                6.4,
                5.35,
                "hidden"
              ],
              "p6": [
                6.4,
                5.8,
                "hidden"
              ],
              "p7": [
                1.6,
                5.8,
                "hidden"
              ],
              "p8": [
                4.32,
                0.74,
                "hidden"
              ],
              "p9": [
                4.27,
                0.88,
                "hidden"
              ],
              "p10": [
                4.11,
                0.98,
                "hidden"
              ],
              "p11": [
                3.89,
                0.98,
                "hidden"
              ],
              "p12": [
                3.73,
                0.88,
                "hidden"
              ],
              "p13": [
                3.68,
                0.74,
                "hidden"
              ],
              "p14": [
                3.75,
                0.63,
                "hidden"
              ],
              "p15": [
                3.91,
                0.59,
                "hidden"
              ],
              "p16": [
                4.09,
                0.59,
                "hidden"
              ],
              "p17": [
                4.25,
                0.63,
                "hidden"
              ],
              "p18": [
                3.43,
                1.14,
                "hidden"
              ],
              "p19": [
                3.6,
                1.18,
                "hidden"
              ],
              "p20": [
                3.17,
                2.48,
                "hidden"
              ],
              "p21": [
                2.96,
                2.43,
                "hidden"
              ],
              "p22": [
                4.57,
                1.14,
                "hidden"
              ],
              "p23": [
                4.4,
                1.18,
                "hidden"
              ],
              "p24": [
                4.83,
                2.48,
                "hidden"
              ],
              "p25": [
                5.04,
                2.43,
                "hidden"
              ],
              "p26": [
                3.44,
                1.1,
                "hidden"
              ],
              "p27": [
                4.56,
                1.1,
                "hidden"
              ],
              "p28": [
                4.62,
                2.64,
                "hidden"
              ],
              "p29": [
                3.38,
                2.64,
                "hidden"
              ],
              "p30": [
                3.38,
                2.58,
                "hidden"
              ],
              "p31": [
                4.62,
                2.58,
                "hidden"
              ],
              "p32": [
                4.73,
                5.21,
                "hidden"
              ],
              "p33": [
                4.15,
                5.21,
                "hidden"
              ],
              "p34": [
                4,
                3.01,
                "hidden"
              ],
              "p35": [
                3.85,
                5.21,
                "hidden"
              ],
              "p36": [
                3.27,
                5.21,
                "hidden"
              ],
              "p37": [
                4.28,
                0.79,
                "hidden"
              ],
              "p38": [
                4.23,
                0.93,
                "hidden"
              ],
              "p39": [
                4.09,
                1.02,
                "hidden"
              ],
              "p40": [
                3.91,
                1.02,
                "hidden"
              ],
              "p41": [
                3.77,
                0.93,
                "hidden"
              ],
              "p42": [
                3.72,
                0.79,
                "hidden"
              ],
              "p43": [
                3.78,
                0.68,
                "hidden"
              ],
              "p44": [
                3.92,
                0.62,
                "hidden"
              ],
              "p45": [
                4.08,
                0.62,
                "hidden"
              ],
              "p46": [
                4.22,
                0.68,
                "hidden"
              ],
              "p47": [
                3.93,
                0.78,
                "hidden"
              ],
              "p48": [
                3.91,
                0.8,
                "hidden"
              ],
              "p49": [
                3.87,
                0.79,
                "hidden"
              ],
              "p50": [
                3.87,
                0.76,
                "hidden"
              ],
              "p51": [
                3.91,
                0.76,
                "hidden"
              ],
              "p52": [
                4.14,
                0.78,
                "hidden"
              ],
              "p53": [
                4.11,
                0.8,
                "hidden"
              ],
              "p54": [
                4.07,
                0.79,
                "hidden"
              ],
              "p55": [
                4.07,
                0.76,
                "hidden"
              ],
              "p56": [
                4.11,
                0.76,
                "hidden"
              ],
              "p57": [
                3.19,
                5.21,
                "hidden"
              ],
              "p58": [
                3.93,
                5.21,
                "hidden"
              ],
              "p59": [
                3.93,
                5.41,
                "hidden"
              ],
              "p60": [
                3.03,
                5.41,
                "hidden"
              ],
              "p61": [
                4.81,
                5.21,
                "hidden"
              ],
              "p62": [
                4.07,
                5.21,
                "hidden"
              ],
              "p63": [
                4.07,
                5.41,
                "hidden"
              ],
              "p64": [
                4.97,
                5.41,
                "hidden"
              ],
              "p65": [
                1.6,
                0.2,
                "hidden"
              ],
              "p66": [
                6.4,
                0.2,
                "hidden"
              ],
              "p67": [
                6.4,
                0.2,
                "hidden"
              ],
              "p68": [
                6.4,
                5.8,
                "hidden"
              ],
              "p69": [
                6.4,
                5.8,
                "hidden"
              ],
              "p70": [
                1.6,
                5.8,
                "hidden"
              ],
              "p71": [
                1.6,
                5.8,
                "hidden"
              ],
              "p72": [
                1.6,
                0.2,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p18",
                  "p19",
                  "p20",
                  "p21"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p22",
                  "p23",
                  "p24",
                  "p25"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p26",
                  "p27",
                  "p28",
                  "p29"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p30",
                  "p31",
                  "p32",
                  "p33",
                  "p34",
                  "p35",
                  "p36"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45",
                  "p46"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p47",
                  "p48",
                  "p49",
                  "p50",
                  "p51"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p52",
                  "p53",
                  "p54",
                  "p55",
                  "p56"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p57",
                  "p58",
                  "p59",
                  "p60"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p61",
                  "p62",
                  "p63",
                  "p64"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p65",
                  "p66"
                ]
              },
              {
                "segment": [
                  "p67",
                  "p68"
                ]
              },
              {
                "segment": [
                  "p69",
                  "p70"
                ]
              },
              {
                "segment": [
                  "p71",
                  "p72"
                ]
              }
            ],
            "alt": "Photo d'une personne vue d'en bas : jambes immenses, petite tête, ciel derrière."
          },
          "options": [
            "la contre-plongée",
            "à hauteur",
            "la plongée"
          ],
          "answer": 0,
          "explanation": "Les jambes immenses, la tête petite, le ciel derrière : la photo est prise **d'en bas**, en **contre-plongée**."
        },
        {
          "id": "1a8a9442-85d0-4a9d-8f81-c009a37ab14e",
          "type": "mcq",
          "prompt": "Voici la photo obtenue. Quel est l'angle de vue ?",
          "figure": {
            "w": 8,
            "h": 6,
            "points": {
              "p0": [
                1.6,
                0.2,
                "hidden"
              ],
              "p1": [
                6.4,
                0.2,
                "hidden"
              ],
              "p2": [
                6.4,
                5.8,
                "hidden"
              ],
              "p3": [
                1.6,
                5.8,
                "hidden"
              ],
              "p4": [
                4.63,
                1.61,
                "hidden"
              ],
              "p5": [
                4.49,
                1.97,
                "hidden"
              ],
              "p6": [
                4.18,
                2.17,
                "hidden"
              ],
              "p7": [
                3.82,
                2.17,
                "hidden"
              ],
              "p8": [
                3.51,
                1.97,
                "hidden"
              ],
              "p9": [
                3.37,
                1.61,
                "hidden"
              ],
              "p10": [
                3.47,
                1.12,
                "hidden"
              ],
              "p11": [
                3.79,
                0.59,
                "hidden"
              ],
              "p12": [
                4.21,
                0.59,
                "hidden"
              ],
              "p13": [
                4.53,
                1.12,
                "hidden"
              ],
              "p14": [
                3.09,
                2.43,
                "hidden"
              ],
              "p15": [
                3.38,
                2.48,
                "hidden"
              ],
              "p16": [
                3.22,
                3.77,
                "hidden"
              ],
              "p17": [
                3,
                3.73,
                "hidden"
              ],
              "p18": [
                4.91,
                2.43,
                "hidden"
              ],
              "p19": [
                4.62,
                2.48,
                "hidden"
              ],
              "p20": [
                4.78,
                3.77,
                "hidden"
              ],
              "p21": [
                5,
                3.73,
                "hidden"
              ],
              "p22": [
                3.08,
                2.37,
                "hidden"
              ],
              "p23": [
                4.92,
                2.37,
                "hidden"
              ],
              "p24": [
                4.55,
                3.88,
                "hidden"
              ],
              "p25": [
                3.45,
                3.88,
                "hidden"
              ],
              "p26": [
                3.44,
                3.85,
                "hidden"
              ],
              "p27": [
                4.56,
                3.85,
                "hidden"
              ],
              "p28": [
                4.23,
                5.32,
                "hidden"
              ],
              "p29": [
                4.05,
                5.32,
                "hidden"
              ],
              "p30": [
                4,
                4.14,
                "hidden"
              ],
              "p31": [
                3.95,
                5.32,
                "hidden"
              ],
              "p32": [
                3.77,
                5.32,
                "hidden"
              ],
              "p33": [
                4.53,
                1.77,
                "hidden"
              ],
              "p34": [
                4.42,
                2.07,
                "hidden"
              ],
              "p35": [
                4.16,
                2.23,
                "hidden"
              ],
              "p36": [
                3.84,
                2.23,
                "hidden"
              ],
              "p37": [
                3.58,
                2.07,
                "hidden"
              ],
              "p38": [
                3.47,
                1.77,
                "hidden"
              ],
              "p39": [
                3.55,
                1.4,
                "hidden"
              ],
              "p40": [
                3.83,
                1.1,
                "hidden"
              ],
              "p41": [
                4.17,
                1.1,
                "hidden"
              ],
              "p42": [
                4.45,
                1.4,
                "hidden"
              ],
              "p43": [
                3.87,
                1.73,
                "hidden"
              ],
              "p44": [
                3.82,
                1.79,
                "hidden"
              ],
              "p45": [
                3.75,
                1.77,
                "hidden"
              ],
              "p46": [
                3.74,
                1.69,
                "hidden"
              ],
              "p47": [
                3.82,
                1.66,
                "hidden"
              ],
              "p48": [
                4.27,
                1.73,
                "hidden"
              ],
              "p49": [
                4.22,
                1.79,
                "hidden"
              ],
              "p50": [
                4.14,
                1.77,
                "hidden"
              ],
              "p51": [
                4.14,
                1.69,
                "hidden"
              ],
              "p52": [
                4.22,
                1.66,
                "hidden"
              ],
              "p53": [
                3.74,
                5.32,
                "hidden"
              ],
              "p54": [
                3.98,
                5.32,
                "hidden"
              ],
              "p55": [
                3.98,
                5.41,
                "hidden"
              ],
              "p56": [
                3.72,
                5.41,
                "hidden"
              ],
              "p57": [
                4.26,
                5.32,
                "hidden"
              ],
              "p58": [
                4.02,
                5.32,
                "hidden"
              ],
              "p59": [
                4.02,
                5.41,
                "hidden"
              ],
              "p60": [
                4.28,
                5.41,
                "hidden"
              ],
              "p61": [
                1.6,
                0.2,
                "hidden"
              ],
              "p62": [
                6.4,
                0.2,
                "hidden"
              ],
              "p63": [
                6.4,
                0.2,
                "hidden"
              ],
              "p64": [
                6.4,
                5.8,
                "hidden"
              ],
              "p65": [
                6.4,
                5.8,
                "hidden"
              ],
              "p66": [
                1.6,
                5.8,
                "hidden"
              ],
              "p67": [
                1.6,
                5.8,
                "hidden"
              ],
              "p68": [
                1.6,
                0.2,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p14",
                  "p15",
                  "p16",
                  "p17"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p18",
                  "p19",
                  "p20",
                  "p21"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p22",
                  "p23",
                  "p24",
                  "p25"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30",
                  "p31",
                  "p32"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p33",
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p43",
                  "p44",
                  "p45",
                  "p46",
                  "p47"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p48",
                  "p49",
                  "p50",
                  "p51",
                  "p52"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p53",
                  "p54",
                  "p55",
                  "p56"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p57",
                  "p58",
                  "p59",
                  "p60"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p61",
                  "p62"
                ]
              },
              {
                "segment": [
                  "p63",
                  "p64"
                ]
              },
              {
                "segment": [
                  "p65",
                  "p66"
                ]
              },
              {
                "segment": [
                  "p67",
                  "p68"
                ]
              }
            ],
            "alt": "Photo d'une personne vue d'en haut : grosse tête, petits pieds, le sol derrière."
          },
          "options": [
            "à hauteur",
            "la contre-plongée",
            "la plongée"
          ],
          "answer": 2,
          "explanation": "Grosse tête, petits pieds, le sol derrière : la photo est prise **d'en haut**, en **plongée**."
        },
        {
          "id": "c18d3cc8-4ff4-4757-ab9d-bcb09e250501",
          "type": "mcq",
          "prompt": "Quel effet donne la contre-plongée ?",
          "options": [
            "Le sujet devient une silhouette",
            "Le sujet paraît petit et écrasé",
            "Le sujet paraît grand et puissant",
            "La photo paraît plus calme"
          ],
          "answer": 2,
          "explanation": "La **contre-plongée** grandit le sujet : puissance, autorité ou menace."
        },
        {
          "id": "4b7cd24d-a7d6-417a-bc0e-9534968ac98c",
          "type": "match",
          "prompt": "Relie chaque ligne de force à ce qu'elle évoque.",
          "pairs": [
            {
              "left": "lignes verticales",
              "right": "la vie"
            },
            {
              "left": "lignes horizontales",
              "right": "le calme"
            },
            {
              "left": "lignes obliques",
              "right": "le mouvement"
            },
            {
              "left": "lignes courbes",
              "right": "la douceur"
            }
          ],
          "explanation": "Les **lignes de force** guident l'œil et donnent une impression : les **obliques** dynamisent la scène."
        },
        {
          "id": "327645be-0dd3-48d1-9d11-bc8ca6f5ec96",
          "type": "mcq",
          "prompt": "Trois combattants regardent tous vers la droite, vers quelque chose qu'on ne voit pas. Comment s'appelle ce qu'ils regardent ?",
          "options": [
            "le premier plan",
            "la légende",
            "le contre-jour",
            "le hors-champ"
          ],
          "answer": 3,
          "explanation": "Ce qu'on devine sans le voir est le **hors-champ**."
        },
        {
          "id": "1bcb46fd-7ab2-4dcc-a13f-c7baea575a5e",
          "type": "mcq",
          "prompt": "Le contre-jour transforme les formes en…",
          "options": [
            "gros plans",
            "lignes courbes",
            "silhouettes",
            "couleurs vives"
          ],
          "answer": 2,
          "explanation": "En **contre-jour**, la lumière vient de derrière le sujet : on ne voit que sa **silhouette**."
        },
        {
          "id": "5f2bafe8-dfae-45fd-9e29-26501ed9a832",
          "type": "mcq",
          "prompt": "Comment un photographe peut-il déformer le message d'une photo ?",
          "options": [
            "En donnant son nom",
            "En la recadrant pour cacher une partie de la scène",
            "En écrivant sa date",
            "En ajoutant le lieu"
          ],
          "answer": 1,
          "explanation": "Un **recadrage** peut déformer le sens d'une image."
        },
        {
          "id": "29b3f192-a9df-418f-b5ac-d1df5851e539",
          "type": "order",
          "prompt": "Remets les étapes de l'analyse d'une photo dans l'ordre.",
          "words": [
            "auteur, date, lieu",
            "description rapide",
            "termes techniques",
            "conclusion"
          ],
          "translation": "auteur, date, lieu → description → termes techniques → conclusion",
          "explanation": "On présente la photo (**auteur, date, lieu**), on la décrit, on l'analyse avec les **termes techniques**, puis on conclut."
        },
        {
          "id": "ee3e0761-13c5-4c0c-bda6-2dada3a9a91d",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Vue d'en bas, la photo est prise en ___.",
          "answers": [
            "contre-plongée"
          ],
          "explanation": "L'angle de vue :\n- d'en bas : **contre-plongée**\n- d'en haut : **plongée**"
        },
        {
          "id": "8925e7d2-94f5-4d07-9acf-5e6655679dc6",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "En",
            "plongée",
            ",",
            "le",
            "photographe",
            "est",
            "placé",
            "plus",
            "bas",
            "que",
            "le",
            "sujet",
            "."
          ],
          "wrongIndex": 8,
          "correction": "haut",
          "explanation": "En **plongée**, le photographe est **plus haut** que le sujet."
        }
      ]
    },
    {
      "id": "plans",
      "title": "L'échelle des plans",
      "subtitle": "Du plan d'ensemble au très gros plan",
      "icon": "🎬",
      "color": "#4D7C0F",
      "lesson": {
        "title": "L'échelle des plans",
        "points": [
          "Du plus large au plus serré :\n1. plan d'ensemble\n2. plan moyen\n3. plan américain\n4. plan rapproché\n5. gros plan\n6. très gros plan",
          "Ce que montre chaque plan :\n- **plan d'ensemble** : le décor, le lieu\n- **plan moyen** : le personnage en entier, son action\n- **plan américain** : coupé au niveau des cuisses (les duels des westerns)\n- **plan rapproché** : coupé à la taille (une discussion, le présentateur du journal)",
          "Plus près :\n- **gros plan** : le visage, l'émotion\n- **très gros plan** : une partie du visage, un effet d'intimité"
        ],
        "figures": [
          {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                0.43,
                4,
                "hidden"
              ],
              "p1": [
                2.14,
                4,
                "hidden"
              ],
              "p2": [
                2.14,
                6.14,
                "hidden"
              ],
              "p3": [
                0.43,
                6.14,
                "hidden"
              ],
              "p4": [
                0.29,
                4,
                "hidden"
              ],
              "p5": [
                1.29,
                3.14,
                "hidden"
              ],
              "p6": [
                2.29,
                4,
                "hidden"
              ],
              "p7": [
                9.21,
                3.86,
                "hidden"
              ],
              "p8": [
                9.14,
                4.17,
                "hidden"
              ],
              "p9": [
                8.95,
                4.42,
                "hidden"
              ],
              "p10": [
                8.66,
                4.55,
                "hidden"
              ],
              "p11": [
                8.34,
                4.55,
                "hidden"
              ],
              "p12": [
                8.05,
                4.42,
                "hidden"
              ],
              "p13": [
                7.86,
                4.17,
                "hidden"
              ],
              "p14": [
                7.79,
                3.86,
                "hidden"
              ],
              "p15": [
                7.86,
                3.55,
                "hidden"
              ],
              "p16": [
                8.05,
                3.3,
                "hidden"
              ],
              "p17": [
                8.34,
                3.16,
                "hidden"
              ],
              "p18": [
                8.66,
                3.16,
                "hidden"
              ],
              "p19": [
                8.95,
                3.3,
                "hidden"
              ],
              "p20": [
                9.14,
                3.55,
                "hidden"
              ],
              "p21": [
                9.57,
                1.36,
                "hidden"
              ],
              "p22": [
                9.5,
                1.57,
                "hidden"
              ],
              "p23": [
                9.32,
                1.7,
                "hidden"
              ],
              "p24": [
                9.1,
                1.7,
                "hidden"
              ],
              "p25": [
                8.93,
                1.57,
                "hidden"
              ],
              "p26": [
                8.86,
                1.36,
                "hidden"
              ],
              "p27": [
                8.93,
                1.15,
                "hidden"
              ],
              "p28": [
                9.1,
                1.02,
                "hidden"
              ],
              "p29": [
                9.32,
                1.02,
                "hidden"
              ],
              "p30": [
                9.5,
                1.15,
                "hidden"
              ],
              "p31": [
                4.57,
                2.43,
                "hidden"
              ],
              "p32": [
                5.43,
                2.43,
                "hidden"
              ],
              "p33": [
                5.36,
                4,
                "hidden"
              ],
              "p34": [
                4.64,
                4,
                "hidden"
              ],
              "p35": [
                5.43,
                1.64,
                "hidden"
              ],
              "p36": [
                5.4,
                1.79,
                "hidden"
              ],
              "p37": [
                5.33,
                1.93,
                "hidden"
              ],
              "p38": [
                5.21,
                2.03,
                "hidden"
              ],
              "p39": [
                5.07,
                2.08,
                "hidden"
              ],
              "p40": [
                4.93,
                2.08,
                "hidden"
              ],
              "p41": [
                4.79,
                2.03,
                "hidden"
              ],
              "p42": [
                4.67,
                1.93,
                "hidden"
              ],
              "p43": [
                4.6,
                1.79,
                "hidden"
              ],
              "p44": [
                4.57,
                1.64,
                "hidden"
              ],
              "p45": [
                4.6,
                1.49,
                "hidden"
              ],
              "p46": [
                4.67,
                1.36,
                "hidden"
              ],
              "p47": [
                4.79,
                1.26,
                "hidden"
              ],
              "p48": [
                4.93,
                1.21,
                "hidden"
              ],
              "p49": [
                5.07,
                1.21,
                "hidden"
              ],
              "p50": [
                5.21,
                1.26,
                "hidden"
              ],
              "p51": [
                5.33,
                1.36,
                "hidden"
              ],
              "p52": [
                5.4,
                1.49,
                "hidden"
              ],
              "p53": [
                4.89,
                1.57,
                "hidden"
              ],
              "p54": [
                4.88,
                1.6,
                "hidden"
              ],
              "p55": [
                4.85,
                1.63,
                "hidden"
              ],
              "p56": [
                4.82,
                1.64,
                "hidden"
              ],
              "p57": [
                4.79,
                1.63,
                "hidden"
              ],
              "p58": [
                4.77,
                1.6,
                "hidden"
              ],
              "p59": [
                4.76,
                1.57,
                "hidden"
              ],
              "p60": [
                4.77,
                1.54,
                "hidden"
              ],
              "p61": [
                4.79,
                1.52,
                "hidden"
              ],
              "p62": [
                4.82,
                1.51,
                "hidden"
              ],
              "p63": [
                4.85,
                1.52,
                "hidden"
              ],
              "p64": [
                4.88,
                1.54,
                "hidden"
              ],
              "p65": [
                5.24,
                1.57,
                "hidden"
              ],
              "p66": [
                5.23,
                1.6,
                "hidden"
              ],
              "p67": [
                5.21,
                1.63,
                "hidden"
              ],
              "p68": [
                5.18,
                1.64,
                "hidden"
              ],
              "p69": [
                5.15,
                1.63,
                "hidden"
              ],
              "p70": [
                5.12,
                1.6,
                "hidden"
              ],
              "p71": [
                5.11,
                1.57,
                "hidden"
              ],
              "p72": [
                5.12,
                1.54,
                "hidden"
              ],
              "p73": [
                5.15,
                1.52,
                "hidden"
              ],
              "p74": [
                5.18,
                1.51,
                "hidden"
              ],
              "p75": [
                5.21,
                1.52,
                "hidden"
              ],
              "p76": [
                5.23,
                1.54,
                "hidden"
              ],
              "p77": [
                0.14,
                6.14,
                "hidden"
              ],
              "p78": [
                9.86,
                6.14,
                "hidden"
              ],
              "p79": [
                8.5,
                6.14,
                "hidden"
              ],
              "p80": [
                8.5,
                4.57,
                "hidden"
              ],
              "p81": [
                5,
                2.07,
                "hidden"
              ],
              "p82": [
                5,
                2.43,
                "hidden"
              ],
              "p83": [
                4.61,
                2.5,
                "hidden"
              ],
              "p84": [
                4.21,
                3.71,
                "hidden"
              ],
              "p85": [
                5.39,
                2.5,
                "hidden"
              ],
              "p86": [
                5.79,
                3.71,
                "hidden"
              ],
              "p87": [
                4.82,
                4,
                "hidden"
              ],
              "p88": [
                4.57,
                6.14,
                "hidden"
              ],
              "p89": [
                5.18,
                4,
                "hidden"
              ],
              "p90": [
                5.43,
                6.14,
                "hidden"
              ],
              "p91": [
                4.73,
                1.45,
                "hidden"
              ],
              "p92": [
                4.91,
                1.43,
                "hidden"
              ],
              "p93": [
                5.09,
                1.43,
                "hidden"
              ],
              "p94": [
                5.27,
                1.45,
                "hidden"
              ],
              "p95": [
                4.87,
                1.86,
                "hidden"
              ],
              "p96": [
                5.13,
                1.86,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30"
                ],
                "fill": "yellow"
              },
              {
                "area": [
                  "p31",
                  "p32",
                  "p33",
                  "p34"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45",
                  "p46",
                  "p47",
                  "p48",
                  "p49",
                  "p50",
                  "p51",
                  "p52"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p53",
                  "p54",
                  "p55",
                  "p56",
                  "p57",
                  "p58",
                  "p59",
                  "p60",
                  "p61",
                  "p62",
                  "p63",
                  "p64"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p65",
                  "p66",
                  "p67",
                  "p68",
                  "p69",
                  "p70",
                  "p71",
                  "p72",
                  "p73",
                  "p74",
                  "p75",
                  "p76"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p77",
                  "p78"
                ]
              },
              {
                "segment": [
                  "p79",
                  "p80"
                ]
              },
              {
                "segment": [
                  "p81",
                  "p82"
                ]
              },
              {
                "segment": [
                  "p83",
                  "p84"
                ]
              },
              {
                "segment": [
                  "p85",
                  "p86"
                ]
              },
              {
                "segment": [
                  "p87",
                  "p88"
                ]
              },
              {
                "segment": [
                  "p89",
                  "p90"
                ]
              },
              {
                "segment": [
                  "p91",
                  "p92"
                ]
              },
              {
                "segment": [
                  "p93",
                  "p94"
                ]
              },
              {
                "segment": [
                  "p95",
                  "p96"
                ]
              }
            ],
            "alt": "Une petite personne debout au milieu d'un paysage : une maison, un arbre, le soleil.",
            "caption": "Le plan d'ensemble"
          },
          {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                0,
                3.91,
                "hidden"
              ],
              "p1": [
                1.32,
                3.91,
                "hidden"
              ],
              "p2": [
                1.32,
                6.68,
                "hidden"
              ],
              "p3": [
                0,
                6.68,
                "hidden"
              ],
              "p4": [
                0,
                3.91,
                "hidden"
              ],
              "p5": [
                0,
                2.99,
                "hidden"
              ],
              "p6": [
                0.21,
                2.81,
                "hidden"
              ],
              "p7": [
                1.5,
                3.91,
                "hidden"
              ],
              "p8": [
                10,
                4.49,
                "hidden"
              ],
              "p9": [
                9.72,
                4.63,
                "hidden"
              ],
              "p10": [
                9.31,
                4.63,
                "hidden"
              ],
              "p11": [
                8.94,
                4.45,
                "hidden"
              ],
              "p12": [
                8.68,
                4.13,
                "hidden"
              ],
              "p13": [
                8.59,
                3.73,
                "hidden"
              ],
              "p14": [
                8.68,
                3.33,
                "hidden"
              ],
              "p15": [
                8.94,
                3.01,
                "hidden"
              ],
              "p16": [
                9.31,
                2.83,
                "hidden"
              ],
              "p17": [
                9.72,
                2.83,
                "hidden"
              ],
              "p18": [
                10,
                2.97,
                "hidden"
              ],
              "p19": [
                10,
                0.59,
                "hidden"
              ],
              "p20": [
                9.97,
                0.51,
                "hidden"
              ],
              "p21": [
                10,
                0.43,
                "hidden"
              ],
              "p22": [
                4.45,
                1.89,
                "hidden"
              ],
              "p23": [
                5.55,
                1.89,
                "hidden"
              ],
              "p24": [
                5.46,
                3.91,
                "hidden"
              ],
              "p25": [
                4.54,
                3.91,
                "hidden"
              ],
              "p26": [
                5.55,
                0.88,
                "hidden"
              ],
              "p27": [
                5.52,
                1.07,
                "hidden"
              ],
              "p28": [
                5.42,
                1.24,
                "hidden"
              ],
              "p29": [
                5.28,
                1.37,
                "hidden"
              ],
              "p30": [
                5.1,
                1.44,
                "hidden"
              ],
              "p31": [
                4.9,
                1.44,
                "hidden"
              ],
              "p32": [
                4.72,
                1.37,
                "hidden"
              ],
              "p33": [
                4.58,
                1.24,
                "hidden"
              ],
              "p34": [
                4.48,
                1.07,
                "hidden"
              ],
              "p35": [
                4.45,
                0.88,
                "hidden"
              ],
              "p36": [
                4.48,
                0.68,
                "hidden"
              ],
              "p37": [
                4.58,
                0.51,
                "hidden"
              ],
              "p38": [
                4.72,
                0.38,
                "hidden"
              ],
              "p39": [
                4.9,
                0.31,
                "hidden"
              ],
              "p40": [
                5.1,
                0.31,
                "hidden"
              ],
              "p41": [
                5.28,
                0.38,
                "hidden"
              ],
              "p42": [
                5.42,
                0.51,
                "hidden"
              ],
              "p43": [
                5.52,
                0.68,
                "hidden"
              ],
              "p44": [
                4.85,
                0.78,
                "hidden"
              ],
              "p45": [
                4.84,
                0.82,
                "hidden"
              ],
              "p46": [
                4.81,
                0.85,
                "hidden"
              ],
              "p47": [
                4.77,
                0.87,
                "hidden"
              ],
              "p48": [
                4.73,
                0.85,
                "hidden"
              ],
              "p49": [
                4.7,
                0.82,
                "hidden"
              ],
              "p50": [
                4.69,
                0.78,
                "hidden"
              ],
              "p51": [
                4.7,
                0.74,
                "hidden"
              ],
              "p52": [
                4.73,
                0.71,
                "hidden"
              ],
              "p53": [
                4.77,
                0.7,
                "hidden"
              ],
              "p54": [
                4.81,
                0.71,
                "hidden"
              ],
              "p55": [
                4.84,
                0.74,
                "hidden"
              ],
              "p56": [
                5.31,
                0.78,
                "hidden"
              ],
              "p57": [
                5.3,
                0.82,
                "hidden"
              ],
              "p58": [
                5.27,
                0.85,
                "hidden"
              ],
              "p59": [
                5.23,
                0.87,
                "hidden"
              ],
              "p60": [
                5.19,
                0.85,
                "hidden"
              ],
              "p61": [
                5.16,
                0.82,
                "hidden"
              ],
              "p62": [
                5.15,
                0.78,
                "hidden"
              ],
              "p63": [
                5.16,
                0.74,
                "hidden"
              ],
              "p64": [
                5.19,
                0.71,
                "hidden"
              ],
              "p65": [
                5.23,
                0.7,
                "hidden"
              ],
              "p66": [
                5.27,
                0.71,
                "hidden"
              ],
              "p67": [
                5.3,
                0.74,
                "hidden"
              ],
              "p68": [
                0,
                6.68,
                "hidden"
              ],
              "p69": [
                10,
                6.68,
                "hidden"
              ],
              "p70": [
                9.51,
                6.68,
                "hidden"
              ],
              "p71": [
                9.51,
                4.65,
                "hidden"
              ],
              "p72": [
                5,
                1.43,
                "hidden"
              ],
              "p73": [
                5,
                1.89,
                "hidden"
              ],
              "p74": [
                4.49,
                1.98,
                "hidden"
              ],
              "p75": [
                3.99,
                3.55,
                "hidden"
              ],
              "p76": [
                5.51,
                1.98,
                "hidden"
              ],
              "p77": [
                6.01,
                3.55,
                "hidden"
              ],
              "p78": [
                4.77,
                3.91,
                "hidden"
              ],
              "p79": [
                4.45,
                6.68,
                "hidden"
              ],
              "p80": [
                5.23,
                3.91,
                "hidden"
              ],
              "p81": [
                5.55,
                6.68,
                "hidden"
              ],
              "p82": [
                4.65,
                0.63,
                "hidden"
              ],
              "p83": [
                4.89,
                0.6,
                "hidden"
              ],
              "p84": [
                5.11,
                0.6,
                "hidden"
              ],
              "p85": [
                5.35,
                0.63,
                "hidden"
              ],
              "p86": [
                4.83,
                1.15,
                "hidden"
              ],
              "p87": [
                5.17,
                1.15,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p19",
                  "p20",
                  "p21"
                ],
                "fill": "yellow"
              },
              {
                "area": [
                  "p22",
                  "p23",
                  "p24",
                  "p25"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30",
                  "p31",
                  "p32",
                  "p33",
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p44",
                  "p45",
                  "p46",
                  "p47",
                  "p48",
                  "p49",
                  "p50",
                  "p51",
                  "p52",
                  "p53",
                  "p54",
                  "p55"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p56",
                  "p57",
                  "p58",
                  "p59",
                  "p60",
                  "p61",
                  "p62",
                  "p63",
                  "p64",
                  "p65",
                  "p66",
                  "p67"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p68",
                  "p69"
                ]
              },
              {
                "segment": [
                  "p70",
                  "p71"
                ]
              },
              {
                "segment": [
                  "p72",
                  "p73"
                ]
              },
              {
                "segment": [
                  "p74",
                  "p75"
                ]
              },
              {
                "segment": [
                  "p76",
                  "p77"
                ]
              },
              {
                "segment": [
                  "p78",
                  "p79"
                ]
              },
              {
                "segment": [
                  "p80",
                  "p81"
                ]
              },
              {
                "segment": [
                  "p82",
                  "p83"
                ]
              },
              {
                "segment": [
                  "p84",
                  "p85"
                ]
              },
              {
                "segment": [
                  "p86",
                  "p87"
                ]
              }
            ],
            "alt": "Une personne vue en entier, de la tête aux pieds, avec un peu du décor autour.",
            "caption": "Le plan moyen"
          },
          {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                4.19,
                2.69,
                "hidden"
              ],
              "p1": [
                5.81,
                2.69,
                "hidden"
              ],
              "p2": [
                5.67,
                5.65,
                "hidden"
              ],
              "p3": [
                4.33,
                5.65,
                "hidden"
              ],
              "p4": [
                5.81,
                1.21,
                "hidden"
              ],
              "p5": [
                5.76,
                1.5,
                "hidden"
              ],
              "p6": [
                5.62,
                1.75,
                "hidden"
              ],
              "p7": [
                5.4,
                1.93,
                "hidden"
              ],
              "p8": [
                5.14,
                2.03,
                "hidden"
              ],
              "p9": [
                4.86,
                2.03,
                "hidden"
              ],
              "p10": [
                4.6,
                1.93,
                "hidden"
              ],
              "p11": [
                4.38,
                1.75,
                "hidden"
              ],
              "p12": [
                4.24,
                1.5,
                "hidden"
              ],
              "p13": [
                4.19,
                1.21,
                "hidden"
              ],
              "p14": [
                4.24,
                0.93,
                "hidden"
              ],
              "p15": [
                4.38,
                0.68,
                "hidden"
              ],
              "p16": [
                4.6,
                0.49,
                "hidden"
              ],
              "p17": [
                4.86,
                0.39,
                "hidden"
              ],
              "p18": [
                5.14,
                0.39,
                "hidden"
              ],
              "p19": [
                5.4,
                0.49,
                "hidden"
              ],
              "p20": [
                5.62,
                0.68,
                "hidden"
              ],
              "p21": [
                5.76,
                0.93,
                "hidden"
              ],
              "p22": [
                4.78,
                1.08,
                "hidden"
              ],
              "p23": [
                4.77,
                1.14,
                "hidden"
              ],
              "p24": [
                4.72,
                1.18,
                "hidden"
              ],
              "p25": [
                4.66,
                1.2,
                "hidden"
              ],
              "p26": [
                4.6,
                1.18,
                "hidden"
              ],
              "p27": [
                4.56,
                1.14,
                "hidden"
              ],
              "p28": [
                4.54,
                1.08,
                "hidden"
              ],
              "p29": [
                4.56,
                1.02,
                "hidden"
              ],
              "p30": [
                4.6,
                0.97,
                "hidden"
              ],
              "p31": [
                4.66,
                0.96,
                "hidden"
              ],
              "p32": [
                4.72,
                0.97,
                "hidden"
              ],
              "p33": [
                4.77,
                1.02,
                "hidden"
              ],
              "p34": [
                5.46,
                1.08,
                "hidden"
              ],
              "p35": [
                5.44,
                1.14,
                "hidden"
              ],
              "p36": [
                5.4,
                1.18,
                "hidden"
              ],
              "p37": [
                5.34,
                1.2,
                "hidden"
              ],
              "p38": [
                5.28,
                1.18,
                "hidden"
              ],
              "p39": [
                5.23,
                1.14,
                "hidden"
              ],
              "p40": [
                5.22,
                1.08,
                "hidden"
              ],
              "p41": [
                5.23,
                1.02,
                "hidden"
              ],
              "p42": [
                5.28,
                0.97,
                "hidden"
              ],
              "p43": [
                5.34,
                0.96,
                "hidden"
              ],
              "p44": [
                5.4,
                0.97,
                "hidden"
              ],
              "p45": [
                5.44,
                1.02,
                "hidden"
              ],
              "p46": [
                5,
                2.02,
                "hidden"
              ],
              "p47": [
                5,
                2.69,
                "hidden"
              ],
              "p48": [
                4.26,
                2.83,
                "hidden"
              ],
              "p49": [
                3.52,
                5.12,
                "hidden"
              ],
              "p50": [
                5.74,
                2.83,
                "hidden"
              ],
              "p51": [
                6.48,
                5.12,
                "hidden"
              ],
              "p52": [
                4.66,
                5.65,
                "hidden"
              ],
              "p53": [
                4.51,
                7,
                "hidden"
              ],
              "p54": [
                5.34,
                5.65,
                "hidden"
              ],
              "p55": [
                5.49,
                7,
                "hidden"
              ],
              "p56": [
                4.49,
                0.85,
                "hidden"
              ],
              "p57": [
                4.84,
                0.81,
                "hidden"
              ],
              "p58": [
                5.16,
                0.81,
                "hidden"
              ],
              "p59": [
                5.51,
                0.85,
                "hidden"
              ],
              "p60": [
                4.76,
                1.62,
                "hidden"
              ],
              "p61": [
                5.24,
                1.62,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20",
                  "p21"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30",
                  "p31",
                  "p32",
                  "p33"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p46",
                  "p47"
                ]
              },
              {
                "segment": [
                  "p48",
                  "p49"
                ]
              },
              {
                "segment": [
                  "p50",
                  "p51"
                ]
              },
              {
                "segment": [
                  "p52",
                  "p53"
                ]
              },
              {
                "segment": [
                  "p54",
                  "p55"
                ]
              },
              {
                "segment": [
                  "p56",
                  "p57"
                ]
              },
              {
                "segment": [
                  "p58",
                  "p59"
                ]
              },
              {
                "segment": [
                  "p60",
                  "p61"
                ]
              }
            ],
            "alt": "Une personne coupée au niveau des cuisses.",
            "caption": "Le plan américain"
          },
          {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                3.99,
                3.29,
                "hidden"
              ],
              "p1": [
                6.01,
                3.29,
                "hidden"
              ],
              "p2": [
                5.84,
                7,
                "hidden"
              ],
              "p3": [
                4.16,
                7,
                "hidden"
              ],
              "p4": [
                6.01,
                1.43,
                "hidden"
              ],
              "p5": [
                5.95,
                1.79,
                "hidden"
              ],
              "p6": [
                5.78,
                2.11,
                "hidden"
              ],
              "p7": [
                5.51,
                2.34,
                "hidden"
              ],
              "p8": [
                5.18,
                2.46,
                "hidden"
              ],
              "p9": [
                4.82,
                2.46,
                "hidden"
              ],
              "p10": [
                4.49,
                2.34,
                "hidden"
              ],
              "p11": [
                4.22,
                2.11,
                "hidden"
              ],
              "p12": [
                4.05,
                1.79,
                "hidden"
              ],
              "p13": [
                3.99,
                1.43,
                "hidden"
              ],
              "p14": [
                4.05,
                1.08,
                "hidden"
              ],
              "p15": [
                4.22,
                0.76,
                "hidden"
              ],
              "p16": [
                4.49,
                0.53,
                "hidden"
              ],
              "p17": [
                4.82,
                0.4,
                "hidden"
              ],
              "p18": [
                5.18,
                0.4,
                "hidden"
              ],
              "p19": [
                5.51,
                0.53,
                "hidden"
              ],
              "p20": [
                5.78,
                0.76,
                "hidden"
              ],
              "p21": [
                5.95,
                1.08,
                "hidden"
              ],
              "p22": [
                4.73,
                1.27,
                "hidden"
              ],
              "p23": [
                4.71,
                1.34,
                "hidden"
              ],
              "p24": [
                4.65,
                1.4,
                "hidden"
              ],
              "p25": [
                4.58,
                1.42,
                "hidden"
              ],
              "p26": [
                4.5,
                1.4,
                "hidden"
              ],
              "p27": [
                4.45,
                1.34,
                "hidden"
              ],
              "p28": [
                4.43,
                1.27,
                "hidden"
              ],
              "p29": [
                4.45,
                1.19,
                "hidden"
              ],
              "p30": [
                4.5,
                1.13,
                "hidden"
              ],
              "p31": [
                4.58,
                1.11,
                "hidden"
              ],
              "p32": [
                4.65,
                1.13,
                "hidden"
              ],
              "p33": [
                4.71,
                1.19,
                "hidden"
              ],
              "p34": [
                5.57,
                1.27,
                "hidden"
              ],
              "p35": [
                5.55,
                1.34,
                "hidden"
              ],
              "p36": [
                5.5,
                1.4,
                "hidden"
              ],
              "p37": [
                5.42,
                1.42,
                "hidden"
              ],
              "p38": [
                5.35,
                1.4,
                "hidden"
              ],
              "p39": [
                5.29,
                1.34,
                "hidden"
              ],
              "p40": [
                5.27,
                1.27,
                "hidden"
              ],
              "p41": [
                5.29,
                1.19,
                "hidden"
              ],
              "p42": [
                5.35,
                1.13,
                "hidden"
              ],
              "p43": [
                5.42,
                1.11,
                "hidden"
              ],
              "p44": [
                5.5,
                1.13,
                "hidden"
              ],
              "p45": [
                5.55,
                1.19,
                "hidden"
              ],
              "p46": [
                5,
                2.45,
                "hidden"
              ],
              "p47": [
                5,
                3.29,
                "hidden"
              ],
              "p48": [
                4.07,
                3.46,
                "hidden"
              ],
              "p49": [
                3.14,
                6.33,
                "hidden"
              ],
              "p50": [
                5.93,
                3.46,
                "hidden"
              ],
              "p51": [
                6.86,
                6.33,
                "hidden"
              ],
              "p52": [
                4.36,
                0.98,
                "hidden"
              ],
              "p53": [
                4.8,
                0.93,
                "hidden"
              ],
              "p54": [
                5.2,
                0.93,
                "hidden"
              ],
              "p55": [
                5.64,
                0.98,
                "hidden"
              ],
              "p56": [
                4.7,
                1.94,
                "hidden"
              ],
              "p57": [
                5.3,
                1.94,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20",
                  "p21"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30",
                  "p31",
                  "p32",
                  "p33"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p46",
                  "p47"
                ]
              },
              {
                "segment": [
                  "p48",
                  "p49"
                ]
              },
              {
                "segment": [
                  "p50",
                  "p51"
                ]
              },
              {
                "segment": [
                  "p52",
                  "p53"
                ]
              },
              {
                "segment": [
                  "p54",
                  "p55"
                ]
              },
              {
                "segment": [
                  "p56",
                  "p57"
                ]
              }
            ],
            "alt": "Une personne coupée à la taille : la tête, les épaules et le buste.",
            "caption": "Le plan rapproché"
          },
          {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                7.21,
                3.13,
                "hidden"
              ],
              "p1": [
                7.08,
                3.91,
                "hidden"
              ],
              "p2": [
                6.69,
                4.6,
                "hidden"
              ],
              "p3": [
                6.11,
                5.11,
                "hidden"
              ],
              "p4": [
                5.38,
                5.38,
                "hidden"
              ],
              "p5": [
                4.62,
                5.38,
                "hidden"
              ],
              "p6": [
                3.89,
                5.11,
                "hidden"
              ],
              "p7": [
                3.31,
                4.6,
                "hidden"
              ],
              "p8": [
                2.92,
                3.91,
                "hidden"
              ],
              "p9": [
                2.79,
                3.13,
                "hidden"
              ],
              "p10": [
                2.92,
                2.35,
                "hidden"
              ],
              "p11": [
                3.31,
                1.66,
                "hidden"
              ],
              "p12": [
                3.89,
                1.15,
                "hidden"
              ],
              "p13": [
                4.62,
                0.88,
                "hidden"
              ],
              "p14": [
                5.38,
                0.88,
                "hidden"
              ],
              "p15": [
                6.11,
                1.15,
                "hidden"
              ],
              "p16": [
                6.69,
                1.66,
                "hidden"
              ],
              "p17": [
                7.08,
                2.35,
                "hidden"
              ],
              "p18": [
                4.41,
                2.76,
                "hidden"
              ],
              "p19": [
                4.37,
                2.93,
                "hidden"
              ],
              "p20": [
                4.24,
                3.05,
                "hidden"
              ],
              "p21": [
                4.08,
                3.09,
                "hidden"
              ],
              "p22": [
                3.91,
                3.05,
                "hidden"
              ],
              "p23": [
                3.79,
                2.93,
                "hidden"
              ],
              "p24": [
                3.75,
                2.76,
                "hidden"
              ],
              "p25": [
                3.79,
                2.6,
                "hidden"
              ],
              "p26": [
                3.91,
                2.48,
                "hidden"
              ],
              "p27": [
                4.08,
                2.43,
                "hidden"
              ],
              "p28": [
                4.24,
                2.48,
                "hidden"
              ],
              "p29": [
                4.37,
                2.6,
                "hidden"
              ],
              "p30": [
                6.25,
                2.76,
                "hidden"
              ],
              "p31": [
                6.21,
                2.93,
                "hidden"
              ],
              "p32": [
                6.09,
                3.05,
                "hidden"
              ],
              "p33": [
                5.92,
                3.09,
                "hidden"
              ],
              "p34": [
                5.76,
                3.05,
                "hidden"
              ],
              "p35": [
                5.63,
                2.93,
                "hidden"
              ],
              "p36": [
                5.59,
                2.76,
                "hidden"
              ],
              "p37": [
                5.63,
                2.6,
                "hidden"
              ],
              "p38": [
                5.76,
                2.48,
                "hidden"
              ],
              "p39": [
                5.92,
                2.43,
                "hidden"
              ],
              "p40": [
                6.09,
                2.48,
                "hidden"
              ],
              "p41": [
                6.21,
                2.6,
                "hidden"
              ],
              "p42": [
                5,
                5.34,
                "hidden"
              ],
              "p43": [
                5,
                7,
                "hidden"
              ],
              "p44": [
                3.6,
                2.14,
                "hidden"
              ],
              "p45": [
                4.56,
                2.03,
                "hidden"
              ],
              "p46": [
                5.44,
                2.03,
                "hidden"
              ],
              "p47": [
                6.4,
                2.14,
                "hidden"
              ],
              "p48": [
                4.34,
                4.24,
                "hidden"
              ],
              "p49": [
                5.66,
                4.24,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3",
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p18",
                  "p19",
                  "p20",
                  "p21",
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27",
                  "p28",
                  "p29"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p30",
                  "p31",
                  "p32",
                  "p33",
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p42",
                  "p43"
                ]
              },
              {
                "segment": [
                  "p44",
                  "p45"
                ]
              },
              {
                "segment": [
                  "p46",
                  "p47"
                ]
              },
              {
                "segment": [
                  "p48",
                  "p49"
                ]
              }
            ],
            "alt": "Le visage d'une personne remplit l'image.",
            "caption": "Le gros plan"
          },
          {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                10,
                0,
                "hidden"
              ],
              "p1": [
                10,
                7,
                "hidden"
              ],
              "p2": [
                0,
                7,
                "hidden"
              ],
              "p3": [
                0,
                0,
                "hidden"
              ],
              "p4": [
                3.13,
                3.15,
                "hidden"
              ],
              "p5": [
                2.99,
                3.68,
                "hidden"
              ],
              "p6": [
                2.61,
                4.06,
                "hidden"
              ],
              "p7": [
                2.08,
                4.2,
                "hidden"
              ],
              "p8": [
                1.56,
                4.06,
                "hidden"
              ],
              "p9": [
                1.17,
                3.68,
                "hidden"
              ],
              "p10": [
                1.03,
                3.15,
                "hidden"
              ],
              "p11": [
                1.17,
                2.63,
                "hidden"
              ],
              "p12": [
                1.56,
                2.24,
                "hidden"
              ],
              "p13": [
                2.08,
                2.1,
                "hidden"
              ],
              "p14": [
                2.61,
                2.24,
                "hidden"
              ],
              "p15": [
                2.99,
                2.63,
                "hidden"
              ],
              "p16": [
                8.97,
                3.15,
                "hidden"
              ],
              "p17": [
                8.83,
                3.68,
                "hidden"
              ],
              "p18": [
                8.44,
                4.06,
                "hidden"
              ],
              "p19": [
                7.92,
                4.2,
                "hidden"
              ],
              "p20": [
                7.39,
                4.06,
                "hidden"
              ],
              "p21": [
                7.01,
                3.68,
                "hidden"
              ],
              "p22": [
                6.87,
                3.15,
                "hidden"
              ],
              "p23": [
                7.01,
                2.63,
                "hidden"
              ],
              "p24": [
                7.39,
                2.24,
                "hidden"
              ],
              "p25": [
                7.92,
                2.1,
                "hidden"
              ],
              "p26": [
                8.44,
                2.24,
                "hidden"
              ],
              "p27": [
                8.83,
                2.63,
                "hidden"
              ],
              "p28": [
                0.57,
                1.17,
                "hidden"
              ],
              "p29": [
                3.6,
                0.82,
                "hidden"
              ],
              "p30": [
                6.4,
                0.82,
                "hidden"
              ],
              "p31": [
                9.43,
                1.17,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20",
                  "p21",
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p28",
                  "p29"
                ]
              },
              {
                "segment": [
                  "p30",
                  "p31"
                ]
              }
            ],
            "alt": "Seulement les yeux et les sourcils d'une personne remplissent l'image.",
            "caption": "Le très gros plan"
          }
        ]
      },
      "exercises": [
        {
          "id": "359d7605-0162-4863-aa6a-d2d18abca2aa",
          "type": "mcq",
          "prompt": "Quel est ce plan ?",
          "figure": {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                0.43,
                4,
                "hidden"
              ],
              "p1": [
                2.14,
                4,
                "hidden"
              ],
              "p2": [
                2.14,
                6.14,
                "hidden"
              ],
              "p3": [
                0.43,
                6.14,
                "hidden"
              ],
              "p4": [
                0.29,
                4,
                "hidden"
              ],
              "p5": [
                1.29,
                3.14,
                "hidden"
              ],
              "p6": [
                2.29,
                4,
                "hidden"
              ],
              "p7": [
                9.21,
                3.86,
                "hidden"
              ],
              "p8": [
                9.14,
                4.17,
                "hidden"
              ],
              "p9": [
                8.95,
                4.42,
                "hidden"
              ],
              "p10": [
                8.66,
                4.55,
                "hidden"
              ],
              "p11": [
                8.34,
                4.55,
                "hidden"
              ],
              "p12": [
                8.05,
                4.42,
                "hidden"
              ],
              "p13": [
                7.86,
                4.17,
                "hidden"
              ],
              "p14": [
                7.79,
                3.86,
                "hidden"
              ],
              "p15": [
                7.86,
                3.55,
                "hidden"
              ],
              "p16": [
                8.05,
                3.3,
                "hidden"
              ],
              "p17": [
                8.34,
                3.16,
                "hidden"
              ],
              "p18": [
                8.66,
                3.16,
                "hidden"
              ],
              "p19": [
                8.95,
                3.3,
                "hidden"
              ],
              "p20": [
                9.14,
                3.55,
                "hidden"
              ],
              "p21": [
                9.57,
                1.36,
                "hidden"
              ],
              "p22": [
                9.5,
                1.57,
                "hidden"
              ],
              "p23": [
                9.32,
                1.7,
                "hidden"
              ],
              "p24": [
                9.1,
                1.7,
                "hidden"
              ],
              "p25": [
                8.93,
                1.57,
                "hidden"
              ],
              "p26": [
                8.86,
                1.36,
                "hidden"
              ],
              "p27": [
                8.93,
                1.15,
                "hidden"
              ],
              "p28": [
                9.1,
                1.02,
                "hidden"
              ],
              "p29": [
                9.32,
                1.02,
                "hidden"
              ],
              "p30": [
                9.5,
                1.15,
                "hidden"
              ],
              "p31": [
                4.57,
                2.43,
                "hidden"
              ],
              "p32": [
                5.43,
                2.43,
                "hidden"
              ],
              "p33": [
                5.36,
                4,
                "hidden"
              ],
              "p34": [
                4.64,
                4,
                "hidden"
              ],
              "p35": [
                5.43,
                1.64,
                "hidden"
              ],
              "p36": [
                5.4,
                1.79,
                "hidden"
              ],
              "p37": [
                5.33,
                1.93,
                "hidden"
              ],
              "p38": [
                5.21,
                2.03,
                "hidden"
              ],
              "p39": [
                5.07,
                2.08,
                "hidden"
              ],
              "p40": [
                4.93,
                2.08,
                "hidden"
              ],
              "p41": [
                4.79,
                2.03,
                "hidden"
              ],
              "p42": [
                4.67,
                1.93,
                "hidden"
              ],
              "p43": [
                4.6,
                1.79,
                "hidden"
              ],
              "p44": [
                4.57,
                1.64,
                "hidden"
              ],
              "p45": [
                4.6,
                1.49,
                "hidden"
              ],
              "p46": [
                4.67,
                1.36,
                "hidden"
              ],
              "p47": [
                4.79,
                1.26,
                "hidden"
              ],
              "p48": [
                4.93,
                1.21,
                "hidden"
              ],
              "p49": [
                5.07,
                1.21,
                "hidden"
              ],
              "p50": [
                5.21,
                1.26,
                "hidden"
              ],
              "p51": [
                5.33,
                1.36,
                "hidden"
              ],
              "p52": [
                5.4,
                1.49,
                "hidden"
              ],
              "p53": [
                4.89,
                1.57,
                "hidden"
              ],
              "p54": [
                4.88,
                1.6,
                "hidden"
              ],
              "p55": [
                4.85,
                1.63,
                "hidden"
              ],
              "p56": [
                4.82,
                1.64,
                "hidden"
              ],
              "p57": [
                4.79,
                1.63,
                "hidden"
              ],
              "p58": [
                4.77,
                1.6,
                "hidden"
              ],
              "p59": [
                4.76,
                1.57,
                "hidden"
              ],
              "p60": [
                4.77,
                1.54,
                "hidden"
              ],
              "p61": [
                4.79,
                1.52,
                "hidden"
              ],
              "p62": [
                4.82,
                1.51,
                "hidden"
              ],
              "p63": [
                4.85,
                1.52,
                "hidden"
              ],
              "p64": [
                4.88,
                1.54,
                "hidden"
              ],
              "p65": [
                5.24,
                1.57,
                "hidden"
              ],
              "p66": [
                5.23,
                1.6,
                "hidden"
              ],
              "p67": [
                5.21,
                1.63,
                "hidden"
              ],
              "p68": [
                5.18,
                1.64,
                "hidden"
              ],
              "p69": [
                5.15,
                1.63,
                "hidden"
              ],
              "p70": [
                5.12,
                1.6,
                "hidden"
              ],
              "p71": [
                5.11,
                1.57,
                "hidden"
              ],
              "p72": [
                5.12,
                1.54,
                "hidden"
              ],
              "p73": [
                5.15,
                1.52,
                "hidden"
              ],
              "p74": [
                5.18,
                1.51,
                "hidden"
              ],
              "p75": [
                5.21,
                1.52,
                "hidden"
              ],
              "p76": [
                5.23,
                1.54,
                "hidden"
              ],
              "p77": [
                0.14,
                6.14,
                "hidden"
              ],
              "p78": [
                9.86,
                6.14,
                "hidden"
              ],
              "p79": [
                8.5,
                6.14,
                "hidden"
              ],
              "p80": [
                8.5,
                4.57,
                "hidden"
              ],
              "p81": [
                5,
                2.07,
                "hidden"
              ],
              "p82": [
                5,
                2.43,
                "hidden"
              ],
              "p83": [
                4.61,
                2.5,
                "hidden"
              ],
              "p84": [
                4.21,
                3.71,
                "hidden"
              ],
              "p85": [
                5.39,
                2.5,
                "hidden"
              ],
              "p86": [
                5.79,
                3.71,
                "hidden"
              ],
              "p87": [
                4.82,
                4,
                "hidden"
              ],
              "p88": [
                4.57,
                6.14,
                "hidden"
              ],
              "p89": [
                5.18,
                4,
                "hidden"
              ],
              "p90": [
                5.43,
                6.14,
                "hidden"
              ],
              "p91": [
                4.73,
                1.45,
                "hidden"
              ],
              "p92": [
                4.91,
                1.43,
                "hidden"
              ],
              "p93": [
                5.09,
                1.43,
                "hidden"
              ],
              "p94": [
                5.27,
                1.45,
                "hidden"
              ],
              "p95": [
                4.87,
                1.86,
                "hidden"
              ],
              "p96": [
                5.13,
                1.86,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30"
                ],
                "fill": "yellow"
              },
              {
                "area": [
                  "p31",
                  "p32",
                  "p33",
                  "p34"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45",
                  "p46",
                  "p47",
                  "p48",
                  "p49",
                  "p50",
                  "p51",
                  "p52"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p53",
                  "p54",
                  "p55",
                  "p56",
                  "p57",
                  "p58",
                  "p59",
                  "p60",
                  "p61",
                  "p62",
                  "p63",
                  "p64"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p65",
                  "p66",
                  "p67",
                  "p68",
                  "p69",
                  "p70",
                  "p71",
                  "p72",
                  "p73",
                  "p74",
                  "p75",
                  "p76"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p77",
                  "p78"
                ]
              },
              {
                "segment": [
                  "p79",
                  "p80"
                ]
              },
              {
                "segment": [
                  "p81",
                  "p82"
                ]
              },
              {
                "segment": [
                  "p83",
                  "p84"
                ]
              },
              {
                "segment": [
                  "p85",
                  "p86"
                ]
              },
              {
                "segment": [
                  "p87",
                  "p88"
                ]
              },
              {
                "segment": [
                  "p89",
                  "p90"
                ]
              },
              {
                "segment": [
                  "p91",
                  "p92"
                ]
              },
              {
                "segment": [
                  "p93",
                  "p94"
                ]
              },
              {
                "segment": [
                  "p95",
                  "p96"
                ]
              }
            ],
            "alt": "Une petite personne debout au milieu d'un paysage : une maison, un arbre, le soleil."
          },
          "options": [
            "le plan d'ensemble",
            "le plan moyen",
            "le gros plan"
          ],
          "answer": 0,
          "explanation": "On voit tout le **décor** : c'est le **plan d'ensemble**."
        },
        {
          "id": "96c6403b-a5fe-4a4c-8696-470099d66119",
          "type": "mcq",
          "prompt": "Quel est ce plan ?",
          "figure": {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                4.19,
                2.69,
                "hidden"
              ],
              "p1": [
                5.81,
                2.69,
                "hidden"
              ],
              "p2": [
                5.67,
                5.65,
                "hidden"
              ],
              "p3": [
                4.33,
                5.65,
                "hidden"
              ],
              "p4": [
                5.81,
                1.21,
                "hidden"
              ],
              "p5": [
                5.76,
                1.5,
                "hidden"
              ],
              "p6": [
                5.62,
                1.75,
                "hidden"
              ],
              "p7": [
                5.4,
                1.93,
                "hidden"
              ],
              "p8": [
                5.14,
                2.03,
                "hidden"
              ],
              "p9": [
                4.86,
                2.03,
                "hidden"
              ],
              "p10": [
                4.6,
                1.93,
                "hidden"
              ],
              "p11": [
                4.38,
                1.75,
                "hidden"
              ],
              "p12": [
                4.24,
                1.5,
                "hidden"
              ],
              "p13": [
                4.19,
                1.21,
                "hidden"
              ],
              "p14": [
                4.24,
                0.93,
                "hidden"
              ],
              "p15": [
                4.38,
                0.68,
                "hidden"
              ],
              "p16": [
                4.6,
                0.49,
                "hidden"
              ],
              "p17": [
                4.86,
                0.39,
                "hidden"
              ],
              "p18": [
                5.14,
                0.39,
                "hidden"
              ],
              "p19": [
                5.4,
                0.49,
                "hidden"
              ],
              "p20": [
                5.62,
                0.68,
                "hidden"
              ],
              "p21": [
                5.76,
                0.93,
                "hidden"
              ],
              "p22": [
                4.78,
                1.08,
                "hidden"
              ],
              "p23": [
                4.77,
                1.14,
                "hidden"
              ],
              "p24": [
                4.72,
                1.18,
                "hidden"
              ],
              "p25": [
                4.66,
                1.2,
                "hidden"
              ],
              "p26": [
                4.6,
                1.18,
                "hidden"
              ],
              "p27": [
                4.56,
                1.14,
                "hidden"
              ],
              "p28": [
                4.54,
                1.08,
                "hidden"
              ],
              "p29": [
                4.56,
                1.02,
                "hidden"
              ],
              "p30": [
                4.6,
                0.97,
                "hidden"
              ],
              "p31": [
                4.66,
                0.96,
                "hidden"
              ],
              "p32": [
                4.72,
                0.97,
                "hidden"
              ],
              "p33": [
                4.77,
                1.02,
                "hidden"
              ],
              "p34": [
                5.46,
                1.08,
                "hidden"
              ],
              "p35": [
                5.44,
                1.14,
                "hidden"
              ],
              "p36": [
                5.4,
                1.18,
                "hidden"
              ],
              "p37": [
                5.34,
                1.2,
                "hidden"
              ],
              "p38": [
                5.28,
                1.18,
                "hidden"
              ],
              "p39": [
                5.23,
                1.14,
                "hidden"
              ],
              "p40": [
                5.22,
                1.08,
                "hidden"
              ],
              "p41": [
                5.23,
                1.02,
                "hidden"
              ],
              "p42": [
                5.28,
                0.97,
                "hidden"
              ],
              "p43": [
                5.34,
                0.96,
                "hidden"
              ],
              "p44": [
                5.4,
                0.97,
                "hidden"
              ],
              "p45": [
                5.44,
                1.02,
                "hidden"
              ],
              "p46": [
                5,
                2.02,
                "hidden"
              ],
              "p47": [
                5,
                2.69,
                "hidden"
              ],
              "p48": [
                4.26,
                2.83,
                "hidden"
              ],
              "p49": [
                3.52,
                5.12,
                "hidden"
              ],
              "p50": [
                5.74,
                2.83,
                "hidden"
              ],
              "p51": [
                6.48,
                5.12,
                "hidden"
              ],
              "p52": [
                4.66,
                5.65,
                "hidden"
              ],
              "p53": [
                4.51,
                7,
                "hidden"
              ],
              "p54": [
                5.34,
                5.65,
                "hidden"
              ],
              "p55": [
                5.49,
                7,
                "hidden"
              ],
              "p56": [
                4.49,
                0.85,
                "hidden"
              ],
              "p57": [
                4.84,
                0.81,
                "hidden"
              ],
              "p58": [
                5.16,
                0.81,
                "hidden"
              ],
              "p59": [
                5.51,
                0.85,
                "hidden"
              ],
              "p60": [
                4.76,
                1.62,
                "hidden"
              ],
              "p61": [
                5.24,
                1.62,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20",
                  "p21"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30",
                  "p31",
                  "p32",
                  "p33"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p46",
                  "p47"
                ]
              },
              {
                "segment": [
                  "p48",
                  "p49"
                ]
              },
              {
                "segment": [
                  "p50",
                  "p51"
                ]
              },
              {
                "segment": [
                  "p52",
                  "p53"
                ]
              },
              {
                "segment": [
                  "p54",
                  "p55"
                ]
              },
              {
                "segment": [
                  "p56",
                  "p57"
                ]
              },
              {
                "segment": [
                  "p58",
                  "p59"
                ]
              },
              {
                "segment": [
                  "p60",
                  "p61"
                ]
              }
            ],
            "alt": "Une personne coupée au niveau des cuisses."
          },
          "options": [
            "le plan moyen",
            "le plan rapproché",
            "le gros plan",
            "le plan américain"
          ],
          "answer": 3,
          "explanation": "Le personnage est coupé **au niveau des cuisses** : **plan américain**."
        },
        {
          "id": "c4c33399-f940-48ce-8157-0b29fc5a4d70",
          "type": "mcq",
          "prompt": "Quel est ce plan ?",
          "figure": {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                3.99,
                3.29,
                "hidden"
              ],
              "p1": [
                6.01,
                3.29,
                "hidden"
              ],
              "p2": [
                5.84,
                7,
                "hidden"
              ],
              "p3": [
                4.16,
                7,
                "hidden"
              ],
              "p4": [
                6.01,
                1.43,
                "hidden"
              ],
              "p5": [
                5.95,
                1.79,
                "hidden"
              ],
              "p6": [
                5.78,
                2.11,
                "hidden"
              ],
              "p7": [
                5.51,
                2.34,
                "hidden"
              ],
              "p8": [
                5.18,
                2.46,
                "hidden"
              ],
              "p9": [
                4.82,
                2.46,
                "hidden"
              ],
              "p10": [
                4.49,
                2.34,
                "hidden"
              ],
              "p11": [
                4.22,
                2.11,
                "hidden"
              ],
              "p12": [
                4.05,
                1.79,
                "hidden"
              ],
              "p13": [
                3.99,
                1.43,
                "hidden"
              ],
              "p14": [
                4.05,
                1.08,
                "hidden"
              ],
              "p15": [
                4.22,
                0.76,
                "hidden"
              ],
              "p16": [
                4.49,
                0.53,
                "hidden"
              ],
              "p17": [
                4.82,
                0.4,
                "hidden"
              ],
              "p18": [
                5.18,
                0.4,
                "hidden"
              ],
              "p19": [
                5.51,
                0.53,
                "hidden"
              ],
              "p20": [
                5.78,
                0.76,
                "hidden"
              ],
              "p21": [
                5.95,
                1.08,
                "hidden"
              ],
              "p22": [
                4.73,
                1.27,
                "hidden"
              ],
              "p23": [
                4.71,
                1.34,
                "hidden"
              ],
              "p24": [
                4.65,
                1.4,
                "hidden"
              ],
              "p25": [
                4.58,
                1.42,
                "hidden"
              ],
              "p26": [
                4.5,
                1.4,
                "hidden"
              ],
              "p27": [
                4.45,
                1.34,
                "hidden"
              ],
              "p28": [
                4.43,
                1.27,
                "hidden"
              ],
              "p29": [
                4.45,
                1.19,
                "hidden"
              ],
              "p30": [
                4.5,
                1.13,
                "hidden"
              ],
              "p31": [
                4.58,
                1.11,
                "hidden"
              ],
              "p32": [
                4.65,
                1.13,
                "hidden"
              ],
              "p33": [
                4.71,
                1.19,
                "hidden"
              ],
              "p34": [
                5.57,
                1.27,
                "hidden"
              ],
              "p35": [
                5.55,
                1.34,
                "hidden"
              ],
              "p36": [
                5.5,
                1.4,
                "hidden"
              ],
              "p37": [
                5.42,
                1.42,
                "hidden"
              ],
              "p38": [
                5.35,
                1.4,
                "hidden"
              ],
              "p39": [
                5.29,
                1.34,
                "hidden"
              ],
              "p40": [
                5.27,
                1.27,
                "hidden"
              ],
              "p41": [
                5.29,
                1.19,
                "hidden"
              ],
              "p42": [
                5.35,
                1.13,
                "hidden"
              ],
              "p43": [
                5.42,
                1.11,
                "hidden"
              ],
              "p44": [
                5.5,
                1.13,
                "hidden"
              ],
              "p45": [
                5.55,
                1.19,
                "hidden"
              ],
              "p46": [
                5,
                2.45,
                "hidden"
              ],
              "p47": [
                5,
                3.29,
                "hidden"
              ],
              "p48": [
                4.07,
                3.46,
                "hidden"
              ],
              "p49": [
                3.14,
                6.33,
                "hidden"
              ],
              "p50": [
                5.93,
                3.46,
                "hidden"
              ],
              "p51": [
                6.86,
                6.33,
                "hidden"
              ],
              "p52": [
                4.36,
                0.98,
                "hidden"
              ],
              "p53": [
                4.8,
                0.93,
                "hidden"
              ],
              "p54": [
                5.2,
                0.93,
                "hidden"
              ],
              "p55": [
                5.64,
                0.98,
                "hidden"
              ],
              "p56": [
                4.7,
                1.94,
                "hidden"
              ],
              "p57": [
                5.3,
                1.94,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20",
                  "p21"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27",
                  "p28",
                  "p29",
                  "p30",
                  "p31",
                  "p32",
                  "p33"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p34",
                  "p35",
                  "p36",
                  "p37",
                  "p38",
                  "p39",
                  "p40",
                  "p41",
                  "p42",
                  "p43",
                  "p44",
                  "p45"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p46",
                  "p47"
                ]
              },
              {
                "segment": [
                  "p48",
                  "p49"
                ]
              },
              {
                "segment": [
                  "p50",
                  "p51"
                ]
              },
              {
                "segment": [
                  "p52",
                  "p53"
                ]
              },
              {
                "segment": [
                  "p54",
                  "p55"
                ]
              },
              {
                "segment": [
                  "p56",
                  "p57"
                ]
              }
            ],
            "alt": "Une personne coupée à la taille : la tête, les épaules et le buste."
          },
          "options": [
            "le plan rapproché",
            "le plan moyen",
            "le plan américain",
            "le gros plan"
          ],
          "answer": 0,
          "explanation": "Le personnage est coupé **à la taille** : **plan rapproché**."
        },
        {
          "id": "14701428-41e5-4387-9efa-e8ee02196e9c",
          "type": "mcq",
          "prompt": "Quel est ce plan ?",
          "figure": {
            "w": 10,
            "h": 7,
            "points": {
              "p0": [
                10,
                0,
                "hidden"
              ],
              "p1": [
                10,
                7,
                "hidden"
              ],
              "p2": [
                0,
                7,
                "hidden"
              ],
              "p3": [
                0,
                0,
                "hidden"
              ],
              "p4": [
                3.13,
                3.15,
                "hidden"
              ],
              "p5": [
                2.99,
                3.68,
                "hidden"
              ],
              "p6": [
                2.61,
                4.06,
                "hidden"
              ],
              "p7": [
                2.08,
                4.2,
                "hidden"
              ],
              "p8": [
                1.56,
                4.06,
                "hidden"
              ],
              "p9": [
                1.17,
                3.68,
                "hidden"
              ],
              "p10": [
                1.03,
                3.15,
                "hidden"
              ],
              "p11": [
                1.17,
                2.63,
                "hidden"
              ],
              "p12": [
                1.56,
                2.24,
                "hidden"
              ],
              "p13": [
                2.08,
                2.1,
                "hidden"
              ],
              "p14": [
                2.61,
                2.24,
                "hidden"
              ],
              "p15": [
                2.99,
                2.63,
                "hidden"
              ],
              "p16": [
                8.97,
                3.15,
                "hidden"
              ],
              "p17": [
                8.83,
                3.68,
                "hidden"
              ],
              "p18": [
                8.44,
                4.06,
                "hidden"
              ],
              "p19": [
                7.92,
                4.2,
                "hidden"
              ],
              "p20": [
                7.39,
                4.06,
                "hidden"
              ],
              "p21": [
                7.01,
                3.68,
                "hidden"
              ],
              "p22": [
                6.87,
                3.15,
                "hidden"
              ],
              "p23": [
                7.01,
                2.63,
                "hidden"
              ],
              "p24": [
                7.39,
                2.24,
                "hidden"
              ],
              "p25": [
                7.92,
                2.1,
                "hidden"
              ],
              "p26": [
                8.44,
                2.24,
                "hidden"
              ],
              "p27": [
                8.83,
                2.63,
                "hidden"
              ],
              "p28": [
                0.57,
                1.17,
                "hidden"
              ],
              "p29": [
                3.6,
                0.82,
                "hidden"
              ],
              "p30": [
                6.4,
                0.82,
                "hidden"
              ],
              "p31": [
                9.43,
                1.17,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p0",
                  "p1",
                  "p2",
                  "p3"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15"
                ],
                "fill": "dark"
              },
              {
                "area": [
                  "p16",
                  "p17",
                  "p18",
                  "p19",
                  "p20",
                  "p21",
                  "p22",
                  "p23",
                  "p24",
                  "p25",
                  "p26",
                  "p27"
                ],
                "fill": "dark"
              },
              {
                "segment": [
                  "p28",
                  "p29"
                ]
              },
              {
                "segment": [
                  "p30",
                  "p31"
                ]
              }
            ],
            "alt": "Seulement les yeux et les sourcils d'une personne remplissent l'image."
          },
          "options": [
            "le gros plan",
            "le plan rapproché",
            "le très gros plan"
          ],
          "answer": 2,
          "explanation": "Seulement **une partie du visage** : **très gros plan**."
        },
        {
          "id": "c908fc0a-8ceb-4a17-ab66-d999b84bffe9",
          "type": "order",
          "prompt": "Range les plans du plus large au plus serré.",
          "words": [
            "plan d'ensemble",
            "plan moyen",
            "plan américain",
            "plan rapproché",
            "gros plan",
            "très gros plan"
          ],
          "translation": "ensemble → moyen → américain → rapproché → gros plan → très gros plan",
          "explanation": "Du décor entier jusqu'à une partie du visage."
        },
        {
          "id": "2ab31b0f-6628-424b-8957-2e9c0528459b",
          "type": "match",
          "prompt": "Relie chaque plan à son usage.",
          "pairs": [
            {
              "left": "plan d'ensemble",
              "right": "situer le lieu"
            },
            {
              "left": "plan moyen",
              "right": "montrer l'action"
            },
            {
              "left": "plan américain",
              "right": "un duel de western"
            },
            {
              "left": "plan rapproché",
              "right": "une discussion"
            },
            {
              "left": "gros plan",
              "right": "une émotion"
            }
          ],
          "explanation": "Plus le plan est serré, plus il montre l'**émotion** ; plus il est large, plus il montre le **décor**."
        },
        {
          "id": "598edb1c-0019-4ae7-a8b9-09c7d8257896",
          "type": "mcq",
          "prompt": "Pour montrer la peur sur le visage d'un personnage, on choisit…",
          "options": [
            "le plan américain",
            "le plan d'ensemble",
            "le gros plan",
            "le plan moyen"
          ],
          "answer": 2,
          "explanation": "Le **gros plan** montre le visage et insiste sur l'**émotion**."
        },
        {
          "id": "8b66271c-5e37-4e96-a81d-7b95b480d61a",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Personnage coupé à la taille : c'est le plan ___.",
          "answers": [
            "rapproché"
          ],
          "explanation": "Coupé **à la taille** : plan **rapproché**."
        },
        {
          "id": "57b8e727-585c-4bc4-ba28-6ee6483baf58",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "plan",
            "rapproché",
            "coupe",
            "le",
            "personnage",
            "au",
            "niveau",
            "des",
            "cuisses",
            "."
          ],
          "wrongIndex": 2,
          "correction": "américain",
          "explanation": "Coupé au niveau des **cuisses** : plan **américain**. Le plan rapproché coupe à la taille."
        }
      ]
    },
    {
      "id": "voix-passive",
      "title": "La voix passive",
      "subtitle": "Le sujet subit l'action",
      "icon": "🔄",
      "color": "#1D4ED8",
      "lesson": {
        "title": "Reconnaître la voix passive",
        "points": [
          "À la **voix passive**, le sujet **subit** l'action : « La souris est mangée par le chat. »",
          "Forme : l'auxiliaire **être** + le **participe passé**. Le participe passé s'accorde avec le sujet : « Les lettres sont envoyées. »",
          "Le **complément d'agent** fait l'action. Il est introduit par **par** ou **de**, et il n'est pas obligatoire.",
          "Piège : « Elle est partie » n'est pas passif. C'est le passé composé de partir : le sujet fait l'action."
        ],
        "examples": [
          "Juliette est aimée **de Roméo**. (complément d'agent avec de)",
          "Les délégués ont été élus. (pas de complément d'agent)"
        ]
      },
      "exercises": [
        {
          "id": "08ecca3b-3017-4319-98ff-eecab5ae1482",
          "type": "sort",
          "prompt": "Voix active ou voix passive ?",
          "categories": [
            {
              "id": "act",
              "label": "➡️ Active"
            },
            {
              "id": "pass",
              "label": "🔄 Passive"
            }
          ],
          "items": [
            {
              "text": "Le chat mange la souris.",
              "cat": "act"
            },
            {
              "text": "Le principal reçoit les délégués.",
              "cat": "act"
            },
            {
              "text": "Elle est partie ce matin.",
              "cat": "act"
            },
            {
              "text": "La souris est mangée par le chat.",
              "cat": "pass"
            },
            {
              "text": "Le héros fut terrifié par une apparition.",
              "cat": "pass"
            },
            {
              "text": "Les délégués ont été élus.",
              "cat": "pass"
            }
          ],
          "explanation": "À la voix **passive**, le sujet **subit** l'action. « Elle est partie » : le sujet fait l'action, c'est un passé composé actif."
        },
        {
          "id": "80915e69-c405-4c3f-a094-045722b432b5",
          "type": "mcq",
          "prompt": "Quel auxiliaire forme la voix passive ?",
          "options": [
            "être",
            "avoir",
            "aller",
            "faire"
          ],
          "answer": 0,
          "explanation": "Voix passive : **être** + participe passé."
        },
        {
          "id": "2e0faa69-365a-460e-b8f0-59033d8db9c4",
          "type": "mcq",
          "prompt": "« La souris est mangée par le chat. » Qui fait l'action ?",
          "options": [
            "personne",
            "la souris",
            "le chat"
          ],
          "answer": 2,
          "explanation": "**Par le chat** est le complément d'agent : c'est lui qui fait l'action."
        },
        {
          "id": "21ae9088-f978-4c86-b788-15685c6107c7",
          "type": "mcq",
          "prompt": "Quel est le complément d'agent dans « Juliette est aimée de Roméo » ?",
          "options": [
            "Juliette",
            "est aimée",
            "de Roméo"
          ],
          "answer": 2,
          "explanation": "Le complément d'agent peut être introduit par **de**."
        },
        {
          "id": "9422721a-1e5f-4a13-8a4c-14a73a6215af",
          "type": "mcq",
          "prompt": "« Les délégués ont été élus. » Quel est le complément d'agent ?",
          "options": [
            "Il n'y en a pas",
            "les délégués",
            "ont été"
          ],
          "answer": 0,
          "explanation": "Le complément d'agent **n'est pas obligatoire** : ici, on ne dit pas qui a élu."
        },
        {
          "id": "4c2764ae-be37-452d-b17c-d038198d4cfe",
          "type": "mcq",
          "prompt": "Quels mots introduisent le complément d'agent ?",
          "options": [
            "par ou de",
            "à ou pour",
            "qui ou que"
          ],
          "answer": 0,
          "explanation": "Le complément d'agent commence par **par** ou **de**."
        },
        {
          "id": "4972840f-0ce8-4bbf-b5df-725d7e3aca42",
          "type": "mcq",
          "prompt": "« Elle est arrivée en retard. » Ce verbe est…",
          "options": [
            "à la voix active",
            "à la voix passive"
          ],
          "answer": 0,
          "explanation": "C'est le **passé composé** d'arriver : le sujet fait l'action. Voix **active**."
        },
        {
          "id": "03b519c0-8cdc-444d-9114-5ed14e3f9df8",
          "type": "fill",
          "prompt": "Complète avec le participe passé de recevoir.",
          "sentence": "Les délégués sont ___ par le principal.",
          "answers": [
            "reçus"
          ],
          "explanation": "Le participe passé s'accorde avec le sujet **les délégués** : **reçus**.",
          "hint": "Masculin pluriel."
        },
        {
          "id": "f92061b6-0358-4e06-a1cf-96c69e0dee18",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "La",
            "souris",
            "est",
            "mangé",
            "par",
            "le",
            "chat",
            "."
          ],
          "wrongIndex": 3,
          "correction": "mangée",
          "explanation": "Le participe passé s'accorde avec le sujet **la souris** : mangé**e**."
        }
      ]
    },
    {
      "id": "passive-active",
      "title": "Temps et transformation",
      "subtitle": "Passer de la voix passive à la voix active",
      "icon": "↔️",
      "color": "#6D28D9",
      "lesson": {
        "title": "Le temps et la transformation",
        "points": [
          "Le temps du verbe passif est celui de l'auxiliaire **être** :\n- il **est** vu : présent\n- il **a été** vu : passé composé\n- il **était** vu : imparfait\n- il **fut** vu : passé simple\n- il **sera** vu : futur simple",
          "Pour passer à la voix active :\n1. le complément d'agent devient le sujet\n2. le sujet devient le COD\n3. le verbe garde le même temps",
          "Sans complément d'agent, le sujet de la voix active est **on**."
        ],
        "examples": [
          "La souris est mangée par le chat. → Le chat mange la souris.",
          "Le voleur a été arrêté par la police. → La police a arrêté le voleur.",
          "Les délégués ont été élus. → On a élu les délégués."
        ]
      },
      "exercises": [
        {
          "id": "642cd6c1-3406-4dc9-9fce-c5a8be715299",
          "type": "match",
          "prompt": "Relie chaque forme à son temps.",
          "pairs": [
            {
              "left": "il est vu",
              "right": "présent"
            },
            {
              "left": "il a été vu",
              "right": "passé composé"
            },
            {
              "left": "il était vu",
              "right": "imparfait"
            },
            {
              "left": "il fut vu",
              "right": "passé simple"
            },
            {
              "left": "il sera vu",
              "right": "futur simple"
            },
            {
              "left": "il avait été vu",
              "right": "plus-que-parfait"
            }
          ],
          "explanation": "Le temps se lit sur l'auxiliaire **être**."
        },
        {
          "id": "4f132b2a-5f7a-4f40-8427-20585e77ac6f",
          "type": "mcq",
          "prompt": "« Le bateau a été renfloué. » À quel temps est ce verbe ?",
          "options": [
            "présent",
            "passé simple",
            "passé composé",
            "plus-que-parfait"
          ],
          "answer": 2,
          "explanation": "**A été** est le passé composé de être : passé composé passif."
        },
        {
          "id": "267694ab-1528-4d0d-928c-16893970ca84",
          "type": "mcq",
          "prompt": "« Le livre avait été lu. » À quel temps est ce verbe ?",
          "options": [
            "passé composé",
            "imparfait",
            "plus-que-parfait",
            "futur antérieur"
          ],
          "answer": 2,
          "explanation": "**Avait été** : plus-que-parfait de être."
        },
        {
          "id": "66e73827-bdd7-41fe-9a13-42f03885dad2",
          "type": "fill",
          "prompt": "Complète au futur simple.",
          "sentence": "Nous ___ vus par tout le collège.",
          "answers": [
            "serons"
          ],
          "explanation": "Futur simple de être : nous **serons** vus."
        },
        {
          "id": "9be25da9-ba63-46fc-bd66-a621190206db",
          "type": "fill",
          "prompt": "Complète au passé simple.",
          "sentence": "Les soldats ___ vus par l'ennemi.",
          "answers": [
            "furent"
          ],
          "explanation": "Passé simple de être : ils **furent** vus."
        },
        {
          "id": "f1672f34-59f3-44eb-87db-f3663ffdadb0",
          "type": "fill",
          "prompt": "Complète au passé composé.",
          "sentence": "Le navire ___ secouru par les sauveteurs.",
          "answers": [
            "a été"
          ],
          "explanation": "Passé composé de être : il **a été** secouru."
        },
        {
          "id": "cf17f3c7-a1e2-4e0a-b1c5-c9575baf2db4",
          "type": "order",
          "prompt": "Mets à la voix active : « Le voleur a été arrêté par la police. »",
          "words": [
            "La",
            "police",
            "a",
            "arrêté",
            "le",
            "voleur",
            "."
          ],
          "translation": "Passif : Le voleur a été arrêté par la police. Actif : La police a arrêté le voleur.",
          "distractors": [
            "été"
          ],
          "explanation": "Le complément d'agent **la police** devient le sujet ; le temps reste le passé composé."
        },
        {
          "id": "0988f444-942e-44a0-a7e4-bdb41ce5c961",
          "type": "mcq",
          "prompt": "Quelle est la voix active de « Le gâteau est préparé par Léa » ?",
          "options": [
            "Léa a préparé le gâteau.",
            "Le gâteau prépare Léa.",
            "Léa est préparée par le gâteau.",
            "Léa prépare le gâteau."
          ],
          "answer": 3,
          "explanation": "**Léa** devient le sujet, et le verbe reste au **présent**."
        },
        {
          "id": "fc629a00-ae87-4979-a5ca-8cc336e44e78",
          "type": "order",
          "prompt": "Mets à la voix passive : « Le principal reçoit les délégués. »",
          "words": [
            "Les",
            "délégués",
            "sont",
            "reçus",
            "par",
            "le",
            "principal",
            "."
          ],
          "translation": "Actif : Le principal reçoit les délégués. Passif : Les délégués sont reçus par le principal.",
          "distractors": [
            "reçoivent"
          ],
          "explanation": "Le COD **les délégués** devient le sujet ; **reçus** s'accorde avec lui."
        },
        {
          "id": "1b017bd9-8f6c-4627-96a0-d38c138907fe",
          "type": "mcq",
          "prompt": "Quelle est la voix active de « Les délégués ont été élus » ?",
          "options": [
            "On élit les délégués.",
            "On a élu les délégués.",
            "Les délégués ont élu.",
            "Les délégués élisent."
          ],
          "answer": 1,
          "explanation": "Sans complément d'agent, le sujet est **on** ; le passé composé reste : **a élu**."
        },
        {
          "id": "84f584b6-0b18-4b99-8918-3617b53a061b",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "navire",
            "a",
            "été",
            "endommager",
            "par",
            "la",
            "tempête",
            "."
          ],
          "wrongIndex": 4,
          "correction": "endommagé",
          "explanation": "Après **a été**, on écrit le participe passé : endommag**é**."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le grand défi",
      "subtitle": "Presse et voix passive",
      "icon": "🏆",
      "color": "#0F172A",
      "draw": 12,
      "lesson": {
        "title": "Le grand défi",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Pense à :\n- la titraille, le chapeau et les 5W\n- le corps de l'article\n- les médias et la bulle filtrante\n- la photo et l'échelle des plans\n- la voix passive"
        ]
      },
      "exercises": [
        {
          "id": "d7e46821-051c-4206-951d-158a5ca050d7",
          "type": "question",
          "prompt": "Comment appelle-t-on l'ensemble surtitre + titre + sous-titre ?",
          "answers": [
            "la titraille",
            "titraille"
          ],
          "explanation": "La **titraille** (monde 1)."
        },
        {
          "id": "9428621e-d8bd-47f3-bfa6-a1f37abd9e59",
          "type": "question",
          "prompt": "Un titre qui résume l'article de façon objective est un titre…",
          "answers": [
            "informatif"
          ],
          "explanation": "Titre **informatif** (monde 1)."
        },
        {
          "id": "455e7117-a390-4ccf-bbfb-1654505f63d7",
          "type": "question",
          "prompt": "Un titre qui montre l'opinion du journaliste est un titre…",
          "answers": [
            "partisan"
          ],
          "explanation": "Titre **partisan** (monde 1)."
        },
        {
          "id": "f699b059-a87e-4e6f-a119-e0cebb14bfc5",
          "type": "question",
          "prompt": "« Les chats ont-ils pris le pouvoir sur Internet ? » : quel type de titre ?",
          "answers": [
            "accrocheur",
            "un titre accrocheur"
          ],
          "explanation": "Une question qui surprend : titre **accrocheur** (monde 1)."
        },
        {
          "id": "af4b2264-ee6a-435e-acae-81b4a8efdea6",
          "type": "question",
          "prompt": "Comment appelle-t-on le texte court, en gras, qui résume l'article en haut de la page ?",
          "answers": [
            "le chapeau",
            "chapeau",
            "le chapô",
            "chapô"
          ],
          "explanation": "Le **chapeau** (monde 2)."
        },
        {
          "id": "127989a6-61ef-4def-9e99-d88482d0178e",
          "type": "question",
          "prompt": "Quelle question correspond à « When » ?",
          "answers": [
            "quand"
          ],
          "explanation": "When = **quand** (monde 2)."
        },
        {
          "id": "2e07eee9-bd35-4874-8f0d-68b83ecfd9bc",
          "type": "question",
          "prompt": "Quelle question correspond à « Where » ?",
          "answers": [
            "où"
          ],
          "explanation": "Where = **où** (monde 2)."
        },
        {
          "id": "99e881c1-cf5e-463c-a1c4-3d183962f68d",
          "type": "question",
          "prompt": "« Mardi soir, au stade de Nantes, une équipe de collégiens a remporté la finale. » Quel groupe répond à « Quand ? » ?",
          "answers": [
            "mardi soir"
          ],
          "explanation": "**Mardi soir** (monde 2)."
        },
        {
          "id": "e01f3874-3c41-4819-b800-918c511aef2e",
          "type": "question",
          "prompt": "Comment appelle-t-on la conclusion courte qui termine l'article ?",
          "answers": [
            "la chute",
            "chute"
          ],
          "explanation": "La **chute** (monde 3)."
        },
        {
          "id": "2ddbec03-6faa-4994-82e8-8bdf0df0d4fd",
          "type": "question",
          "prompt": "Comment appelle-t-on les quelques mots en gras qui découpent un long article ?",
          "answers": [
            "les intertitres",
            "intertitres",
            "des intertitres",
            "un intertitre",
            "intertitre"
          ],
          "explanation": "Les **intertitres** (monde 3)."
        },
        {
          "id": "90482384-347b-4a81-805b-e6b3c634b26c",
          "type": "question",
          "prompt": "Quel principe veut que l'article commence par les informations les plus importantes ?",
          "answers": [
            "la pyramide inversée",
            "pyramide inversée"
          ],
          "explanation": "La **pyramide inversée** (monde 3)."
        },
        {
          "id": "27b4e6e6-c6f7-481a-b51b-ce34fcb13ca5",
          "type": "question",
          "prompt": "Quel texte accompagne toujours une photo de presse ?",
          "answers": [
            "la légende",
            "légende",
            "une légende"
          ],
          "explanation": "La **légende** (monde 3)."
        },
        {
          "id": "1cac64be-00ca-409e-8fad-2c67a94e5bd6",
          "type": "question",
          "prompt": "Comment appelle-t-on un journal qui paraît chaque jour ?",
          "answers": [
            "un quotidien",
            "quotidien"
          ],
          "explanation": "Un **quotidien** (monde 4)."
        },
        {
          "id": "3f9f0b86-f750-479d-960e-f26d7ae47151",
          "type": "question",
          "prompt": "Ouest-France est-il un quotidien national ou régional ?",
          "answers": [
            "régional"
          ],
          "explanation": "Ouest-France est un quotidien **régional** (monde 4)."
        },
        {
          "id": "a3d40356-11a0-4f8a-8a61-276f315436bb",
          "type": "question",
          "prompt": "Quand les algorithmes ne nous montrent que des contenus proches de nos goûts, on est dans une…",
          "answers": [
            "bulle filtrante",
            "la bulle filtrante",
            "une bulle filtrante"
          ],
          "explanation": "La **bulle filtrante** (monde 4)."
        },
        {
          "id": "a55904b8-5a76-49bb-b46b-b2a09682713a",
          "type": "question",
          "prompt": "Quel mot français désigne une fausse information ?",
          "answers": [
            "infox",
            "une infox",
            "l'infox"
          ],
          "explanation": "Une **infox** (monde 4)."
        },
        {
          "id": "765ca6ee-66bc-4cf6-af23-98aa113bb2c8",
          "type": "question",
          "prompt": "Comment appelle-t-on ce qui est en dehors de la photo mais qu'on devine ?",
          "answers": [
            "le hors-champ",
            "hors-champ",
            "hors champ",
            "le hors champ"
          ],
          "explanation": "Le **hors-champ** (monde 5)."
        },
        {
          "id": "9c0944c5-c517-491b-bb37-78b809dd8765",
          "type": "question",
          "prompt": "Photo prise d'en haut, qui écrase le sujet : quel est l'angle de vue ?",
          "answers": [
            "la plongée",
            "plongée"
          ],
          "explanation": "La **plongée** (monde 5)."
        },
        {
          "id": "775c1cd3-d48d-4575-a551-e2e77cd5a080",
          "type": "question",
          "prompt": "Photo prise d'en bas, qui rend le sujet puissant : quel est l'angle de vue ?",
          "answers": [
            "la contre-plongée",
            "contre-plongée"
          ],
          "explanation": "La **contre-plongée** (monde 5)."
        },
        {
          "id": "fa938447-b0ec-4ad0-8cab-f723c6b6cd8d",
          "type": "question",
          "prompt": "Qu'évoquent les lignes obliques dans une photo ?",
          "answers": [
            "le mouvement",
            "mouvement",
            "du mouvement",
            "un mouvement"
          ],
          "explanation": "Les lignes obliques donnent du **mouvement** (monde 5)."
        },
        {
          "id": "6d814fe3-7f65-460d-ae86-20f9fa9a5d24",
          "type": "question",
          "prompt": "Quel plan montre le décor et situe le lieu de l'action ?",
          "answers": [
            "le plan d'ensemble",
            "plan d'ensemble",
            "d'ensemble"
          ],
          "explanation": "Le **plan d'ensemble** (monde 6)."
        },
        {
          "id": "482b0d34-0baa-4890-9323-fde010fa7dd4",
          "type": "question",
          "prompt": "Quel plan coupe le personnage au niveau des cuisses ?",
          "answers": [
            "le plan américain",
            "plan américain",
            "américain"
          ],
          "explanation": "Le **plan américain** (monde 6)."
        },
        {
          "id": "34f78ddc-ff99-46cd-8bd7-bc492f7a6beb",
          "type": "question",
          "prompt": "Quel plan montre le visage pour insister sur une émotion ?",
          "answers": [
            "le gros plan",
            "gros plan"
          ],
          "explanation": "Le **gros plan** (monde 6)."
        },
        {
          "id": "1a7a8dec-0b76-40a2-8e6f-52b8a41835fe",
          "type": "question",
          "prompt": "Quel auxiliaire forme la voix passive ?",
          "answers": [
            "être",
            "l'auxiliaire être"
          ],
          "explanation": "Voix passive : **être** + participe passé (monde 7)."
        },
        {
          "id": "4810d368-e2dd-4b14-b4c2-8a232e4f4050",
          "type": "question",
          "prompt": "« La souris est mangée par le chat. » Quel est le complément d'agent ?",
          "answers": [
            "par le chat",
            "le chat"
          ],
          "explanation": "**Par le chat** : c'est lui qui fait l'action (monde 7)."
        },
        {
          "id": "d515018d-466c-4fc3-90c6-8c251608fd56",
          "type": "question",
          "prompt": "Complète au présent : « Les délégués ___ reçus par le principal. »",
          "answers": [
            "sont"
          ],
          "explanation": "Présent de être : **sont** (monde 7)."
        },
        {
          "id": "d577d419-506b-4f58-bc0c-9fd486c70c7b",
          "type": "question",
          "prompt": "Complète au passé composé : « Le navire ___ secouru par les sauveteurs. »",
          "answers": [
            "a été"
          ],
          "explanation": "Passé composé de être : **a été** (monde 8)."
        },
        {
          "id": "74ab3d9a-7362-483c-8c80-70737377b1a1",
          "type": "question",
          "prompt": "Complète au futur simple : « Nous ___ vus par tout le collège. »",
          "answers": [
            "serons"
          ],
          "explanation": "Futur de être : **serons** (monde 8)."
        },
        {
          "id": "5a49c804-acf9-4897-aacd-579f023f1f10",
          "type": "question",
          "prompt": "Mets à la voix active : « La souris est mangée par le chat. »",
          "answers": [
            "Le chat mange la souris."
          ],
          "explanation": "Le complément d'agent devient sujet (monde 8)."
        },
        {
          "id": "1c73984d-56e5-4c4b-b285-ba5413780e05",
          "type": "question",
          "prompt": "Mets à la voix active : « Le gâteau est préparé par Léa. »",
          "answers": [
            "Léa prépare le gâteau."
          ],
          "explanation": "**Léa** devient le sujet, le présent reste (monde 8)."
        }
      ]
    }
  ]
});
