/* Pack « Conjuguer aimer à tous les temps » — français 4e (path: 4e/francais/conjugaison-aimer).
   Format : voir packs/README.md.
   Source : « Tableau de conjugaison : le verbe aimer » (fiche de 4e : indicatif, subjonctif, conditionnel,
   impératif, infinitif, participe). Quelques verbes réguliers en -er (chanter, parler, jouer) vérifient que la
   règle est comprise. */
window.registerPack({
  "path": "4e/francais/conjugaison-aimer",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Conjuguer aimer à tous les temps",
    "description": "Le verbe aimer à tous les modes et tous les temps (passé simple, temps composés, conditionnel, subjonctif…), et les autres verbes en -er.",
    "icon": "❤️",
    "color": "#BE123C"
  },
  "worlds": [
    {
      "id": "modes-temps",
      "title": "Modes et temps",
      "subtitle": "Temps simples, temps composés",
      "icon": "🗂️",
      "color": "#0369A1",
      "lesson": {
        "title": "Le tableau du verbe aimer",
        "points": [
          "Six **modes** :\n- indicatif\n- subjonctif\n- conditionnel\n- impératif\n- infinitif\n- participe",
          "Un **temps simple** s'écrit en un mot : j'aime, j'aimais. Un **temps composé** s'écrit avec l'auxiliaire **avoir** et le participe passé **aimé** : j'ai aimé.",
          "Chaque temps simple a son temps composé :\n- présent → passé composé\n- imparfait → plus-que-parfait\n- passé simple → passé antérieur\n- futur simple → futur antérieur"
        ],
        "examples": [
          "L'auxiliaire du temps composé est conjugué au temps simple correspondant : j'**avais** (imparfait) aimé → plus-que-parfait."
        ]
      },
      "exercises": [
        {
          "id": "575ac0d1-1840-463f-abba-23d8fdac8f1b",
          "type": "match",
          "prompt": "Relie chaque temps simple à son temps composé.",
          "pairs": [
            {
              "left": "présent",
              "right": "passé composé"
            },
            {
              "left": "imparfait",
              "right": "plus-que-parfait"
            },
            {
              "left": "passé simple",
              "right": "passé antérieur"
            },
            {
              "left": "futur simple",
              "right": "futur antérieur"
            }
          ],
          "explanation": "Le temps composé met l'auxiliaire **avoir** au temps simple correspondant."
        },
        {
          "id": "62bcede6-7a20-49ab-b457-2ecea2314da1",
          "type": "sort",
          "prompt": "Range chaque forme : temps simple ou temps composé ?",
          "categories": [
            {
              "id": "simple",
              "label": "1️⃣ Temps simple"
            },
            {
              "id": "compose",
              "label": "2️⃣ Temps composé"
            }
          ],
          "items": [
            {
              "text": "j'aimais",
              "cat": "simple"
            },
            {
              "text": "ils aimèrent",
              "cat": "simple"
            },
            {
              "text": "nous aimerons",
              "cat": "simple"
            },
            {
              "text": "j'ai aimé",
              "cat": "compose"
            },
            {
              "text": "j'avais aimé",
              "cat": "compose"
            },
            {
              "text": "j'eus aimé",
              "cat": "compose"
            },
            {
              "text": "j'aurai aimé",
              "cat": "compose"
            }
          ],
          "explanation": "Un temps composé a deux mots : l'auxiliaire **avoir** et **aimé**."
        },
        {
          "id": "455ae81d-3dc0-43b2-b62c-ac570ced0ab5",
          "type": "mcq",
          "prompt": "Quel auxiliaire utilise aimer aux temps composés ?",
          "options": [
            "aller",
            "être",
            "avoir"
          ],
          "answer": 2,
          "explanation": "Aimer se conjugue avec **avoir** : j'**ai** aimé, j'**avais** aimé."
        },
        {
          "id": "c466b7ea-0a48-4317-8c47-5cf9b908cb90",
          "type": "match",
          "prompt": "Relie chaque forme à son mode.",
          "pairs": [
            {
              "left": "aimer",
              "right": "infinitif"
            },
            {
              "left": "aimons",
              "right": "impératif"
            },
            {
              "left": "que j'aime",
              "right": "subjonctif"
            },
            {
              "left": "j'aimerais",
              "right": "conditionnel"
            },
            {
              "left": "aimant",
              "right": "participe"
            }
          ],
          "explanation": "Les modes :\n- **aimer** : infinitif\n- **aimons** (sans sujet) : impératif\n- **que** j'aime : subjonctif\n- j'aimer**ais** : conditionnel\n- aim**ant** : participe"
        },
        {
          "id": "363f209d-1ec2-4b42-a387-cb05f0af4c5e",
          "type": "mcq",
          "prompt": "« j'aurais aimé » : à quel temps et quel mode ?",
          "options": [
            "conditionnel présent",
            "plus-que-parfait",
            "conditionnel passé",
            "futur antérieur"
          ],
          "answer": 2,
          "explanation": "**aurais** est l'auxiliaire au conditionnel présent : c'est le **conditionnel passé**."
        },
        {
          "id": "4f77753b-1688-4ed5-9503-bdd4b45e6b4e",
          "type": "mcq",
          "prompt": "« que nous ayons aimé » : à quel temps et quel mode ?",
          "options": [
            "subjonctif présent",
            "conditionnel passé",
            "subjonctif passé",
            "passé composé"
          ],
          "answer": 2,
          "explanation": "**que** + auxiliaire au subjonctif présent (ayons) : **subjonctif passé**."
        },
        {
          "id": "ec194a4e-bab4-4ace-85af-08d0afe113ec",
          "type": "mcq",
          "prompt": "Combien de temps compte le mode indicatif dans le tableau ?",
          "options": [
            "8",
            "6",
            "4",
            "2"
          ],
          "answer": 0,
          "explanation": "L'indicatif a **8 temps** : 4 simples (présent, imparfait, passé simple, futur) et 4 composés."
        },
        {
          "id": "de3989c1-068c-48ba-abf8-f1f0ff43761d",
          "type": "mcq",
          "prompt": "Quel est le participe passé d'aimer ?",
          "options": [
            "aimant",
            "aimé",
            "aimait",
            "aimer"
          ],
          "answer": 1,
          "explanation": "Participe passé : **aimé** (aimée au féminin). Participe présent : aimant."
        }
      ]
    },
    {
      "id": "present-imparfait-futur",
      "title": "Présent, imparfait, futur",
      "subtitle": "Les temps simples de tous les jours",
      "icon": "⏱️",
      "color": "#0F766E",
      "lesson": {
        "title": "Trois temps simples",
        "points": [
          "**Présent** :\n- j'aim**e**, tu aim**es**, il aim**e**\n- nous aim**ons**, vous aim**ez**, ils aim**ent**",
          "**Imparfait** :\n- j'aim**ais**, tu aim**ais**, il aim**ait**\n- nous aim**ions**, vous aim**iez**, ils aim**aient**",
          "**Futur simple** = l'infinitif + une terminaison :\n- j'aimer**ai**, tu aimer**as**, il aimer**a**\n- nous aimer**ons**, vous aimer**ez**, ils aimer**ont**"
        ],
        "examples": [
          "Même règle pour tous les verbes en -er :\n- je chante\n- je chantais\n- je chanterai"
        ]
      },
      "exercises": [
        {
          "id": "d602a662-eab9-4d42-a2a2-964f7408868b",
          "type": "fill",
          "prompt": "Conjugue aimer au présent.",
          "sentence": "Nous ___ la musique.",
          "answers": [
            "aimons"
          ],
          "explanation": "Présent, avec nous : **-ons**."
        },
        {
          "id": "1ef348ed-2cc7-42ad-861a-33c9c5488749",
          "type": "fill",
          "prompt": "Conjugue aimer à l'imparfait.",
          "sentence": "Autrefois, ils ___ jouer dehors.",
          "answers": [
            "aimaient"
          ],
          "explanation": "Imparfait, avec ils : **-aient**."
        },
        {
          "id": "4ac759be-43ed-4567-ba74-181dd9ec239f",
          "type": "fill",
          "prompt": "Conjugue aimer au futur simple.",
          "sentence": "Vous ___ ce livre.",
          "answers": [
            "aimerez"
          ],
          "explanation": "Futur : infinitif **aimer** + **-ez** → aimerez."
        },
        {
          "id": "aa6053d3-e516-4222-9e84-581b88d21f6b",
          "type": "sort",
          "prompt": "Range chaque forme selon son temps.",
          "categories": [
            {
              "id": "pres",
              "label": "Présent"
            },
            {
              "id": "imp",
              "label": "Imparfait"
            },
            {
              "id": "fut",
              "label": "Futur simple"
            }
          ],
          "items": [
            {
              "text": "tu aimes",
              "cat": "pres"
            },
            {
              "text": "ils aiment",
              "cat": "pres"
            },
            {
              "text": "tu aimais",
              "cat": "imp"
            },
            {
              "text": "ils aimaient",
              "cat": "imp"
            },
            {
              "text": "tu aimeras",
              "cat": "fut"
            },
            {
              "text": "ils aimeront",
              "cat": "fut"
            }
          ],
          "explanation": "Les terminaisons :\n- présent : -es, -ent\n- imparfait : -ais, -aient\n- futur : -eras, -eront"
        },
        {
          "id": "3a32d9cc-7f3a-4db8-87a5-970f2cd4a218",
          "type": "mcq",
          "prompt": "« j'aimerai » : à quel temps ?",
          "options": [
            "présent",
            "imparfait",
            "futur simple",
            "passé simple"
          ],
          "answer": 2,
          "explanation": "**aimer** + **-ai** : futur simple."
        },
        {
          "id": "0497fd06-e675-4970-ac1e-dbdf697cd348",
          "type": "fill",
          "prompt": "Conjugue chanter à l'imparfait.",
          "sentence": "Nous ___ dans la chorale.",
          "answers": [
            "chantions"
          ],
          "explanation": "Comme nous aim**ions** : nous chant**ions**."
        },
        {
          "id": "76f8ddde-2456-4c72-9794-d18c132550b4",
          "type": "fill",
          "prompt": "Conjugue parler au futur simple.",
          "sentence": "Tu ___ devant la classe.",
          "answers": [
            "parleras"
          ],
          "explanation": "Comme tu aimer**as** : tu parler**as**."
        },
        {
          "id": "52da5043-e20c-4a60-a158-06eb0bce6e70",
          "type": "fill",
          "prompt": "Conjugue jouer au présent.",
          "sentence": "Vous ___ au basket.",
          "answers": [
            "jouez"
          ],
          "explanation": "Comme vous aim**ez** : vous jou**ez**."
        },
        {
          "id": "2b2de41c-d9e0-4453-937e-71b640688b82",
          "type": "spot",
          "prompt": "Touche le verbe mal conjugué.",
          "tokens": [
            "Mes",
            "grands-parents",
            "aimait",
            "danser",
            "."
          ],
          "wrongIndex": 2,
          "correction": "aimaient",
          "explanation": "Le sujet est au pluriel : ils **aimaient**, avec **-aient**."
        }
      ]
    },
    {
      "id": "passe-simple",
      "title": "Le passé simple",
      "subtitle": "j'aimai, nous aimâmes",
      "icon": "📜",
      "color": "#7C3AED",
      "lesson": {
        "title": "Le passé simple des verbes en -er",
        "points": [
          "Terminaisons : **-ai, -as, -a, -âmes, -âtes, -èrent**\n- j'aim**ai**, tu aim**as**, il aim**a**\n- nous aim**âmes**, vous aim**âtes**, ils aim**èrent**",
          "Accent circonflexe à **nous** et **vous** ; accent grave à **ils** (aimèrent).",
          "⚠️ **j'aimai** (passé simple, sans s) n'est pas **j'aimais** (imparfait)."
        ],
        "examples": [
          "Il chanta toute la nuit. Ils parlèrent longtemps."
        ]
      },
      "exercises": [
        {
          "id": "4935031d-67d9-40eb-aae2-4ec9c45b8178",
          "type": "fill",
          "prompt": "Conjugue aimer au passé simple.",
          "sentence": "Nous ___ ce voyage.",
          "answers": [
            "aimâmes"
          ],
          "explanation": "Passé simple avec nous : **-âmes**, avec un accent circonflexe."
        },
        {
          "id": "71564574-f792-42fe-a363-5bfb89d190c1",
          "type": "fill",
          "prompt": "Conjugue aimer au passé simple.",
          "sentence": "Vous ___ ce spectacle.",
          "answers": [
            "aimâtes"
          ],
          "explanation": "Passé simple avec vous : **-âtes**, avec un accent circonflexe."
        },
        {
          "id": "9484f0d5-3cc6-489c-b93d-b9851112ea45",
          "type": "fill",
          "prompt": "Conjugue aimer au passé simple.",
          "sentence": "Ils ___ ce pays.",
          "answers": [
            "aimèrent"
          ],
          "explanation": "Passé simple avec ils : **-èrent**, avec un accent grave."
        },
        {
          "id": "850ec3dc-297b-48b3-a2fd-b6395553d151",
          "type": "mcq",
          "prompt": "Quelle forme est au passé simple ?",
          "options": [
            "j'aimerais",
            "j'aimerai",
            "j'aimai",
            "j'aimais"
          ],
          "answer": 2,
          "explanation": "**j'aimai** : passé simple, sans s. j'aimais = imparfait ; j'aimerai = futur ; j'aimerais = conditionnel."
        },
        {
          "id": "5717f99f-2710-45c8-8f2e-38c1ef724d41",
          "type": "mcq",
          "prompt": "« il aima » : à quel temps ?",
          "options": [
            "futur simple",
            "imparfait",
            "passé simple",
            "présent"
          ],
          "answer": 2,
          "explanation": "**-a** avec il : passé simple."
        },
        {
          "id": "307aa48c-bd7e-4274-83e6-fc8bc8471e8e",
          "type": "fill",
          "prompt": "Conjugue chanter au passé simple.",
          "sentence": "Les oiseaux ___ au lever du soleil.",
          "answers": [
            "chantèrent"
          ],
          "explanation": "Comme ils aim**èrent** : ils chant**èrent**."
        },
        {
          "id": "31848bde-040a-4b29-9246-1bd3ee20a867",
          "type": "fill",
          "prompt": "Conjugue parler au passé simple.",
          "sentence": "Le roi ___ à son peuple.",
          "answers": [
            "parla"
          ],
          "explanation": "Comme il aim**a** : il parl**a**."
        },
        {
          "id": "89fd301e-5c06-4c9c-b13c-2115a90d6c8c",
          "type": "spot",
          "prompt": "Touche le verbe mal conjugué.",
          "tokens": [
            "Nous",
            "aimames",
            "ce",
            "film",
            "."
          ],
          "wrongIndex": 1,
          "correction": "aimâmes",
          "explanation": "Passé simple avec nous : **aimâmes**, avec un accent circonflexe."
        },
        {
          "id": "49763445-91ff-46fb-a98d-94331a927ff4",
          "type": "match",
          "prompt": "Relie chaque pronom à sa forme au passé simple.",
          "pairs": [
            {
              "left": "je",
              "right": "aimai"
            },
            {
              "left": "tu",
              "right": "aimas"
            },
            {
              "left": "nous",
              "right": "aimâmes"
            },
            {
              "left": "ils",
              "right": "aimèrent"
            }
          ],
          "explanation": "Passé simple :\n- j'aim**ai**, tu aim**as**, il aim**a**\n- nous aim**âmes**, vous aim**âtes**, ils aim**èrent**"
        }
      ]
    },
    {
      "id": "composes-indicatif",
      "title": "Les temps composés",
      "subtitle": "Passé composé, plus-que-parfait, passé antérieur, futur antérieur",
      "icon": "🔗",
      "color": "#B45309",
      "lesson": {
        "title": "Avoir + aimé",
        "points": [
          "Le temps composé = **avoir** conjugué + **aimé**. Le temps d'**avoir** donne le nom du temps.",
          "- **passé composé** : avoir au présent → j'**ai** aimé, nous **avons** aimé\n- **plus-que-parfait** : avoir à l'imparfait → j'**avais** aimé\n- **passé antérieur** : avoir au passé simple → j'**eus** aimé, nous **eûmes** aimé\n- **futur antérieur** : avoir au futur → j'**aurai** aimé",
          "Avoir au passé simple : j'eus, tu eus, il **eut**, nous **eûmes**, vous **eûtes**, ils eurent."
        ],
        "examples": [
          "Quand il **eut aimé** ce livre, il le prêta. Demain, vous **aurez aimé** ce film."
        ]
      },
      "exercises": [
        {
          "id": "4061c5fb-3dab-49d3-9b76-797c4b4844cb",
          "type": "fill",
          "prompt": "Complète au passé composé.",
          "sentence": "Nous ___ aimé cette pièce de théâtre.",
          "answers": [
            "avons"
          ],
          "explanation": "Passé composé : avoir au présent → nous **avons** aimé."
        },
        {
          "id": "2003d309-e6e8-43e3-85c9-c05879e258c3",
          "type": "fill",
          "prompt": "Complète au plus-que-parfait.",
          "sentence": "Ils ___ aimé ce quartier.",
          "answers": [
            "avaient"
          ],
          "explanation": "Plus-que-parfait : avoir à l'imparfait → ils **avaient** aimé."
        },
        {
          "id": "3be247ac-a7ac-473f-9c57-bd802b3c6338",
          "type": "fill",
          "prompt": "Complète au passé antérieur.",
          "sentence": "Nous ___ aimé ce moment.",
          "answers": [
            "eûmes"
          ],
          "explanation": "Passé antérieur : avoir au passé simple → nous **eûmes** aimé (accent circonflexe)."
        },
        {
          "id": "750a1026-ea83-455c-bb32-a5527ae4cef6",
          "type": "fill",
          "prompt": "Complète au futur antérieur.",
          "sentence": "Vous ___ aimé ce voyage.",
          "answers": [
            "aurez"
          ],
          "explanation": "Futur antérieur : avoir au futur → vous **aurez** aimé."
        },
        {
          "id": "985976e0-d02f-4237-90a2-4e6705b484b4",
          "type": "mcq",
          "prompt": "« j'eus aimé » : à quel temps ?",
          "options": [
            "futur antérieur",
            "passé antérieur",
            "plus-que-parfait",
            "passé composé"
          ],
          "answer": 1,
          "explanation": "**eus** = avoir au passé simple : **passé antérieur**."
        },
        {
          "id": "4c8e87b7-723a-4aad-95ba-4953ce017b56",
          "type": "sort",
          "prompt": "Range chaque forme selon son temps.",
          "categories": [
            {
              "id": "pc",
              "label": "Passé composé"
            },
            {
              "id": "pqp",
              "label": "Plus-que-parfait"
            },
            {
              "id": "fa",
              "label": "Futur antérieur"
            }
          ],
          "items": [
            {
              "text": "tu as aimé",
              "cat": "pc"
            },
            {
              "text": "ils ont aimé",
              "cat": "pc"
            },
            {
              "text": "tu avais aimé",
              "cat": "pqp"
            },
            {
              "text": "ils avaient aimé",
              "cat": "pqp"
            },
            {
              "text": "tu auras aimé",
              "cat": "fa"
            },
            {
              "text": "ils auront aimé",
              "cat": "fa"
            }
          ],
          "explanation": "Regarde l'auxiliaire :\n- présent (as, ont) → passé composé\n- imparfait (avais, avaient) → plus-que-parfait\n- futur (auras, auront) → futur antérieur"
        },
        {
          "id": "f447943e-40ca-4072-bcff-a6b7b7bab208",
          "type": "fill",
          "prompt": "Conjugue chanter au plus-que-parfait.",
          "sentence": "Tu ___ cette chanson.",
          "answers": [
            "avais chanté"
          ],
          "explanation": "Plus-que-parfait : tu **avais** + **chanté**."
        },
        {
          "id": "839ea019-3b20-4f97-aaf2-5c4b8e5edd2b",
          "type": "spot",
          "prompt": "Touche le verbe mal conjugué.",
          "tokens": [
            "Quand",
            "il",
            "eu",
            "aimé",
            "ce",
            "livre",
            ",",
            "il",
            "le",
            "prêta",
            "."
          ],
          "wrongIndex": 2,
          "correction": "eut",
          "explanation": "Avoir au passé simple avec il : **eut**, avec un t."
        },
        {
          "id": "c1a001ae-9182-4ee0-916b-579d49e8c7f3",
          "type": "fill",
          "prompt": "Conjugue jouer au passé composé.",
          "sentence": "Ils ___ toute la journée.",
          "answers": [
            "ont joué"
          ],
          "explanation": "Passé composé : ils **ont** + **joué**."
        }
      ]
    },
    {
      "id": "conditionnel",
      "title": "Le conditionnel",
      "subtitle": "j'aimerais, j'aurais aimé",
      "icon": "💭",
      "color": "#BE123C",
      "lesson": {
        "title": "Le conditionnel",
        "points": [
          "**Conditionnel présent** = radical du futur (**aimer-**) + terminaisons de l'imparfait :\n- j'aimer**ais**, tu aimer**ais**, il aimer**ait**\n- nous aimer**ions**, vous aimer**iez**, ils aimer**aient**",
          "**Conditionnel passé** = avoir au conditionnel présent + aimé : j'**aurais** aimé.",
          "⚠️ **j'aimerai** (futur) n'est pas **j'aimerais** (conditionnel). Astuce : remplace par « nous » → nous aimerons (futur), nous aimerions (conditionnel)."
        ],
        "examples": [
          "Si j'avais le temps, j'**aimerais** lire. J'**aurais aimé** venir."
        ]
      },
      "exercises": [
        {
          "id": "c8953f3d-5b35-4dec-8d7e-424920ce1aa0",
          "type": "fill",
          "prompt": "Conjugue aimer au conditionnel présent.",
          "sentence": "Nous ___ visiter Rome.",
          "answers": [
            "aimerions"
          ],
          "explanation": "Conditionnel présent avec nous : aimer + **-ions**."
        },
        {
          "id": "adc350a4-0223-4340-9cfa-3fa9b943eb30",
          "type": "fill",
          "prompt": "Conjugue aimer au conditionnel présent.",
          "sentence": "Ils ___ partir plus tôt.",
          "answers": [
            "aimeraient"
          ],
          "explanation": "Conditionnel présent avec ils : aimer + **-aient**."
        },
        {
          "id": "b738b537-b2f0-48da-86a5-47652f773b7a",
          "type": "fill",
          "prompt": "Complète au conditionnel passé.",
          "sentence": "Vous ___ aimé ce concert.",
          "answers": [
            "auriez"
          ],
          "explanation": "Conditionnel passé : avoir au conditionnel présent → vous **auriez** aimé."
        },
        {
          "id": "7242d440-77e0-43d5-8e2b-960a88741afe",
          "type": "mcq",
          "prompt": "« j'aimerais » : à quel temps ?",
          "options": [
            "conditionnel présent",
            "imparfait",
            "passé simple",
            "futur simple"
          ],
          "answer": 0,
          "explanation": "**aimer** + **-ais** : conditionnel présent."
        },
        {
          "id": "a87c8a20-813f-41d7-91bd-122a8c821f49",
          "type": "mcq",
          "prompt": "Complète : « Si j'avais le temps, j'___ lire davantage. »",
          "options": [
            "aimerais",
            "aimais",
            "aimerai"
          ],
          "answer": 0,
          "explanation": "Avec « si j'avais », on utilise le **conditionnel** : j'aimerais. (Avec nous : nous aimerions.)"
        },
        {
          "id": "5637cc8f-0cff-4b28-9547-a4f61a2cc92c",
          "type": "fill",
          "prompt": "Conjugue jouer au conditionnel présent.",
          "sentence": "Tu ___ avec nous ?",
          "answers": [
            "jouerais"
          ],
          "explanation": "Comme tu aimer**ais** : tu jouer**ais**."
        },
        {
          "id": "d9e03aa1-e672-40de-a903-e354cc86026e",
          "type": "spot",
          "prompt": "Touche le verbe mal conjugué.",
          "tokens": [
            "Si",
            "j'avais",
            "le",
            "temps",
            ",",
            "j'aimerai",
            "venir",
            "."
          ],
          "wrongIndex": 5,
          "correction": "j'aimerais",
          "explanation": "Après « si j'avais », il faut le conditionnel : **j'aimerais**, avec un s."
        },
        {
          "id": "5f2a64e8-4831-4d87-8627-678054afdc1a",
          "type": "sort",
          "prompt": "Range chaque forme : futur ou conditionnel ?",
          "categories": [
            {
              "id": "fut",
              "label": "Futur simple"
            },
            {
              "id": "cond",
              "label": "Conditionnel présent"
            }
          ],
          "items": [
            {
              "text": "j'aimerai",
              "cat": "fut"
            },
            {
              "text": "nous aimerons",
              "cat": "fut"
            },
            {
              "text": "ils aimeront",
              "cat": "fut"
            },
            {
              "text": "j'aimerais",
              "cat": "cond"
            },
            {
              "text": "nous aimerions",
              "cat": "cond"
            },
            {
              "text": "ils aimeraient",
              "cat": "cond"
            }
          ],
          "explanation": "Le futur finit en -ai, -ons, -ont ; le conditionnel en -ais, -ions, -aient (comme l'imparfait)."
        }
      ]
    },
    {
      "id": "subjonctif-imperatif",
      "title": "Subjonctif, impératif, infinitif, participe",
      "subtitle": "que j'aime, aime, aimant",
      "icon": "🎯",
      "color": "#16A34A",
      "lesson": {
        "title": "Les autres modes",
        "points": [
          "**Subjonctif présent** (après « que ») :\n- que j'aim**e**, que tu aim**es**, qu'il aim**e**\n- que nous aim**ions**, que vous aim**iez**, qu'ils aim**ent**\n**Subjonctif passé** : que j'**aie** aimé.",
          "**Impératif présent**, sans sujet :\n- **aime** (pas de s)\n- **aimons**\n- **aimez**",
          "**Infinitif** :\n- présent : aimer\n- passé : avoir aimé\n**Participe** :\n- présent : aimant\n- passé : aimé, aimée",
          "⚠️ **nous aimions** peut être l'imparfait ou le subjonctif présent (que nous aimions)."
        ],
        "examples": [
          "Il faut que vous **aimiez** ce métier. **Aime** ton prochain."
        ]
      },
      "exercises": [
        {
          "id": "f71827c0-95ff-4e17-ad55-04ee2f3586fe",
          "type": "fill",
          "prompt": "Conjugue aimer au subjonctif présent.",
          "sentence": "Il faut que nous ___ notre travail.",
          "answers": [
            "aimions"
          ],
          "explanation": "Subjonctif présent avec nous : que nous aim**ions**."
        },
        {
          "id": "9bcab4fa-bbb1-405f-8328-f2b5798ad0bd",
          "type": "fill",
          "prompt": "Complète au subjonctif passé.",
          "sentence": "Je suis content que tu ___ aimé ce cadeau.",
          "answers": [
            "aies"
          ],
          "explanation": "Subjonctif passé : avoir au subjonctif présent → que tu **aies** aimé."
        },
        {
          "id": "74325bec-6b3e-4cd3-89ab-836ce0b51b3c",
          "type": "fill",
          "prompt": "Conjugue aimer au subjonctif présent.",
          "sentence": "Je voudrais qu'ils ___ ce film.",
          "answers": [
            "aiment"
          ],
          "explanation": "Subjonctif présent avec ils : qu'ils aim**ent**."
        },
        {
          "id": "624b7bca-dda4-47f1-a6db-77b56999dfc4",
          "type": "mcq",
          "prompt": "Complète à l'impératif : « ___ ton prochain. » (tu)",
          "options": [
            "Aimes",
            "Aime",
            "Aimez"
          ],
          "answer": 1,
          "explanation": "À l'impératif, les verbes en -er n'ont pas de **s** avec tu : **Aime**."
        },
        {
          "id": "888a0acf-eb2a-48ab-8a80-f3a63964c397",
          "type": "fill",
          "prompt": "Écris le participe présent d'aimer.",
          "sentence": "Il est rentré en ___ sa nouvelle ville.",
          "answers": [
            "aimant"
          ],
          "explanation": "Participe présent : **aimant** (-ant)."
        },
        {
          "id": "c94c4bbc-11cb-44e2-9956-e7ee4259e592",
          "type": "mcq",
          "prompt": "« que vous ayez aimé » : à quel temps ?",
          "options": [
            "subjonctif passé",
            "passé composé",
            "conditionnel passé",
            "subjonctif présent"
          ],
          "answer": 0,
          "explanation": "**que** + avoir au subjonctif (ayez) + aimé : **subjonctif passé**."
        },
        {
          "id": "58feb049-45aa-4e83-9188-c654d597c820",
          "type": "fill",
          "prompt": "Conjugue chanter au subjonctif présent.",
          "sentence": "Il faut que tu ___ plus fort.",
          "answers": [
            "chantes"
          ],
          "explanation": "Comme que tu aim**es** : que tu chant**es**."
        },
        {
          "id": "0553a21a-0475-44d2-b412-46dd3d7fa1ac",
          "type": "mcq",
          "prompt": "« nous aimions » : à quel(s) temps peut-on trouver cette forme ?",
          "options": [
            "imparfait de l'indicatif",
            "subjonctif présent",
            "futur simple",
            "passé simple"
          ],
          "answer": [
            0,
            1
          ],
          "explanation": "**nous aimions** : imparfait (nous aimions jouer) ou subjonctif présent (il faut que nous aimions)."
        },
        {
          "id": "950f5a76-5c49-4bcf-a7d8-4e7dda7a58c3",
          "type": "match",
          "prompt": "Relie chaque forme à son mode.",
          "pairs": [
            {
              "left": "avoir aimé",
              "right": "infinitif passé"
            },
            {
              "left": "aimez",
              "right": "impératif présent"
            },
            {
              "left": "aimé, aimée",
              "right": "participe passé"
            },
            {
              "left": "que j'aie aimé",
              "right": "subjonctif passé"
            }
          ],
          "explanation": "Le subjonctif commence par **que** ; l'impératif n'a pas de sujet ; l'infinitif passé = avoir + aimé."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le grand défi",
      "subtitle": "Aimer à tous les temps",
      "icon": "🏆",
      "color": "#1D4ED8",
      "lesson": {
        "title": "Le grand défi",
        "points": [
          "Avec ce que tu as appris, conjugue correctement les verbes ci-dessous.",
          "Pense aux pièges :\n- j'aimai (passé simple) / j'aimais (imparfait)\n- j'aimerai (futur) / j'aimerais (conditionnel)\n- aime (impératif) sans s\n- les accents : aimâmes, aimâtes, aimèrent, eûmes"
        ]
      },
      "exercises": [
        {
          "id": "71539887-aebb-4c23-9971-1ba88b6b131e",
          "type": "question",
          "prompt": "Conjugue aimer au présent : « Nous ___ la musique. »",
          "answers": [
            "aimons"
          ],
          "explanation": "Présent, nous : **-ons** (monde 2)."
        },
        {
          "id": "35f172eb-0807-468e-aaed-0fe4220eb80d",
          "type": "question",
          "prompt": "Conjugue aimer au imparfait : « Autrefois, ils ___ jouer dehors. »",
          "answers": [
            "aimaient"
          ],
          "explanation": "Imparfait, ils : **-aient** (monde 2)."
        },
        {
          "id": "10fb32f0-cf00-47b2-a1ad-7ad97b1a2f0a",
          "type": "question",
          "prompt": "Conjugue aimer au futur simple : « Vous ___ ce livre. »",
          "answers": [
            "aimerez"
          ],
          "explanation": "Futur : aimer + **-ez** (monde 2)."
        },
        {
          "id": "b5483dba-02b1-45ed-9d5a-b9eff9b500fd",
          "type": "question",
          "prompt": "Conjugue aimer au présent : « Tu ___ ce dessin. »",
          "answers": [
            "aimes"
          ],
          "explanation": "Présent, tu : **-es** (monde 2)."
        },
        {
          "id": "9c8ff71d-81d5-4f1d-a664-40518a1e6666",
          "type": "question",
          "prompt": "Conjugue aimer au passé simple : « Nous ___ ce voyage. »",
          "answers": [
            "aimâmes"
          ],
          "explanation": "Passé simple, nous : **-âmes** (monde 3)."
        },
        {
          "id": "a028ad42-205e-4938-bffd-7ab9dea00364",
          "type": "question",
          "prompt": "Conjugue aimer au passé simple : « Vous ___ ce spectacle. »",
          "answers": [
            "aimâtes"
          ],
          "explanation": "Passé simple, vous : **-âtes** (monde 3)."
        },
        {
          "id": "88dfe9dd-4f0e-4967-908d-d11296bec834",
          "type": "question",
          "prompt": "Conjugue aimer au passé simple : « Ils ___ ce pays. »",
          "answers": [
            "aimèrent"
          ],
          "explanation": "Passé simple, ils : **-èrent** (monde 3)."
        },
        {
          "id": "ae539ab5-a21d-4f18-a5de-4281a95c8ab4",
          "type": "question",
          "prompt": "Conjugue aimer au passé simple : « J'___ ce roman. »",
          "answers": [
            "aimai"
          ],
          "explanation": "Passé simple, je : **-ai**, sans s (monde 3)."
        },
        {
          "id": "f1dc52d4-0008-4250-bef1-25faeb64f9d3",
          "type": "question",
          "prompt": "Conjugue aimer au passé composé : « Nous ___ cette pièce. »",
          "answers": [
            "avons aimé"
          ],
          "explanation": "Avoir au présent + aimé (monde 4)."
        },
        {
          "id": "295e04ab-7a3d-490b-a43f-6dc48175387f",
          "type": "question",
          "prompt": "Conjugue aimer au plus-que-parfait : « Ils ___ ce quartier. »",
          "answers": [
            "avaient aimé"
          ],
          "explanation": "Avoir à l'imparfait + aimé (monde 4)."
        },
        {
          "id": "b531db79-dcb3-4d91-bc01-ee99d84778f5",
          "type": "question",
          "prompt": "Conjugue aimer au passé antérieur : « Nous ___ ce moment. »",
          "answers": [
            "eûmes aimé"
          ],
          "explanation": "Avoir au passé simple + aimé (monde 4)."
        },
        {
          "id": "5b9a29f6-a8f4-4309-b72f-1921c1b898e2",
          "type": "question",
          "prompt": "Conjugue aimer au futur antérieur : « Vous ___ ce voyage. »",
          "answers": [
            "aurez aimé"
          ],
          "explanation": "Avoir au futur + aimé (monde 4)."
        },
        {
          "id": "75e06d76-76cc-40af-9680-dedd85a8d2a6",
          "type": "question",
          "prompt": "Conjugue aimer au passé antérieur : « Il ___ ce livre. »",
          "answers": [
            "eut aimé"
          ],
          "explanation": "**eut** avec un t (monde 4)."
        },
        {
          "id": "dc2de64e-be33-439b-8cdc-ebf2c5de87df",
          "type": "question",
          "prompt": "Conjugue aimer au conditionnel présent : « Nous ___ visiter Rome. »",
          "answers": [
            "aimerions"
          ],
          "explanation": "aimer + **-ions** (monde 5)."
        },
        {
          "id": "9e5cf376-8b2f-4c9e-8f4f-b02f4e034804",
          "type": "question",
          "prompt": "Conjugue aimer au conditionnel présent : « Ils ___ partir plus tôt. »",
          "answers": [
            "aimeraient"
          ],
          "explanation": "aimer + **-aient** (monde 5)."
        },
        {
          "id": "20a886d6-ad5b-4528-9c61-189cef5a4599",
          "type": "question",
          "prompt": "Conjugue aimer au conditionnel passé : « Vous ___ ce concert. »",
          "answers": [
            "auriez aimé"
          ],
          "explanation": "Avoir au conditionnel + aimé (monde 5)."
        },
        {
          "id": "b09d3d11-3b83-4dd3-b8b9-beb315a056d2",
          "type": "question",
          "prompt": "Complète : « Si j'avais le temps, j'___ lire davantage. » (aimer)",
          "answers": [
            "aimerais"
          ],
          "explanation": "Après « si j'avais » : conditionnel, **aimerais** (monde 5)."
        },
        {
          "id": "886e89d1-71ea-48bc-8b46-acf46c7c0524",
          "type": "question",
          "prompt": "Conjugue aimer au subjonctif présent : « Il faut que nous ___ notre travail. »",
          "answers": [
            "aimions"
          ],
          "explanation": "que nous **aimions** (monde 6)."
        },
        {
          "id": "d9de39ba-a62c-45f9-a493-59c8de9f527a",
          "type": "question",
          "prompt": "Conjugue aimer au subjonctif présent : « Je voudrais qu'ils ___ ce film. »",
          "answers": [
            "aiment"
          ],
          "explanation": "qu'ils **aiment** (monde 6)."
        },
        {
          "id": "390a06c4-2f1c-4eaf-a4b9-ca5a7049687d",
          "type": "question",
          "prompt": "Conjugue aimer au subjonctif passé : « Je suis content que tu ___ ce cadeau. »",
          "answers": [
            "aies aimé"
          ],
          "explanation": "que tu **aies** aimé (monde 6)."
        },
        {
          "id": "d3c474e2-e031-4425-9844-05bfacaba993",
          "type": "question",
          "prompt": "Conjugue aimer à l'impératif présent (tu) : « ___ ton prochain. »",
          "answers": [
            "Aime"
          ],
          "explanation": "Impératif, tu : **aime**, sans s (monde 6)."
        },
        {
          "id": "f4faca3d-60ad-440c-b1e6-68172c26fe5f",
          "type": "question",
          "prompt": "Écris le participe présent du verbe aimer.",
          "answers": [
            "aimant"
          ],
          "explanation": "Participe présent : **aimant** (monde 6)."
        },
        {
          "id": "d5af5389-554d-4ab3-b576-5017b41b1a9e",
          "type": "question",
          "prompt": "Écris l'infinitif passé du verbe aimer.",
          "answers": [
            "avoir aimé"
          ],
          "explanation": "Infinitif passé : **avoir aimé** (monde 6)."
        },
        {
          "id": "a0b2ea93-bf98-400d-a0d8-0efc56478e06",
          "type": "question",
          "prompt": "« j'eus aimé » : écris le nom de ce temps.",
          "answers": [
            "passé antérieur",
            "le passé antérieur"
          ],
          "explanation": "**eus** = avoir au passé simple : passé antérieur (monde 4)."
        },
        {
          "id": "78b38727-41d7-4433-99c7-31f6c774efbc",
          "type": "question",
          "prompt": "« j'aimerais » : écris le nom de ce temps (temps et mode).",
          "answers": [
            "conditionnel présent",
            "le conditionnel présent"
          ],
          "explanation": "aimer + -ais : conditionnel présent (monde 5)."
        },
        {
          "id": "205085a9-98de-41f8-bc74-cf86b7860e24",
          "type": "question",
          "prompt": "Quel auxiliaire utilise aimer aux temps composés ?",
          "answers": [
            "avoir",
            "l'auxiliaire avoir"
          ],
          "explanation": "j'**ai** aimé, j'**avais** aimé : **avoir** (monde 1)."
        },
        {
          "id": "3cfba3f0-16cc-4549-a629-b8eca1bc8df7",
          "type": "question",
          "prompt": "Conjugue chanter à l'imparfait : « Nous ___ dans la chorale. »",
          "answers": [
            "chantions"
          ],
          "explanation": "Comme nous aimions : **chantions** (monde 2)."
        },
        {
          "id": "6a778243-ab52-43a9-b7ed-7a53b5c4f5bf",
          "type": "question",
          "prompt": "Conjugue chanter au passé simple : « Les oiseaux ___ au lever du soleil. »",
          "answers": [
            "chantèrent"
          ],
          "explanation": "Comme ils aimèrent : **chantèrent** (monde 3)."
        },
        {
          "id": "2e275755-13cc-4017-bca8-412c5fc9ad30",
          "type": "question",
          "prompt": "Conjugue parler au futur simple : « Tu ___ devant la classe. »",
          "answers": [
            "parleras"
          ],
          "explanation": "Comme tu aimeras : **parleras** (monde 2)."
        },
        {
          "id": "2f708885-d9e3-4f47-a8c0-704b2c0ed3bf",
          "type": "question",
          "prompt": "Conjugue jouer au conditionnel présent : « Tu ___ avec nous ? »",
          "answers": [
            "jouerais"
          ],
          "explanation": "Comme tu aimerais : **jouerais** (monde 5)."
        }
      ],
      "draw": 12
    }
  ]
});
