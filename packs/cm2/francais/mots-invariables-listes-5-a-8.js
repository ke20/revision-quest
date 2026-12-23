/* Pack « Mots invariables · listes 5 à 8 » — français CM2 (path: cm2/francais/mots-invariables-listes-5-a-8).
   Format : voir packs/README.md.
   Source : fiche de mots invariables du cahier de CM2, en 12 listes de 12 mots à savoir orthographier
   (listes 5 à 8 ici). Un monde par liste, dans l'ordre de la fiche, puis un boss sur les 48 mots.
   Phrases d'exercice reformulées. Les exercices « Écoute et écris » (champ listen) sont lus par la
   voix de l'appareil. */
window.registerPack({
  "path": "cm2/francais/mots-invariables-listes-5-a-8",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Mots invariables · listes 5 à 8",
    "description": "48 mots qui ne changent jamais (volontiers, dorénavant, d'accord, tandis que, davantage, récemment…), appris liste par liste.",
    "icon": "🔤",
    "color": "#0F766E"
  },
  "worlds": [
    {
      "id": "liste-5",
      "title": "Liste 5",
      "subtitle": "De « autant » à « volontiers »",
      "icon": "5️⃣",
      "color": "#0369A1",
      "lesson": {
        "title": "Les 12 mots de la liste 5",
        "points": [
          "Liste 5 :\n- autant\n- autrefois\n- avant\n- contre\n- dans\n- dehors\n- demain\n- jusqu'à\n- plusieurs\n- quoi\n- sitôt\n- volontiers",
          "Lettre muette à la fin :\n- autan**t**\n- avan**t**\n- dehor**s**\n- plusieur**s**\n- volontier**s**",
          "Pièges :\n- **plusieurs** ne prend jamais de e, même devant un nom féminin\n- **sitôt** : accent circonflexe, comme **tôt**\n- **jusqu'à** : une apostrophe et un accent"
        ],
        "examples": [
          "Les enfants jouent **dehors** **jusqu'à** midi.",
          "🧠 **volontiers** (avec plaisir) finit par **tiers**."
        ]
      },
      "exercises": [
        {
          "id": "ece4e09f-3fae-4e60-b603-397f98147a95",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "autrefois",
              "right": "il y a longtemps"
            },
            {
              "left": "volontiers",
              "right": "avec plaisir"
            },
            {
              "left": "demain",
              "right": "le jour après aujourd'hui"
            },
            {
              "left": "plusieurs",
              "right": "plus d'un"
            },
            {
              "left": "sitôt",
              "right": "dès que, aussitôt"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "9161ef28-2ea6-41a9-b794-943a792be491",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "volontier",
            "volontiers",
            "vollontiers",
            "volontièrs"
          ],
          "answer": 1,
          "explanation": "**volontiers** : un seul **l** et un **s** muet à la fin."
        },
        {
          "id": "99284c58-81a2-4f04-89be-fe3469f3a61e",
          "type": "mcq",
          "prompt": "Complète : « J'ai lu ___ histoires. »",
          "options": [
            "plusieur",
            "plussieurs",
            "plusieures",
            "plusieurs"
          ],
          "answer": 3,
          "explanation": "**plusieurs** ne change jamais : jamais de **e**, même devant un nom féminin."
        },
        {
          "id": "5be41cf2-3581-451d-8925-04678814f184",
          "type": "sort",
          "prompt": "Range chaque mot : le temps, le lieu ou la quantité ?",
          "categories": [
            {
              "id": "temps",
              "label": "⏰ Le temps (quand ?)"
            },
            {
              "id": "lieu",
              "label": "📍 Le lieu (où ?)"
            },
            {
              "id": "quantite",
              "label": "⚖️ La quantité"
            }
          ],
          "items": [
            {
              "text": "avant",
              "cat": "temps"
            },
            {
              "text": "demain",
              "cat": "temps"
            },
            {
              "text": "autrefois",
              "cat": "temps"
            },
            {
              "text": "dans",
              "cat": "lieu"
            },
            {
              "text": "dehors",
              "cat": "lieu"
            },
            {
              "text": "contre",
              "cat": "lieu"
            },
            {
              "text": "autant",
              "cat": "quantite"
            },
            {
              "text": "plusieurs",
              "cat": "quantite"
            }
          ],
          "explanation": "Pour dire quand :\n- **avant**\n- **demain**\n- **autrefois**\nPour dire où :\n- **dans**\n- **dehors**\n- **contre**\nPour dire combien :\n- **autant**\n- **plusieurs**"
        },
        {
          "id": "a1044dfd-14b2-4823-a739-8eb1c1696138",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il fait beau, les enfants jouent dehors.",
          "sentence": "Il fait beau, les enfants jouent ___.",
          "answers": [
            "dehors"
          ],
          "hint": "Le contraire de « dedans ».",
          "explanation": "**dehors** : un **h** au milieu et un **s** muet."
        },
        {
          "id": "35a4ae5e-a64e-4e9f-9bb0-1b0db79bb773",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Nous partirons en vacances demain.",
          "sentence": "Nous partirons en vacances ___.",
          "answers": [
            "demain"
          ],
          "hint": "Le jour après aujourd'hui.",
          "explanation": "**demain** : **ain** comme dans **main**."
        },
        {
          "id": "aefa29ba-6758-47d4-b543-1a9b90bd1aed",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Je marche jusqu'à la boulangerie.",
          "sentence": "Je marche ___ la boulangerie.",
          "answers": [
            "jusqu'à"
          ],
          "hint": "Jusqu'à quel endroit ?",
          "explanation": "**jusqu'à** : une apostrophe et un accent grave sur **à**."
        },
        {
          "id": "1f226f1a-4547-45b9-94cb-ca2eee64c918",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 5 qui veut dire « avec plaisir ».",
          "sentence": "Tu veux un gâteau ? — Oui, ___ !",
          "answers": [
            "volontiers"
          ],
          "explanation": "**volontiers** = avec plaisir, avec un **s** muet."
        },
        {
          "id": "bae9f4a2-b5ba-412b-8f84-c19c31e0a781",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 5.",
          "sentence": "Le vélo est appuyé ___ le mur.",
          "answers": [
            "contre"
          ],
          "explanation": "**contre** = en touchant : le vélo touche le mur.",
          "hint": "Tout près, en le touchant."
        },
        {
          "id": "1da4ba66-0806-4460-a9d3-872e77e77fba",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "a",
            "autan",
            "de",
            "billes",
            "que",
            "moi",
            "."
          ],
          "wrongIndex": 3,
          "correction": "autant",
          "explanation": "**autant** : **au** + **tant**, avec un **t** muet."
        },
        {
          "id": "2028c625-c461-4100-8c92-44255664a17c",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Sitot",
            "arrivé",
            ",",
            "il",
            "s'est",
            "couché",
            "."
          ],
          "wrongIndex": 0,
          "correction": "Sitôt",
          "explanation": "**sitôt** prend un accent circonflexe, comme **tôt**."
        },
        {
          "id": "758ecb65-816f-4b04-b73c-6f188c97eef4",
          "type": "mcq",
          "prompt": "Complète : « À ___ penses-tu ? »",
          "options": [
            "koi",
            "quoi",
            "quois"
          ],
          "answer": 1,
          "explanation": "**quoi** : **qu** + **oi**, sans s."
        }
      ]
    },
    {
      "id": "liste-6",
      "title": "Liste 6",
      "subtitle": "De « aujourd'hui » à « soudain »",
      "icon": "6️⃣",
      "color": "#0F766E",
      "lesson": {
        "title": "Les 12 mots de la liste 6",
        "points": [
          "Liste 6 :\n- aujourd'hui\n- auprès\n- autrefois\n- d'abord\n- déjà\n- dorénavant\n- hier\n- longtemps\n- même\n- plutôt\n- quoique\n- soudain",
          "Une apostrophe :\n- aujourd**'**hui\n- d**'**abord",
          "Les accents :\n- aupr**è**s : accent grave\n- d**é**j**à** : aigu puis grave\n- m**ê**me, plut**ô**t : circonflexe\n- dor**é**navant : aigu",
          "**autrefois** est aussi dans la liste 5. **plutôt** (un mot) marque une préférence ; **plus tôt** (deux mots) est le contraire de plus tard."
        ],
        "examples": [
          "**D'abord**, je finis mes devoirs ; **dorénavant**, je les ferai avant de jouer.",
          "🧠 **même** (= aussi) ne change pas : même les chats dorment."
        ]
      },
      "exercises": [
        {
          "id": "11b7cc0f-f05a-4e74-8209-6951681b1560",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "dorénavant",
              "right": "à partir de maintenant"
            },
            {
              "left": "soudain",
              "right": "tout à coup"
            },
            {
              "left": "longtemps",
              "right": "pendant une longue durée"
            },
            {
              "left": "auprès",
              "right": "tout près de"
            },
            {
              "left": "quoique",
              "right": "bien que"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "588fe1bc-1b28-41b3-9ec8-4426c66c4a81",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "dorénnavant",
            "dorénavant",
            "doranavant",
            "dorénavent"
          ],
          "answer": 1,
          "explanation": "**dorénavant** : un accent aigu, puis **navant** avec **an**."
        },
        {
          "id": "b24f753e-d07f-409f-a11e-2866d4e4cf78",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "déja",
            "déjas",
            "déjà",
            "dejà"
          ],
          "answer": 2,
          "explanation": "**déjà** : un accent aigu sur le **é**, un accent grave sur le **à**."
        },
        {
          "id": "8da5761e-1838-40bd-aace-bc4279502ff0",
          "type": "sort",
          "prompt": "Range chaque mot : une apostrophe, un accent circonflexe, ou pas d'accent ?",
          "categories": [
            {
              "id": "apos",
              "label": "' Une apostrophe"
            },
            {
              "id": "circ",
              "label": "🎩 Un accent circonflexe"
            },
            {
              "id": "aucun",
              "label": "✖️ Ni l'un ni l'autre"
            }
          ],
          "items": [
            {
              "text": "aujourd'hui",
              "cat": "apos"
            },
            {
              "text": "d'abord",
              "cat": "apos"
            },
            {
              "text": "même",
              "cat": "circ"
            },
            {
              "text": "plutôt",
              "cat": "circ"
            },
            {
              "text": "hier",
              "cat": "aucun"
            },
            {
              "text": "longtemps",
              "cat": "aucun"
            },
            {
              "text": "soudain",
              "cat": "aucun"
            },
            {
              "text": "quoique",
              "cat": "aucun"
            }
          ],
          "explanation": "Une apostrophe :\n- **aujourd'hui**\n- **d'abord**\nUn accent circonflexe :\n- **même**\n- **plutôt**"
        },
        {
          "id": "b3dbb318-3943-4db5-b484-8c72f6828c0e",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Hier, nous sommes allés au cinéma.",
          "sentence": "___, nous sommes allés au cinéma.",
          "answers": [
            "hier"
          ],
          "hint": "Le jour avant aujourd'hui.",
          "explanation": "**hier** commence par un **h** muet."
        },
        {
          "id": "51a24370-3245-4bf4-817b-e963f6dfe4cb",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il a attendu longtemps devant la porte.",
          "sentence": "Il a attendu ___ devant la porte.",
          "answers": [
            "longtemps"
          ],
          "hint": "Pendant une longue durée.",
          "explanation": "**longtemps** : **long** + **temps**, avec **mps**."
        },
        {
          "id": "c5b206bf-684c-4593-ad28-a8524ea6a666",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "D'abord, lave-toi les mains.",
          "sentence": "___, lave-toi les mains.",
          "answers": [
            "d'abord"
          ],
          "hint": "En premier.",
          "explanation": "**d'abord** : une apostrophe et un **d** muet à la fin."
        },
        {
          "id": "9bd6f35a-ad15-45b4-b25e-6c52748fe4d3",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 6 qui veut dire « tout à coup ».",
          "sentence": "___, la lumière s'est éteinte.",
          "answers": [
            "soudain"
          ],
          "explanation": "**soudain** = tout à coup : **ain** comme dans **main**."
        },
        {
          "id": "d7881515-45cb-4bab-9262-2ac53b49bcc7",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 6 qui veut dire « aussi ».",
          "sentence": "Tout le monde a ri, ___ le professeur.",
          "answers": [
            "même"
          ],
          "explanation": "**même** (= aussi) : accent circonflexe. Ici, il ne change pas."
        },
        {
          "id": "51e7062f-3fca-4e52-baa0-64ab3598789b",
          "type": "mcq",
          "prompt": "Complète : « Je préfère ___ le jus d'orange. »",
          "options": [
            "plus tôt",
            "plutot",
            "plutôt"
          ],
          "answer": 2,
          "explanation": "**plutôt** (en un mot) marque une préférence. **plus tôt** (deux mots) = le contraire de plus tard."
        },
        {
          "id": "3d407cec-e2b1-4bbd-8b86-f712e8d9463b",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "vit",
            "aupres",
            "de",
            "sa",
            "famille",
            "."
          ],
          "wrongIndex": 2,
          "correction": "auprès",
          "explanation": "**auprès** : un accent grave et un **s** muet, comme **après**."
        },
        {
          "id": "04a4248e-490e-44a8-bcd4-0bf995064364",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Aujourdhui",
            ",",
            "il",
            "fait",
            "beau",
            "."
          ],
          "wrongIndex": 0,
          "correction": "Aujourd'hui",
          "explanation": "**aujourd'hui** : une apostrophe entre **d** et **hui**."
        }
      ]
    },
    {
      "id": "liste-7",
      "title": "Liste 7",
      "subtitle": "De « aussi » à « tandis que »",
      "icon": "7️⃣",
      "color": "#7C3AED",
      "lesson": {
        "title": "Les 12 mots de la liste 7",
        "points": [
          "Liste 7 :\n- aussi\n- aussitôt\n- d'accord\n- debout\n- durant\n- lorsque\n- mieux\n- parfois\n- pourtant\n- quelquefois\n- souvent\n- tandis que",
          "Lettre muette à la fin :\n- debou**t**\n- mieu**x**\n- pourtan**t**\n- souven**t**\n- d'accor**d**",
          "En un seul mot :\n- **lorsque** (lorsqu'il)\n- **quelquefois**\n- **aussitôt**\nEn deux mots : **tandis que**.",
          "Deux lettres doubles :\n- au**ss**i, au**ss**itôt\n- d'a**cc**ord"
        ],
        "examples": [
          "**Lorsque** la cloche sonne, les élèves se lèvent **aussitôt**.",
          "🧠 **parfois** et **quelquefois** veulent dire « de temps en temps »."
        ]
      },
      "exercises": [
        {
          "id": "29b1aa05-df0b-4d30-9296-0ac469d9357b",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "aussitôt",
              "right": "tout de suite"
            },
            {
              "left": "durant",
              "right": "pendant"
            },
            {
              "left": "pourtant",
              "right": "malgré cela"
            },
            {
              "left": "souvent",
              "right": "de nombreuses fois"
            },
            {
              "left": "lorsque",
              "right": "quand"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "57fa91a6-da63-4b79-90b7-869cd3777027",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "daccord",
            "d'acord",
            "d'accort",
            "d'accord"
          ],
          "answer": 3,
          "explanation": "**d'accord** : une apostrophe, deux **c** et un **d** muet."
        },
        {
          "id": "93404112-2c64-42e6-9c7f-ed4539faefa4",
          "type": "mcq",
          "prompt": "Complète : « Je lis ___ mon frère joue. »",
          "options": [
            "tandis que",
            "tandisque",
            "tandi que",
            "tendis que"
          ],
          "answer": 0,
          "explanation": "**tandis que** : deux mots, **an** et un **s** muet."
        },
        {
          "id": "03edd93d-c5c4-451e-a7e9-f1ddc915ce5d",
          "type": "sort",
          "prompt": "Range chaque mot : combien de fois, quand, ou pour opposer ?",
          "categories": [
            {
              "id": "fois",
              "label": "🔁 Combien de fois ?"
            },
            {
              "id": "quand",
              "label": "⏰ Quand ?"
            },
            {
              "id": "opposer",
              "label": "🔗 Pour opposer"
            }
          ],
          "items": [
            {
              "text": "souvent",
              "cat": "fois"
            },
            {
              "text": "parfois",
              "cat": "fois"
            },
            {
              "text": "quelquefois",
              "cat": "fois"
            },
            {
              "text": "aussitôt",
              "cat": "quand"
            },
            {
              "text": "lorsque",
              "cat": "quand"
            },
            {
              "text": "durant",
              "cat": "quand"
            },
            {
              "text": "pourtant",
              "cat": "opposer"
            }
          ],
          "explanation": "Combien de fois :\n- **souvent**\n- **parfois**\n- **quelquefois**\nQuand :\n- **aussitôt**\n- **lorsque**\n- **durant**\nPour opposer :\n- **pourtant**"
        },
        {
          "id": "0ef0e937-3b48-4163-b180-91e4ef85e131",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Les élèves se lèvent et restent debout.",
          "sentence": "Les élèves se lèvent et restent ___.",
          "answers": [
            "debout"
          ],
          "hint": "Le contraire de « assis ».",
          "explanation": "**debout** finit par un **t** muet."
        },
        {
          "id": "078f4f9f-7057-4ba8-aba7-dbb3777fe6a8",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il va mieux depuis hier.",
          "sentence": "Il va ___ depuis hier.",
          "answers": [
            "mieux"
          ],
          "hint": "Le contraire de « moins bien ».",
          "explanation": "**mieux** : **ieu** et un **x** muet."
        },
        {
          "id": "9745b2e0-8f92-4bfb-9e75-f8eee75771e7",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Moi aussi, j'aime le chocolat.",
          "sentence": "Moi ___, j'aime le chocolat.",
          "answers": [
            "aussi"
          ],
          "hint": "De même.",
          "explanation": "**aussi** : deux **s**."
        },
        {
          "id": "bc5de9f6-5193-4a97-8133-7c425870f994",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 7 qui veut dire « quand ».",
          "sentence": "___ il pleut, je prends mon parapluie.",
          "answers": [
            "lorsque"
          ],
          "explanation": "**lorsque** s'écrit en un seul mot (lorsqu'il devant une voyelle)."
        },
        {
          "id": "90365a15-5b5e-4c5d-ba99-3f8d6a431a28",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 7 qui veut dire « de temps en temps ».",
          "sentence": "Je vais ___ chez ma tante.",
          "answers": [
            "parfois",
            "quelquefois"
          ],
          "explanation": "**parfois** et **quelquefois** veulent dire « de temps en temps »."
        },
        {
          "id": "b55a73d4-76dc-4c42-b3a1-0dbc09008a08",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "est",
            "malade",
            ",",
            "pourtan",
            "il",
            "est",
            "venu",
            "."
          ],
          "wrongIndex": 4,
          "correction": "pourtant",
          "explanation": "**pourtant** finit par un **t** muet."
        },
        {
          "id": "f50f419a-57b3-439c-9c54-9ddc2dd8ff63",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Nous",
            "allons",
            "souven",
            "à",
            "la",
            "piscine",
            "."
          ],
          "wrongIndex": 2,
          "correction": "souvent",
          "explanation": "**souvent** finit par un **t** muet."
        },
        {
          "id": "faf97d26-7efe-4d3d-a47d-4598f8743406",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "aussitôt",
            "aussitôs",
            "ausitôt",
            "aussitot"
          ],
          "answer": 0,
          "explanation": "**aussitôt** : deux **s** et un accent circonflexe, comme **tôt**."
        }
      ]
    },
    {
      "id": "liste-8",
      "title": "Liste 8",
      "subtitle": "De « autour » à « tant »",
      "icon": "8️⃣",
      "color": "#B45309",
      "lesson": {
        "title": "Les 12 mots de la liste 8",
        "points": [
          "Liste 8 :\n- autour\n- auparavant\n- davantage\n- dedans\n- également\n- maintenant\n- partout\n- pendant\n- presque\n- récemment\n- surtout\n- tant",
          "Lettre muette à la fin :\n- autou**r** (jamais de s)\n- partou**t**\n- pendan**t**\n- surtou**t**\n- tan**t**",
          "En un seul mot :\n- **davantage** (= plus)\n- **auparavant** (au + par + avant)\n- **presque** (presqu'île)",
          "Les accents :\n- **récemment** : **emm** qui se dit « am »\n- **également** : un accent aigu au début"
        ],
        "examples": [
          "Il y a des bonbons **partout**, **dedans** et **autour** du sac.",
          "🧠 **maintenant** : **main** + **te** + **nant**."
        ]
      },
      "exercises": [
        {
          "id": "4781a6be-4802-4c8f-abf1-ed257e7b1cd0",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "auparavant",
              "right": "avant, plus tôt"
            },
            {
              "left": "davantage",
              "right": "plus"
            },
            {
              "left": "également",
              "right": "aussi"
            },
            {
              "left": "récemment",
              "right": "il y a peu de temps"
            },
            {
              "left": "presque",
              "right": "pas tout à fait"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "66c989ce-b424-4ad6-918f-e978a0fd539e",
          "type": "mcq",
          "prompt": "Complète : « Il faut travailler ___ pour réussir. »",
          "options": [
            "davantage",
            "davantages",
            "d'avantages"
          ],
          "answer": 0,
          "explanation": "**davantage** (= plus) s'écrit en un seul mot, sans s."
        },
        {
          "id": "4d75b1bd-778f-4618-97f0-c0964e3bcd29",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "récament",
            "récemment",
            "rescemment",
            "récemmant"
          ],
          "answer": 1,
          "explanation": "**récemment** : **emm** qui se dit « am », comme **différemment**."
        },
        {
          "id": "2d32a5c0-82f6-4628-b3ba-5119a25f1e37",
          "type": "sort",
          "prompt": "Range chaque mot : le lieu, le temps ou la quantité ?",
          "categories": [
            {
              "id": "lieu",
              "label": "📍 Le lieu (où ?)"
            },
            {
              "id": "temps",
              "label": "⏰ Le temps (quand ?)"
            },
            {
              "id": "quantite",
              "label": "⚖️ La quantité"
            }
          ],
          "items": [
            {
              "text": "autour",
              "cat": "lieu"
            },
            {
              "text": "dedans",
              "cat": "lieu"
            },
            {
              "text": "partout",
              "cat": "lieu"
            },
            {
              "text": "maintenant",
              "cat": "temps"
            },
            {
              "text": "pendant",
              "cat": "temps"
            },
            {
              "text": "auparavant",
              "cat": "temps"
            },
            {
              "text": "davantage",
              "cat": "quantite"
            },
            {
              "text": "tant",
              "cat": "quantite"
            }
          ],
          "explanation": "Pour dire où :\n- **autour**\n- **dedans**\n- **partout**\nPour dire quand :\n- **maintenant**\n- **pendant**\n- **auparavant**\nPour dire combien :\n- **davantage**\n- **tant**"
        },
        {
          "id": "7db32de2-ad59-4ef4-a267-45a5b1793ffc",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il y a des bonbons dedans.",
          "sentence": "Il y a des bonbons ___.",
          "answers": [
            "dedans"
          ],
          "hint": "Le contraire de « dehors ».",
          "explanation": "**dedans** : **de** + **dans**."
        },
        {
          "id": "0ec804b9-79dc-4bac-8a76-330b50d3a3a0",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Maintenant, il faut ranger.",
          "sentence": "___, il faut ranger.",
          "answers": [
            "maintenant"
          ],
          "hint": "En ce moment.",
          "explanation": "**maintenant** : **ain** comme dans **main**, puis **nant** avec **an**."
        },
        {
          "id": "fb60e277-4837-4dff-944c-f326fc6d99ed",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il a cherché partout dans la maison.",
          "sentence": "Il a cherché ___ dans la maison.",
          "answers": [
            "partout"
          ],
          "hint": "Dans tous les endroits.",
          "explanation": "**partout** finit par un **t** muet."
        },
        {
          "id": "1838a774-098e-44c2-9954-661f7fa60b2a",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 8 qui veut dire « pas tout à fait ».",
          "sentence": "Il est ___ midi.",
          "answers": [
            "presque"
          ],
          "explanation": "**presque** s'écrit en un seul mot."
        },
        {
          "id": "92e1edf0-e873-42df-9260-9d14850b9095",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 8 qui veut dire « par-dessus tout ».",
          "sentence": "N'oublie ___ pas ton cahier !",
          "answers": [
            "surtout"
          ],
          "explanation": "**surtout** : **sur** + **tout**, avec un **t** muet."
        },
        {
          "id": "0c141c98-7326-4a12-a703-4d4af0b94381",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Les",
            "enfants",
            "tournent",
            "autours",
            "du",
            "sapin",
            "."
          ],
          "wrongIndex": 3,
          "correction": "autour",
          "explanation": "**autour** ne prend jamais de **s**."
        },
        {
          "id": "d65fea2f-65ee-4715-b1be-8bdfedf04966",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "a",
            "plu",
            "pendent",
            "toute",
            "la",
            "nuit",
            "."
          ],
          "wrongIndex": 3,
          "correction": "pendant",
          "explanation": "**pendant** : **en** puis **an**."
        },
        {
          "id": "0cd493eb-c664-4ff2-a8a8-b662b70ab38a",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "également",
            "égallement",
            "egalement",
            "égalemant"
          ],
          "answer": 0,
          "explanation": "**également** : un accent aigu sur le premier **e**, un seul **l**, et **ment** à la fin."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le grand défi",
      "subtitle": "Les 48 mots des listes 5 à 8",
      "icon": "🏆",
      "color": "#BE123C",
      "draw": 12,
      "lesson": {
        "title": "Le grand défi",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Pense aux pièges :\n- les lettres muettes à la fin\n- les accents\n- les traits d'union et les apostrophes\n- les mots en un seul morceau ou en deux"
        ]
      },
      "exercises": [
        {
          "id": "ce4a82a5-1739-43e3-810c-c490cf63270e",
          "type": "question",
          "prompt": "Écris correctement : « plusieures ».",
          "answers": [
            "plusieurs"
          ],
          "explanation": "**plusieurs** ne prend jamais de e (liste 5)."
        },
        {
          "id": "c838b39a-2da1-4c7a-bc09-df23a959ca93",
          "type": "question",
          "prompt": "Écris le mot de la liste 5 qui veut dire « avec plaisir ».",
          "answers": [
            "volontiers"
          ],
          "explanation": "**volontiers** : un s muet (liste 5)."
        },
        {
          "id": "09de7956-774b-4fbd-a175-8413ef393f71",
          "type": "question",
          "prompt": "Complète avec le contraire de « dedans » : « Les enfants jouent ___. »",
          "answers": [
            "dehors"
          ],
          "explanation": "**dehors** : h et s muet (liste 5)."
        },
        {
          "id": "c4b6ffb2-1f10-48ce-b129-483446bfdd1c",
          "type": "question",
          "prompt": "Complète : « Je marche ___ la boulangerie. »",
          "answers": [
            "jusqu'à"
          ],
          "explanation": "**jusqu'à** : apostrophe et accent (liste 5)."
        },
        {
          "id": "c1ea7f96-0cf4-42ea-b2bc-0d1dcd627311",
          "type": "question",
          "prompt": "Écris correctement : « sitot ».",
          "answers": [
            "sitôt"
          ],
          "explanation": "**sitôt** : accent circonflexe (liste 5)."
        },
        {
          "id": "d4997734-23e4-4e5b-a6d9-2efe5f4e38ea",
          "type": "question",
          "prompt": "Écris correctement : « autan » (il a ___ de billes que moi).",
          "answers": [
            "autant"
          ],
          "explanation": "**autant** : t muet (liste 5)."
        },
        {
          "id": "768c1b4a-12c9-45d8-98ce-7352a3e3f7d1",
          "type": "question",
          "prompt": "Complète : « Le vélo est appuyé ___ le mur. »",
          "answers": [
            "contre"
          ],
          "explanation": "**contre** = en touchant (liste 5)."
        },
        {
          "id": "3f497850-9542-42d1-a290-96b39b60be3f",
          "type": "question",
          "prompt": "Écris le mot de la liste 6 qui veut dire « à partir de maintenant ».",
          "answers": [
            "dorénavant"
          ],
          "explanation": "**dorénavant** (liste 6)."
        },
        {
          "id": "49639a16-d605-4a8c-b163-96341f1f2245",
          "type": "question",
          "prompt": "Écris correctement : « déja ».",
          "answers": [
            "déjà"
          ],
          "explanation": "**déjà** : aigu puis grave (liste 6)."
        },
        {
          "id": "a0fdcb11-4c75-480c-85d6-923e1c463cb2",
          "type": "question",
          "prompt": "Écris le mot de la liste 6 qui veut dire « le jour avant aujourd'hui ».",
          "answers": [
            "hier"
          ],
          "explanation": "**hier** : h muet (liste 6)."
        },
        {
          "id": "1738c9bf-3436-4a00-8b6e-ecc3e3788e5f",
          "type": "question",
          "prompt": "Écris correctement : « lontemps ».",
          "answers": [
            "longtemps"
          ],
          "explanation": "**longtemps** : long + temps (liste 6)."
        },
        {
          "id": "8e585a14-4dac-4f1c-b851-ae3dbb207d7a",
          "type": "question",
          "prompt": "Écris correctement : « dabord ».",
          "answers": [
            "d'abord"
          ],
          "explanation": "**d'abord** : apostrophe et d muet (liste 6)."
        },
        {
          "id": "2fd2f95f-acc4-48c6-b159-95a2080da8d4",
          "type": "question",
          "prompt": "Écris le mot de la liste 6 qui veut dire « tout à coup ».",
          "answers": [
            "soudain"
          ],
          "explanation": "**soudain** (liste 6)."
        },
        {
          "id": "b904dc96-bf9b-4ef2-8301-1d5714e345df",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « aussi » : « Tout le monde a ri, ___ le professeur. »",
          "answers": [
            "même"
          ],
          "explanation": "**même** : accent circonflexe (liste 6)."
        },
        {
          "id": "e70775c3-f6c1-42fd-86b0-081506eed4d0",
          "type": "question",
          "prompt": "Complète : « Je préfère ___ le jus d'orange. » (une préférence)",
          "answers": [
            "plutôt"
          ],
          "explanation": "**plutôt** en un mot (liste 6)."
        },
        {
          "id": "48546c75-0083-4009-8322-59607d450271",
          "type": "question",
          "prompt": "Écris correctement : « aupres ».",
          "answers": [
            "auprès"
          ],
          "explanation": "**auprès** : accent grave (liste 6)."
        },
        {
          "id": "d077d571-df32-4218-becc-9d5684a5c2bf",
          "type": "question",
          "prompt": "Écris correctement : « daccort ».",
          "answers": [
            "d'accord"
          ],
          "explanation": "**d'accord** :\n- une apostrophe\n- deux **c**\n- un **d** muet\n(liste 7)"
        },
        {
          "id": "72534b57-54b5-4cfb-aec9-baf083df1c13",
          "type": "question",
          "prompt": "Complète : « Je lis ___ mon frère joue. »",
          "answers": [
            "tandis que"
          ],
          "explanation": "**tandis que** : deux mots (liste 7)."
        },
        {
          "id": "9fa5f255-dcd9-4c31-bb3e-8fb92cbe71bc",
          "type": "question",
          "prompt": "Écris le contraire de « assis ».",
          "answers": [
            "debout"
          ],
          "explanation": "**debout** : t muet (liste 7)."
        },
        {
          "id": "86242f27-f99a-4611-a58e-802c860fb1d4",
          "type": "question",
          "prompt": "Écris le contraire de « moins bien ».",
          "answers": [
            "mieux"
          ],
          "explanation": "**mieux** : x muet (liste 7)."
        },
        {
          "id": "33872737-8b8f-45fe-8d27-7d3c4de04937",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « quand » : « ___ il pleut, je prends mon parapluie. »",
          "answers": [
            "lorsque"
          ],
          "explanation": "**lorsque** en un mot (liste 7)."
        },
        {
          "id": "d00007a8-f31b-4db8-99d3-89c06514f8be",
          "type": "question",
          "prompt": "Écris correctement : « pourtan ».",
          "answers": [
            "pourtant"
          ],
          "explanation": "**pourtant** : t muet (liste 7)."
        },
        {
          "id": "069896cd-83e0-4a4c-b346-151cf81d4294",
          "type": "question",
          "prompt": "Écris le mot de la liste 7 qui veut dire « de nombreuses fois ».",
          "answers": [
            "souvent"
          ],
          "explanation": "**souvent** : t muet (liste 7)."
        },
        {
          "id": "4d3d6682-c6a4-4fe0-a3e5-fc45fa5dd704",
          "type": "question",
          "prompt": "Écris correctement : « aussitot ».",
          "answers": [
            "aussitôt"
          ],
          "explanation": "**aussitôt** : ss et ô (liste 7)."
        },
        {
          "id": "fd978d54-b5e2-4343-8be1-222d334ac2e1",
          "type": "question",
          "prompt": "Complète : « Il faut travailler ___ pour réussir. » (plus)",
          "answers": [
            "davantage"
          ],
          "explanation": "**davantage** en un mot (liste 8)."
        },
        {
          "id": "3fac3519-87bb-4a26-aa7f-675e5a456b5e",
          "type": "question",
          "prompt": "Écris correctement : « récament ».",
          "answers": [
            "récemment"
          ],
          "explanation": "**récemment** : emm (liste 8)."
        },
        {
          "id": "9d607d37-6071-4ada-b3fc-58fb7ed0ea9c",
          "type": "question",
          "prompt": "Écris le mot de la liste 8 qui veut dire « pas tout à fait ».",
          "answers": [
            "presque"
          ],
          "explanation": "**presque** (liste 8)."
        },
        {
          "id": "ba1c9526-2efc-4a39-9d10-5540845a2b7d",
          "type": "question",
          "prompt": "Écris correctement : « autours ».",
          "answers": [
            "autour"
          ],
          "explanation": "**autour** : jamais de s (liste 8)."
        },
        {
          "id": "0d9dfdc0-4a41-4c3f-b1b5-cf170c4cf24a",
          "type": "question",
          "prompt": "Écris correctement : « pendent ».",
          "answers": [
            "pendant"
          ],
          "explanation": "**pendant** : en puis an (liste 8)."
        },
        {
          "id": "b6a05842-1286-4be8-84d9-e6b28a3876b0",
          "type": "question",
          "prompt": "Écris correctement : « égalemant ».",
          "answers": [
            "également"
          ],
          "explanation": "**également** : é et ment (liste 8)."
        },
        {
          "id": "541bf9dd-d5d5-41ec-8951-f55076ea38f4",
          "type": "question",
          "prompt": "Écris le mot de la liste 8 qui veut dire « en ce moment ».",
          "answers": [
            "maintenant"
          ],
          "explanation": "**maintenant** (liste 8)."
        }
      ]
    }
  ]
});
