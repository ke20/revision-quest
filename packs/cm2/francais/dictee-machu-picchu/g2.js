/* Pack « Dictée · Machu Picchu » — français CM2, groupe 2 (path: cm2/francais/dictee-machu-picchu/g2).
   Format : voir packs/README.md (chapitre « par groupes »).
   Source : manuel de CM2, « Dictée 11 — Machu Picchu » (série 1 « Les merveilles du monde ») : mots à apprendre,
   dictées flash, dictée bilan et critères de réussite du groupe 2 ; texte « À lire » reformulé.
   Orthographe rectifiée, comme le manuel (deux-mille-sept-cents, disparait) ; la forme traditionnelle des nombres
   est aussi acceptée dans les réponses à taper.
   Altitude : la dictée dit « deux-mille-sept-cents mètres » ; les explications donnent la mesure (environ 2 430 m).
   « Un archéologue américain » : Hiram Bingham, explorateur ; le site était connu des paysans de la région.
   Les exercices « Écoute et écris » (champ listen) sont lus par la voix de l'appareil. */
window.registerPack({
  "path": "cm2/francais/dictee-machu-picchu/g2",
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
          "id": "809686a0-8eb6-41fb-851e-e6dfdefcd4b9",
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
          "id": "fe1ebd2a-c547-4807-baf0-036639621e05",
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
          "id": "891ca9cb-d94c-40f8-a8e4-2525ce175e3c",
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
          "id": "a1cab59e-1023-42f4-a022-3e8720786a4e",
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
          "id": "356211f9-1463-45d6-a6f0-2fb02994b40e",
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
          "id": "9056e509-425e-4610-a477-49bf2a1d0c9a",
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
          "id": "98fdbb18-894c-487b-8344-e0f377d5edae",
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
          "id": "10ba4eb0-e530-4634-8320-d7b8cca8f2f6",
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
          "id": "50495dd4-f52f-47c2-af57-61ca7af29249",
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
          "id": "b025f42e-b365-4c6a-ba08-5c99df8abb81",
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
          "id": "e1958fea-f479-4dfb-b210-fbc7899a3e66",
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
          "id": "d89f03ac-6081-4f33-a3de-a3166e552f31",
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
          "id": "5eb83bfd-3323-4e51-9520-13ee5ad2472e",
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
          "id": "9f7d6dbc-72c8-4bae-8a47-c54f53f4d41c",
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
          "id": "d58321e1-603a-4f82-b466-f7b105deab62",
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
          "id": "6fd35b26-f6d8-4dc2-9432-e2f7ecd8b90f",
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
          "id": "b1d20df0-5d72-495c-8cce-76746a229ee9",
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
          "id": "3080e8e4-e886-498e-ae43-ab18d71a5788",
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
          "id": "e1af970c-bd79-417f-a56b-c9a1b51566db",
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
          "id": "cc543be5-676e-40f0-bc15-f6f296d0d352",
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
          "id": "674771e4-79cf-4362-8626-936e36f0be35",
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
          "id": "f6d2d408-8e0d-4879-86d7-a82e91876864",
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
          "id": "3af3a3a3-f454-42ab-a131-7a8368708070",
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
      "id": "homophones",
      "title": "Les homophones",
      "subtitle": "et/est, a/à, on/ont, ce/se, ces/ses",
      "icon": "🔀",
      "color": "#EA580C",
      "lesson": {
        "title": "Des mots qui se prononcent pareil",
        "points": [
          "Remplace pour vérifier :\n- **est** → était ; **et** → et puis\n- **a** → avait ; **à** ne se remplace pas\n- **ont** → avaient ; **on** → il",
          "**se** va devant un verbe (il **se** trouve) ; **ce** va devant un nom ou **est** (**ce** n'est que…).",
          "**ses** = les siens (ses vestiges → son vestige) ; **ces** montre (ces vestiges-là → ce vestige)."
        ],
        "examples": [
          "🧠 « Elle **a** (avait) cessé d'être habitée **à** (pas « avait ») cette époque. »"
        ]
      },
      "exercises": [
        {
          "id": "d2c4da7b-04d1-4180-9457-e8e6b154741c",
          "type": "mcq",
          "prompt": "« Machu Picchu ___ une ancienne cité inca. »",
          "options": [
            "et",
            "est"
          ],
          "answer": 1,
          "explanation": "On peut dire « Machu Picchu **était** » : c'est **est** (être)."
        },
        {
          "id": "40a29fdb-11af-4cbd-a34f-6e3cd3ad24ba",
          "type": "mcq",
          "prompt": "« La cité ___ cessé d'être habitée vers 1570. »",
          "options": [
            "a",
            "à"
          ],
          "answer": 0,
          "explanation": "On peut dire « la cité **avait** cessé » : c'est **a** (avoir)."
        },
        {
          "id": "cf6610b0-3317-42af-ace9-666294be7867",
          "type": "mcq",
          "prompt": "« Elle se trouve ___ environ deux-mille-sept-cents mètres d'altitude. »",
          "options": [
            "a",
            "à"
          ],
          "answer": 1,
          "explanation": "On ne peut pas dire « avait environ… » : c'est **à**."
        },
        {
          "id": "974dcfc8-fd5c-4983-ba8f-f7fd1dfa3197",
          "type": "mcq",
          "prompt": "« Les conquistadors n'___ jamais trouvé cette cité. »",
          "options": [
            "ont",
            "on"
          ],
          "answer": 0,
          "explanation": "On peut dire « n'**avaient** jamais trouvé » : c'est **ont** (avoir)."
        },
        {
          "id": "aa7dfeb4-9003-4a3b-ac14-b0ae3b35d8dc",
          "type": "mcq",
          "prompt": "« ___ n'est qu'en 1911 qu'un archéologue la découvre. »",
          "options": [
            "Se",
            "Ce"
          ],
          "answer": 1,
          "explanation": "**Ce** va devant **est** : « **ce** n'est que… ». **se** va devant un verbe : il **se** trouve."
        },
        {
          "id": "e6eb0d1c-eb57-4f2e-b06b-62c12bccbe3c",
          "type": "mcq",
          "prompt": "« L'archéologue la découvre avec ___ nombreux vestiges. »",
          "options": [
            "ses",
            "ces"
          ],
          "answer": 0,
          "explanation": "Ce sont les vestiges de la cité (les siens, son vestige) : **ses**."
        },
        {
          "id": "bf3f148a-c044-419f-b591-138fa4352829",
          "type": "sort",
          "prompt": "Range chaque phrase : et ou est ?",
          "categories": [
            {
              "id": "et",
              "label": "et (et puis)"
            },
            {
              "id": "est",
              "label": "est (était)"
            }
          ],
          "items": [
            {
              "text": "des ossements … des céramiques",
              "cat": "et"
            },
            {
              "text": "La cité … située au Pérou.",
              "cat": "est"
            },
            {
              "text": "Elle … très ancienne.",
              "cat": "est"
            },
            {
              "text": "des reliques … des vestiges",
              "cat": "et"
            }
          ],
          "explanation": "Si on peut dire « était », c'est **est**. Si on peut dire « et puis », c'est **et**."
        },
        {
          "id": "68c3d74e-4529-4b17-bfa9-516bd62ade3a",
          "type": "fill",
          "prompt": "Complète avec et ou est.",
          "sentence": "Il trouve des ossements, des céramiques ___ diverses reliques.",
          "answers": [
            "et"
          ],
          "explanation": "On peut dire « et puis diverses reliques » : c'est **et**.",
          "hint": "Essaie « était » à la place."
        },
        {
          "id": "21b35438-3c66-4127-a106-6bf72aa0f7a9",
          "type": "mcq",
          "prompt": "« Machu Picchu ___ trouve au Pérou. »",
          "options": [
            "se",
            "ce"
          ],
          "answer": 0,
          "explanation": "**se** va devant le verbe : Machu Picchu **se** trouve (il **se** trouve)."
        }
      ]
    },
    {
      "id": "accords",
      "title": "Les accords",
      "subtitle": "Sujet-verbe, nom-adjectif",
      "icon": "🔗",
      "color": "#16A34A",
      "lesson": {
        "title": "Accorder les mots",
        "points": [
          "Le verbe s'accorde avec son **sujet** :\n- un archéologue la **découvre**\n- les conquistadors n'**ont** jamais trouvé",
          "Passé composé : la cité **a cessé** (avoir + participe passé). Avec **être**, le participe s'accorde : elle a été **oubliée**.",
          "Le nom et l'adjectif s'accordent :\n- une **ancienne** cité\n- des roches **magmatiques**\n- les conquistadors **espagnols**"
        ],
        "examples": [
          "🧠 **nombreux** finit déjà par x : de **nombreux** vestiges, sans rien ajouter."
        ]
      },
      "exercises": [
        {
          "id": "af819b23-682d-459f-badd-ea7d7585a496",
          "type": "mcq",
          "prompt": "« Les conquistadors espagnols n'___ jamais trouvé cette cité. »",
          "options": [
            "as",
            "avez",
            "ont",
            "a"
          ],
          "answer": 2,
          "explanation": "Le sujet « les conquistadors » est au pluriel : **ont**."
        },
        {
          "id": "d78a9208-5424-4824-8026-f833c79d5012",
          "type": "fill",
          "prompt": "Complète avec le verbe découvrir au présent.",
          "sentence": "En 1911, un archéologue américain la ___.",
          "answers": [
            "découvre"
          ],
          "explanation": "Le sujet « un archéologue » est au singulier : **découvre**."
        },
        {
          "id": "a1abfe85-eac5-421f-85dc-64c6b9b9078b",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "La",
            "cité",
            "ont",
            "cessé",
            "d'être",
            "habitée",
            "vers",
            "1570",
            "."
          ],
          "wrongIndex": 2,
          "correction": "a",
          "explanation": "Le sujet « la cité » est au singulier : la cité **a** cessé."
        },
        {
          "id": "2fb86677-b5d6-4df6-8054-f54ec78f2330",
          "type": "mcq",
          "prompt": "« une ___ cité inca »",
          "options": [
            "ancienne",
            "anciennes",
            "ancien",
            "anciens"
          ],
          "answer": 0,
          "explanation": "Cité est féminin singulier : **ancienne**."
        },
        {
          "id": "67b1d6a8-6b81-43b3-b303-f81d9ece246a",
          "type": "mcq",
          "prompt": "« des roches ___ »",
          "options": [
            "magmatique",
            "magmatiquent",
            "magmatiqes",
            "magmatiques"
          ],
          "answer": 3,
          "explanation": "Roches est au pluriel : **magmatiques**, avec un **s** (jamais **-ent**, réservé aux verbes)."
        },
        {
          "id": "32fab135-d7da-423b-b306-0eb59c9a7591",
          "type": "fill",
          "prompt": "Accorde l'adjectif nombreux.",
          "sentence": "Il la découvre avec ses ___ vestiges.",
          "answers": [
            "nombreux"
          ],
          "explanation": "**nombreux** finit déjà par **x** : au masculin pluriel, il ne change pas."
        },
        {
          "id": "76b39229-1d84-4de3-a7f2-e1f057fe7f38",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "Construit",
            "sur",
            "des",
            "roches",
            ",",
            "la",
            "cité",
            "a",
            "cessé",
            "d'être",
            "habitée",
            "."
          ],
          "wrongIndex": 0,
          "correction": "Construite",
          "explanation": "**Construite** parle de la cité (féminin) : il faut un **e**."
        },
        {
          "id": "ba91117b-d67d-4fa7-a22b-1465235b91f8",
          "type": "mcq",
          "prompt": "« Elle a ensuite été ___ pendant plus de quatre siècles. »",
          "options": [
            "oubliées",
            "oublié",
            "oubliée",
            "oubliés"
          ],
          "answer": 2,
          "explanation": "Avec **être**, le participe s'accorde : elle → **oubliée**."
        },
        {
          "id": "3d4ff7cb-518d-493b-a73c-27a5312b5628",
          "type": "fill",
          "prompt": "Accorde l'adjectif espagnol.",
          "sentence": "Les conquistadors ___ n'ont jamais trouvé cette cité.",
          "answers": [
            "espagnols"
          ],
          "explanation": "Conquistadors est masculin pluriel : **espagnols**."
        },
        {
          "id": "f08a0526-c6bf-4d7f-a7bb-2c715bb8b863",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "Une",
            "cité",
            "inca",
            "situé",
            "au",
            "Pérou",
            "."
          ],
          "wrongIndex": 3,
          "correction": "située",
          "explanation": "La cité est féminin : **située**."
        }
      ]
    },
    {
      "id": "nombres",
      "title": "Les nombres",
      "subtitle": "En lettres et en chiffres romains",
      "icon": "🔢",
      "color": "#2563EB",
      "lesson": {
        "title": "Les nombres de la dictée",
        "points": [
          "En lettres :\n- **deux-mille-sept-cents** (2 700)\n- **quatre** siècles",
          "**cent** prend un **s** s'il est multiplié et que rien ne le suit : sept-cent**s**, mais sept-cent-vingt. **mille** et **quatre** ne prennent jamais de s.",
          "En chiffres romains :\n- X = 10, V = 5, I = 1\n- **XV**e siècle = quinzième siècle\n- **XII**e siècle = douzième siècle"
        ],
        "examples": [
          "🧠 Orthographe d'aujourd'hui : des traits d'union partout (deux-mille-sept-cents). On peut aussi écrire deux mille sept cents."
        ]
      },
      "exercises": [
        {
          "id": "bedb96d3-2fb2-4dfc-b7df-2b0eba8c3096",
          "type": "fill",
          "prompt": "Écris 2 700 en lettres.",
          "sentence": "Machu Picchu se trouve à environ ___ mètres d'altitude.",
          "answers": [
            "deux-mille-sept-cents",
            "deux mille sept cents"
          ],
          "explanation": "**cents** prend un **s** (sept × cent, rien après) ; **mille** jamais. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        },
        {
          "id": "cc49bb13-6a21-44bf-8633-03d125081ae7",
          "type": "mcq",
          "prompt": "Comment écrit-on 700 ?",
          "options": [
            "sept-cent",
            "sept-cens",
            "cept-cents",
            "sept-cents"
          ],
          "answer": 3,
          "explanation": "**sept-cents** : cent est multiplié par sept et rien ne le suit, donc un **s**."
        },
        {
          "id": "9925eb71-2fe4-49dd-aa70-b3382227758c",
          "type": "mcq",
          "prompt": "Comment écrit-on 2 720 ?",
          "options": [
            "deux-mille-sept-cents-vingt",
            "deux-mille-sept-cent-vingts",
            "deux-milles-sept-cent-vingt",
            "deux-mille-sept-cent-vingt"
          ],
          "answer": 3,
          "explanation": "**cent** ne prend pas de s quand un autre nombre le suit (vingt). **mille** jamais."
        },
        {
          "id": "6c2700dd-fafc-463b-b4f0-eaf51ab7c5d3",
          "type": "mcq",
          "prompt": "Que veut dire « XVe siècle » ?",
          "options": [
            "le onzième siècle",
            "le cinquième siècle",
            "le douzième siècle",
            "le quinzième siècle"
          ],
          "answer": 3,
          "explanation": "XV = 10 + 5 = **15** : le quinzième."
        },
        {
          "id": "e6b05f50-dfd7-4cb9-b312-7217359c405a",
          "type": "match",
          "prompt": "Relie chaque nombre romain à sa valeur.",
          "pairs": [
            {
              "left": "XV",
              "right": "15"
            },
            {
              "left": "XII",
              "right": "12"
            },
            {
              "left": "XX",
              "right": "20"
            },
            {
              "left": "XXI",
              "right": "21"
            }
          ],
          "explanation": "X = 10, V = 5, I = 1 : on additionne. **XV** = 15, **XII** = 12."
        },
        {
          "id": "2165ccef-c423-4dab-a575-38b82f4ebb1d",
          "type": "fill",
          "prompt": "Écris 4 en lettres.",
          "sentence": "Elle a été oubliée pendant plus de ___ siècles.",
          "answers": [
            "quatre"
          ],
          "explanation": "**quatre** ne prend jamais de s, même au pluriel."
        },
        {
          "id": "7328a62a-dd06-49fe-9aef-a5fdbd999cfc",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Elle",
            "a",
            "été",
            "oubliée",
            "pendant",
            "quatres",
            "siècles",
            "."
          ],
          "wrongIndex": 5,
          "correction": "quatre",
          "explanation": "**quatre** ne prend jamais de s."
        },
        {
          "id": "fbc36684-d89b-408a-bfff-571feaaafbc0",
          "type": "fill",
          "prompt": "Écris 15 en chiffres romains.",
          "sentence": "Machu Picchu est une cité du ___e siècle.",
          "answers": [
            "XV"
          ],
          "explanation": "15 = 10 + 5 = **XV** : le XVe siècle (de 1401 à 1500)."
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
          "id": "9f070e8b-a523-4bcf-b3f6-120f864a19f7",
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
          "id": "3e494ee1-b0ab-45cf-bda4-b4b4bdb6b55a",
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
          "id": "1d81da28-8852-4b63-a20c-d3b78aef12e3",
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
          "id": "f0510e0e-9933-45f5-a210-c08e06ab17e1",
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
          "id": "773307a1-6868-491f-82da-44b0dfadbe6c",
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
          "id": "2d9e85ba-de56-4eed-8e03-d6f80d1d538f",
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
          "id": "b6758797-c310-419c-b212-61b38b0bc341",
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
          "id": "48aa63c9-749d-4bf8-a60f-6dfc190fe50f",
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
      "subtitle": "Le test des mots, homophones, accords et nombres",
      "icon": "🏔️",
      "color": "#059669",
      "lesson": {
        "title": "Le test de fin de groupe",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Pour les homophones, remplace pour vérifier :\n- **a** → avait\n- **est** → était\n- **ont** → avaient",
          "À retenir :\n- accorde le verbe avec son sujet\n- accorde l'adjectif avec son nom\n- sept-cent**s**, mais **mille** et **quatre** sans s"
        ]
      },
      "exercises": [
        {
          "id": "9d5567bc-47f1-483b-8bbd-1b7db59b3253",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « de nombreu vestiges ». Écris-le correctement.",
          "answers": [
            "nombreux"
          ],
          "explanation": "**nombreux** finit par **-eux** (mots à apprendre)."
        },
        {
          "id": "777c32c3-7b78-40a3-adfe-09dcf94ea6af",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « une ancienne citée ». Écris-le correctement.",
          "answers": [
            "cité"
          ],
          "explanation": "**cité** : pas de e à la fin, comme **liberté** (mots à apprendre)."
        },
        {
          "id": "f7fef368-e5b4-427e-b402-bb7e0a2a70f7",
          "type": "question",
          "prompt": "Ces mots sont mal écrits : « an éffet ». Écris-les correctement.",
          "answers": [
            "en effet"
          ],
          "explanation": "**en effet** : **en** et deux **f**, sans accent (mots à apprendre)."
        },
        {
          "id": "5a0928f9-a83b-41a5-aae4-586b41ad651c",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « sesser d'être habitée ». Écris-le correctement.",
          "answers": [
            "cesser"
          ],
          "explanation": "**cesser** : un **c** au début et deux **s** (mots à apprendre)."
        },
        {
          "id": "bd71e653-7471-4bd7-8907-dcb445d7b726",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « des ocements ». Écris-le correctement.",
          "answers": [
            "ossements"
          ],
          "explanation": "**ossement** : deux **s**, comme **os** (mots à apprendre)."
        },
        {
          "id": "af790bc7-715e-474f-b02a-dccf4e76f9d2",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « un arkéologue ». Écris-le correctement.",
          "answers": [
            "archéologue"
          ],
          "explanation": "**archéologue** : **ch** qui se dit « k » (mots à apprendre)."
        },
        {
          "id": "18330b8b-34c1-477d-8ecf-ff05702d3934",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « l'éffondrement de l'empire ». Écris-le correctement.",
          "answers": [
            "effondrement"
          ],
          "explanation": "**effondrement** : deux **f**, pas d'accent (mots à apprendre)."
        },
        {
          "id": "affcd268-9811-42ad-9836-2508bccae55c",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « un soldat espanyol ». Écris-le correctement.",
          "answers": [
            "espagnol"
          ],
          "explanation": "**espagnol** : **gn** comme dans montagne (mots à apprendre)."
        },
        {
          "id": "955a313d-c013-4132-83fc-1363963410cc",
          "type": "question",
          "prompt": "Écris le mot de la dictée qui veut dire « à peu près ».",
          "answers": [
            "environ"
          ],
          "explanation": "**environ** = à peu près (mots à apprendre)."
        },
        {
          "id": "c50d9a44-8f6a-4180-b87a-ede3c2ba4c96",
          "type": "question",
          "prompt": "Écris le mot de la dictée qui veut dire « arrêter » (à l'infinitif).",
          "answers": [
            "cesser"
          ],
          "explanation": "**cesser** = arrêter (mots à apprendre)."
        },
        {
          "id": "b8faedb3-41b3-48b0-bd36-eaae871eda1c",
          "type": "question",
          "prompt": "Complète avec et ou est : « Machu Picchu ___ une ancienne cité inca. »",
          "answers": [
            "est"
          ],
          "explanation": "On peut dire « était » : **est** (homophones)."
        },
        {
          "id": "5c11e40e-d17a-4fb9-b318-7e1f2d152f35",
          "type": "question",
          "prompt": "Complète avec a ou à : « La cité ___ cessé d'être habitée. »",
          "answers": [
            "a"
          ],
          "explanation": "On peut dire « avait cessé » : **a** (homophones)."
        },
        {
          "id": "0a24c24b-e707-4460-908f-6330b90c218b",
          "type": "question",
          "prompt": "Complète avec a ou à : « Elle se trouve ___ environ deux-mille-sept-cents mètres. »",
          "answers": [
            "à"
          ],
          "explanation": "On ne peut pas dire « avait environ » : **à** (homophones)."
        },
        {
          "id": "f194f26c-1783-4780-a597-69d3dce55cf9",
          "type": "question",
          "prompt": "Complète avec on ou ont : « Les conquistadors n'___ jamais trouvé cette cité. »",
          "answers": [
            "ont"
          ],
          "explanation": "On peut dire « n'avaient jamais » : **ont** (homophones)."
        },
        {
          "id": "b843f57d-3875-4b0f-aa45-360a4c29c693",
          "type": "question",
          "prompt": "Complète avec ce ou se : « ___ n'est qu'en 1911 qu'un archéologue la découvre. »",
          "answers": [
            "ce"
          ],
          "explanation": "**ce** devant **est** (homophones)."
        },
        {
          "id": "df76b46f-fa2f-4779-931c-b957767f5cbe",
          "type": "question",
          "prompt": "Complète avec ces ou ses : « Il la découvre avec ___ nombreux vestiges. »",
          "answers": [
            "ses"
          ],
          "explanation": "Les vestiges de la cité (son vestige) : **ses** (homophones)."
        },
        {
          "id": "13b1cbda-a19f-4ab9-abab-0d650605a278",
          "type": "question",
          "prompt": "Complète avec et ou est : « des ossements, des céramiques ___ diverses reliques »",
          "answers": [
            "et"
          ],
          "explanation": "On peut dire « et puis » : **et** (homophones)."
        },
        {
          "id": "88960c26-b801-43a7-a474-769c5e0c1ed3",
          "type": "question",
          "prompt": "Complète avec ce ou se : « Machu Picchu ___ trouve au Pérou. »",
          "answers": [
            "se"
          ],
          "explanation": "**se** devant le verbe : il **se** trouve (homophones)."
        },
        {
          "id": "36859088-0d7f-43e0-9311-3d6678ef9618",
          "type": "question",
          "prompt": "Accorde l'adjectif ancien : « une ___ cité inca »",
          "answers": [
            "ancienne"
          ],
          "explanation": "Cité est féminin : **ancienne** (accords)."
        },
        {
          "id": "613f6d03-0bba-42a0-a6bf-af00a27916e1",
          "type": "question",
          "prompt": "Accorde le mot situé : « une cité ___ au Pérou »",
          "answers": [
            "située"
          ],
          "explanation": "Cité est féminin : **située** (accords)."
        },
        {
          "id": "e27368f3-8943-405d-9eb1-11ee8d3263fe",
          "type": "question",
          "prompt": "Conjugue découvrir au présent : « En 1911, un archéologue la ___. »",
          "answers": [
            "découvre"
          ],
          "explanation": "Sujet au singulier : **découvre** (accords)."
        },
        {
          "id": "a01db6f5-76cf-4ac3-a78e-59b91018d9e7",
          "type": "question",
          "prompt": "Accorde le mot construit : « ___ sur des roches, la cité a cessé d'être habitée. »",
          "answers": [
            "construite"
          ],
          "explanation": "Il parle de la cité : **construite** (accords)."
        },
        {
          "id": "633f3206-92b5-4f46-8634-8a708ccb2423",
          "type": "question",
          "prompt": "Accorde le mot oublié : « Elle a ensuite été ___ pendant quatre siècles. »",
          "answers": [
            "oubliée"
          ],
          "explanation": "Avec être, accord avec elle : **oubliée** (accords)."
        },
        {
          "id": "69b33e09-7dfb-48f1-8df6-4b7b0fc60552",
          "type": "question",
          "prompt": "Accorde l'adjectif espagnol : « les conquistadors ___ »",
          "answers": [
            "espagnols"
          ],
          "explanation": "Masculin pluriel : **espagnols** (accords)."
        },
        {
          "id": "38e69462-9f14-4aeb-ac4c-a4870e72bd24",
          "type": "question",
          "prompt": "Accorde l'adjectif magmatique : « des roches ___ »",
          "answers": [
            "magmatiques"
          ],
          "explanation": "Pluriel : **magmatiques** (accords)."
        },
        {
          "id": "a537ff99-b6fd-44e7-8fca-30908ba177d5",
          "type": "question",
          "prompt": "Accorde l'adjectif nombreux : « avec ses ___ vestiges »",
          "answers": [
            "nombreux"
          ],
          "explanation": "**nombreux** finit déjà par x : il ne change pas (accords)."
        },
        {
          "id": "756ede0b-0b33-4a11-9b50-a2b5f14bdf90",
          "type": "question",
          "prompt": "Écris 2 700 en lettres.",
          "answers": [
            "deux-mille-sept-cents",
            "deux mille sept cents"
          ],
          "explanation": "**cents** avec un s, **mille** sans s (nombres)."
        },
        {
          "id": "14591fa1-8721-4803-8af4-7e2694d625d8",
          "type": "question",
          "prompt": "Écris 4 en lettres : « pendant plus de ___ siècles »",
          "answers": [
            "quatre"
          ],
          "explanation": "**quatre** ne prend jamais de s (nombres)."
        },
        {
          "id": "310f90a0-0b24-4b49-9702-b6bd590296c6",
          "type": "question",
          "prompt": "Écris 15 en chiffres romains.",
          "answers": [
            "XV"
          ],
          "explanation": "10 + 5 = **XV** (nombres)."
        },
        {
          "id": "f13b794c-9a33-460b-9be1-2b767821b9d3",
          "type": "question",
          "prompt": "Écris 700 en lettres.",
          "answers": [
            "sept-cents",
            "sept cents"
          ],
          "explanation": "**sept-cents** : un s à cent (nombres)."
        }
      ],
      "draw": 12
    }
  ]
});
