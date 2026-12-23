/* Pack « Dictée · Le désert de Danakil » — français CM2, groupe 3 (path: cm2/francais/dictee-desert-de-danakil/g3).
   Format : voir packs/README.md (chapitre « par groupes »).
   Source : manuel de CM2, « Dictée 13 — Le désert de Danakil » (série 1 « Les merveilles du monde ») :
   mots à apprendre, dictées flash, dictée bilan et critères de réussite du groupe 3 ; texte « À lire » reformulé.
   Les exercices « Écoute et écris » (champ listen) sont lus par la voix de l'appareil. */
window.registerPack({
  "path": "cm2/francais/dictee-desert-de-danakil/g3",
  "format": 1,
  "lang": "fr",
  "documents": [
    {
      "id": "a-lire",
      "title": "Le volcan Dallol",
      "text": "Aimes-tu les paysages étonnants ? Alors le **volcan Dallol** va te plaire. Il se trouve dans le **désert de Danakil**, en Éthiopie, caché sous une épaisse **couche de sel**.\n\nAutour du volcan, le sol a pris des **couleurs** qui ne semblent pas réelles. Le **jaune** y est très vif, presque agressif pour les yeux. On ne voit ce paysage nulle part ailleurs !"
    }
  ],
  "worlds": [
    {
      "id": "mots",
      "title": "Les mots à apprendre",
      "subtitle": "Sens et orthographe",
      "icon": "📚",
      "color": "#7C3AED",
      "lesson": {
        "title": "Les 16 mots de la dictée",
        "points": [
          "Des **noms** :\n- continent, planète, désert, pointe\n- degré, température, condition\n- gazelle, zèbre, Éthiopie",
          "Des **adjectifs** et des **verbes** :\n- africain, hostile, impensable, herbivore\n- abriter, croiser",
          "Pièges :\n- **impensable** : m devant p\n- **hostile**, **herbivore** : h muet\n- **gazelle** : deux l"
        ],
        "examples": [
          "🧠 **désert** (un seul s) n'est pas **dessert** (deux s, le gâteau)."
        ]
      },
      "exercises": [
        {
          "id": "368558f5-59a4-4def-8761-5b1f98d8302d",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "désert",
              "right": "une région où il pleut très peu"
            },
            {
              "left": "hostile",
              "right": "où il est difficile de vivre"
            },
            {
              "left": "impensable",
              "right": "qu'on ne peut pas imaginer"
            },
            {
              "left": "herbivore",
              "right": "qui mange des plantes"
            }
          ],
          "explanation": "Le sens des mots :\n- **désert** : région sèche\n- **hostile** : dangereux\n- **impensable** : inimaginable\n- **herbivore** : mange des plantes"
        },
        {
          "id": "52cbd19d-23be-4fa6-a035-cc1d1cf71a7d",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "inpensable",
            "impensable",
            "impensabe",
            "impansable"
          ],
          "answer": 1,
          "explanation": "Devant **p**, on écrit **m** : im-pensable."
        },
        {
          "id": "b9921625-5047-4a10-be36-aea17c772129",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Les",
            "gazeles",
            "courent",
            "très",
            "vite",
            "."
          ],
          "wrongIndex": 1,
          "correction": "gazelles",
          "explanation": "**gazelle** prend deux **l**."
        },
        {
          "id": "5a217839-9d00-42e0-93da-05f920c1c16d",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Ce lieu est très hostile.",
          "sentence": "Ce lieu est très ___.",
          "answers": [
            "hostile"
          ],
          "explanation": "**hostile** commence par un **h** muet et finit par **-ile**.",
          "hint": "Un mot qui veut dire « où il est très difficile de vivre »."
        },
        {
          "id": "a73f0d54-b4d1-48b1-b530-44e9f0e04c60",
          "type": "mcq",
          "prompt": "Comment écrit-on le nom de ce pays ?",
          "options": [
            "Éthiopi",
            "Étiopie",
            "Éthyopie",
            "Éthiopie"
          ],
          "answer": 3,
          "explanation": "**Éthiopie** : une majuscule, un **th** et la fin **-ie**."
        },
        {
          "id": "0a5c7bfd-1a56-4ef0-b69b-1d7be8e93a25",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Le zèbre porte des rayures noires et blanches.",
          "sentence": "Le ___ porte des rayures noires et blanches.",
          "answers": [
            "zèbre"
          ],
          "explanation": "**zèbre** : un accent grave sur le e.",
          "hint": "Un animal rayé noir et blanc."
        },
        {
          "id": "612cf3e2-5ff0-4c35-b71b-4458b7c35e38",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "abriter",
              "right": "accueillir, protéger"
            },
            {
              "left": "croiser",
              "right": "rencontrer en passant"
            },
            {
              "left": "pointe",
              "right": "le bout, l'extrémité"
            },
            {
              "left": "continent",
              "right": "une très grande étendue de terre"
            }
          ],
          "explanation": "Le sens des mots :\n- **abriter** : accueillir\n- **croiser** : rencontrer\n- **pointe** : le bout\n- **continent** : l'Afrique, l'Europe"
        },
        {
          "id": "afaa2033-9357-479c-9ca3-6191da879843",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Notre",
            "planette",
            "tourne",
            "autour",
            "du",
            "Soleil",
            "."
          ],
          "wrongIndex": 1,
          "correction": "planète",
          "explanation": "**planète** : un seul t et un accent grave."
        },
        {
          "id": "d809ef09-88e4-44c6-b46b-1098814b5311",
          "type": "mcq",
          "prompt": "Lequel est une région très sèche ?",
          "options": [
            "un désert",
            "un dessert"
          ],
          "answer": 0,
          "explanation": "Le **désert** (un s) est une région sèche. Le **dessert** (deux s) se mange."
        },
        {
          "id": "65c5bb79-45ce-4f0e-9281-84a693e0bbe3",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il fait quarante degrés à l'ombre.",
          "sentence": "Il fait quarante ___ à l'ombre.",
          "answers": [
            "degrés"
          ],
          "explanation": "**degrés** : un accent aigu à la fin, et un **s** car il y en a quarante.",
          "hint": "L'unité qui mesure la température."
        },
        {
          "id": "f1842e55-383c-46f6-a6fa-603710a016a0",
          "type": "fill",
          "prompt": "Écris le mot qui veut dire « qui mange des plantes ».",
          "sentence": "La gazelle est un animal ___.",
          "answers": [
            "herbivore"
          ],
          "explanation": "**herbivore** : un **h** muet, comme dans herbe.",
          "hint": "herbe + vore."
        }
      ]
    },
    {
      "id": "homophones",
      "title": "Les homophones",
      "subtitle": "on/ont, ou/où, ce/se, leur/leurs, mais/mes",
      "icon": "🔀",
      "color": "#EA580C",
      "lesson": {
        "title": "Des mots qui se prononcent pareil",
        "points": [
          "a ou à, on ou ont ?\n- **a** = avait, sinon **à**\n- **ont** = avaient, **on** = il",
          "ou ou où, ce ou se ?\n- **ou** = ou bien, **où** indique un lieu\n- **ce** + nom (ce peuple), **se** + verbe (il se cache)",
          "ces ou ses, mais ou mes ?\n- **ces** montre, **ses** = les siens\n- **mais** = pourtant, **mes** = les miens",
          "leur ou leurs ?\n- **leurs** + nom au pluriel : leurs troupeaux\n- **leur** + nom au singulier : leur troupeau"
        ],
        "examples": [
          "🧠 « Les Afars vivent de leurs troupeaux » : plusieurs troupeaux, donc **leurs** avec un s."
        ]
      },
      "exercises": [
        {
          "id": "1847975c-66cc-42a3-b162-f4e161769da4",
          "type": "mcq",
          "prompt": "« ___ peuple de bergers habite la région. »",
          "options": [
            "Se",
            "Ce"
          ],
          "answer": 1,
          "explanation": "**Ce** est suivi d'un nom (peuple) : il le montre."
        },
        {
          "id": "4438d98f-951c-4947-86b3-75c492f6a2dd",
          "type": "mcq",
          "prompt": "« Le volcan ___ cache sous le sel. »",
          "options": [
            "ce",
            "se"
          ],
          "answer": 1,
          "explanation": "**se** est suivi d'un verbe (cache) : le volcan se cache."
        },
        {
          "id": "e863c654-2290-4983-8f51-ea3d27319577",
          "type": "mcq",
          "prompt": "« Les Afars vivent de ___ troupeaux. »",
          "options": [
            "leur",
            "leurs"
          ],
          "answer": 1,
          "explanation": "Troupeaux est au pluriel : **leurs**, avec un s."
        },
        {
          "id": "5ded8f18-dbc8-4d8d-9ba6-5c56e0e6924f",
          "type": "mcq",
          "prompt": "« Ils vivent de leurs troupeaux, ___ également du commerce du sel. »",
          "options": [
            "mais",
            "mes"
          ],
          "answer": 0,
          "explanation": "On peut dire « pourtant » : c'est **mais**."
        },
        {
          "id": "a62fdbbd-7b1f-4dad-b820-11a206e43681",
          "type": "mcq",
          "prompt": "« J'ai rangé ___ photos du désert. »",
          "options": [
            "mes",
            "mais"
          ],
          "answer": 0,
          "explanation": "Ce sont les photos à moi (ma photo) : **mes**."
        },
        {
          "id": "a5343000-2da5-4496-8ff0-1e7a44be6db1",
          "type": "mcq",
          "prompt": "« En explorant le désert, ___ peut rencontrer les Afars. »",
          "options": [
            "on",
            "ont"
          ],
          "answer": 0,
          "explanation": "On peut dire « il peut » : c'est **on**."
        },
        {
          "id": "295bb653-1d75-4803-ba10-8de1eafcbe58",
          "type": "mcq",
          "prompt": "« un milieu ___ les températures montent très haut »",
          "options": [
            "ou",
            "où"
          ],
          "answer": 1,
          "explanation": "Le milieu est un lieu : c'est **où**."
        },
        {
          "id": "54051f1e-90b2-46d8-9289-7f2820089138",
          "type": "fill",
          "prompt": "Complète avec ou ou où.",
          "sentence": "Des zèbres, des gazelles ___ des ânes.",
          "answers": [
            "ou"
          ],
          "explanation": "On peut dire « ou bien des ânes » : c'est **ou**.",
          "hint": "Essaie de dire « ou bien »."
        },
        {
          "id": "c83c3125-bde5-4877-8844-9f07ee19d037",
          "type": "fill",
          "prompt": "Complète avec ce ou se.",
          "sentence": "Le berger ___ protège du soleil.",
          "answers": [
            "se"
          ],
          "explanation": "**se** est suivi d'un verbe (protège) : c'est **se**.",
          "hint": "Est-ce qu'un verbe suit ?"
        },
        {
          "id": "fb31e2dc-7f4d-4948-9ec8-a0dcd4a88073",
          "type": "sort",
          "prompt": "Range chaque phrase : leur ou leurs ?",
          "categories": [
            {
              "id": "leur",
              "label": "leur (un seul)"
            },
            {
              "id": "leurs",
              "label": "leurs (plusieurs)"
            }
          ],
          "items": [
            {
              "text": "Les Afars vivent de … troupeaux.",
              "cat": "leurs"
            },
            {
              "text": "Les bergers gardent … troupeau.",
              "cat": "leur"
            },
            {
              "text": "Ils mènent … chèvres au puits.",
              "cat": "leurs"
            },
            {
              "text": "Ils montent … tente le soir.",
              "cat": "leur"
            }
          ],
          "explanation": "Devant un nom au pluriel, **leurs** prend un s. Devant un nom au singulier, **leur** n'en prend pas."
        },
        {
          "id": "c1b3acf9-26f6-4f64-97ae-dafe79a62672",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "Afars",
            "vivent",
            "de",
            "leur",
            "troupeaux",
            "."
          ],
          "wrongIndex": 4,
          "correction": "leurs",
          "explanation": "Troupeaux est au pluriel : **leurs**."
        },
        {
          "id": "730f2b33-b6d8-4773-bc6f-cc2f7ff3d5b8",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Ils",
            "vivent",
            "de",
            "leurs",
            "troupeaux",
            ",",
            "mes",
            "également",
            "du",
            "commerce",
            "du",
            "sel",
            "."
          ],
          "wrongIndex": 6,
          "correction": "mais",
          "explanation": "On peut dire « pourtant » : c'est **mais**."
        },
        {
          "id": "789b8bfd-986f-422f-99cb-8eee25a65ceb",
          "type": "mcq",
          "prompt": "« Les températures peuvent monter jusqu'___ cinquante degrés. »",
          "options": [
            "a",
            "à"
          ],
          "answer": 1,
          "explanation": "On ne peut pas dire « jusqu'avait » : c'est **à**."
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
          "Le verbe s'accorde avec son **sujet** :\n- on **peut**, on **croise**, il **semble**\n- ce peuple **habite**\n- les Afars **vivent**, les températures **peuvent**",
          "Le nom et l'adjectif s'accordent :\n- de **nombreuses** générations\n- des lieux **hostiles**\n- **différents** animaux **herbivores**",
          "Des pluriels en **x** :\n- un lieu, des lieu**x**\n- un animal, des anim**aux**\n- un troupeau, des troupeau**x**"
        ],
        "examples": [
          "🧠 Demande « Qui est-ce qui vit de leurs troupeaux ? » : **les Afars**, donc **vivent**."
        ]
      },
      "exercises": [
        {
          "id": "1772753a-3106-48c2-a3b8-e9af0ea06285",
          "type": "mcq",
          "prompt": "« Les Afars ___ de leurs troupeaux. »",
          "options": [
            "vive",
            "vivents",
            "vit",
            "vivent"
          ],
          "answer": 3,
          "explanation": "Le sujet « les Afars » est au pluriel : **vivent**."
        },
        {
          "id": "57006520-e86f-41c3-8d84-686da904e2d8",
          "type": "mcq",
          "prompt": "« Ce peuple de bergers ___ la région depuis longtemps. »",
          "options": [
            "habitent",
            "habites",
            "habiter",
            "habite"
          ],
          "answer": 3,
          "explanation": "Le sujet « ce peuple » est au singulier : **habite**."
        },
        {
          "id": "1a6078d9-d048-4b68-a4c0-2ccd78eae8c8",
          "type": "fill",
          "prompt": "Complète avec le verbe pouvoir au présent.",
          "sentence": "En explorant le désert, on ___ rencontrer les Afars.",
          "answers": [
            "peut"
          ],
          "explanation": "Avec « on », le verbe pouvoir donne **peut**, avec un t."
        },
        {
          "id": "731336a4-1a2a-45ca-8e97-5288bbe61dab",
          "type": "mcq",
          "prompt": "« Les températures ___ monter jusqu'à cinquante degrés. »",
          "options": [
            "peut",
            "peuvent",
            "peuves",
            "pouvent"
          ],
          "answer": 1,
          "explanation": "Le sujet « les températures » est au pluriel : **peuvent**."
        },
        {
          "id": "625895fb-c1b2-4d7a-992b-88aca47271b7",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "Il",
            "semblent",
            "impensable",
            "de",
            "vivre",
            "ici",
            "."
          ],
          "wrongIndex": 1,
          "correction": "semble",
          "explanation": "Le sujet « il » est au singulier : **semble**."
        },
        {
          "id": "691b28fb-b158-47a5-83a9-4b3561ae7d8f",
          "type": "fill",
          "prompt": "Complète avec le verbe croiser au présent.",
          "sentence": "Dans le désert, on ___ des gazelles.",
          "answers": [
            "croise"
          ],
          "explanation": "Avec « on », le verbe finit par **-e** : on **croise**."
        },
        {
          "id": "146a4569-c1f2-4f69-a1fc-3fd19a51ef90",
          "type": "mcq",
          "prompt": "« depuis de ___ générations »",
          "options": [
            "nombreuse",
            "nombreuxs",
            "nombreux",
            "nombreuses"
          ],
          "answer": 3,
          "explanation": "Générations est féminin pluriel : **nombreuses**."
        },
        {
          "id": "ad4ae632-3e56-497e-abea-c0134d87834d",
          "type": "mcq",
          "prompt": "« Ils vivent de leurs ___. »",
          "options": [
            "troupeaux",
            "troupaux",
            "troupeaus",
            "troupeau"
          ],
          "answer": 0,
          "explanation": "Un troupeau, des **troupeaux** : -eau prend un **x** au pluriel."
        },
        {
          "id": "74eb91fb-22dd-45af-abc1-0dc6775f56d7",
          "type": "fill",
          "prompt": "Accorde le mot berger.",
          "sentence": "Ce peuple de ___ habite la région.",
          "answers": [
            "bergers"
          ],
          "explanation": "Un peuple compte beaucoup de bergers : **bergers**, avec un s.",
          "hint": "Un peuple, c'est beaucoup de personnes."
        },
        {
          "id": "1486fdf6-f9d0-4d53-bb5b-2ab2407e6541",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "C'est",
            "un",
            "des",
            "lieus",
            "les",
            "plus",
            "hostiles",
            "de",
            "la",
            "planète",
            "."
          ],
          "wrongIndex": 3,
          "correction": "lieux",
          "explanation": "Un lieu, des **lieux** : le pluriel prend un **x**."
        },
        {
          "id": "c5b4d76a-bf8d-47fd-bd28-91a80a49a9f6",
          "type": "mcq",
          "prompt": "« différents ___ herbivores »",
          "options": [
            "animaus",
            "animaux",
            "animal",
            "animals"
          ],
          "answer": 1,
          "explanation": "Un animal, des **animaux** : -al devient **-aux**."
        },
        {
          "id": "36fd235f-45de-4dfa-8176-2b767dc11727",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "Malgré",
            "ces",
            "conditions",
            "difficile",
            ",",
            "on",
            "croise",
            "des",
            "zèbres",
            "."
          ],
          "wrongIndex": 3,
          "correction": "difficiles",
          "explanation": "Conditions est au pluriel : **difficiles**."
        },
        {
          "id": "935e52c7-9e18-4cb1-9578-7c46e46ae08d",
          "type": "fill",
          "prompt": "Accorde l'adjectif herbivore.",
          "sentence": "On croise différents animaux ___.",
          "answers": [
            "herbivores"
          ],
          "explanation": "Animaux est au pluriel : **herbivores**."
        },
        {
          "id": "106e58ed-edd9-4af9-a846-cf388bfd2f8d",
          "type": "sort",
          "prompt": "Range chaque groupe de mots : masculin ou féminin ?",
          "categories": [
            {
              "id": "m",
              "label": "👦 Masculin pluriel"
            },
            {
              "id": "f",
              "label": "👧 Féminin pluriel"
            }
          ],
          "items": [
            {
              "text": "de nombreuses générations",
              "cat": "f"
            },
            {
              "text": "des lieux hostiles",
              "cat": "m"
            },
            {
              "text": "différents animaux",
              "cat": "m"
            },
            {
              "text": "ces conditions difficiles",
              "cat": "f"
            },
            {
              "text": "certaines espèces",
              "cat": "f"
            },
            {
              "text": "des bergers",
              "cat": "m"
            }
          ],
          "explanation": "Au féminin, l'adjectif prend un **e** : nombreuses, certaines. Au masculin : nombreux, certains."
        }
      ]
    },
    {
      "id": "nombres",
      "title": "Les nombres en lettres",
      "subtitle": "cinquante degrés",
      "icon": "🔢",
      "color": "#2563EB",
      "lesson": {
        "title": "Écrire les nombres",
        "points": [
          "Dans la dictée : jusqu'à **cinquante** degrés Celsius (50 °C).",
          "Les dizaines finissent par **-ante** (sauf trente) :\n- trente (30)\n- quarante (40)\n- cinquante (50)\n- soixante (60)",
          "Elles ne prennent **jamais de s** : cinquante degrés, cinquante gazelles."
        ],
        "examples": [
          "🧠 Orthographe rectifiée : des traits d'union entre tous les mots, **cinquante-et-un**, **cinquante-deux**. On peut aussi écrire cinquante et un."
        ]
      },
      "exercises": [
        {
          "id": "fd24fa96-6675-433d-a83a-b93da9843c0f",
          "type": "fill",
          "prompt": "Écris 50 en lettres.",
          "sentence": "Les températures peuvent monter jusqu'à ___ degrés.",
          "answers": [
            "cinquante"
          ],
          "explanation": "50 = **cinquante**, sans s."
        },
        {
          "id": "d9880b32-e59c-45a1-a38e-75ea1d7e5b62",
          "type": "mcq",
          "prompt": "Comment écrit-on 50 ?",
          "options": [
            "sinquante",
            "cinquante",
            "cinquente",
            "cinquantes"
          ],
          "answer": 1,
          "explanation": "**cinquante** : comme cinq, avec un **c**, puis **-ante**, sans s."
        },
        {
          "id": "8989fa3a-e8d6-4edf-900e-6c78e20884b3",
          "type": "mcq",
          "prompt": "Comment écrit-on 40 ?",
          "options": [
            "carante",
            "quarente",
            "quarante",
            "quarantes"
          ],
          "answer": 2,
          "explanation": "**quarante** : comme quatre, avec **qu**, puis **-ante**."
        },
        {
          "id": "e17d97e0-da5c-4c55-8476-6d3035960150",
          "type": "match",
          "prompt": "Relie chaque nombre à son écriture en lettres.",
          "pairs": [
            {
              "left": "30",
              "right": "trente"
            },
            {
              "left": "40",
              "right": "quarante"
            },
            {
              "left": "50",
              "right": "cinquante"
            },
            {
              "left": "60",
              "right": "soixante"
            }
          ],
          "explanation": "Les dizaines :\n- trente\n- quarante\n- cinquante\n- soixante"
        },
        {
          "id": "f4be732b-53d7-477e-a492-8c9250684207",
          "type": "fill",
          "prompt": "Écris 52 en lettres.",
          "sentence": "Il fait ___ degrés au soleil.",
          "answers": [
            "cinquante-deux"
          ],
          "explanation": "52 = **cinquante-deux**, avec un trait d'union."
        },
        {
          "id": "62391c08-0647-4805-8409-c92c64f8231f",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Hier",
            ",",
            "il",
            "faisait",
            "cinquantes",
            "degrés",
            "."
          ],
          "wrongIndex": 4,
          "correction": "cinquante",
          "explanation": "**cinquante** ne prend jamais de s."
        },
        {
          "id": "775b7794-b84e-45c7-a34d-a7bbbe4c59ca",
          "type": "mcq",
          "prompt": "Comment écrit-on 51 ?",
          "options": [
            "cinquante-un",
            "cinq-cent-un",
            "cinquante-et-un",
            "cinquantes-et-un"
          ],
          "answer": 2,
          "explanation": "51 = **cinquante-et-un**. Sans les traits d'union, on écrit aussi cinquante et un."
        },
        {
          "id": "03c30b95-544b-427d-b0d8-6e1583ce04f9",
          "type": "mcq",
          "prompt": "Comment lit-on « 50 °C » ?",
          "options": [
            "cinquantes degrés Celsius",
            "cinquante degrés Celsius",
            "cinq degrés Celsius",
            "cinquante degré Celsius"
          ],
          "answer": 1,
          "explanation": "**cinquante** annonce un pluriel : cinquante degré**s**. **Celsius** prend une majuscule."
        }
      ]
    },
    {
      "id": "a-lire",
      "title": "À lire : le désert de Danakil",
      "subtitle": "Un volcan sous le sel",
      "icon": "📖",
      "color": "#0891B2",
      "lesson": {
        "title": "Ce qu'il faut savoir",
        "points": [
          "Le **désert de Danakil** est dans la **corne de l'Afrique**, surtout au nord-est de l'**Éthiopie**. Une partie du désert est plus basse que le niveau de la mer.",
          "C'est un des lieux les plus chauds de la planète : il peut y faire jusqu'à **50 °C**.",
          "Le volcan **Dallol** est caché sous une épaisse **couche de sel**. Son sol est d'un **jaune** très vif, qui vient surtout du **soufre**."
        ],
        "examples": [
          "🐪 Les **Afars**, un peuple de bergers, découpent des blocs de sel et les transportent à dos de dromadaire."
        ]
      },
      "exercises": [
        {
          "id": "78ffb72c-342e-4667-80fa-04e9785f725c",
          "type": "mcq",
          "prompt": "Dans quel pays se trouve surtout le désert de Danakil ?",
          "options": [
            "en Égypte",
            "en Éthiopie",
            "à Madagascar",
            "au Maroc"
          ],
          "answer": 1,
          "explanation": "Le désert de Danakil est surtout au nord-est de l'**Éthiopie**. Il s'étend aussi en Érythrée et à Djibouti."
        },
        {
          "id": "ae0c0595-707b-49ea-a7b8-4a04efb20443",
          "type": "mcq",
          "prompt": "Comment appelle-t-on la région de l'Afrique où se trouve l'Éthiopie ?",
          "options": [
            "la pointe sud de l'Afrique",
            "le cœur de l'Afrique",
            "le cap de l'Afrique",
            "la corne de l'Afrique"
          ],
          "answer": 3,
          "explanation": "À l'est, l'Afrique a la forme d'une corne : on l'appelle la **corne de l'Afrique**."
        },
        {
          "id": "9ae250ec-4498-4061-9efc-8273b2a81129",
          "type": "mcq",
          "prompt": "Jusqu'à quelle température peut-il faire dans le désert de Danakil ?",
          "options": [
            "100 °C",
            "10 °C",
            "25 °C",
            "50 °C"
          ],
          "answer": 3,
          "explanation": "Il peut y faire jusqu'à **50 °C** : c'est un des lieux les plus chauds de la planète."
        },
        {
          "id": "3309fef0-7a5e-48bb-a2d9-e9a49dac5f10",
          "type": "mcq",
          "prompt": "Pourquoi dit-on que le désert de Danakil est hostile ?",
          "options": [
            "Il est couvert de forêts",
            "Il y fait très chaud et il y a très peu d'eau",
            "Il y pleut tous les jours",
            "Il y fait très froid toute l'année"
          ],
          "answer": 1,
          "explanation": "Une chaleur terrible et très peu d'eau : il est très difficile d'y vivre."
        },
        {
          "id": "2cfc4cd3-3b93-4120-9f52-182caecace8f",
          "type": "mcq",
          "prompt": "Qu'est-ce que le Dallol ?",
          "options": [
            "un fleuve",
            "un volcan",
            "une ville",
            "une montagne de neige"
          ],
          "answer": 1,
          "explanation": "Le **Dallol** est un volcan du désert de Danakil."
        },
        {
          "id": "3ccca0d1-d495-4240-8ef5-52dda0f2cc30",
          "type": "mcq",
          "prompt": "Sous quoi le volcan Dallol est-il caché ?",
          "options": [
            "une épaisse couche de neige",
            "une forêt",
            "un lac",
            "une épaisse couche de sel"
          ],
          "answer": 3,
          "explanation": "Le Dallol est caché sous une épaisse **couche de sel**."
        },
        {
          "id": "47d9a80f-2a61-4886-8bdc-01b50263c847",
          "type": "mcq",
          "prompt": "Quelle couleur très vive voit-on autour du Dallol ?",
          "options": [
            "le bleu",
            "le noir",
            "le jaune",
            "le violet"
          ],
          "answer": 2,
          "explanation": "Le sol est d'un **jaune** très vif. Ce jaune vient surtout du **soufre**."
        },
        {
          "id": "27524b40-9f2b-41c2-9c92-1f806a612f16",
          "type": "match",
          "prompt": "Relie chaque nom à ce qu'il désigne.",
          "pairs": [
            {
              "left": "Danakil",
              "right": "un désert"
            },
            {
              "left": "Dallol",
              "right": "un volcan"
            },
            {
              "left": "Éthiopie",
              "right": "un pays"
            },
            {
              "left": "Afrique",
              "right": "un continent"
            }
          ],
          "explanation": "Le **Dallol** est un volcan du désert de **Danakil**, en **Éthiopie**, un pays d'**Afrique**."
        },
        {
          "id": "d85966de-9339-4fd3-ab04-16222a3264b9",
          "type": "mcq",
          "prompt": "Qui sont les Afars ?",
          "options": [
            "des animaux herbivores",
            "un peuple de bergers du désert",
            "des volcans",
            "des explorateurs européens"
          ],
          "answer": 1,
          "explanation": "Les **Afars** sont un peuple de bergers. Ils vivent aussi du commerce du sel."
        },
        {
          "id": "f1bd23b2-b89a-4b46-a1ec-bd0f07a9afe0",
          "type": "fill",
          "prompt": "Lis le texte, puis complète la phrase.",
          "docId": "a-lire",
          "sentence": "Le volcan Dallol est caché sous une épaisse couche de ___.",
          "answers": [
            "sel"
          ],
          "explanation": "Le Dallol est recouvert d'une épaisse couche de **sel**."
        }
      ]
    },
    {
      "id": "dictee",
      "title": "Dictée bilan",
      "subtitle": "Le texte de la dictée (109 mots)",
      "icon": "🏜️",
      "color": "#059669",
      "lesson": {
        "title": "Le texte de la dictée",
        "points": [
          "À la **pointe** est du **continent** **africain**, dans une région qu'on appelle la corne de l'Afrique, l'**Éthiopie** **abrite** un des lieux les plus **hostiles** de la **planète** : le **désert** de Danakil.",
          "Il semble en effet **impensable** de vivre dans un milieu où les **températures** peuvent monter jusqu'à cinquante **degrés** Celsius.",
          "Malgré ces **conditions** difficiles, on **croise** dans le désert de Danakil différents animaux **herbivores** : certaines espèces de **zèbres**, de **gazelles** ou d'ânes.",
          "En explorant le désert de Danakil, on peut rencontrer les Afars : ce peuple de bergers habite la région depuis de nombreuses générations. Les Afars vivent de leurs troupeaux, mais également du commerce du sel."
        ]
      },
      "exercises": [
        {
          "id": "6e2352c7-ca6b-48bb-b315-be2b47bf09ec",
          "type": "fill",
          "prompt": "Complète avec a ou à.",
          "sentence": "___ la pointe est du continent africain, on trouve l'Éthiopie.",
          "answers": [
            "À"
          ],
          "explanation": "On ne peut pas dire « Avait la pointe » : c'est **À**, avec un accent."
        },
        {
          "id": "fa71e313-e536-4f86-a8d6-333df6df6fcd",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "températures",
            "peut",
            "monter",
            "jusqu'à",
            "cinquante",
            "degrés",
            "Celsius",
            "."
          ],
          "wrongIndex": 2,
          "correction": "peuvent",
          "explanation": "Le sujet « les températures » est au pluriel : **peuvent**."
        },
        {
          "id": "de80fdd0-5573-4637-a2dc-87d7b6c9ebd3",
          "type": "fill",
          "prompt": "Complète avec on ou ont.",
          "sentence": "En explorant le désert de Danakil, ___ peut rencontrer les Afars.",
          "answers": [
            "on"
          ],
          "explanation": "On peut dire « il peut » : c'est **on**."
        },
        {
          "id": "892683ce-5c15-44a5-a3f9-609edee64ed8",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Ce",
            "peuple",
            "de",
            "bergers",
            "habite",
            "la",
            "région",
            "depuis",
            "de",
            "nombreuse",
            "générations",
            "."
          ],
          "wrongIndex": 9,
          "correction": "nombreuses",
          "explanation": "Générations est féminin pluriel : **nombreuses**."
        },
        {
          "id": "bd35fe6d-467c-401e-bcd9-ec911b407db1",
          "type": "mcq",
          "prompt": "Choisis les bons mots : « Les Afars ___ de ___ troupeaux. »",
          "options": [
            "vivent / leur",
            "vit / leurs",
            "vit / leur",
            "vivent / leurs"
          ],
          "answer": 3,
          "explanation": "Les Afars sont plusieurs : **vivent**. Troupeaux est au pluriel : **leurs**."
        },
        {
          "id": "fcf84fd7-78ce-466b-a9e1-e111a80e9585",
          "type": "fill",
          "prompt": "Complète avec ce ou se.",
          "sentence": "___ peuple de bergers habite la région.",
          "answers": [
            "Ce"
          ],
          "explanation": "**Ce** est suivi d'un nom (peuple) : c'est **Ce**."
        },
        {
          "id": "5c49b852-b310-494d-924f-61eb11ba0776",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "On",
            "croise",
            "différents",
            "animaux",
            "herbivore",
            ":",
            "des",
            "zèbres",
            ",",
            "des",
            "gazelles",
            "ou",
            "des",
            "ânes",
            "."
          ],
          "wrongIndex": 4,
          "correction": "herbivores",
          "explanation": "Animaux est au pluriel : **herbivores**."
        },
        {
          "id": "6a800b5e-d90e-4f62-9331-a3f1469a1614",
          "type": "fill",
          "prompt": "Complète avec ou ou où.",
          "sentence": "Il semble impensable de vivre dans un milieu ___ il fait si chaud.",
          "answers": [
            "où"
          ],
          "explanation": "Le milieu est un lieu : c'est **où**."
        },
        {
          "id": "377661e0-439f-48b0-8f19-55a27eae33dc",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Les",
            "Afars",
            "vivent",
            "de",
            "leurs",
            "troupeaux",
            "."
          ],
          "translation": "Les Afars vivent de leurs troupeaux.",
          "explanation": "Les **Afars** sont le sujet : ils **vivent** de **leurs** troupeaux."
        },
        {
          "id": "3e942dd0-d0a7-498f-a514-7d1d29cdffe9",
          "type": "fill",
          "prompt": "Écris le mot qui manque (il veut dire « aussi »).",
          "sentence": "Ils vivent de leurs troupeaux, mais ___ du commerce du sel.",
          "answers": [
            "également"
          ],
          "explanation": "**également** veut dire aussi : **égal** + **-ement**.",
          "hint": "Il commence comme « égal »."
        }
      ]
    },
    {
      "id": "bonus",
      "title": "⭐ Le grand test",
      "subtitle": "Toute la dictée du groupe 3",
      "icon": "🏆",
      "color": "#B45309",
      "lesson": {
        "title": "Le test de fin de groupe",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Homophones, remplace pour vérifier :\n- **on** par il, **ou** par ou bien\n- **ce** devant un nom, **se** devant un verbe\n- **leurs** devant un nom au pluriel, **mais** = pourtant",
          "Accorde le verbe avec son sujet, l'adjectif avec son nom. **cinquante** ne prend jamais de s."
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "3e0fc133-b300-4416-aafb-0a11a9f834ae",
          "type": "question",
          "prompt": "Complète avec ce ou se : « ___ peuple de bergers habite la région. »",
          "answers": [
            "ce"
          ],
          "explanation": "**ce** est suivi d'un nom (peuple) : il le montre."
        },
        {
          "id": "414b4f2d-667f-440e-b114-d96fb950bc5d",
          "type": "question",
          "prompt": "Complète avec ce ou se : « Le volcan ___ cache sous le sel. »",
          "answers": [
            "se"
          ],
          "explanation": "**se** est suivi d'un verbe (cache)."
        },
        {
          "id": "758aea6c-2492-4b80-a4c1-6107323817f8",
          "type": "question",
          "prompt": "Complète avec leur ou leurs : « Les Afars vivent de ___ troupeaux. »",
          "answers": [
            "leurs"
          ],
          "explanation": "Troupeaux est au pluriel : **leurs**."
        },
        {
          "id": "7f112581-b163-4a0b-9715-e7c271b5686f",
          "type": "question",
          "prompt": "Complète avec mais ou mes : « Ils vivent de leurs troupeaux, ___ également du commerce du sel. »",
          "answers": [
            "mais"
          ],
          "explanation": "On peut dire « pourtant » : c'est **mais**."
        },
        {
          "id": "e0e08f0b-11be-48ed-9aa2-65184f56b0fe",
          "type": "question",
          "prompt": "Complète avec on ou ont : « En explorant le désert, ___ peut rencontrer les Afars. »",
          "answers": [
            "on"
          ],
          "explanation": "On peut dire « il peut » : c'est **on**."
        },
        {
          "id": "f658eb5f-e897-4deb-9547-9dc3934ebdea",
          "type": "question",
          "prompt": "Complète avec on ou ont : « Les bergers ___ des troupeaux de chèvres. »",
          "answers": [
            "ont"
          ],
          "explanation": "On peut dire « avaient » : c'est **ont**."
        },
        {
          "id": "f464727e-6eca-479f-8abd-0d5a06374e4c",
          "type": "question",
          "prompt": "Complète avec ou ou où : « un milieu ___ les températures montent très haut »",
          "answers": [
            "où"
          ],
          "explanation": "Le milieu est un lieu : c'est **où**."
        },
        {
          "id": "7a3e280e-a117-4705-9cf5-b79edf013805",
          "type": "question",
          "prompt": "Complète avec ou ou où : « des zèbres, des gazelles ___ des ânes »",
          "answers": [
            "ou"
          ],
          "explanation": "On peut dire « ou bien » : c'est **ou**."
        },
        {
          "id": "2b746465-2a86-4beb-876f-9bf11a02ee7a",
          "type": "question",
          "prompt": "Complète avec a ou à : « Les températures montent jusqu'___ cinquante degrés. »",
          "answers": [
            "à"
          ],
          "explanation": "On ne peut pas dire « jusqu'avait » : c'est **à**."
        },
        {
          "id": "4e290d15-c972-4112-94a8-7c2f7682f3b8",
          "type": "question",
          "prompt": "Complète avec ces ou ses : « Malgré ___ conditions difficiles, des animaux vivent ici. »",
          "answers": [
            "ces"
          ],
          "explanation": "On montre les conditions (cette condition) : **ces**."
        },
        {
          "id": "60ca3212-f510-4ad3-8e64-4c699a14d1c0",
          "type": "question",
          "prompt": "Accorde le verbe vivre au présent : « Les Afars … de leurs troupeaux. »",
          "answers": [
            "vivent"
          ],
          "explanation": "Le sujet « les Afars » est au pluriel : **vivent**."
        },
        {
          "id": "94228cf7-f6da-4594-a652-68b08a2ee6ac",
          "type": "question",
          "prompt": "Accorde le verbe habiter au présent : « Ce peuple de bergers … la région. »",
          "answers": [
            "habite"
          ],
          "explanation": "Le sujet « ce peuple » est au singulier : **habite**."
        },
        {
          "id": "70524650-1e74-486e-af41-73ae5eeff302",
          "type": "question",
          "prompt": "Accorde le verbe pouvoir au présent : « En explorant le désert, on … rencontrer les Afars. »",
          "answers": [
            "peut"
          ],
          "explanation": "Avec « on » : **peut**, avec un t."
        },
        {
          "id": "ae0193f0-2baa-4d17-b733-eaa1abd9972d",
          "type": "question",
          "prompt": "Accorde le verbe pouvoir au présent : « Les températures … monter très haut. »",
          "answers": [
            "peuvent"
          ],
          "explanation": "Le sujet « les températures » est au pluriel : **peuvent**."
        },
        {
          "id": "333a2ab6-bd61-4e98-8985-4e622a293119",
          "type": "question",
          "prompt": "Accorde le verbe sembler au présent : « Il … impensable de vivre ici. »",
          "answers": [
            "semble"
          ],
          "explanation": "Le sujet « il » est au singulier : **semble**."
        },
        {
          "id": "7c599e94-d91a-4511-83d0-b455b8fe400c",
          "type": "question",
          "prompt": "Accorde le verbe abriter au présent : « L'Éthiopie … un des lieux les plus hostiles. »",
          "answers": [
            "abrite"
          ],
          "explanation": "Le sujet « l'Éthiopie » est au singulier : **abrite**."
        },
        {
          "id": "2d6da6a0-94b5-4508-8993-97d1237c9f52",
          "type": "question",
          "prompt": "Accorde le verbe croiser au présent : « Dans le désert, on … des gazelles. »",
          "answers": [
            "croise"
          ],
          "explanation": "Avec « on », le verbe finit par **-e** : **croise**."
        },
        {
          "id": "4fe2dbed-1dc3-4050-b177-d68ec2608db3",
          "type": "question",
          "prompt": "Accorde l'adjectif : « depuis de (nombreux) générations »",
          "answers": [
            "nombreuses"
          ],
          "explanation": "Générations est féminin pluriel : **nombreuses**."
        },
        {
          "id": "1f252bd3-4d2c-45f5-a981-095c9db071be",
          "type": "question",
          "prompt": "Écris au pluriel : « un troupeau », « des … »",
          "answers": [
            "troupeaux",
            "des troupeaux"
          ],
          "explanation": "Un troupeau, des **troupeaux** : -eau prend un x."
        },
        {
          "id": "a249731a-c5f4-44c5-b9e6-b49981de1c03",
          "type": "question",
          "prompt": "Écris au pluriel : « un lieu hostile », « des … »",
          "answers": [
            "lieux hostiles",
            "des lieux hostiles"
          ],
          "explanation": "Des **lieux** (avec un x) **hostiles** (avec un s)."
        },
        {
          "id": "34ca890a-7fac-419c-b92f-f3ec654e5da8",
          "type": "question",
          "prompt": "Écris au pluriel : « un animal herbivore », « des … »",
          "answers": [
            "animaux herbivores",
            "des animaux herbivores"
          ],
          "explanation": "Des **animaux** (-al devient -aux) **herbivores**."
        },
        {
          "id": "c86f92a6-3e16-42d1-9bff-e7ae58f4f709",
          "type": "question",
          "prompt": "Accorde l'adjectif : « ces conditions (difficile) »",
          "answers": [
            "difficiles"
          ],
          "explanation": "Conditions est au pluriel : **difficiles**."
        },
        {
          "id": "ad317d41-a945-48a4-bd1d-7d60fc19221d",
          "type": "question",
          "prompt": "Accorde le mot : « ce peuple de (berger) »",
          "answers": [
            "bergers"
          ],
          "explanation": "Un peuple compte beaucoup de bergers : **bergers**."
        },
        {
          "id": "d482cdd9-b810-417c-8c1b-74b678590c6e",
          "type": "question",
          "prompt": "Écris le mot qui veut dire « aussi » : « mais … du commerce du sel »",
          "answers": [
            "également"
          ],
          "explanation": "**également** : **égal** + **-ement**."
        },
        {
          "id": "4ea7448b-970b-4dd6-8cd4-859245fc3428",
          "type": "question",
          "prompt": "Écris le nombre en lettres : 50",
          "answers": [
            "cinquante"
          ],
          "explanation": "50 = **cinquante**, sans s."
        },
        {
          "id": "47e395c2-91ba-4e99-8fe0-a57156d5e82e",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « un lieu inpensable ». Écris correctement le dernier mot.",
          "answers": [
            "impensable"
          ],
          "explanation": "Devant **p**, on écrit **m** : **impensable**."
        },
        {
          "id": "0b69776a-3918-4a76-a782-47fe260b59e8",
          "type": "question",
          "prompt": "Recopie la phrase sans faute : « Les Afars vit de leur troupeaux, mes également du commerce du sel. »",
          "answers": [
            "Les Afars vivent de leurs troupeaux, mais également du commerce du sel."
          ],
          "explanation": "Sujet pluriel : **vivent**. Troupeaux au pluriel : **leurs**. Pourtant : **mais**.",
          "multiline": true
        },
        {
          "id": "a86c7d92-9c40-4710-a72c-aee7ccea5203",
          "type": "question",
          "prompt": "Recopie la phrase sans faute : « Se peuple de bergers habitent la région depuis de nombreux générations. »",
          "answers": [
            "Ce peuple de bergers habite la région depuis de nombreuses générations."
          ],
          "explanation": "**Ce** devant un nom. Le sujet « ce peuple » : **habite**. Générations : **nombreuses**.",
          "multiline": true
        },
        {
          "id": "3f107b2d-6b03-4f9d-8336-58795ac61e09",
          "type": "question",
          "prompt": "Recopie la phrase sans faute : « En explorant le désert de Danakil, ont peut rencontrer les Afars. »",
          "answers": [
            "En explorant le désert de Danakil, on peut rencontrer les Afars."
          ],
          "explanation": "On peut dire « il peut » : c'est **on**.",
          "multiline": true
        },
        {
          "id": "0d98f0db-c689-42d6-a277-4ef3ed91431c",
          "type": "question",
          "prompt": "Recopie la phrase sans faute : « Il semble impensable de vivre dans un milieu ou les températures peut monter jusqu'à cinquante degrés. »",
          "answers": [
            "Il semble impensable de vivre dans un milieu où les températures peuvent monter jusqu'à cinquante degrés."
          ],
          "explanation": "Un lieu : **où**. Sujet pluriel « les températures » : **peuvent**.",
          "multiline": true
        }
      ]
    }
  ]
});
