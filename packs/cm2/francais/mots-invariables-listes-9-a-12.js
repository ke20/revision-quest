/* Pack « Mots invariables · listes 9 à 12 » — français CM2 (path: cm2/francais/mots-invariables-listes-9-a-12).
   Format : voir packs/README.md.
   Source : fiche de mots invariables du cahier de CM2, en 12 listes de 12 mots à savoir orthographier
   (listes 9 à 12 ici). Un monde par liste, dans l'ordre de la fiche, puis un boss sur les 48 mots.
   Phrases d'exercice reformulées. Les exercices « Écoute et écris » (champ listen) sont lus par la
   voix de l'appareil. */
window.registerPack({
  "path": "cm2/francais/mots-invariables-listes-9-a-12",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Mots invariables · listes 9 à 12",
    "description": "48 mots qui ne changent jamais (apparemment, évidemment, qu'est-ce que, ci-dessous, néanmoins, de temps en temps…), appris liste par liste.",
    "icon": "🔤",
    "color": "#7C3AED"
  },
  "worlds": [
    {
      "id": "liste-9",
      "title": "Liste 9",
      "subtitle": "De « apparemment » à « tard »",
      "icon": "9️⃣",
      "color": "#0369A1",
      "lesson": {
        "title": "Les 12 mots de la liste 9",
        "points": [
          "Liste 9 :\n- apparemment\n- depuis\n- derrière\n- dessus\n- désormais\n- dès que\n- enfin\n- ensuite\n- moins\n- peu\n- peut-être\n- tard",
          "Les accents :\n- derri**è**re, d**è**s que : accent grave\n- d**é**sormais : accent aigu",
          "Pièges :\n- **apparemment** : deux p, un r, **emm** qui se dit « am »\n- **peut-être** (= sans doute) prend un trait d'union\n- **tard** finit par un **d** muet (tarder)"
        ],
        "examples": [
          "**Enfin** arrivé, il pose son sac **derrière** la porte.",
          "🧠 Sans trait d'union, **peut être** est le verbe pouvoir : il peut être content."
        ]
      },
      "exercises": [
        {
          "id": "d0caddc4-f887-418f-83f5-99aed5715ed6",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "apparemment",
              "right": "selon les apparences"
            },
            {
              "left": "désormais",
              "right": "à partir de maintenant"
            },
            {
              "left": "enfin",
              "right": "pour finir"
            },
            {
              "left": "ensuite",
              "right": "après"
            },
            {
              "left": "tard",
              "right": "le contraire de tôt"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "d5521796-3713-443b-a77e-22c694715b44",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "apparament",
            "apparemment",
            "apparemmant",
            "aparemment"
          ],
          "answer": 1,
          "explanation": "**apparemment** : deux **p**, un **r**, et **emm** qui se dit « am »."
        },
        {
          "id": "cfd8ff50-b604-4667-afac-225b9a3bed54",
          "type": "mcq",
          "prompt": "Complète : « Il viendra ___ demain. »",
          "options": [
            "peut-être",
            "peux-être",
            "peut être"
          ],
          "answer": 0,
          "explanation": "**peut-être** (= sans doute) prend un trait d'union. Sans trait d'union, c'est le verbe pouvoir : il **peut être** content."
        },
        {
          "id": "0341389d-1d06-4bce-ab18-071caa769dc7",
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
              "text": "derrière",
              "cat": "lieu"
            },
            {
              "text": "dessus",
              "cat": "lieu"
            },
            {
              "text": "désormais",
              "cat": "temps"
            },
            {
              "text": "ensuite",
              "cat": "temps"
            },
            {
              "text": "tard",
              "cat": "temps"
            },
            {
              "text": "moins",
              "cat": "quantite"
            },
            {
              "text": "peu",
              "cat": "quantite"
            }
          ],
          "explanation": "Pour dire où :\n- **derrière**\n- **dessus**\nPour dire quand :\n- **désormais**\n- **ensuite**\n- **tard**\nPour dire combien :\n- **moins**\n- **peu**"
        },
        {
          "id": "1e1a9b14-90f9-4c77-aa28-1f207dab3715",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Le chat est caché derrière le canapé.",
          "sentence": "Le chat est caché ___ le canapé.",
          "answers": [
            "derrière"
          ],
          "hint": "Le contraire de « devant ».",
          "explanation": "**derrière** : deux **r** et un accent grave."
        },
        {
          "id": "dc46a1ea-0abd-4f80-ad18-4c26f3d9ce59",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "J'habite ici depuis trois ans.",
          "sentence": "J'habite ici ___ trois ans.",
          "answers": [
            "depuis"
          ],
          "hint": "Depuis combien de temps ?",
          "explanation": "**depuis** s'écrit en un seul mot (**de** + **puis**) et finit par un **s** muet."
        },
        {
          "id": "59559a90-ce21-485c-a71d-e6c1c2d5f671",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Enfin, les vacances sont arrivées !",
          "sentence": "___, les vacances sont arrivées !",
          "answers": [
            "enfin"
          ],
          "hint": "Après une longue attente.",
          "explanation": "**enfin** : **en** + **fin**, en un seul mot."
        },
        {
          "id": "96e5b585-f95e-4fe4-bfb3-2ed6bd106faa",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 9.",
          "sentence": "Range ta chambre, ___ tu pourras jouer.",
          "answers": [
            "ensuite"
          ],
          "explanation": "**ensuite** = après : **en** + **suite**.",
          "hint": "Après."
        },
        {
          "id": "e516a145-ceec-4fc2-b25d-989f81d8e493",
          "type": "fill",
          "prompt": "Complète avec les mots de la liste 9 qui veulent dire « aussitôt que ».",
          "sentence": "Je t'appelle ___ j'arrive.",
          "answers": [
            "dès que"
          ],
          "explanation": "**dès que** : deux mots, un accent grave sur **dès**."
        },
        {
          "id": "a7fff664-860b-4d89-bb5d-b4d1bf356f2d",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Pose",
            "le",
            "livre",
            "dessu",
            "la",
            "table",
            "."
          ],
          "wrongIndex": 3,
          "correction": "dessus",
          "explanation": "**dessus** : deux **s** et un **s** muet."
        },
        {
          "id": "f42edd93-40e0-40f5-a00c-7058c9bf4e28",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "est",
            "rentré",
            "tar",
            "hier",
            "soir",
            "."
          ],
          "wrongIndex": 3,
          "correction": "tard",
          "explanation": "**tard** finit par un **d** muet, comme dans **tarder**."
        },
        {
          "id": "e0e65331-966e-4206-8ed1-2ef1b13e03d5",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "désormai",
            "désormais",
            "désormé",
            "dèsormais"
          ],
          "answer": 1,
          "explanation": "**désormais** : un accent aigu, et **ais** avec un **s** muet."
        }
      ]
    },
    {
      "id": "liste-10",
      "title": "Liste 10",
      "subtitle": "De « ceci » à « vite »",
      "icon": "🔟",
      "color": "#0F766E",
      "lesson": {
        "title": "Les 12 mots de la liste 10",
        "points": [
          "Liste 10 :\n- ceci\n- certes\n- comment\n- durant\n- évidemment\n- hors\n- immédiatement\n- parfaitement\n- pourquoi\n- probablement\n- qu'est-ce que\n- vite",
          "**-emment** ou **-ement** ?\n- **évidemment** : **emm**, qui se dit « am »\n- immédiat**ement**, parfait**ement**, probabl**ement** : **ement**",
          "Pièges :\n- **qu'est-ce que** : une apostrophe et un trait d'union\n- **hors** : un **h** muet et un **s**\n- **comment** : deux **m**",
          "**ceci** et **durant** sont déjà dans les listes 3 et 7."
        ],
        "examples": [
          "**Pourquoi** pars-tu si **vite** ?",
          "🧠 **pourquoi** : **pour** + **quoi**, en un seul mot."
        ]
      },
      "exercises": [
        {
          "id": "49fa4dbd-bb10-4f78-b69d-10c60e2c8790",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "certes",
              "right": "il est vrai que"
            },
            {
              "left": "vite",
              "right": "rapidement"
            },
            {
              "left": "immédiatement",
              "right": "tout de suite"
            },
            {
              "left": "probablement",
              "right": "sans doute"
            },
            {
              "left": "hors",
              "right": "en dehors de"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "ed5892d3-4fd0-41bf-bdf1-aef82dfcbfd5",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "évidemmant",
            "évidemment",
            "évidament",
            "èvidemment"
          ],
          "answer": 1,
          "explanation": "**évidemment** : un accent aigu et **emm**, qui se dit « am »."
        },
        {
          "id": "a78d7f27-005d-4ba7-998c-19b555e97b7a",
          "type": "mcq",
          "prompt": "Complète : « ___ tu fais ? »",
          "options": [
            "Qu'est ce que",
            "Qu'est-ce que",
            "Qu'es-ce que",
            "Quest-ce que"
          ],
          "answer": 1,
          "explanation": "**qu'est-ce que** : une apostrophe, puis un trait d'union entre **est** et **ce**."
        },
        {
          "id": "00a77b09-e860-4aa8-a5ec-22137ca6a974",
          "type": "sort",
          "prompt": "Range chaque mot : -emment ou -ement ?",
          "categories": [
            {
              "id": "emm",
              "label": "-emment (se dit « amant »)"
            },
            {
              "id": "em",
              "label": "-ement"
            }
          ],
          "items": [
            {
              "text": "évidemment",
              "cat": "emm"
            },
            {
              "text": "immédiatement",
              "cat": "em"
            },
            {
              "text": "parfaitement",
              "cat": "em"
            },
            {
              "text": "probablement",
              "cat": "em"
            }
          ],
          "explanation": "**évidemment** s'écrit avec **emm** ; les trois autres avec **ement**."
        },
        {
          "id": "1fb8f25b-afe4-4753-8842-fbec0cac36fb",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Pourquoi pleures-tu ?",
          "sentence": "___ pleures-tu ?",
          "answers": [
            "pourquoi"
          ],
          "hint": "Pour quelle raison ?",
          "explanation": "**pourquoi** : **pour** + **quoi**, en un seul mot."
        },
        {
          "id": "c2369a8b-e325-4cbf-b99f-1ab3b7076ef7",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Comment t'appelles-tu ?",
          "sentence": "___ t'appelles-tu ?",
          "answers": [
            "comment"
          ],
          "hint": "De quelle manière ?",
          "explanation": "**comment** : deux **m** et un **t** muet."
        },
        {
          "id": "658a019d-d7db-43e8-9a1b-730e60f328ac",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Viens vite, le film commence !",
          "sentence": "Viens ___, le film commence !",
          "answers": [
            "vite"
          ],
          "hint": "Rapidement.",
          "explanation": "**vite** : un seul **t** et un **e** à la fin."
        },
        {
          "id": "e79f8fc2-52d8-4023-bc94-70886f7d67ee",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 10 qui veut dire « sans doute ».",
          "sentence": "Il pleuvra ___ ce soir.",
          "answers": [
            "probablement"
          ],
          "explanation": "**probablement** : **probable** + **ment**."
        },
        {
          "id": "e2fd05e4-b320-456f-9f4e-4c92cb989ec2",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 10 qui veut dire « tout de suite ».",
          "sentence": "Viens ici ___ !",
          "answers": [
            "immédiatement"
          ],
          "explanation": "**immédiatement** :\n- deux **m**\n- un accent aigu\n- **ement** à la fin"
        },
        {
          "id": "d5c4aef0-7dff-40fe-bda5-23a75600a804",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Le",
            "ballon",
            "est",
            "sorti",
            "hor",
            "du",
            "terrain",
            "."
          ],
          "wrongIndex": 4,
          "correction": "hors",
          "explanation": "**hors** : un **h** muet au début et un **s** muet à la fin."
        },
        {
          "id": "c08621af-eaf0-4083-a66f-321fdf3527db",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "a",
            "parfaitemant",
            "compris",
            "."
          ],
          "wrongIndex": 2,
          "correction": "parfaitement",
          "explanation": "**parfaitement** : **parfaite** + **ment**."
        },
        {
          "id": "b97d9b4b-9cd2-4b47-a333-f6c7370d15c4",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "sertes",
            "certe",
            "certes",
            "certès"
          ],
          "answer": 2,
          "explanation": "**certes** : un **c** et un **s** muet à la fin."
        }
      ]
    },
    {
      "id": "liste-11",
      "title": "Liste 11",
      "subtitle": "De « arrière » à « très peu »",
      "icon": "📒",
      "color": "#7C3AED",
      "lesson": {
        "title": "Les 12 mots de la liste 11",
        "points": [
          "Liste 11 :\n- arrière\n- tant pis\n- toutefois\n- au-dessous\n- par-dessous\n- ci-dessous\n- là-dessous\n- peu à peu\n- un peu\n- de peu\n- sous peu\n- très peu",
          "Avec un trait d'union :\n- au-dessous\n- par-dessous\n- ci-dessous\n- là-dessous",
          "Sans trait d'union :\n- tant pis\n- peu à peu\n- un peu, de peu, sous peu, très peu",
          "**peu** (une petite quantité) ne prend jamais de x : **peux** est le verbe pouvoir."
        ],
        "examples": [
          "**Peu à peu**, la neige recouvre tout ; regarde **ci-dessous**.",
          "🧠 **toutefois** (= pourtant) s'écrit en un seul mot."
        ]
      },
      "exercises": [
        {
          "id": "c9c17003-3c60-4b4a-b700-1627503c8faa",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "toutefois",
              "right": "pourtant"
            },
            {
              "left": "tant pis",
              "right": "dommage, ce n'est pas grave"
            },
            {
              "left": "peu à peu",
              "right": "petit à petit"
            },
            {
              "left": "sous peu",
              "right": "bientôt"
            },
            {
              "left": "de peu",
              "right": "de justesse"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "3663a632-1855-42c2-9bfe-d50fb8657481",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "ci dessous",
            "si-dessous",
            "ci-dessou",
            "ci-dessous"
          ],
          "answer": 3,
          "explanation": "**ci-dessous** :\n- **ci** avec un **c**\n- un trait d'union\n- un **s** muet à la fin"
        },
        {
          "id": "8d976a5f-56ac-439f-a172-b168bd39b61a",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "toutefoi",
            "toutefois",
            "toutesfois",
            "toute fois"
          ],
          "answer": 1,
          "explanation": "**toutefois** s'écrit en un seul mot."
        },
        {
          "id": "7d480d4c-79e6-4acd-903b-1aa4924527a8",
          "type": "sort",
          "prompt": "Range chaque expression : avec ou sans trait d'union ?",
          "categories": [
            {
              "id": "trait",
              "label": "➖ Avec un trait d'union"
            },
            {
              "id": "sans",
              "label": "✖️ Sans trait d'union"
            }
          ],
          "items": [
            {
              "text": "au-dessous",
              "cat": "trait"
            },
            {
              "text": "par-dessous",
              "cat": "trait"
            },
            {
              "text": "ci-dessous",
              "cat": "trait"
            },
            {
              "text": "là-dessous",
              "cat": "trait"
            },
            {
              "text": "tant pis",
              "cat": "sans"
            },
            {
              "text": "peu à peu",
              "cat": "sans"
            },
            {
              "text": "un peu",
              "cat": "sans"
            },
            {
              "text": "très peu",
              "cat": "sans"
            }
          ],
          "explanation": "Les mots avec **dessous** prennent un trait d'union. Les expressions avec **peu** et **tant pis**, non."
        },
        {
          "id": "ad85d944-c09a-401a-a3a4-21a7e0ef5d05",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il a raté le bus, tant pis !",
          "sentence": "Il a raté le bus, ___ !",
          "answers": [
            "tant pis"
          ],
          "hint": "Ce n'est pas grave.",
          "explanation": "**tant pis** s'écrit en deux mots : **tant** finit par un **t** et **pis** par un **s**."
        },
        {
          "id": "70c7c9c9-78ec-4497-8667-e6976429e7bd",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Regarde là-dessous, sous le lit.",
          "sentence": "Regarde ___, sous le lit.",
          "answers": [
            "là-dessous"
          ],
          "hint": "Sous cet endroit.",
          "explanation": "**là-dessous** : un accent sur **là** et un trait d'union."
        },
        {
          "id": "a7434223-2ff2-48d1-9a37-09b2beae8662",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Peu à peu, la neige recouvre le jardin.",
          "sentence": "___, la neige recouvre le jardin.",
          "answers": [
            "peu à peu"
          ],
          "hint": "Petit à petit.",
          "explanation": "**peu à peu** :\n- trois mots\n- un accent sur **à**\n- pas de trait d'union"
        },
        {
          "id": "c11b125e-1017-41d4-90e6-88aa3772bd4f",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 11.",
          "sentence": "Le passager est assis à l'___ de la voiture.",
          "answers": [
            "arrière"
          ],
          "explanation": "**arrière** : deux **r** et un accent grave.",
          "hint": "Le contraire de l'avant."
        },
        {
          "id": "0b1026bd-b147-46e6-81be-3f29260d19c0",
          "type": "fill",
          "prompt": "Complète avec les mots de la liste 11 qui veulent dire « bientôt ».",
          "sentence": "Le spectacle commencera ___.",
          "answers": [
            "sous peu"
          ],
          "explanation": "**sous peu** = bientôt : deux mots."
        },
        {
          "id": "00db092c-f6d4-4ef5-b0ab-93add6e1e12e",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "a",
            "gagné",
            "de",
            "peux",
            "."
          ],
          "wrongIndex": 4,
          "correction": "peu",
          "explanation": "**de peu** (de justesse) : **peu** sans x. **peux** est le verbe pouvoir."
        },
        {
          "id": "da54cae7-3bb0-41d2-8be6-152d466b2652",
          "type": "mcq",
          "prompt": "Complète : « Le chat passe ___ la barrière. »",
          "options": [
            "pardessous",
            "par-dessous",
            "par dessous"
          ],
          "answer": 1,
          "explanation": "**par-dessous** prend un trait d'union, comme **au-dessous**."
        },
        {
          "id": "930d3f86-09ca-4aeb-bea0-5ddd170c25e2",
          "type": "mcq",
          "prompt": "Complète : « J'ai ___ dormi, je suis fatigué. »",
          "options": [
            "très peu",
            "très peux",
            "trés peu"
          ],
          "answer": 0,
          "explanation": "**très peu** : accent grave sur **très**, et **peu** sans x."
        }
      ]
    },
    {
      "id": "liste-12",
      "title": "Liste 12",
      "subtitle": "De « à temps » à « vraiment »",
      "icon": "📕",
      "color": "#B45309",
      "lesson": {
        "title": "Les 12 mots de la liste 12",
        "points": [
          "Liste 12 :\n- à temps\n- depuis\n- de temps en temps\n- en même temps\n- tout le temps\n- dès lors\n- jadis\n- néanmoins\n- tant pis\n- tant mieux\n- tôt\n- vraiment",
          "**temps** (la durée) :\n- à temps\n- de temps en temps\n- en même temps\n- tout le temps",
          "**tant** :\n- tant pis\n- tant mieux",
          "Pièges :\n- **néanmoins** (= pourtant) : un accent aigu, **an** et un **s** muet\n- **jadis** : on entend le s\n- **vraiment** : vrai + ment, sans e au milieu"
        ],
        "examples": [
          "Nous sommes arrivés **à temps**, **tant mieux** !",
          "🧠 **depuis** et **tant pis** sont déjà dans les listes 9 et 11."
        ]
      },
      "exercises": [
        {
          "id": "7528e2fa-9198-4194-aeee-2024e1a37a27",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "jadis",
              "right": "il y a très longtemps"
            },
            {
              "left": "néanmoins",
              "right": "pourtant, cependant"
            },
            {
              "left": "dès lors",
              "right": "à partir de ce moment"
            },
            {
              "left": "à temps",
              "right": "pas en retard"
            },
            {
              "left": "tout le temps",
              "right": "sans arrêt"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "84a594c0-600f-4e39-94a3-7e3c04877da3",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "neanmoins",
            "néanmoins",
            "néamoins",
            "néanmoin"
          ],
          "answer": 1,
          "explanation": "**néanmoins** : un accent aigu, **an** puis **moins**."
        },
        {
          "id": "499844b5-54c3-4fd6-954e-291f4dc93c96",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "de temps en tant",
            "de temps-en-temps",
            "de temps en temps",
            "de tant en temps"
          ],
          "answer": 2,
          "explanation": "**de temps en temps** : quatre mots, **temps** deux fois (la durée)."
        },
        {
          "id": "e35241f7-bd62-417c-83c3-51f4c2be765d",
          "type": "sort",
          "prompt": "Range chaque expression : temps (la durée) ou tant ?",
          "categories": [
            {
              "id": "temps",
              "label": "⏳ temps (la durée)"
            },
            {
              "id": "tant",
              "label": "🎭 tant"
            }
          ],
          "items": [
            {
              "text": "à …",
              "cat": "temps"
            },
            {
              "text": "de … en …",
              "cat": "temps"
            },
            {
              "text": "en même …",
              "cat": "temps"
            },
            {
              "text": "tout le …",
              "cat": "temps"
            },
            {
              "text": "… pis",
              "cat": "tant"
            },
            {
              "text": "… mieux",
              "cat": "tant"
            }
          ],
          "explanation": "La durée s'écrit **temps** :\n- à temps\n- de temps en temps\n- en même temps\n- tout le temps\nMais on écrit **tant** pis et **tant** mieux."
        },
        {
          "id": "4927e2e9-06e3-4360-90a5-d4007eb04d86",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Nous sommes arrivés juste à temps.",
          "sentence": "Nous sommes arrivés juste ___.",
          "answers": [
            "à temps"
          ],
          "hint": "Pas en retard.",
          "explanation": "**à temps** : un accent sur **à**, et **temps** avec **mps**."
        },
        {
          "id": "89a0b4c3-9f08-4dc6-ac8a-e542fc3ddf41",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il est vraiment gentil.",
          "sentence": "Il est ___ gentil.",
          "answers": [
            "vraiment"
          ],
          "hint": "Réellement.",
          "explanation": "**vraiment** : **vrai** + **ment**, sans e au milieu."
        },
        {
          "id": "e1880189-b882-435f-945b-18b32917606c",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Tu as gagné, tant mieux !",
          "sentence": "Tu as gagné, ___ !",
          "answers": [
            "tant mieux"
          ],
          "hint": "C'est une bonne nouvelle.",
          "explanation": "**tant mieux** : **tant** avec un **t**, **mieux** avec un **x**."
        },
        {
          "id": "7ef259f4-7992-412d-92e5-f97ed8a836ab",
          "type": "fill",
          "prompt": "Complète avec les mots de la liste 12 qui veulent dire « au même moment ».",
          "sentence": "Ils parlent tous ___ : on ne comprend rien !",
          "answers": [
            "en même temps"
          ],
          "explanation": "**en même temps** : accent circonflexe sur **même**, et **temps** avec **mps**."
        },
        {
          "id": "926c26f5-0069-47b4-a355-41868039d7d7",
          "type": "fill",
          "prompt": "Complète avec le contraire de « tard ».",
          "sentence": "Je me lève ___ le matin.",
          "answers": [
            "tôt"
          ],
          "explanation": "**tôt** : un accent circonflexe sur le **o**."
        },
        {
          "id": "4147bca8-3f98-4791-a630-6a44e771bfd2",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "pleut",
            "tout",
            "le",
            "tant",
            "."
          ],
          "wrongIndex": 4,
          "correction": "temps",
          "explanation": "**tout le temps** : la durée s'écrit **temps**."
        },
        {
          "id": "114a0273-e5ea-464b-b9fd-4f5daba0a1e3",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "est",
            "fatigué",
            ",",
            "néanmoin",
            "il",
            "continue",
            "."
          ],
          "wrongIndex": 4,
          "correction": "néanmoins",
          "explanation": "**néanmoins** finit par un **s** muet."
        },
        {
          "id": "ec4ac5db-5c28-4242-bca6-c99a243ebb58",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "jadis",
            "jadi",
            "jadisse",
            "jâdis"
          ],
          "answer": 0,
          "explanation": "**jadis** : on entend le **s** final, mais il n'y a qu'un **s**."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le grand défi",
      "subtitle": "Les 48 mots des listes 9 à 12",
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
          "id": "9d61b0cb-7337-4404-9d64-1982df4e343c",
          "type": "question",
          "prompt": "Écris correctement : « apparament ».",
          "answers": [
            "apparemment"
          ],
          "explanation": "**apparemment** :\n- deux **p**\n- un seul **r**\n- **emm**\n(liste 9)"
        },
        {
          "id": "8b6d5490-258c-4bad-9235-870b21a131e3",
          "type": "question",
          "prompt": "Complète : « Il viendra ___ demain. » (sans doute)",
          "answers": [
            "peut-être"
          ],
          "explanation": "**peut-être** : trait d'union (liste 9)."
        },
        {
          "id": "78f63baf-8f06-442f-ab1d-69436c48f6c9",
          "type": "question",
          "prompt": "Écris le contraire de « devant ».",
          "answers": [
            "derrière"
          ],
          "explanation": "**derrière** : rr et accent grave (liste 9)."
        },
        {
          "id": "97e37aef-542d-4a7a-8fe9-84e4c59a034c",
          "type": "question",
          "prompt": "Complète : « J'habite ici ___ trois ans. »",
          "answers": [
            "depuis"
          ],
          "explanation": "**depuis** : s muet (liste 9)."
        },
        {
          "id": "3db32680-f2a1-479b-9f45-5a977a9e9243",
          "type": "question",
          "prompt": "Écris le mot de la liste 9 qui veut dire « pour finir ».",
          "answers": [
            "enfin"
          ],
          "explanation": "**enfin** en un mot (liste 9)."
        },
        {
          "id": "c0ae8f12-c820-46a1-9a70-86b9f99c1307",
          "type": "question",
          "prompt": "Écris le mot de la liste 9 qui veut dire « après ».",
          "answers": [
            "ensuite"
          ],
          "explanation": "**ensuite** (liste 9)."
        },
        {
          "id": "44d9281f-2773-4b2d-8ad0-33060c65b3ed",
          "type": "question",
          "prompt": "Complète avec les mots qui veulent dire « aussitôt que » : « Je t'appelle ___ j'arrive. »",
          "answers": [
            "dès que"
          ],
          "explanation": "**dès que** : accent grave (liste 9)."
        },
        {
          "id": "fe3ed239-4b24-430e-a630-e92569707e91",
          "type": "question",
          "prompt": "Écris correctement : « dèsormais ».",
          "answers": [
            "désormais"
          ],
          "explanation": "**désormais** : accent aigu (liste 9)."
        },
        {
          "id": "27fd5a5c-6496-4044-b386-c721ddb8f0f1",
          "type": "question",
          "prompt": "Écris correctement : « évidament ».",
          "answers": [
            "évidemment"
          ],
          "explanation": "**évidemment** : emm (liste 10)."
        },
        {
          "id": "4b5578ca-0904-48f9-89a1-4f4a834bf209",
          "type": "question",
          "prompt": "Écris correctement : « Quest-ce que ».",
          "answers": [
            "qu'est-ce que"
          ],
          "explanation": "**qu'est-ce que** : apostrophe et trait d'union (liste 10)."
        },
        {
          "id": "f1058c5c-f763-4e2b-aedf-dcb353a54a61",
          "type": "question",
          "prompt": "Complète avec un mot qui demande la raison : « ___ pleures-tu ? »",
          "answers": [
            "pourquoi"
          ],
          "explanation": "**pourquoi** en un mot (liste 10)."
        },
        {
          "id": "26d8edff-3df6-46fa-aa1d-00bbfe954726",
          "type": "question",
          "prompt": "Complète avec un mot qui demande la manière : « ___ t'appelles-tu ? »",
          "answers": [
            "comment"
          ],
          "explanation": "**comment** : mm et t muet (liste 10)."
        },
        {
          "id": "4de567c8-9257-4cf5-890a-e36023676c53",
          "type": "question",
          "prompt": "Écris le mot de la liste 10 qui veut dire « sans doute ».",
          "answers": [
            "probablement"
          ],
          "explanation": "**probablement** (liste 10)."
        },
        {
          "id": "0b33bc4d-cd20-41a6-bc29-d74b004eff95",
          "type": "question",
          "prompt": "Écris le mot de la liste 10 qui veut dire « tout de suite ».",
          "answers": [
            "immédiatement"
          ],
          "explanation": "**immédiatement** (liste 10)."
        },
        {
          "id": "4bb59797-9186-48df-8e5c-48c50343f01d",
          "type": "question",
          "prompt": "Écris correctement : « hor du terrain ».",
          "answers": [
            "hors",
            "hors du terrain"
          ],
          "explanation": "**hors** : h et s (liste 10)."
        },
        {
          "id": "c298c44d-c878-41cc-94d6-076d4f223f55",
          "type": "question",
          "prompt": "Écris le mot de la liste 10 qui veut dire « il est vrai que ».",
          "answers": [
            "certes"
          ],
          "explanation": "**certes** (liste 10)."
        },
        {
          "id": "d6d73d7a-9f99-4524-85b5-c298986928b1",
          "type": "question",
          "prompt": "Écris correctement : « si-dessous ».",
          "answers": [
            "ci-dessous"
          ],
          "explanation": "**ci-dessous** : ci avec un c (liste 11)."
        },
        {
          "id": "f69cd879-117b-4231-9ed6-604cebf1313d",
          "type": "question",
          "prompt": "Écris correctement : « toute fois » (pourtant).",
          "answers": [
            "toutefois"
          ],
          "explanation": "**toutefois** en un mot (liste 11)."
        },
        {
          "id": "d2fb8527-970a-4c5f-94ec-a2bf809af32c",
          "type": "question",
          "prompt": "Complète : « Il a raté le bus, ___ ! » (ce n'est pas grave)",
          "answers": [
            "tant pis"
          ],
          "explanation": "**tant pis** (liste 11)."
        },
        {
          "id": "0a8c809c-bf0f-4d99-a756-03936d08a5da",
          "type": "question",
          "prompt": "Écris l'expression de la liste 11 qui veut dire « petit à petit ».",
          "answers": [
            "peu à peu"
          ],
          "explanation": "**peu à peu** : sans trait d'union (liste 11)."
        },
        {
          "id": "161213e2-4ae8-44f6-9c90-7ceaae8e2d29",
          "type": "question",
          "prompt": "Écris le contraire de « avant » dans « à l'avant de la voiture ».",
          "answers": [
            "arrière",
            "l'arrière",
            "à l'arrière"
          ],
          "explanation": "**arrière** : rr et accent grave (liste 11)."
        },
        {
          "id": "d49dfac9-37db-4fdc-8b38-86ba5c106ec1",
          "type": "question",
          "prompt": "Écris l'expression de la liste 11 qui veut dire « bientôt ».",
          "answers": [
            "sous peu"
          ],
          "explanation": "**sous peu** (liste 11)."
        },
        {
          "id": "527d2288-f3df-47ad-a4ae-eef8ce5421b4",
          "type": "question",
          "prompt": "Complète : « Il a gagné de ___. » (de justesse)",
          "answers": [
            "peu"
          ],
          "explanation": "**peu** sans x (liste 11)."
        },
        {
          "id": "6db08126-46d7-44bf-ab96-8b45526c5661",
          "type": "question",
          "prompt": "Écris correctement : « néamoins ».",
          "answers": [
            "néanmoins"
          ],
          "explanation": "**néanmoins** : an (liste 12)."
        },
        {
          "id": "627159c7-7303-44c8-aa1a-c5a7477d6618",
          "type": "question",
          "prompt": "Écris correctement : « de tant en tant ».",
          "answers": [
            "de temps en temps"
          ],
          "explanation": "La durée : **temps** (liste 12)."
        },
        {
          "id": "86002d64-f801-4e66-8811-52e0d9ce4f2b",
          "type": "question",
          "prompt": "Complète : « Nous sommes arrivés juste ___. » (pas en retard)",
          "answers": [
            "à temps"
          ],
          "explanation": "**à temps** (liste 12)."
        },
        {
          "id": "4c27639d-1fa7-4d97-aa7d-837c9080a438",
          "type": "question",
          "prompt": "Écris correctement : « vraiement ».",
          "answers": [
            "vraiment"
          ],
          "explanation": "**vraiment** : sans e au milieu (liste 12)."
        },
        {
          "id": "3330dbb2-6737-4edd-a36a-9cb121e985ba",
          "type": "question",
          "prompt": "Complète avec les mots qui veulent dire « au même moment » : « Ils parlent tous ___. »",
          "answers": [
            "en même temps"
          ],
          "explanation": "**en même temps** (liste 12)."
        },
        {
          "id": "07f9793f-6e4e-4977-9f53-70ee6345028d",
          "type": "question",
          "prompt": "Écris le contraire de « tard ».",
          "answers": [
            "tôt"
          ],
          "explanation": "**tôt** : accent circonflexe (liste 12)."
        },
        {
          "id": "8532c292-fbb9-4160-9fe6-21497a058d49",
          "type": "question",
          "prompt": "Écris correctement : « tout le tant » (sans arrêt).",
          "answers": [
            "tout le temps"
          ],
          "explanation": "**tout le temps** (liste 12)."
        }
      ]
    }
  ]
});
