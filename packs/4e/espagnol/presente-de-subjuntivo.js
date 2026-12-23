/* Pack « El presente de subjuntivo » — espagnol 4e (path: 4e/espagnol/presente-de-subjuntivo).
   Format : voir packs/README.md.
   Source : fiche « El presente de subjuntivo » (structures querer que, gustar que, permite que, hace que, es
   importante que, puede que ; cantar, comer, vivir ; verbes à diphtongue ; irréguliers tener, hacer, decir, salir,
   ver, poner, venir, conocer, ser, ir, saber). Phrases d'exemple de la fiche et du thème du sport.
   Fiche « ¿Qué quiere Alberto? ¿Qué espera? » : esperar que, no le importa que, lo más importante es que ;
   perder, estar, dar. */
window.registerPack({
  "path": "4e/espagnol/presente-de-subjuntivo",
  "format": 1,
  "lang": "es",
  "meta": {
    "title": "El presente de subjuntivo",
    "description": "Le subjonctif présent : quand l'utiliser (querer que, es importante que, puede que…), les verbes en -AR, -ER, -IR, à diphtongue et irréguliers.",
    "icon": "🎯",
    "color": "#0369A1"
  },
  "worlds": [
    {
      "id": "uso",
      "title": "¿Cuándo se usa?",
      "subtitle": "Querer que, es importante que…",
      "subtitleFr": "Quand utiliser le subjonctif",
      "icon": "🧭",
      "color": "#0369A1",
      "lesson": {
        "title": "[[El presente de subjuntivo|Le subjonctif présent]]",
        "points": [
          "Comme en français, le subjonctif vient après certaines structures avec **que** :\n- Tu viens. → [[Quiero que **vengas**.|Je veux que tu viennes.]]",
          "Les structures à connaître :\n- [[**querer que**|vouloir que]]\n- [[**esperar que**|espérer que]]\n- [[**(no) gustar que**|(ne pas) aimer que]]\n- [[**permitir que**|permettre que]]\n- [[**hacer que**|faire que]]\n- [[**es importante que**|il est important que]]\n- [[**puede que**|il se peut que]] (= es posible que)\n- [[**no le importa que**|ça lui est égal que]]\n- [[**lo más importante es que**|le plus important, c'est que]]",
          "⚠️ **la gente** (les gens) est au singulier en espagnol : [[la gente se **respete**|les gens se respectent]].",
          "⚠️ **esperar que** prend le subjonctif, alors qu'en français *espérer que* prend l'indicatif : [[Espero que **vengas**.|J'espère que tu viendras.]]"
        ],
        "examples": [
          "[[Quiere que **hagas** un esfuerzo.|Il veut que tu fasses un effort.]]",
          "[[Puede que no **sea** verdad.|Il se peut que ce ne soit pas vrai.]]"
        ]
      },
      "exercises": [
        {
          "id": "f8cb70d5-6aaf-4f63-aebe-8525685a9ada",
          "type": "match",
          "prompt": "Relie chaque structure à sa traduction.",
          "pairs": [
            {
              "left": "querer que",
              "right": "vouloir que"
            },
            {
              "left": "gustar que",
              "right": "aimer que"
            },
            {
              "left": "permitir que",
              "right": "permettre que"
            },
            {
              "left": "hacer que",
              "right": "faire que"
            },
            {
              "left": "es importante que",
              "right": "il est important que"
            },
            {
              "left": "puede que",
              "right": "il se peut que"
            }
          ],
          "explanation": "✅ Après ces structures, le verbe qui suit **que** est au subjonctif."
        },
        {
          "id": "529ce715-d724-4466-986d-1e05e5675060",
          "type": "mcq",
          "prompt": "Traduis : « il se peut que ».",
          "options": [
            "puedo que",
            "puede que",
            "se puede que"
          ],
          "answer": 1,
          "explanation": "✅ il se peut que = **puede que** (ou es posible que), sans *se*."
        },
        {
          "id": "c31aeb4d-3a09-4b76-80cb-0a5c7e64a87e",
          "type": "sort",
          "prompt": "Range chaque phrase : subjonctif ou indicatif ?",
          "categories": [
            {
              "id": "subj",
              "label": "Subjuntivo (après « que »)"
            },
            {
              "id": "ind",
              "label": "Indicativo"
            }
          ],
          "items": [
            {
              "text": "Quiere que hagas un esfuerzo.",
              "cat": "subj"
            },
            {
              "text": "Puede que no sea verdad.",
              "cat": "subj"
            },
            {
              "text": "Es importante que la gente se respete.",
              "cat": "subj"
            },
            {
              "text": "Haces un esfuerzo.",
              "cat": "ind"
            },
            {
              "text": "No es verdad.",
              "cat": "ind"
            },
            {
              "text": "La gente se respeta.",
              "cat": "ind"
            }
          ],
          "explanation": "✅ Le subjonctif vient après une structure avec **que** :\n- quiere que\n- puede que\n- es importante que"
        },
        {
          "id": "7b7c155f-567f-4462-9055-940283b3e9b0",
          "type": "mcq",
          "prompt": "Dans « Quiere que **hagas** un esfuerzo », qu'est-ce qui demande le subjonctif ?",
          "options": [
            "quiere que",
            "hagas",
            "un esfuerzo"
          ],
          "answer": 0,
          "explanation": "✅ **querer que** (vouloir que) demande le subjonctif : hagas."
        },
        {
          "id": "07b4042b-91a0-46d2-be88-a2f131804a9e",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Quiere",
            "que",
            "hagas",
            "un",
            "esfuerzo",
            "."
          ],
          "translation": "Il veut que tu fasses un effort.",
          "explanation": "✅ [[un esfuerzo|un effort]] : **hagas** est le subjonctif de hacer."
        },
        {
          "id": "143213ca-126b-494d-bc7d-70506027961b",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Puede",
            "que",
            "no",
            "sea",
            "verdad",
            "."
          ],
          "translation": "Il se peut que ce ne soit pas vrai.",
          "explanation": "✅ **puede que** + subjonctif : **sea** (ser). [[la verdad|la vérité]]"
        },
        {
          "id": "257532df-2ffb-4f0a-af3d-23dc74ad8645",
          "type": "mcq",
          "prompt": "Complète : « Es importante que la gente se ___. »",
          "options": [
            "respeten",
            "respeta",
            "respete"
          ],
          "answer": 2,
          "explanation": "✅ **la gente** est au singulier : **respete** (subjonctif, 3e personne du singulier)."
        },
        {
          "id": "b3696c99-7d7a-48a7-ad07-9503ef570f69",
          "type": "fill",
          "prompt": "Complète la structure « il est important que ».",
          "sentence": "Es ___ que la gente se respete.",
          "answers": [
            "importante"
          ],
          "explanation": "✅ [[Es importante que…|Il est important que…]] + subjonctif."
        },
        {
          "id": "9f67d28e-9464-45ea-a9dc-79be21c47620",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "El",
            "deporte",
            "permite",
            "que",
            "conozcamos",
            "nuestros",
            "talentos",
            "."
          ],
          "translation": "Le sport permet que nous connaissions nos talents.",
          "explanation": "✅ **permitir que** + subjonctif : **conozcamos** (conocer)."
        },
        {
          "id": "6c66ee65-a6cf-4c77-a4ca-995668f38c4b",
          "type": "mcq",
          "prompt": "Traduis : « J'espère que tu viendras. »",
          "options": [
            "Espero que vendrás.",
            "Espero que vengas.",
            "Espero que vienes."
          ],
          "answer": 1,
          "explanation": "✅ **esperar que** + subjonctif : **vengas** (le futur du français ne passe pas en espagnol)."
        },
        {
          "id": "ca78172f-560e-4298-89f4-008fe51934a2",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Lo",
            "más",
            "importante",
            "es",
            "que",
            "lo",
            "intentes",
            "."
          ],
          "translation": "Le plus important, c'est que tu essaies.",
          "explanation": "✅ **lo más importante es que** + subjonctif ; intentar**lo** → **lo intentes** (le pronom passe devant)."
        }
      ]
    },
    {
      "id": "ar",
      "title": "Verbos en -AR",
      "subtitle": "a → e",
      "subtitleFr": "Les verbes en -AR : a devient e",
      "icon": "🅰️",
      "color": "#0F766E",
      "lesson": {
        "title": "[[Los verbos en -AR|Les verbes en -AR]]",
        "points": [
          "Verbes en **-AR** : le **a** devient **e** :\n- cant**e**, cant**es**, cant**e**\n- cant**emos**, cant**éis**, cant**en**",
          "Même règle pour :\n- [[respetar|respecter]] → respete\n- [[ayudar|aider]] → ayude\n- [[luchar|lutter]] → luche\n- [[superar|dépasser]] → supere",
          "⚠️ [[castigar|punir]] → castig**u**e : on ajoute un **u** pour garder le son « g »."
        ],
        "examples": [
          "[[No le gusta que su madre le **castigue**.|Il n'aime pas que sa mère le punisse.]]"
        ]
      },
      "exercises": [
        {
          "id": "0e4b90c1-5d30-4504-a010-c5bee818b526",
          "type": "fill",
          "prompt": "Conjugue « cantar » au subjonctif présent (tú).",
          "sentence": "Quiero que ___.",
          "answers": [
            "cantes"
          ],
          "explanation": "✅ cantar → cant**es** (tú). [[Quiero que cantes.|Je veux que tu chantes.]]"
        },
        {
          "id": "951b8c26-42dc-449d-9973-71d437d39e09",
          "type": "fill",
          "prompt": "Conjugue « respetar » au subjonctif présent (tú).",
          "sentence": "Es importante que ___ a los demás.",
          "answers": [
            "respetes"
          ],
          "explanation": "✅ respetar → respet**es**. [[a los demás|les autres]]"
        },
        {
          "id": "331eebf6-9041-44ef-b6ad-771adffab92f",
          "type": "fill",
          "prompt": "Conjugue « luchar » au subjonctif présent (nosotros).",
          "sentence": "Es importante que ___ contra las discriminaciones.",
          "answers": [
            "luchemos"
          ],
          "explanation": "✅ luchar → luch**emos**. [[contra las discriminaciones|contre les discriminations]]"
        },
        {
          "id": "117bca2c-d8a6-4a3d-9621-e3cd0064aa68",
          "type": "fill",
          "prompt": "Conjugue « superar » au subjonctif présent (tú).",
          "sentence": "Quiero que ___ tus dificultades.",
          "answers": [
            "superes"
          ],
          "explanation": "✅ superar → super**es**. [[tus dificultades|tes difficultés]]"
        },
        {
          "id": "0cc9f6ff-d7cd-4a76-bb04-ece5ce2c9acf",
          "type": "fill",
          "prompt": "Conjugue « ayudar » au subjonctif présent (nosotros).",
          "sentence": "El deporte permite que nos ___.",
          "answers": [
            "ayudemos"
          ],
          "explanation": "✅ ayudar → ayud**emos**. [[El deporte permite que nos ayudemos.|Le sport permet que nous nous aidions.]]"
        },
        {
          "id": "7ccbb3e8-e6df-449f-a450-ea5222697237",
          "type": "mcq",
          "prompt": "Complète : « No le gusta que su madre le ___. » (castigar)",
          "options": [
            "castigue",
            "castiga",
            "castige"
          ],
          "answer": 0,
          "explanation": "✅ castigar → castig**u**e : le **u** garde le son « g ». [[su madre|sa mère]]"
        },
        {
          "id": "08fcd210-dfd5-43fe-9885-7b6e30f963b8",
          "type": "match",
          "prompt": "Relie chaque pronom à sa forme de « cantar ».",
          "pairs": [
            {
              "left": "yo",
              "right": "cante"
            },
            {
              "left": "nosotros",
              "right": "cantemos"
            },
            {
              "left": "vosotros",
              "right": "cantéis"
            },
            {
              "left": "ellos",
              "right": "canten"
            }
          ],
          "explanation": "✅ cante, cantes, cante, cantemos, cantéis, canten."
        },
        {
          "id": "a96d2fb5-c892-4862-81b4-4e36441d56ec",
          "type": "spot",
          "prompt": "Touche le verbe faux.",
          "tokens": [
            "Quiero",
            "que",
            "cantas",
            "."
          ],
          "wrongIndex": 2,
          "correction": "cantes",
          "explanation": "✅ Après **quiero que**, subjonctif : cant**es** (pas cantas, qui est l'indicatif)."
        }
      ]
    },
    {
      "id": "er-ir",
      "title": "Verbos en -ER / -IR",
      "subtitle": "e, i → a",
      "subtitleFr": "Les verbes en -ER et -IR : e et i deviennent a",
      "icon": "🅱️",
      "color": "#7C3AED",
      "lesson": {
        "title": "[[Los verbos en -ER y -IR|Les verbes en -ER et -IR]]",
        "points": [
          "Verbes en **-ER** et **-IR** : la terminaison prend un **a** :\n- com**a**, com**as**, com**a**, com**amos**, com**áis**, com**an**\n- viv**a**, viv**as**, viv**a**, viv**amos**, viv**áis**, viv**an**",
          "Même règle pour :\n- [[aprender|apprendre]] → aprenda\n- [[compartir|partager]] → comparta"
        ],
        "examples": [
          "[[Quiere que **comamos**.|Il veut que nous mangions.]]",
          "[[Es importante que **viváis** juntos.|Il est important que vous viviez ensemble.]]"
        ]
      },
      "exercises": [
        {
          "id": "65f27458-ccdd-4794-9c63-95e43d78eb0a",
          "type": "fill",
          "prompt": "Conjugue « comer » au subjonctif présent (nosotros).",
          "sentence": "Quiere que ___.",
          "answers": [
            "comamos"
          ],
          "explanation": "✅ comer → com**amos**."
        },
        {
          "id": "2b931e45-d433-46ab-a219-1fc20cb08d9e",
          "type": "fill",
          "prompt": "Conjugue « vivir » au subjonctif présent (vosotros).",
          "sentence": "Es importante que ___ juntos.",
          "answers": [
            "viváis"
          ],
          "explanation": "✅ vivir → viv**áis**, avec un accent. [[juntos|ensemble]]"
        },
        {
          "id": "45cfef54-6acb-4d11-a2ef-84bd2265e156",
          "type": "fill",
          "prompt": "Conjugue « compartir » au subjonctif présent (nosotros).",
          "sentence": "Quiere que ___ momentos de alegría.",
          "answers": [
            "compartamos"
          ],
          "explanation": "✅ compartir → compart**amos**. [[momentos de alegría|des moments de joie]]"
        },
        {
          "id": "f950410b-0fb0-490c-a00c-1c1cd99ca728",
          "type": "fill",
          "prompt": "Conjugue « aprender » au subjonctif présent (tú).",
          "sentence": "Es importante que ___ de tus errores.",
          "answers": [
            "aprendas"
          ],
          "explanation": "✅ aprender → aprend**as**. [[de tus errores|de tes erreurs]]"
        },
        {
          "id": "50a905d3-e617-4513-b39c-a55884f840fd",
          "type": "sort",
          "prompt": "Range chaque forme : verbe en -AR ou en -ER / -IR ?",
          "categories": [
            {
              "id": "ar",
              "label": "-AR → e"
            },
            {
              "id": "erir",
              "label": "-ER / -IR → a"
            }
          ],
          "items": [
            {
              "text": "cante",
              "cat": "ar"
            },
            {
              "text": "respete",
              "cat": "ar"
            },
            {
              "text": "ayude",
              "cat": "ar"
            },
            {
              "text": "coma",
              "cat": "erir"
            },
            {
              "text": "viva",
              "cat": "erir"
            },
            {
              "text": "comparta",
              "cat": "erir"
            }
          ],
          "explanation": "✅ On échange les voyelles : -AR prend **e**, -ER et -IR prennent **a**."
        },
        {
          "id": "3d1d839b-d349-4ec8-ba58-ec02ac61a8bb",
          "type": "mcq",
          "prompt": "Quel est le subjonctif de « vivir » avec ellos ?",
          "options": [
            "viven",
            "vivan",
            "vivian"
          ],
          "answer": 1,
          "explanation": "✅ vivir → viv**an** (viven est l'indicatif)."
        },
        {
          "id": "506ec106-d589-45fe-809d-10d69de2db4c",
          "type": "spot",
          "prompt": "Touche le verbe faux.",
          "tokens": [
            "Quiere",
            "que",
            "comemos",
            "."
          ],
          "wrongIndex": 2,
          "correction": "comamos",
          "explanation": "✅ Après **quiere que**, subjonctif : com**amos** (comemos est l'indicatif)."
        },
        {
          "id": "2b227292-e788-401e-b7d2-3f7798edf7bc",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Quiere",
            "que",
            "compartamos",
            "."
          ],
          "translation": "Il veut que nous partagions.",
          "explanation": "✅ compartir → **compartamos**."
        }
      ]
    },
    {
      "id": "diptongo",
      "title": "Verbos con diptongo",
      "subtitle": "poder, querer, perder",
      "subtitleFr": "Les verbes à diphtongue",
      "icon": "🔀",
      "color": "#B45309",
      "lesson": {
        "title": "[[Los verbos con diptongo|Les verbes à diphtongue]]",
        "points": [
          "**poder** (o → ue) et **querer** (e → ie) gardent leur diphtongue, **sauf** avec nosotros et vosotros :\n- p**ue**da, p**ue**das, p**ue**da, **podamos**, **podáis**, p**ue**dan\n- qu**ie**ra, qu**ie**ras, qu**ie**ra, **queramos**, **queráis**, qu**ie**ran",
          "Même chose pour [[perder|perdre]] (e → ie) :\n- p**ie**rda, p**ie**rdas, p**ie**rda, **perdamos**, **perdáis**, p**ie**rdan"
        ],
        "examples": [
          "[[Practicar un deporte hace que **podamos** aprender juntos.|Pratiquer un sport fait que nous pouvons apprendre ensemble.]]"
        ]
      },
      "exercises": [
        {
          "id": "20fa5dbf-446f-4f20-b6dd-7507e8be83d5",
          "type": "fill",
          "prompt": "Conjugue « poder » au subjonctif présent (nosotros).",
          "sentence": "Practicar un deporte hace que ___ aprender juntos.",
          "answers": [
            "podamos"
          ],
          "explanation": "✅ Avec nosotros, pas de diphtongue : **podamos**."
        },
        {
          "id": "cd999fc0-9122-46d8-9103-796bb2ed521e",
          "type": "fill",
          "prompt": "Conjugue « poder » au subjonctif présent (tú).",
          "sentence": "Quiero que ___ venir.",
          "answers": [
            "puedas"
          ],
          "explanation": "✅ Avec tú, la diphtongue reste : **puedas**. [[Quiero que puedas venir.|Je veux que tu puisses venir.]]"
        },
        {
          "id": "61aff2fb-4faa-4238-9e5f-1fc1c0cb0ba4",
          "type": "fill",
          "prompt": "Conjugue « querer » au subjonctif présent (tú).",
          "sentence": "Es importante que ___ aprender.",
          "answers": [
            "quieras"
          ],
          "explanation": "✅ Avec tú, la diphtongue reste : **quieras**."
        },
        {
          "id": "0eefbf91-32a7-4cf8-b1b0-725e536950ba",
          "type": "mcq",
          "prompt": "Quel est le subjonctif de « poder » avec nosotros ?",
          "options": [
            "podemos",
            "podamos",
            "puedamos"
          ],
          "answer": 1,
          "explanation": "✅ Pas de diphtongue avec nosotros : **podamos** (podemos est l'indicatif)."
        },
        {
          "id": "f33ae4c9-ae1d-4241-b287-abf8b342a2d2",
          "type": "mcq",
          "prompt": "Quel est le subjonctif de « querer » avec ellos ?",
          "options": [
            "quieran",
            "queran",
            "quieren"
          ],
          "answer": 0,
          "explanation": "✅ La diphtongue reste avec ellos : **quieran** (quieren est l'indicatif)."
        },
        {
          "id": "6bcc78e0-b330-4f19-a18d-37f148a630af",
          "type": "sort",
          "prompt": "Range chaque forme : avec ou sans diphtongue ?",
          "categories": [
            {
              "id": "dip",
              "label": "Avec diphtongue (ue, ie)"
            },
            {
              "id": "sin",
              "label": "Sans diphtongue"
            }
          ],
          "items": [
            {
              "text": "pueda",
              "cat": "dip"
            },
            {
              "text": "puedas",
              "cat": "dip"
            },
            {
              "text": "quiera",
              "cat": "dip"
            },
            {
              "text": "quieran",
              "cat": "dip"
            },
            {
              "text": "podamos",
              "cat": "sin"
            },
            {
              "text": "podáis",
              "cat": "sin"
            },
            {
              "text": "queramos",
              "cat": "sin"
            }
          ],
          "explanation": "✅ Seuls **nosotros** et **vosotros** perdent la diphtongue."
        },
        {
          "id": "d6872238-bc11-42c7-8bd4-53f17c9d4846",
          "type": "spot",
          "prompt": "Touche le verbe faux.",
          "tokens": [
            "Hace",
            "que",
            "puedamos",
            "aprender",
            "juntos",
            "."
          ],
          "wrongIndex": 2,
          "correction": "podamos",
          "explanation": "✅ Avec nosotros, pas de diphtongue : **podamos**."
        },
        {
          "id": "eb86f039-7bcc-4b72-a810-02a9e561e3f6",
          "type": "fill",
          "prompt": "Conjugue « perder » au subjonctif présent (él).",
          "sentence": "No le importa que ___.",
          "answers": [
            "pierda"
          ],
          "explanation": "✅ perder → **pierda** (e → ie). [[No le importa que pierda.|Ça lui est égal qu'il perde.]]"
        }
      ]
    },
    {
      "id": "irregulares-1",
      "title": "Irregulares (1)",
      "subtitle": "tener, hacer, decir…",
      "subtitleFr": "Les irréguliers qui partent du « yo »",
      "icon": "🧩",
      "color": "#BE123C",
      "lesson": {
        "title": "[[Los irregulares (1)|Les irréguliers (1)]]",
        "points": [
          "Ces verbes partent du **yo** du présent :\n- tengo → **tenga**\n- hago → **haga**\n- digo → **diga**\n- salgo → **salga**\n- pongo → **ponga**\n- vengo → **venga**\n- conozco → **conozca**\n- veo → **vea**",
          "Puis les terminaisons en **a** :\n- tenga, tengas, tenga\n- tengamos, tengáis, tengan"
        ],
        "examples": [
          "[[Quiere que **hagas** un esfuerzo.|Il veut que tu fasses un effort.]]",
          "[[El deporte permite que **conozcamos** nuestros talentos.|Le sport permet que nous connaissions nos talents.]]"
        ]
      },
      "exercises": [
        {
          "id": "09fc7ca0-a42b-4024-baae-25d891449f8f",
          "type": "match",
          "prompt": "Relie chaque verbe à son subjonctif (yo).",
          "pairs": [
            {
              "left": "tener",
              "right": "tenga"
            },
            {
              "left": "hacer",
              "right": "haga"
            },
            {
              "left": "decir",
              "right": "diga"
            },
            {
              "left": "salir",
              "right": "salga"
            },
            {
              "left": "venir",
              "right": "venga"
            },
            {
              "left": "conocer",
              "right": "conozca"
            }
          ],
          "explanation": "✅ On part du **yo** du présent : tengo → tenga, hago → haga, digo → diga…"
        },
        {
          "id": "faae93f6-1a91-4e8b-9950-277ee965bbf0",
          "type": "fill",
          "prompt": "Conjugue « venir » au subjonctif présent (tú).",
          "sentence": "Quiero que ___.",
          "answers": [
            "vengas"
          ],
          "explanation": "✅ vengo → **vengas**. [[Quiero que vengas.|Je veux que tu viennes.]]"
        },
        {
          "id": "fe4ca135-dcae-42f8-8bf6-2823d24a6870",
          "type": "fill",
          "prompt": "Conjugue « hacer » au subjonctif présent (tú).",
          "sentence": "Quiere que ___ un esfuerzo.",
          "answers": [
            "hagas"
          ],
          "explanation": "✅ hago → **hagas**."
        },
        {
          "id": "c1392c17-07b7-47a6-a5ea-3ba44abff664",
          "type": "fill",
          "prompt": "Conjugue « conocer » au subjonctif présent (nosotros).",
          "sentence": "El deporte permite que ___ nuestros talentos.",
          "answers": [
            "conozcamos"
          ],
          "explanation": "✅ conozco → **conozcamos**. [[nuestros talentos|nos talents]]"
        },
        {
          "id": "9bb62b60-cb12-467a-947f-4ef42d82c60f",
          "type": "fill",
          "prompt": "Conjugue « tener » au subjonctif présent (tú).",
          "sentence": "Quiero que ___ tiempo.",
          "answers": [
            "tengas"
          ],
          "explanation": "✅ tengo → **tengas**. [[Quiero que tengas tiempo.|Je veux que tu aies le temps.]]"
        },
        {
          "id": "d542967d-0853-47ee-bd5d-c08b2edf44db",
          "type": "fill",
          "prompt": "Conjugue « decir » au subjonctif présent (nosotros).",
          "sentence": "Es importante que ___ la verdad.",
          "answers": [
            "digamos"
          ],
          "explanation": "✅ digo → **digamos**. [[la verdad|la vérité]]"
        },
        {
          "id": "9766fde0-57aa-4d78-80e7-3d8ad80e67b6",
          "type": "fill",
          "prompt": "Conjugue « salir » au subjonctif présent (tú).",
          "sentence": "Quiero que ___.",
          "answers": [
            "salgas"
          ],
          "explanation": "✅ salgo → **salgas**. [[Quiero que salgas.|Je veux que tu sortes.]]"
        },
        {
          "id": "08661d12-bd95-4d89-a0fa-56884a248c24",
          "type": "fill",
          "prompt": "Conjugue « poner » au subjonctif présent (tú).",
          "sentence": "Quiero que ___ el libro en la mesa.",
          "answers": [
            "pongas"
          ],
          "explanation": "✅ pongo → **pongas**. [[el libro en la mesa|le livre sur la table]]"
        },
        {
          "id": "537fecee-cd52-4c57-b110-462d53f72ff9",
          "type": "fill",
          "prompt": "Conjugue « ver » au subjonctif présent (nosotros).",
          "sentence": "Puede que ___ el partido.",
          "answers": [
            "veamos"
          ],
          "explanation": "✅ veo → **veamos**. [[el partido|le match]]"
        },
        {
          "id": "505c9aac-0029-4a15-87fe-9f560d3f5e2d",
          "type": "mcq",
          "prompt": "Complète : « Quiere que ___ esfuerzos. » (hacer, nosotros)",
          "options": [
            "hacemos",
            "hagamos",
            "hagámos"
          ],
          "answer": 1,
          "explanation": "✅ hago → **hagamos**, sans accent (hacemos est l'indicatif)."
        }
      ]
    },
    {
      "id": "irregulares-2",
      "title": "Irregulares (2)",
      "subtitle": "ser, ir, saber, estar, dar",
      "subtitleFr": "Cinq irréguliers à apprendre par cœur",
      "icon": "⭐",
      "color": "#16A34A",
      "lesson": {
        "title": "[[Los irregulares (2)|Les irréguliers (2)]]",
        "points": [
          "Cinq verbes à apprendre par cœur :\n- ser → **sea**, seas, sea, seamos, seáis, sean\n- ir → **vaya**, vayas, vaya, vayamos, vayáis, vayan\n- saber → **sepa**, sepas, sepa, sepamos, sepáis, sepan\n- estar → **esté**, estés, esté, estemos, estéis, estén\n- dar → **dé**, des, dé, demos, deis, den",
          "⚠️ **esté** et **dé** prennent un accent :\n- *este* sans accent veut dire « ce »\n- *de* sans accent veut dire « de »"
        ],
        "examples": [
          "[[Puede que no **sea** verdad.|Il se peut que ce ne soit pas vrai.]]",
          "[[El deporte hace que **sepamos** ganar y perder.|Le sport fait que nous savons gagner et perdre.]]"
        ]
      },
      "exercises": [
        {
          "id": "725abaf9-d32a-4f54-a9d7-ab1f64b37700",
          "type": "match",
          "prompt": "Relie chaque verbe à son subjonctif (yo).",
          "pairs": [
            {
              "left": "ser",
              "right": "sea"
            },
            {
              "left": "ir",
              "right": "vaya"
            },
            {
              "left": "saber",
              "right": "sepa"
            },
            {
              "left": "estar",
              "right": "esté"
            },
            {
              "left": "dar",
              "right": "dé"
            }
          ],
          "explanation": "✅ Cinq formes à retenir :\n- **sea**\n- **vaya**\n- **sepa**\n- **esté**\n- **dé**"
        },
        {
          "id": "0509ccc6-1c59-49ec-952d-9d60957039bc",
          "type": "fill",
          "prompt": "Conjugue « ser » au subjonctif présent (él).",
          "sentence": "Puede que no ___ verdad.",
          "answers": [
            "sea"
          ],
          "explanation": "✅ ser → **sea**."
        },
        {
          "id": "7903b22f-c7ac-4177-b02f-39e9a174d42b",
          "type": "fill",
          "prompt": "Conjugue « ser » au subjonctif présent (tú).",
          "sentence": "Quiero que ___ solidario.",
          "answers": [
            "seas"
          ],
          "explanation": "✅ ser → **seas**. [[solidario|solidaire]]"
        },
        {
          "id": "a2619c41-cb32-4086-b57f-f8b6aee3452b",
          "type": "fill",
          "prompt": "Conjugue « ir » au subjonctif présent (nosotros).",
          "sentence": "Es importante que ___ juntos.",
          "answers": [
            "vayamos"
          ],
          "explanation": "✅ ir → **vayamos**."
        },
        {
          "id": "2cd855d5-4f1f-4087-abfe-d6444f91e354",
          "type": "fill",
          "prompt": "Conjugue « saber » au subjonctif présent (nosotros).",
          "sentence": "El deporte hace que ___ ganar y perder.",
          "answers": [
            "sepamos"
          ],
          "explanation": "✅ saber → **sepamos**. [[ganar y perder|gagner et perdre]]"
        },
        {
          "id": "af2778d4-b814-4c90-8f1c-bc70c539fb06",
          "type": "mcq",
          "prompt": "Quel est le subjonctif de « ir » avec ellos ?",
          "options": [
            "vayen",
            "vayan",
            "van"
          ],
          "answer": 1,
          "explanation": "✅ ir → **vayan** (van est l'indicatif)."
        },
        {
          "id": "cdfa63b4-3ff7-443f-bd45-7909683b8cfb",
          "type": "spot",
          "prompt": "Touche le verbe faux.",
          "tokens": [
            "Puede",
            "que",
            "no",
            "es",
            "verdad",
            "."
          ],
          "wrongIndex": 3,
          "correction": "sea",
          "explanation": "✅ Après **puede que**, subjonctif : **sea** (es est l'indicatif)."
        },
        {
          "id": "25cb33f0-fe29-4bbb-94ea-e5013ea5c220",
          "type": "fill",
          "prompt": "Conjugue « venir » au subjonctif présent (él).",
          "sentence": "Puede que ___ mañana.",
          "answers": [
            "venga"
          ],
          "explanation": "✅ vengo → **venga**. [[mañana|demain]]"
        },
        {
          "id": "97ef45d5-ad2a-42f0-ab54-f3daff956bc3",
          "type": "fill",
          "prompt": "Conjugue « estar » au subjonctif présent (ella).",
          "sentence": "Quiere que su hija ___ orgullosa de él.",
          "answers": [
            "esté"
          ],
          "explanation": "✅ estar → **esté**, avec un accent. [[orgullosa de él|fière de lui]]"
        },
        {
          "id": "51c4e587-f875-4f61-a60d-ac1367816ff4",
          "type": "fill",
          "prompt": "Conjugue « dar » au subjonctif présent (él).",
          "sentence": "Su hija no quiere que su padre se ___ por vencido.",
          "answers": [
            "dé"
          ],
          "explanation": "✅ dar → **dé**, avec un accent. [[darse por vencido|s'avouer vaincu]]"
        }
      ]
    },
    {
      "id": "words",
      "title": "Palabras para recordar",
      "subtitle": "Palabras trampa",
      "subtitleFr": "Les mots pièges",
      "icon": "🧠",
      "color": "#14B8A6",
      "lesson": {
        "title": "[[Palabras para recordar|Les mots à retenir]]",
        "points": [
          "Les mots des phrases :\n- un effort = **un esfuerzo**\n- la vérité = **la verdad**\n- ensemble = **juntos**\n- les autres = **los demás**\n- le match = **el partido**\n- demain = **mañana**",
          "les gens = **la gente**, au singulier : la gente se **respete**.",
          "il se peut que = **puede que** (pas *se puede que*) ; punir = **castigar** (castigue).",
          "Avec Alberto Abarza et sa fille :\n- être fier de = **estar orgulloso de**\n- s'avouer vaincu = **darse por vencido**\n- le père = **el padre**\n- la fille = **la hija**"
        ],
        "examples": [
          "[[Es importante que la gente se respete.|Il est important que les gens se respectent.]]"
        ]
      },
      "exercises": [
        {
          "id": "43c9d866-da8a-4361-a8d1-179883c88899",
          "type": "question",
          "prompt": "Comment dit-on « un effort » en espagnol ?",
          "answers": [
            "un esfuerzo",
            "esfuerzo"
          ],
          "explanation": "✅ **un esfuerzo** : [[hacer un esfuerzo|faire un effort]]."
        },
        {
          "id": "f3dcd84d-e483-40e3-b453-5e7ccc065a83",
          "type": "question",
          "prompt": "Comment dit-on « les gens » en espagnol ?",
          "answers": [
            "la gente",
            "gente"
          ],
          "explanation": "✅ **la gente**, au singulier."
        },
        {
          "id": "f8148beb-4925-4866-9d4a-8a59a9f7f806",
          "type": "question",
          "prompt": "Comment dit-on « la vérité » en espagnol ?",
          "answers": [
            "la verdad",
            "verdad"
          ],
          "explanation": "✅ **la verdad**."
        },
        {
          "id": "1d42e61d-33a2-4181-a377-a470a440197b",
          "type": "question",
          "prompt": "Comment dit-on « ensemble » en espagnol ?",
          "answers": [
            "juntos",
            "juntas"
          ],
          "explanation": "✅ **juntos**."
        },
        {
          "id": "c633f227-2f19-445e-9950-67e0dc86c613",
          "type": "question",
          "prompt": "Comment dit-on « les autres » en espagnol ?",
          "answers": [
            "los demás",
            "a los demás"
          ],
          "explanation": "✅ **los demás**, avec un accent."
        },
        {
          "id": "5942d0c6-b4af-4879-900c-f00f248bb0ef",
          "type": "question",
          "prompt": "Comment dit-on « le match » en espagnol ?",
          "answers": [
            "el partido",
            "partido"
          ],
          "explanation": "✅ **el partido**."
        },
        {
          "id": "d274a430-9e1d-4b2a-aa0d-7c8786e55401",
          "type": "question",
          "prompt": "Comment dit-on « punir » en espagnol ?",
          "answers": [
            "castigar"
          ],
          "explanation": "✅ **castigar** → que castigue."
        },
        {
          "id": "e4dd2837-dfa5-428f-8c5c-8424bcd18f5d",
          "type": "mcq",
          "prompt": "Traduis : « Il se peut que ce ne soit pas vrai. »",
          "options": [
            "Puede que no es verdad.",
            "Puede que no sea verdad.",
            "Se puede que no sea verdad."
          ],
          "answer": 1,
          "explanation": "✅ **puede que** (sans se) + subjonctif **sea**."
        },
        {
          "id": "bee993e1-7609-40fc-b7c4-b42d2a106e76",
          "type": "mcq",
          "prompt": "Traduis : « Il est important que les gens se respectent. »",
          "options": [
            "Es importante que la gente se respete.",
            "Es importante que la gente se respeten.",
            "Es importante que los gentes se respetan."
          ],
          "answer": 0,
          "explanation": "✅ **la gente** est au singulier : se **respete**."
        },
        {
          "id": "7c5f0b4e-9261-48b7-bfce-dfffe9ec2d12",
          "type": "question",
          "prompt": "Comment dit-on « dépasser » en espagnol ?",
          "answers": [
            "superar"
          ],
          "explanation": "✅ **superar** → que supere."
        },
        {
          "id": "04f6263c-336b-491b-8b39-0a3b1c1844d5",
          "type": "question",
          "prompt": "Comment dit-on « partager » en espagnol ?",
          "answers": [
            "compartir"
          ],
          "explanation": "✅ **compartir** → que comparta."
        },
        {
          "id": "52b470d8-9712-4fdb-beee-5271969de499",
          "type": "question",
          "prompt": "Comment dit-on « lutter » en espagnol ?",
          "answers": [
            "luchar"
          ],
          "explanation": "✅ **luchar** → que luche."
        },
        {
          "id": "23a01796-5b67-4913-b795-04726cec5d2f",
          "type": "question",
          "prompt": "Comment dit-on « être fier de » en espagnol ?",
          "answers": [
            "estar orgulloso de",
            "estar orgullosa de"
          ],
          "explanation": "✅ **estar orgulloso de**, avec estar."
        },
        {
          "id": "b4f83d80-a844-47de-a3f9-fb6e341f902e",
          "type": "question",
          "prompt": "Comment dit-on « s'avouer vaincu » en espagnol ?",
          "answers": [
            "darse por vencido",
            "darse por vencida"
          ],
          "explanation": "✅ **darse por vencido** → que se **dé** por vencido."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Jefe final: ¡traduce!",
      "subtitle": "Translate into Spanish",
      "subtitleFr": "Le défi final : traduis en espagnol",
      "icon": "🏆",
      "color": "#CA8A04",
      "lesson": {
        "title": "[[¡Traduce!|Traduis !]]",
        "points": [
          "Avec ce que tu as appris, traduis correctement les phrases ci-dessous en espagnol. Une seule chance par phrase, et les **accents** comptent !",
          "Le subjonctif :\n- -AR → **e** : cante\n- -ER / -IR → **a** : coma, viva\n- irréguliers : tenga, haga, diga, salga, ponga, venga, conozca, vea, sea, vaya, sepa, esté, dé"
        ]
      },
      "exercises": [
        {
          "id": "8a8ac548-9947-415b-9dae-a43dd534cb9c",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu viennes. »",
          "answers": [
            "Quiero que vengas.",
            "Yo quiero que vengas."
          ],
          "explanation": "✅ querer que + **vengas** (monde 5)."
        },
        {
          "id": "a40d99df-281c-4c70-9936-60d2f8515454",
          "type": "question",
          "prompt": "Traduis : « Il veut que tu fasses un effort. »",
          "answers": [
            "Quiere que hagas un esfuerzo."
          ],
          "explanation": "✅ hacer → **hagas** (monde 1)."
        },
        {
          "id": "549162f5-d0d9-494c-b62f-995a282f7450",
          "type": "question",
          "prompt": "Traduis : « Le sport permet que nous connaissions nos talents. »",
          "answers": [
            "El deporte permite que conozcamos nuestros talentos."
          ],
          "explanation": "✅ conocer → **conozcamos** (monde 5)."
        },
        {
          "id": "a785357e-9f9f-4d3f-8a81-cf01801ce81f",
          "type": "question",
          "prompt": "Traduis : « Il est important que les gens se respectent. »",
          "answers": [
            "Es importante que la gente se respete."
          ],
          "explanation": "✅ **la gente** est au singulier : **respete** (monde 1)."
        },
        {
          "id": "9025ce09-81dd-45e1-aad7-c606380af745",
          "type": "question",
          "prompt": "Traduis : « Il se peut que ce ne soit pas vrai. »",
          "answers": [
            "Puede que no sea verdad.",
            "Es posible que no sea verdad."
          ],
          "explanation": "✅ puede que + **sea** (monde 6)."
        },
        {
          "id": "5728e76c-de3a-48b6-a10e-b77ae76954a5",
          "type": "question",
          "prompt": "Traduis : « Pratiquer un sport fait que nous pouvons apprendre ensemble. »",
          "answers": [
            "Practicar un deporte hace que podamos aprender juntos."
          ],
          "explanation": "✅ poder → **podamos** (monde 4)."
        },
        {
          "id": "bba08cf1-165b-43bd-8c38-e26bc72ba22d",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu chantes. »",
          "answers": [
            "Quiero que cantes.",
            "Yo quiero que cantes."
          ],
          "explanation": "✅ cantar → **cantes** (monde 2)."
        },
        {
          "id": "a18d982d-d3e8-4d83-b1a5-5847d29087dc",
          "type": "question",
          "prompt": "Traduis : « Il veut que nous mangions. »",
          "answers": [
            "Quiere que comamos."
          ],
          "explanation": "✅ comer → **comamos** (monde 3)."
        },
        {
          "id": "90c32f31-9d51-4231-b728-d304887d5e28",
          "type": "question",
          "prompt": "Traduis : « Il est important que vous viviez ensemble. »",
          "answers": [
            "Es importante que viváis juntos.",
            "Es importante que viváis juntas."
          ],
          "explanation": "✅ vivir → **viváis** (monde 3)."
        },
        {
          "id": "61085936-2b87-4ecf-9d59-a52c001c7bd2",
          "type": "question",
          "prompt": "Traduis : « Il n'aime pas que sa mère le punisse. »",
          "answers": [
            "No le gusta que su madre le castigue.",
            "No le gusta que su madre lo castigue."
          ],
          "explanation": "✅ castigar → **castigue** (monde 2)."
        },
        {
          "id": "df004e7b-b557-4f00-9126-ef4fa70cf3b1",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu aies le temps. »",
          "answers": [
            "Quiero que tengas tiempo.",
            "Quiero que tengas el tiempo."
          ],
          "explanation": "✅ tener → **tengas** (monde 5)."
        },
        {
          "id": "4273d840-20f6-427c-8b9b-767dd5717347",
          "type": "question",
          "prompt": "Traduis : « Il est important que nous disions la vérité. »",
          "answers": [
            "Es importante que digamos la verdad."
          ],
          "explanation": "✅ decir → **digamos** (monde 5)."
        },
        {
          "id": "1927fba2-ef48-4793-8eb2-07c62b03c935",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu sortes. »",
          "answers": [
            "Quiero que salgas.",
            "Yo quiero que salgas."
          ],
          "explanation": "✅ salir → **salgas** (monde 5)."
        },
        {
          "id": "ec2335db-c9aa-435f-bee5-6f603416c28c",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu mettes le livre sur la table. »",
          "answers": [
            "Quiero que pongas el libro en la mesa."
          ],
          "explanation": "✅ poner → **pongas** (monde 5)."
        },
        {
          "id": "77324f76-4164-4eab-8d38-a1edb59d9a35",
          "type": "question",
          "prompt": "Traduis : « Il se peut que nous voyions le match. »",
          "answers": [
            "Puede que veamos el partido.",
            "Es posible que veamos el partido."
          ],
          "explanation": "✅ ver → **veamos** (monde 5)."
        },
        {
          "id": "736d0210-0045-4870-88fc-01daa0d6eca2",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu sois solidaire. »",
          "answers": [
            "Quiero que seas solidario.",
            "Quiero que seas solidaria."
          ],
          "explanation": "✅ ser → **seas** (monde 6)."
        },
        {
          "id": "23895660-b9df-49dd-a581-b75d2dc8e673",
          "type": "question",
          "prompt": "Traduis : « Il est important que nous allions ensemble. »",
          "answers": [
            "Es importante que vayamos juntos.",
            "Es importante que vayamos juntas."
          ],
          "explanation": "✅ ir → **vayamos** (monde 6)."
        },
        {
          "id": "9bdd1899-d9a3-4854-ae9a-c629760bf52a",
          "type": "question",
          "prompt": "Traduis : « Le sport fait que nous savons gagner et perdre. »",
          "answers": [
            "El deporte hace que sepamos ganar y perder."
          ],
          "explanation": "✅ saber → **sepamos** (monde 6)."
        },
        {
          "id": "9931f7f9-f515-4b4a-b5eb-d7d0db9f44bb",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu puisses venir. »",
          "answers": [
            "Quiero que puedas venir."
          ],
          "explanation": "✅ poder → **puedas** (monde 4)."
        },
        {
          "id": "ed44bd30-97ee-4a0c-a340-4829e9d941c9",
          "type": "question",
          "prompt": "Traduis : « Il est important que tu veuilles apprendre. »",
          "answers": [
            "Es importante que quieras aprender."
          ],
          "explanation": "✅ querer → **quieras** (monde 4)."
        },
        {
          "id": "93a28722-f4e3-4b85-b7b5-41f25248dd7e",
          "type": "question",
          "prompt": "Traduis : « Le sport permet que nous nous aidions. »",
          "answers": [
            "El deporte permite que nos ayudemos."
          ],
          "explanation": "✅ ayudar → **ayudemos** (monde 2)."
        },
        {
          "id": "3c1a9552-fa98-41aa-a225-32ff05dcb687",
          "type": "question",
          "prompt": "Traduis : « Il est important que nous luttions contre les discriminations. »",
          "answers": [
            "Es importante que luchemos contra las discriminaciones."
          ],
          "explanation": "✅ luchar → **luchemos** (monde 2)."
        },
        {
          "id": "479fb213-65e9-43f3-940e-b4f9c9dbdc2d",
          "type": "question",
          "prompt": "Traduis : « Il se peut qu'il vienne demain. »",
          "answers": [
            "Puede que venga mañana.",
            "Es posible que venga mañana."
          ],
          "explanation": "✅ venir → **venga** (monde 6)."
        },
        {
          "id": "06d7fe84-6603-4e44-8505-51940ac979de",
          "type": "question",
          "prompt": "Traduis : « Je veux que tu dépasses tes difficultés. »",
          "answers": [
            "Quiero que superes tus dificultades."
          ],
          "explanation": "✅ superar → **superes** (monde 2)."
        },
        {
          "id": "9223b946-5b6c-4b5b-b173-b483ee83d63f",
          "type": "question",
          "prompt": "Traduis : « Il veut que nous partagions. »",
          "answers": [
            "Quiere que compartamos."
          ],
          "explanation": "✅ compartir → **compartamos** (monde 3)."
        },
        {
          "id": "7a2ab38e-028e-4f6d-99ce-d690699fad92",
          "type": "question",
          "prompt": "Traduis : « Il est important que tu respectes les autres. »",
          "answers": [
            "Es importante que respetes a los demás."
          ],
          "explanation": "✅ respetar → **respetes** ; a los demás (monde 2)."
        },
        {
          "id": "e79d0170-f82d-4e3d-ae60-cf2ff8800476",
          "type": "question",
          "prompt": "Traduis : « Il veut que nous fassions des efforts. »",
          "answers": [
            "Quiere que hagamos esfuerzos."
          ],
          "explanation": "✅ hacer → **hagamos** (monde 5)."
        },
        {
          "id": "ed9f7a7c-b04f-4711-8917-df5f383a55ff",
          "type": "question",
          "prompt": "Traduis : « Il est important que tu apprennes de tes erreurs. »",
          "answers": [
            "Es importante que aprendas de tus errores."
          ],
          "explanation": "✅ aprender → **aprendas** (monde 3)."
        },
        {
          "id": "d21bfde1-34d4-4f12-83a0-e3a427f0832a",
          "type": "question",
          "prompt": "Traduis : « J'espère que tu viendras. »",
          "answers": [
            "Espero que vengas."
          ],
          "explanation": "✅ esperar que + **vengas** (monde 1)."
        },
        {
          "id": "c7639d3f-9b0f-441b-a785-61131c399ba5",
          "type": "question",
          "prompt": "Traduis : « Le plus important, c'est que tu essaies. »",
          "answers": [
            "Lo más importante es que lo intentes."
          ],
          "explanation": "✅ que **lo intentes** (monde 1)."
        },
        {
          "id": "201fa9ba-d117-4c18-8155-e1b76fe36e3e",
          "type": "question",
          "prompt": "Traduis : « Ça lui est égal qu'il perde. »",
          "answers": [
            "No le importa que pierda.",
            "A él no le importa que pierda.",
            "A ella no le importa que pierda."
          ],
          "explanation": "✅ perder → **pierda** (monde 4)."
        },
        {
          "id": "26cb3dfb-7728-4876-8acf-1b5608077f9d",
          "type": "question",
          "prompt": "Traduis : « Il veut que sa fille soit fière de lui. »",
          "answers": [
            "Quiere que su hija esté orgullosa de él."
          ],
          "explanation": "✅ estar → **esté** (monde 6)."
        },
        {
          "id": "734ebc11-8dcd-4a90-81b0-25a55b542043",
          "type": "question",
          "prompt": "Traduis : « Sa fille ne veut pas que son père s'avoue vaincu. »",
          "answers": [
            "Su hija no quiere que su padre se dé por vencido."
          ],
          "explanation": "✅ dar → se **dé** (monde 6)."
        }
      ],
      "draw": 12
    }
  ]
});
