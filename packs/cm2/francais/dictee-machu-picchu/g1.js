/* Pack « Dictée · Machu Picchu » — français CM2, groupe 1 (path: cm2/francais/dictee-machu-picchu/g1).
   Format : voir packs/README.md (chapitre « par groupes »).
   Source : manuel de CM2, « Dictée 11 — Machu Picchu » (série 1 « Les merveilles du monde ») : mots à apprendre,
   dictées flash, dictée bilan et critères de réussite du groupe 1 ; texte « À lire » reformulé.
   Orthographe rectifiée, comme le manuel (deux-mille-sept-cents, disparait) ; la forme traditionnelle des nombres
   est aussi acceptée dans les réponses à taper.
   Altitude : la dictée dit « deux-mille-sept-cents mètres » ; les explications donnent la mesure (environ 2 430 m).
   « Un archéologue américain » : Hiram Bingham, explorateur ; le site était connu des paysans de la région.
   Les exercices « Écoute et écris » (champ listen) sont lus par la voix de l'appareil. */
window.registerPack({
  "path": "cm2/francais/dictee-machu-picchu/g1",
  "format": 1,
  "lang": "fr",
  "documents": [
    {
      "id": "a-lire",
      "title": "L'empire des Incas",
      "text": "Au **XIIe siècle**, les **Incas** ne sont qu'une petite tribu de guerriers installée à **Cuzco**, une cité au centre de l'actuel **Pérou**. Peu à peu, cette tribu bâtit le plus grand empire que l'Amérique ait connu.\n\nL'empire inca est à son âge d'or entre **1450** et **1532**. Cette année-là, les **conquistadors espagnols** arrivent : l'empire perd très vite sa puissance et disparait en moins de **40 ans**."
    }
  ],
  "worlds": [
    {
      "id": "mots-sens",
      "title": "Les mots à apprendre",
      "subtitle": "16 mots pour la dictée",
      "icon": "📚",
      "color": "#7C3AED",
      "lesson": {
        "title": "Les 16 mots de la dictée",
        "points": [
          "Des **noms** :\n- roche\n- relique\n- cité\n- Pérou\n- ossement\n- archéologue\n- effondrement",
          "Des **adjectifs** et des **participes passés** :\n- nombreux\n- espagnol\n- construit (construire)\n- oublié (oublier)\nDes **verbes** :\n- découvrir\n- cesser",
          "Des mots qui ne changent jamais :\n- environ\n- lors de\n- en effet"
        ],
        "examples": [
          "🧠 Un **archéologue** étudie les traces des peuples anciens :\n- des **ossements**\n- des **reliques**\n- des céramiques"
        ]
      },
      "exercises": [
        {
          "id": "6a60d9a3-6be8-4f8e-a622-2d3bd81ce954",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "environ",
              "right": "à peu près"
            },
            {
              "left": "lors de",
              "right": "au moment de"
            },
            {
              "left": "cesser",
              "right": "arrêter"
            },
            {
              "left": "en effet",
              "right": "c'est vrai, car"
            }
          ],
          "explanation": "Le sens des mots :\n- **environ** = à peu près\n- **lors de** = au moment de\n- **cesser** = arrêter\n- **en effet** annonce une explication"
        },
        {
          "id": "af76bb2f-5ace-4246-b710-03afafddbdff",
          "type": "mcq",
          "prompt": "Un archéologue, c'est…",
          "options": [
            "un soldat espagnol",
            "un savant qui étudie les traces des peuples anciens",
            "un bâtisseur de temples",
            "un habitant du Pérou"
          ],
          "answer": 1,
          "explanation": "Un **archéologue** fouille le sol pour comprendre comment vivaient les peuples anciens."
        },
        {
          "id": "79ad6f71-36ff-4717-84ba-02632def9d09",
          "type": "mcq",
          "prompt": "Que veut dire « l'effondrement de l'empire » ?",
          "options": [
            "sa naissance",
            "sa chute, sa disparition",
            "sa richesse",
            "sa construction"
          ],
          "answer": 1,
          "explanation": "Un empire qui **s'effondre** tombe et disparait, comme un mur qui s'écroule."
        },
        {
          "id": "fc5d52dd-ba27-4c1b-9b06-24128fd553c1",
          "type": "sort",
          "prompt": "Range chaque mot : nom, verbe, ou mot qui ne change jamais ?",
          "categories": [
            {
              "id": "nom",
              "label": "📦 Nom"
            },
            {
              "id": "verbe",
              "label": "🏃 Verbe"
            },
            {
              "id": "inv",
              "label": "🧱 Ne change jamais"
            }
          ],
          "items": [
            {
              "text": "roche",
              "cat": "nom"
            },
            {
              "text": "relique",
              "cat": "nom"
            },
            {
              "text": "archéologue",
              "cat": "nom"
            },
            {
              "text": "découvrir",
              "cat": "verbe"
            },
            {
              "text": "cesser",
              "cat": "verbe"
            },
            {
              "text": "environ",
              "cat": "inv"
            },
            {
              "text": "lors de",
              "cat": "inv"
            },
            {
              "text": "en effet",
              "cat": "inv"
            }
          ],
          "explanation": "Des noms :\n- **roche**\n- **relique**\n- **archéologue**\nDes verbes :\n- **découvrir**\n- **cesser**\nDes mots invariables :\n- **environ**\n- **lors de**\n- **en effet**"
        },
        {
          "id": "2397d050-14e1-42a8-b56a-f9945fee894c",
          "type": "mcq",
          "prompt": "Des ossements, ce sont…",
          "options": [
            "des pierres taillées",
            "des os de squelette",
            "des pots en terre",
            "des pièces d'or"
          ],
          "answer": 1,
          "explanation": "Un **ossement** est un os d'un squelette, comme ceux que l'archéologue a trouvés.",
          "hint": "Pense au mot « os »."
        },
        {
          "id": "714dc2cc-b040-481c-866d-f0b4d27351bf",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "cité",
              "right": "une ville"
            },
            {
              "left": "roche",
              "right": "de la pierre"
            },
            {
              "left": "relique",
              "right": "un objet ancien gardé précieusement"
            },
            {
              "left": "Pérou",
              "right": "un pays d'Amérique du Sud"
            }
          ],
          "explanation": "Le sens des mots :\n- une **cité** est une ville\n- la **roche**, c'est la pierre\n- une **relique** est un objet ancien\n- le **Pérou** est un pays"
        },
        {
          "id": "ca6d6f8d-9886-4afa-9d4f-c74b4d1a8abb",
          "type": "mcq",
          "prompt": "Quel mot ne change jamais ?",
          "options": [
            "nombreux",
            "oublié",
            "environ",
            "roche"
          ],
          "answer": 2,
          "explanation": "**environ** est invariable : jamais de s ni de e."
        }
      ]
    },
    {
      "id": "mots-ortho",
      "title": "J'écris les mots",
      "subtitle": "Lettres doubles et lettres muettes",
      "icon": "✏️",
      "color": "#DB2777",
      "lesson": {
        "title": "Bien écrire les 16 mots",
        "points": [
          "Lettres doubles :\n- ce**ss**er\n- o**ss**ement\n- e**ff**ondrement\n- en e**ff**et",
          "Lettres muettes :\n- nombreu**x**\n- lor**s** de\n- construi**t**",
          "Pièges :\n- **cité** : pas de e à la fin\n- **archéologue** : **ch** se dit « k »\n- **relique** : **qu**\n- **espagnol** : **gn**"
        ],
        "examples": [
          "🧠 **effondrement** : pas d'accent sur le premier e, car il est suivi de deux f."
        ]
      },
      "exercises": [
        {
          "id": "5f7e6d3c-fc0c-48b6-929b-6771d1e09eae",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Les archéologues ont trouvé de nombreux vestiges.",
          "sentence": "Les archéologues ont trouvé de ___ vestiges.",
          "answers": [
            "nombreux"
          ],
          "hint": "Beaucoup de vestiges.",
          "explanation": "**nombreux** : **-eux** à la fin, avec un **x**."
        },
        {
          "id": "77d2913b-c274-498f-8c55-e36655810e53",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "archéoloque",
            "archéologue",
            "arkéologue",
            "archéologe"
          ],
          "answer": 1,
          "explanation": "**archéologue** : **ch** qui se dit « k », un accent aigu, et **-logue** à la fin."
        },
        {
          "id": "8f5e1926-bc43-4856-aa22-508c87455235",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "La cité se trouve à environ deux-mille-sept-cents mètres.",
          "sentence": "La cité se trouve à ___ deux-mille-sept-cents mètres.",
          "answers": [
            "environ"
          ],
          "hint": "À peu près.",
          "explanation": "**environ** (à peu près) : **en** puis **on**. Il ne change jamais."
        },
        {
          "id": "f63a9dca-f3b2-4bb8-b33f-ab25ded0c0eb",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Machu",
            "Picchu",
            "est",
            "une",
            "ancienne",
            "citée",
            "inca",
            "."
          ],
          "wrongIndex": 5,
          "correction": "cité",
          "explanation": "**cité** est un nom féminin en **-é**, sans **e** à la fin, comme **liberté**."
        },
        {
          "id": "ad414836-0686-4f2f-b532-1b67a30dfc59",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "éffondrement",
            "effondrement",
            "effondremant",
            "efondrement"
          ],
          "answer": 1,
          "explanation": "**effondrement** : deux **f**, pas d'accent sur le premier **e**, et **-ment** à la fin."
        },
        {
          "id": "3da7b31b-90d1-4626-95d7-e4247ffced78",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "On a trouvé des ossements dans la cité.",
          "sentence": "On a trouvé des ___ dans la cité.",
          "answers": [
            "ossements"
          ],
          "hint": "Des os de squelette.",
          "explanation": "**ossement** :\n- deux **s**, comme **os**\n- **-ment** à la fin\nIci, il est au pluriel."
        },
        {
          "id": "771f9d44-f413-4a11-b746-355175d87d41",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "La",
            "cité",
            "a",
            "sessé",
            "d'être",
            "habitée",
            "vers",
            "1570",
            "."
          ],
          "wrongIndex": 3,
          "correction": "cessé",
          "explanation": "**cesser** (arrêter) commence par un **c** et prend deux **s**."
        },
        {
          "id": "c42dedbd-21ef-414c-a231-1759a9d6e04c",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Les conquistadors espagnols n'ont jamais trouvé la cité.",
          "sentence": "Les conquistadors ___ n'ont jamais trouvé la cité.",
          "answers": [
            "espagnols"
          ],
          "hint": "Qui viennent d'Espagne.",
          "explanation": "**espagnol** : **gn** comme dans **montagne**. Ici au pluriel : **espagnols**."
        },
        {
          "id": "0ac06115-b242-435c-8ab0-3488c31f010f",
          "type": "mcq",
          "prompt": "Complète : « La cité est abandonnée ___ l'effondrement de l'empire. »",
          "options": [
            "l'or de",
            "lors de",
            "lord de",
            "lor de"
          ],
          "answer": 1,
          "explanation": "**lors de** (au moment de) : **lors** finit par un **s** muet."
        },
        {
          "id": "cefd5959-4f24-4f9d-a58a-71de055415d6",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "en efet",
            "en éffet",
            "en effet",
            "an effet"
          ],
          "answer": 2,
          "explanation": "**en effet** :\n- deux mots\n- **en**, comme dans **environ**\n- deux **f**"
        },
        {
          "id": "16ee5fc8-f47c-4b92-9824-0605f46f1924",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "découvre",
            "de",
            "diverses",
            "relikes",
            "."
          ],
          "wrongIndex": 4,
          "correction": "reliques",
          "explanation": "**relique** : **qu** devant le **e**, comme dans **musique**."
        },
        {
          "id": "a01ccf21-7e43-4c1e-b09f-42359e1eef7f",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Les murs sont construits sur la roche.",
          "sentence": "Les murs sont construits sur la ___.",
          "answers": [
            "roche"
          ],
          "hint": "De la pierre.",
          "explanation": "**roche** : **ch**, puis un **e** muet."
        },
        {
          "id": "3a07d43b-0371-4ae9-8009-b8411df8a28c",
          "type": "fill",
          "prompt": "Complète avec le pays de Machu Picchu.",
          "sentence": "Machu Picchu se trouve au ___.",
          "answers": [
            "Pérou"
          ],
          "explanation": "**Pérou** : une majuscule (nom de pays), un accent aigu et **ou** à la fin.",
          "hint": "Un pays d'Amérique du Sud."
        },
        {
          "id": "309cf740-f72a-434d-a40a-5b1b25cbc19b",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe du verbe ?",
          "options": [
            "découvrir",
            "décourvir",
            "dècouvrir",
            "découvrire"
          ],
          "answer": 0,
          "explanation": "**découvrir** : **dé** + **couvrir**."
        },
        {
          "id": "b8783089-6598-4d70-b8b8-937bdc7df008",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Un",
            "temple",
            "construi",
            "sur",
            "la",
            "roche",
            "."
          ],
          "wrongIndex": 2,
          "correction": "construit",
          "explanation": "**construit** finit par un **t** muet : on l'entend au féminin, constru**ite**."
        },
        {
          "id": "fe56a01b-13ad-4898-a528-86717754e003",
          "type": "mcq",
          "prompt": "Complète : « Ce trésor est ___ depuis longtemps. »",
          "options": [
            "oubliai",
            "oublié",
            "oublier",
            "oubliez"
          ],
          "answer": 1,
          "explanation": "On peut dire « est **perdu** » (et pas « est perdre ») : c'est le participe passé **oublié**, avec **é**."
        }
      ]
    },
    {
      "id": "flash",
      "title": "Dictées flash",
      "subtitle": "Jours 1, 2 et 3",
      "icon": "⚡",
      "color": "#F59E0B",
      "lesson": {
        "title": "Les 3 dictées flash",
        "points": [
          "Jour 1 : Machu Picchu se trouve à **deux-mille-sept-cents** mètres d'altitude, au **Pérou**.",
          "Jour 2 : Machu Picchu est une ancienne **cité** inca **construite** sur des **roches** magmatiques.",
          "Jour 3 : La cité, restée **inhabitée** pendant quatre siècles, sera **découverte** en 1911 par un **archéologue** américain."
        ],
        "examples": [
          "🧠 **construite**, **inhabitée**, **découverte** prennent un **e** : ils parlent de la cité."
        ]
      },
      "exercises": [
        {
          "id": "4437a63d-e2ad-44d7-ab4a-12c2e6f7ce6c",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Machu",
            "Picchu",
            "se",
            "trouve",
            "à",
            "deux-mille-sept-cents",
            "mètres",
            "d'altitude",
            ",",
            "au",
            "Pérou",
            "."
          ],
          "translation": "Machu Picchu se trouve à deux-mille-sept-cents mètres d'altitude, au Pérou.",
          "explanation": "Machu Picchu se **trouve** au **Pérou**, un pays d'Amérique du Sud. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        },
        {
          "id": "154cfb08-c305-415c-8a8f-8f5175f41550",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Machu Picchu se trouve à deux-mille-sept-cents mètres d'altitude, au Pérou.",
          "sentence": "Machu Picchu se ___ à deux-mille-sept-cents mètres d'altitude, au Pérou.",
          "answers": [
            "trouve"
          ],
          "hint": "Le verbe trouver, au présent.",
          "explanation": "Machu Picchu se **trouve** : le sujet est au singulier, donc **-e**."
        },
        {
          "id": "4e868272-f166-4e22-a695-abed110ff081",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Machu",
            "Picchu",
            "est",
            "une",
            "ancienne",
            "cité",
            "inca",
            "construite",
            "sur",
            "des",
            "roches",
            "magmatiques",
            "."
          ],
          "translation": "Machu Picchu est une ancienne cité inca construite sur des roches magmatiques.",
          "explanation": "Une **cité** construite sur des **roches** : des pierres venues d'un volcan."
        },
        {
          "id": "9b22cbba-37cc-4208-867b-1f88d1d9da70",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Machu Picchu est une ancienne cité inca construite sur des roches magmatiques.",
          "sentence": "Machu Picchu est une ancienne cité inca ___ sur des roches magmatiques.",
          "answers": [
            "construite"
          ],
          "hint": "Le verbe construire, au féminin.",
          "explanation": "La cité est **construite** : **e** car « cité » est féminin."
        },
        {
          "id": "8e2f08d1-0c7c-4831-98c3-739c3cc38173",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "La",
            "cité",
            ",",
            "restée",
            "inhabitée",
            "pendant",
            "quatre",
            "siècles",
            ",",
            "sera",
            "découverte",
            "en",
            "1911",
            "."
          ],
          "translation": "La cité, restée inhabitée pendant quatre siècles, sera découverte en 1911.",
          "explanation": "La cité est restée **inhabitée** : personne n'y vivait."
        },
        {
          "id": "88e147a4-55e9-4dc7-811b-e754dab5215b",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "La cité, restée inhabitée pendant quatre siècles, sera découverte en 1911.",
          "sentence": "La cité, restée ___ pendant quatre siècles, sera découverte en 1911.",
          "answers": [
            "inhabitée"
          ],
          "hint": "Personne n'y habite.",
          "explanation": "**inhabitée** : **in** + **habitée**, avec un **h** et un **e** (la cité)."
        },
        {
          "id": "b1377339-e89f-4f02-9add-ec17cec06664",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Elle sera découverte en 1911 par un archéologue américain.",
          "sentence": "Elle sera découverte en 1911 par un ___ américain.",
          "answers": [
            "archéologue"
          ],
          "hint": "Un savant qui étudie les peuples anciens.",
          "explanation": "**archéologue** : **ch** qui se dit « k » et **-logue** à la fin."
        },
        {
          "id": "daffd77a-58ae-41b2-a6e4-520d45f8bd8b",
          "type": "mcq",
          "prompt": "Complète : « sera découverte par un archéologue ___ »",
          "options": [
            "américaine",
            "américains",
            "amériquain",
            "américain"
          ],
          "answer": 3,
          "explanation": "**un** archéologue : masculin singulier, donc **américain**, sans e."
        }
      ]
    },
    {
      "id": "a-lire",
      "title": "À lire : les Incas",
      "subtitle": "Un empire dans les Andes",
      "icon": "📖",
      "color": "#0891B2",
      "lesson": {
        "title": "Ce qu'il faut savoir",
        "points": [
          "Au **XIIe siècle**, les **Incas** sont une petite tribu de guerriers de **Cuzco**, au Pérou. Ils bâtissent ensuite le plus grand empire d'Amérique.",
          "L'âge d'or de l'empire : de **1450** à **1532**. En 1532, les **conquistadors espagnols** arrivent : l'empire disparait en moins de **40 ans**.",
          "**Machu Picchu** est construite vers **1450** dans la cordillère des **Andes**. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        ],
        "examples": [
          "🔎 En 1911, l'Américain **Hiram Bingham**, un explorateur, fait connaitre la cité au monde. Des paysans de la région la connaissaient déjà."
        ]
      },
      "exercises": [
        {
          "id": "219334cf-cbd7-4e1b-a95c-66c16a35c460",
          "type": "mcq",
          "prompt": "Au XIIe siècle, les Incas sont…",
          "options": [
            "des conquistadors",
            "des marins venus d'Europe",
            "une petite tribu de guerriers",
            "un immense empire"
          ],
          "answer": 2,
          "explanation": "Au XIIe siècle, les Incas ne sont qu'une **petite tribu** de guerriers, à Cuzco."
        },
        {
          "id": "c774467d-4148-4ccb-baac-f8c7759c9dc0",
          "type": "mcq",
          "prompt": "Dans quelle cité vivait cette tribu ?",
          "options": [
            "Madrid",
            "Cuzco",
            "Mexico",
            "Lima"
          ],
          "answer": 1,
          "explanation": "La tribu vivait à **Cuzco**, au centre du Pérou actuel."
        },
        {
          "id": "0a953ec6-fb0c-4583-bbb2-9cb93ecebb3d",
          "type": "mcq",
          "prompt": "Dans quelle chaîne de montagnes se trouve Machu Picchu ?",
          "options": [
            "les Pyrénées",
            "la cordillère des Andes",
            "l'Himalaya",
            "les Alpes"
          ],
          "answer": 1,
          "explanation": "Machu Picchu est dans la **cordillère des Andes**, en Amérique du Sud. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        },
        {
          "id": "4cf3f3c8-f7c4-4793-8d4a-0a7caf87826a",
          "type": "mcq",
          "prompt": "Qui arrive au Pérou en 1532 ?",
          "options": [
            "les conquistadors espagnols",
            "des archéologues américains",
            "les Romains",
            "les Vikings"
          ],
          "answer": 0,
          "explanation": "En **1532**, les **conquistadors espagnols** arrivent et l'empire perd sa puissance."
        },
        {
          "id": "d5e92043-f651-4244-80f5-72432b73747b",
          "type": "match",
          "prompt": "Relie chaque date à ce qui se passe.",
          "pairs": [
            {
              "left": "vers 1450",
              "right": "construction de Machu Picchu"
            },
            {
              "left": "1532",
              "right": "arrivée des conquistadors"
            },
            {
              "left": "vers 1570",
              "right": "plus personne n'habite la cité"
            },
            {
              "left": "1911",
              "right": "la cité est connue du monde entier"
            }
          ],
          "explanation": "Les dates :\n- vers **1450** : construction\n- **1532** : les conquistadors\n- vers **1570** : la cité est abandonnée\n- **1911** : découverte par un Américain"
        },
        {
          "id": "a9d00266-5cae-4876-a628-c16e29cb4b5a",
          "type": "mcq",
          "prompt": "Qui fait connaitre Machu Picchu au monde en 1911 ?",
          "options": [
            "un conquistador espagnol",
            "un Américain, Hiram Bingham",
            "un empereur inca",
            "un roi de France"
          ],
          "answer": 1,
          "explanation": "La dictée dit « un archéologue américain » : **Hiram Bingham** était surtout un explorateur. Des paysans de la région connaissaient déjà la cité."
        },
        {
          "id": "58988aa9-5b87-443a-9327-63427d956bdd",
          "type": "fill",
          "prompt": "Lis le texte, puis complète la phrase.",
          "sentence": "L'empire disparait en moins de ___ ans.",
          "answers": [
            "40",
            "quarante"
          ],
          "explanation": "Après l'arrivée des conquistadors en 1532, l'empire disparait en moins de **40 ans**.",
          "docId": "a-lire"
        },
        {
          "id": "902726ab-0452-4661-a7c0-2858ba0d9e5e",
          "type": "fill",
          "prompt": "Lis le texte, puis complète la phrase.",
          "sentence": "L'empire inca est à son âge d'or entre 1450 et ___.",
          "answers": [
            "1532"
          ],
          "explanation": "L'âge d'or va de **1450** à **1532**, l'année où arrivent les conquistadors.",
          "docId": "a-lire"
        }
      ]
    },
    {
      "id": "dictee",
      "title": "Dictée bilan",
      "subtitle": "Le test des mots appris",
      "icon": "🏔️",
      "color": "#059669",
      "lesson": {
        "title": "Le test de fin de groupe",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Relis chaque mot :\n- les lettres doubles (cesser, effondrement)\n- les lettres muettes (nombreux, lors de, construit)\n- **cité** sans e, **archéologue** avec ch"
        ]
      },
      "exercises": [
        {
          "id": "4006ae96-3b16-43c5-be1f-e3d515062c1e",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « de nombreu vestiges ». Écris-le correctement.",
          "answers": [
            "nombreux"
          ],
          "explanation": "**nombreux** finit par **-eux** (mots à apprendre)."
        },
        {
          "id": "e856aa45-ff9e-48bb-b5ca-02c28db1c5f9",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « anviron deux-mille mètres ». Écris-le correctement.",
          "answers": [
            "environ"
          ],
          "explanation": "**environ** : **en** puis **on** (mots à apprendre)."
        },
        {
          "id": "355979d5-b891-4fe3-989f-236fa56ecddd",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « un soldat espanyol ». Écris-le correctement.",
          "answers": [
            "espagnol"
          ],
          "explanation": "**espagnol** : **gn** comme dans montagne (mots à apprendre)."
        },
        {
          "id": "6d3e9366-7488-44ea-bce5-f62b6e4d86c4",
          "type": "question",
          "prompt": "Ces mots sont mal écrits : « lor de l'effondrement ». Écris-les correctement.",
          "answers": [
            "lors de"
          ],
          "explanation": "**lors de** : un **s** muet à **lors** (mots à apprendre)."
        },
        {
          "id": "4904a83d-b31f-4fc0-816f-5dc13891dccc",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « des rauches magmatiques ». Écris-le correctement.",
          "answers": [
            "roches"
          ],
          "explanation": "**roche** s'écrit avec **o** et **ch**. Ici, au pluriel (mots à apprendre)."
        },
        {
          "id": "a148a1f1-40b6-4482-a2bf-7f14c316a9d9",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « diverses relikes ». Écris-le correctement.",
          "answers": [
            "reliques"
          ],
          "explanation": "**relique** : **qu** devant le e (mots à apprendre)."
        },
        {
          "id": "1c0cc9fb-1308-496c-a5a2-32118b59c75f",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « une ancienne citée ». Écris-le correctement.",
          "answers": [
            "cité"
          ],
          "explanation": "**cité** : pas de e à la fin, comme **liberté** (mots à apprendre)."
        },
        {
          "id": "e8992aa5-a350-445f-a186-fafec0a35595",
          "type": "question",
          "prompt": "Ces mots sont mal écrits : « an éffet ». Écris-les correctement.",
          "answers": [
            "en effet"
          ],
          "explanation": "**en effet** : **en** et deux **f**, sans accent (mots à apprendre)."
        },
        {
          "id": "73b58dcc-ab9f-4d7d-8ae2-697e27a37614",
          "type": "question",
          "prompt": "Dans quel pays se trouve Machu Picchu ?",
          "answers": [
            "Pérou",
            "le Pérou",
            "au Pérou"
          ],
          "explanation": "Le **Pérou** : majuscule, accent aigu et **ou** à la fin (mots à apprendre)."
        },
        {
          "id": "683ecedc-1deb-43c1-aad7-e0ea69f251b0",
          "type": "question",
          "prompt": "Écris à l'infinitif le verbe de la dictée qui veut dire « trouver ce qui était caché ».",
          "answers": [
            "découvrir"
          ],
          "explanation": "**découvrir** : **dé** + **couvrir** (mots à apprendre)."
        },
        {
          "id": "7254b249-826e-41b6-968b-c3448b43fc26",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « sesser d'être habitée ». Écris-le correctement.",
          "answers": [
            "cesser"
          ],
          "explanation": "**cesser** : un **c** au début et deux **s** (mots à apprendre)."
        },
        {
          "id": "67358446-8973-4ebe-87db-cf24a0d45819",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « un temple construi sur la roche ». Écris-le correctement.",
          "answers": [
            "construit"
          ],
          "explanation": "**construit** finit par un **t** muet (mots à apprendre)."
        },
        {
          "id": "efef662c-35d5-4a6d-91ea-a160c71fe722",
          "type": "question",
          "prompt": "Complète : « Ce trésor est ___ depuis longtemps. » (le verbe oublier)",
          "answers": [
            "oublié"
          ],
          "explanation": "On peut dire « est perdu » : participe passé **oublié**, avec **é** (mots à apprendre)."
        },
        {
          "id": "e5127ea5-6ec0-46c8-8ace-9fac83c81ed7",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « des ocements ». Écris-le correctement.",
          "answers": [
            "ossements"
          ],
          "explanation": "**ossement** : deux **s**, comme **os** (mots à apprendre)."
        },
        {
          "id": "e4ef94eb-5a5b-4551-91f2-8d1a2d9a84cc",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « un arkéologue ». Écris-le correctement.",
          "answers": [
            "archéologue"
          ],
          "explanation": "**archéologue** : **ch** qui se dit « k » (mots à apprendre)."
        },
        {
          "id": "24420a93-0609-42f9-9326-7e12322019bc",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « l'éffondrement de l'empire ». Écris-le correctement.",
          "answers": [
            "effondrement"
          ],
          "explanation": "**effondrement** : deux **f**, pas d'accent (mots à apprendre)."
        },
        {
          "id": "f0360550-391e-4f81-9e2b-be7ce30b81a1",
          "type": "question",
          "prompt": "Écris le mot de la dictée qui veut dire « à peu près ».",
          "answers": [
            "environ"
          ],
          "explanation": "**environ** = à peu près (mots à apprendre)."
        },
        {
          "id": "39438068-fe34-4314-83bd-b4d0aec40c5a",
          "type": "question",
          "prompt": "Écris le mot de la dictée qui veut dire « arrêter » (à l'infinitif).",
          "answers": [
            "cesser"
          ],
          "explanation": "**cesser** = arrêter (mots à apprendre)."
        },
        {
          "id": "951cd01e-770b-4af7-bc0e-795babc11a7a",
          "type": "question",
          "prompt": "Écris le mot de la dictée qui veut dire « une ville ».",
          "answers": [
            "cité",
            "une cité",
            "la cité"
          ],
          "explanation": "Une **cité** est une ville (mots à apprendre)."
        },
        {
          "id": "c4059170-eb95-4753-b2b3-4a01565401b0",
          "type": "question",
          "prompt": "Comment appelle-t-on le savant qui étudie les traces des peuples anciens ?",
          "answers": [
            "archéologue",
            "un archéologue",
            "l'archéologue"
          ],
          "explanation": "Un **archéologue** (mots à apprendre)."
        },
        {
          "id": "e2f076af-69be-4c76-b756-1b7a3791b54e",
          "type": "question",
          "prompt": "Comment appelle-t-on les os d'un squelette (au pluriel) ?",
          "answers": [
            "ossements",
            "des ossements",
            "les ossements"
          ],
          "explanation": "Des **ossements** (mots à apprendre)."
        },
        {
          "id": "54969bc7-54e7-42eb-8e26-0e5279d6cedf",
          "type": "question",
          "prompt": "Écris le mot de la dictée qui veut dire « la chute, la disparition » d'un empire.",
          "answers": [
            "effondrement",
            "l'effondrement",
            "un effondrement"
          ],
          "explanation": "L'**effondrement** de l'empire (mots à apprendre)."
        },
        {
          "id": "b302dd2b-d8fe-49ea-bcec-6795167b6e13",
          "type": "question",
          "prompt": "Écris les deux mots de la dictée qui veulent dire « au moment de ».",
          "answers": [
            "lors de"
          ],
          "explanation": "**lors de** = au moment de (mots à apprendre)."
        },
        {
          "id": "1e295c33-4ecb-4bc7-b12e-ed21190fdb70",
          "type": "question",
          "prompt": "Complète la dictée flash : « Machu Picchu se ___ à deux-mille-sept-cents mètres d'altitude. »",
          "answers": [
            "trouve"
          ],
          "explanation": "Machu Picchu se **trouve** : sujet au singulier (dictées flash)."
        },
        {
          "id": "2953bda1-b8ac-439b-990c-565adba408e9",
          "type": "question",
          "prompt": "Complète : « une ancienne cité inca ___ sur des roches magmatiques » (le verbe construire)",
          "answers": [
            "construite"
          ],
          "explanation": "La cité est **construite** : **e** car cité est féminin (dictées flash)."
        },
        {
          "id": "5a93bf58-4566-458d-a471-bdd2c75a1009",
          "type": "question",
          "prompt": "Complète : « La cité, restée ___ pendant quatre siècles » (personne n'y habite)",
          "answers": [
            "inhabitée"
          ],
          "explanation": "**inhabitée** : un **h** et un **e** (dictées flash)."
        },
        {
          "id": "304d32bc-e5f1-42a7-8102-33ab38d868ba",
          "type": "question",
          "prompt": "Complète : « découverte en 1911 par un archéologue ___ » (qui vient d'Amérique)",
          "answers": [
            "américain"
          ],
          "explanation": "**un** archéologue : **américain**, sans e (dictées flash)."
        }
      ],
      "draw": 12
    }
  ]
});
