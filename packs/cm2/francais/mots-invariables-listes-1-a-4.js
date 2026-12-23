/* Pack « Mots invariables · listes 1 à 4 » — français CM2 (path: cm2/francais/mots-invariables-listes-1-a-4).
   Format : voir packs/README.md.
   Source : fiche de mots invariables du cahier de CM2, en 12 listes de 12 mots à savoir orthographier
   (listes 1 à 4 ici ; 5 à 8 et 9 à 12 dans deux autres chapitres). Un monde par liste, dans l'ordre de la fiche,
   puis un boss sur les 48 mots. Phrases d'exercice reformulées.
   Les exercices « Écoute et écris » (champ listen) sont lus par la voix de l'appareil. */
window.registerPack({
  "path": "cm2/francais/mots-invariables-listes-1-a-4",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Mots invariables · listes 1 à 4",
    "description": "48 mots qui ne changent jamais (à travers, cependant, différemment, quelquefois, guère, parmi…), appris liste par liste.",
    "icon": "🔤",
    "color": "#0369A1"
  },
  "worlds": [
    {
      "id": "liste-1",
      "title": "Liste 1",
      "subtitle": "De « à travers » à « toujours »",
      "icon": "1️⃣",
      "color": "#0369A1",
      "lesson": {
        "title": "Les 12 mots de la liste 1",
        "points": [
          "Liste 1 :\n- à travers\n- afin\n- alors\n- beaucoup\n- cependant\n- devant\n- envers\n- ici\n- mais\n- quand\n- sans\n- toujours",
          "Un **mot invariable** ne change jamais :\n- pas de féminin\n- pas de pluriel\nOn l'apprend par cœur.",
          "Lettre muette à la fin :\n- alor**s**\n- beaucou**p**\n- devan**t**\n- enver**s**\n- quan**d**\n- san**s**\n- toujour**s**",
          "Deux mots, avec un accent sur **à** : **à travers**.\n**afin** s'emploie avec **de** ou **que** : afin de partir, afin que tu viennes."
        ],
        "examples": [
          "Il marche **à travers** la forêt **sans** sa lampe.",
          "🧠 **cependant** s'écrit en un seul mot : **ce** + **pen** + **dant**."
        ]
      },
      "exercises": [
        {
          "id": "9fefac61-2a19-4123-b2e0-a8a7bcb3bc62",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "à travers",
              "right": "en passant au milieu de"
            },
            {
              "left": "cependant",
              "right": "pourtant"
            },
            {
              "left": "toujours",
              "right": "tout le temps"
            },
            {
              "left": "ici",
              "right": "à cet endroit"
            },
            {
              "left": "afin de",
              "right": "dans le but de"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on dit **toujours** pour une fille comme pour un garçon, pour un ou pour plusieurs."
        },
        {
          "id": "0a21c157-ea10-4f1b-8865-a5a740e5e434",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "cependant",
            "ceppendant",
            "se pendant",
            "cepandant"
          ],
          "answer": 0,
          "explanation": "**cependant** (pourtant) : **ce** + **pen** + **dant**, en un seul mot."
        },
        {
          "id": "cc98eb36-73cc-4a38-99ef-a939a2a9f1aa",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "atravers",
            "a travers",
            "à travers",
            "à traver"
          ],
          "answer": 2,
          "explanation": "**à travers** : deux mots, un accent sur **à** et un **s** muet à la fin."
        },
        {
          "id": "c5e1da85-c9c6-4f5b-8ba6-ee7a226de713",
          "type": "sort",
          "prompt": "Range chaque mot : le temps, le lieu, ou pour opposer deux idées ?",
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
              "id": "opposer",
              "label": "🔗 Pour opposer deux idées"
            }
          ],
          "items": [
            {
              "text": "toujours",
              "cat": "temps"
            },
            {
              "text": "quand",
              "cat": "temps"
            },
            {
              "text": "devant",
              "cat": "lieu"
            },
            {
              "text": "ici",
              "cat": "lieu"
            },
            {
              "text": "à travers",
              "cat": "lieu"
            },
            {
              "text": "mais",
              "cat": "opposer"
            },
            {
              "text": "cependant",
              "cat": "opposer"
            }
          ],
          "explanation": "Pour dire quand :\n- **toujours**\n- **quand**\nPour dire où :\n- **devant**\n- **ici**\n- **à travers**\nPour opposer deux idées :\n- **mais**\n- **cependant**"
        },
        {
          "id": "4a6f8fa2-dd95-44d4-b03e-80a86e10308a",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Je mets toujours mon casque à vélo.",
          "sentence": "Je mets ___ mon casque à vélo.",
          "answers": [
            "toujours"
          ],
          "hint": "Tout le temps.",
          "explanation": "**toujours** : **ou** deux fois et un **s** muet à la fin."
        },
        {
          "id": "176faadd-51de-4ab8-a7f6-da236b18095e",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il est parti sans son manteau.",
          "sentence": "Il est parti ___ son manteau.",
          "answers": [
            "sans"
          ],
          "hint": "Le contraire de « avec ».",
          "explanation": "**sans** (le contraire de avec) : **an** et un **s** muet. À ne pas confondre avec **cent** (100)."
        },
        {
          "id": "4d55e1ef-c5fe-4046-b046-13ee1be2c0ba",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Quand il pleut, nous jouons à l'intérieur.",
          "sentence": "___ il pleut, nous jouons à l'intérieur.",
          "answers": [
            "quand"
          ],
          "hint": "À quel moment ?",
          "explanation": "**quand** (à quel moment) finit par un **d** muet."
        },
        {
          "id": "857a267f-1f6e-40ce-b67b-fe201311ea54",
          "type": "mcq",
          "prompt": "Complète : « Il faut être gentil ___ les plus petits. »",
          "options": [
            "afin",
            "vers",
            "devant",
            "envers"
          ],
          "answer": 3,
          "explanation": "**envers** = avec, à l'égard de : on est gentil **envers** quelqu'un. **vers** indique une direction : je vais **vers** la sortie."
        },
        {
          "id": "a4829cfb-59f9-49f6-8cd4-501a7a9c02f8",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 1 qui veut dire « dans le but de ».",
          "sentence": "Il se lève tôt ___ de ne pas rater le bus.",
          "answers": [
            "afin"
          ],
          "explanation": "**afin de** = dans le but de. Un seul **f**."
        },
        {
          "id": "2494086c-ca4b-4291-a20d-cedb047c742e",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "y",
            "a",
            "beaucoups",
            "de",
            "feuilles",
            "dans",
            "le",
            "jardin",
            "."
          ],
          "wrongIndex": 3,
          "correction": "beaucoup",
          "explanation": "Mot invariable : **beaucoup** ne prend jamais de **s**."
        },
        {
          "id": "9c3890a1-554c-4d67-86c7-73f9166e29a3",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "pleuvait",
            ",",
            "alor",
            "nous",
            "sommes",
            "restés",
            "à",
            "la",
            "maison",
            "."
          ],
          "wrongIndex": 3,
          "correction": "alors",
          "explanation": "**alors** finit par un **s** muet."
        },
        {
          "id": "526156c7-790b-4347-853e-c0199ba7111a",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Le",
            "chat",
            "est",
            "assis",
            "devan",
            "la",
            "porte",
            "."
          ],
          "wrongIndex": 4,
          "correction": "devant",
          "explanation": "**devant** finit par un **t** muet."
        },
        {
          "id": "813338c1-d41a-425f-8d2f-1511b85e274a",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Il",
            "faisait",
            "froid",
            ",",
            "mais",
            "nous",
            "sommes",
            "sortis",
            "."
          ],
          "explanation": "**mais** relie deux idées qui s'opposent : **ai** et un **s** muet."
        }
      ]
    },
    {
      "id": "liste-2",
      "title": "Liste 2",
      "subtitle": "De « ainsi » à « trop »",
      "icon": "2️⃣",
      "color": "#0F766E",
      "lesson": {
        "title": "Les 12 mots de la liste 2",
        "points": [
          "Liste 2 :\n- ainsi\n- après\n- assez\n- bientôt\n- chez\n- différemment\n- exprès\n- là\n- là-bas\n- rien\n- sauf\n- trop",
          "Lettre muette à la fin :\n- aprè**s**\n- asse**z**\n- che**z**\n- exprè**s**\n- tro**p**",
          "Les accents :\n- apr**è**s, expr**è**s, l**à**, l**à**-bas : accent grave\n- bient**ô**t : accent circonflexe, comme **tôt**",
          "**différemment** : deux **f**, et **emm** qui se dit « am »."
        ],
        "examples": [
          "Je finirai **bientôt**, **après** le goûter.",
          "🧠 **là** avec un accent montre un endroit ; **la** sans accent va devant un nom : **la** porte."
        ]
      },
      "exercises": [
        {
          "id": "11e5cd49-3933-4213-8f5e-7b75b2331f67",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "sauf",
              "right": "à part"
            },
            {
              "left": "trop",
              "right": "plus qu'il ne faut"
            },
            {
              "left": "assez",
              "right": "suffisamment"
            },
            {
              "left": "bientôt",
              "right": "dans peu de temps"
            },
            {
              "left": "ainsi",
              "right": "de cette façon"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "2e29cb2d-1d59-4776-b6bc-a1444d293933",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "différemmant",
            "différament",
            "différemment",
            "diférremment"
          ],
          "answer": 2,
          "explanation": "**différemment** : deux **f** et **emm**, qu'on prononce « am »."
        },
        {
          "id": "22f8d5d8-b124-47ac-b2d0-a6e9ecab5eac",
          "type": "mcq",
          "prompt": "Complète : « Il ne l'a pas fait ___ : c'était un accident. »",
          "options": [
            "express",
            "expré",
            "exprès",
            "exprés"
          ],
          "answer": 2,
          "explanation": "**exprès** (volontairement) : accent grave et **s** muet. Un **express**, c'est un train ou un café."
        },
        {
          "id": "8dd6cfd7-f7e2-44a9-9531-9ac66a28c74a",
          "type": "sort",
          "prompt": "Range chaque mot : accent grave, accent circonflexe, ou pas d'accent ?",
          "categories": [
            {
              "id": "grave",
              "label": "✏️ Accent grave (è, à)"
            },
            {
              "id": "circ",
              "label": "🎩 Accent circonflexe (ô)"
            },
            {
              "id": "aucun",
              "label": "✖️ Pas d'accent"
            }
          ],
          "items": [
            {
              "text": "après",
              "cat": "grave"
            },
            {
              "text": "exprès",
              "cat": "grave"
            },
            {
              "text": "là-bas",
              "cat": "grave"
            },
            {
              "text": "bientôt",
              "cat": "circ"
            },
            {
              "text": "chez",
              "cat": "aucun"
            },
            {
              "text": "sauf",
              "cat": "aucun"
            },
            {
              "text": "rien",
              "cat": "aucun"
            },
            {
              "text": "trop",
              "cat": "aucun"
            }
          ],
          "explanation": "Accent grave :\n- **après**\n- **exprès**\n- **là-bas**\nAccent circonflexe :\n- **bientôt**\nPas d'accent :\n- **chez**\n- **sauf**\n- **rien**\n- **trop**"
        },
        {
          "id": "0179c818-c417-4257-bf29-5838ec0b81dd",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Nous irons au parc après l'école.",
          "sentence": "Nous irons au parc ___ l'école.",
          "answers": [
            "après"
          ],
          "hint": "Le contraire de « avant ».",
          "explanation": "**après** : un seul **p**, un accent grave et un **s** muet."
        },
        {
          "id": "7357231c-68e8-4d47-8268-b6c498be3364",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il fait trop chaud pour courir.",
          "sentence": "Il fait ___ chaud pour courir.",
          "answers": [
            "trop"
          ],
          "hint": "Plus qu'il ne faut.",
          "explanation": "**trop** finit par un **p** muet."
        },
        {
          "id": "848dce70-dd04-4455-a317-4ef9d67e3d9f",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Je dors chez ma grand-mère ce soir.",
          "sentence": "Je dors ___ ma grand-mère ce soir.",
          "answers": [
            "chez"
          ],
          "hint": "Dans la maison de…",
          "explanation": "**chez** finit par un **z** muet."
        },
        {
          "id": "a1d742a1-da01-40f4-888a-a7dfb14adb06",
          "type": "mcq",
          "prompt": "Complète : « Ton cahier est ___, sur la table. »",
          "options": [
            "la",
            "las",
            "l'a",
            "là"
          ],
          "answer": 3,
          "explanation": "**là** avec un accent grave montre un endroit. **la** sans accent va devant un nom : **la** table."
        },
        {
          "id": "d8fef0be-3eb5-40de-ae1b-fb10ee4d762f",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 2 qui veut dire « à part ».",
          "sentence": "Tout le monde est venu, ___ Paul qui était malade.",
          "answers": [
            "sauf"
          ],
          "explanation": "**sauf** = à part. Il finit par un **f**."
        },
        {
          "id": "56ef3662-6db1-46b8-b96d-76e7ba6dbbf8",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 2 qui veut dire « de cette façon ».",
          "sentence": "Tiens ton crayon ___, entre le pouce et l'index.",
          "answers": [
            "ainsi"
          ],
          "explanation": "**ainsi** = de cette façon : **ain** comme dans **main**."
        },
        {
          "id": "0f8f3392-9a67-424e-99b8-4b0d6ab8c23b",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Le",
            "spectacle",
            "va",
            "bientot",
            "commencer",
            "."
          ],
          "wrongIndex": 3,
          "correction": "bientôt",
          "explanation": "**bientôt** prend un accent circonflexe sur le dernier **o**, comme **tôt**."
        },
        {
          "id": "68d0feb4-7be1-4112-912f-f6ae550e6559",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "n'y",
            "a",
            "rien",
            "à",
            "voir",
            "labas",
            "."
          ],
          "wrongIndex": 6,
          "correction": "là-bas",
          "explanation": "**là-bas** : un accent grave sur **là** et un trait d'union."
        }
      ]
    },
    {
      "id": "liste-3",
      "title": "Liste 3",
      "subtitle": "De « avec » à « voici »",
      "icon": "3️⃣",
      "color": "#7C3AED",
      "lesson": {
        "title": "Les 12 mots de la liste 3",
        "points": [
          "Liste 3 :\n- avec\n- ailleurs\n- ceci\n- cela\n- donc\n- généralement\n- jamais\n- malgré\n- puisque\n- quelquefois\n- selon\n- voici",
          "Lettre muette à la fin :\n- ailleur**s**\n- jamai**s**\n- quelquefoi**s**",
          "En un seul mot :\n- **quelquefois**\n- **puisque** (puisqu'il devant une voyelle)",
          "Les accents :\n- g**é**n**é**ralement et malgr**é** : accent aigu\n- **cela** : pas d'accent"
        ],
        "examples": [
          "**Puisque** tu as fini, tu peux jouer **avec** nous.",
          "🧠 **ceci**, **cela** : un **c** sans cédille, et pas d'accent sur **cela**."
        ]
      },
      "exercises": [
        {
          "id": "57409ef4-c328-4b7d-a842-a70df4264d16",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "ailleurs",
              "right": "dans un autre endroit"
            },
            {
              "left": "quelquefois",
              "right": "de temps en temps"
            },
            {
              "left": "généralement",
              "right": "le plus souvent"
            },
            {
              "left": "jamais",
              "right": "à aucun moment"
            },
            {
              "left": "selon",
              "right": "d'après"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs lettres muettes et leurs accents."
        },
        {
          "id": "54d79d11-8291-43a0-8117-43f0b9a26071",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "quelque-fois",
            "quelquefoi",
            "quelquefois",
            "quelquesfois"
          ],
          "answer": 2,
          "explanation": "**quelquefois** (de temps en temps) s'écrit en **un seul mot**, avec un **s** muet."
        },
        {
          "id": "475575fe-0ac5-4c75-9783-15f0a2eea2b7",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "celà",
            "sela",
            "cella",
            "cela"
          ],
          "answer": 3,
          "explanation": "**cela** ne prend **pas d'accent**, contrairement à **là**."
        },
        {
          "id": "ba795d90-16f3-4a07-875b-84b9b626d21d",
          "type": "sort",
          "prompt": "Range chaque mot : combien de fois, pour montrer, ou pour relier deux idées ?",
          "categories": [
            {
              "id": "fois",
              "label": "🔁 Combien de fois ?"
            },
            {
              "id": "montrer",
              "label": "👉 Pour montrer"
            },
            {
              "id": "relier",
              "label": "🔗 Pour relier deux idées"
            }
          ],
          "items": [
            {
              "text": "jamais",
              "cat": "fois"
            },
            {
              "text": "quelquefois",
              "cat": "fois"
            },
            {
              "text": "généralement",
              "cat": "fois"
            },
            {
              "text": "voici",
              "cat": "montrer"
            },
            {
              "text": "ceci",
              "cat": "montrer"
            },
            {
              "text": "cela",
              "cat": "montrer"
            },
            {
              "text": "puisque",
              "cat": "relier"
            },
            {
              "text": "donc",
              "cat": "relier"
            }
          ],
          "explanation": "Combien de fois :\n- **jamais**\n- **quelquefois**\n- **généralement**\nPour montrer :\n- **voici**\n- **ceci**\n- **cela**\nPour relier deux idées :\n- **puisque**\n- **donc**"
        },
        {
          "id": "0a8f4a57-f708-47d2-b0a7-58d574593012",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Je viens avec toi à la bibliothèque.",
          "sentence": "Je viens ___ toi à la bibliothèque.",
          "answers": [
            "avec"
          ],
          "hint": "Le contraire de « sans ».",
          "explanation": "**avec** finit par un **c**."
        },
        {
          "id": "bec6cd26-fadd-4cb6-bf9a-31c04c9347af",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il ne ment jamais à ses amis.",
          "sentence": "Il ne ment ___ à ses amis.",
          "answers": [
            "jamais"
          ],
          "hint": "À aucun moment.",
          "explanation": "**jamais** : **ai** et un **s** muet."
        },
        {
          "id": "2766dd64-7631-46d3-ba6b-f44f7782d71c",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Nous sommes sortis malgré la pluie.",
          "sentence": "Nous sommes sortis ___ la pluie.",
          "answers": [
            "malgré"
          ],
          "hint": "Même s'il y a…",
          "explanation": "**malgré** : un accent aigu sur le **é** final."
        },
        {
          "id": "14b4b381-1c81-404c-95b3-b5003810ae91",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 3 qui veut dire « dans un autre endroit ».",
          "sentence": "Ce restaurant est fermé, allons manger ___.",
          "answers": [
            "ailleurs"
          ],
          "explanation": "**ailleurs** : deux **l** et un **s** muet."
        },
        {
          "id": "e7302a43-f5eb-48ae-a346-ad2880887c5a",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 3.",
          "sentence": "Il fait nuit, ___ j'allume la lampe.",
          "answers": [
            "donc"
          ],
          "explanation": "**donc** annonce une conséquence. Il finit par un **c**.",
          "hint": "Il annonce une conséquence."
        },
        {
          "id": "8b5d2f16-f4bb-443a-98f1-89cecf84314f",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 3.",
          "sentence": "___ tu as fini tes devoirs, tu peux jouer.",
          "answers": [
            "puisque"
          ],
          "explanation": "**puisque** donne la cause et s'écrit **en un seul mot** (puisqu'il devant une voyelle).",
          "hint": "Il donne la cause, en un seul mot."
        },
        {
          "id": "92b1257c-c69b-40a8-89ee-50ace9be0b2c",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Nous",
            "partons",
            "généralemant",
            "en",
            "vacances",
            "en",
            "juillet",
            "."
          ],
          "wrongIndex": 2,
          "correction": "généralement",
          "explanation": "**généralement** : deux accents aigus, et **ment** à la fin."
        },
        {
          "id": "c60a176c-00c0-44c5-89f3-550c24840a92",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Voisi",
            "mon",
            "nouveau",
            "vélo",
            "!"
          ],
          "wrongIndex": 0,
          "correction": "Voici",
          "explanation": "**voici** s'écrit avec un **c** : **voi** + **ci**, comme **ceci**."
        }
      ]
    },
    {
      "id": "liste-4",
      "title": "Liste 4",
      "subtitle": "De « au-dessus » à « voilà »",
      "icon": "4️⃣",
      "color": "#B45309",
      "lesson": {
        "title": "Les 12 mots de la liste 4",
        "points": [
          "Liste 4 :\n- au-dessus\n- au-dessous\n- combien\n- comme\n- dont\n- guère\n- hélas\n- jusque\n- parce que\n- parmi\n- sinon\n- voilà",
          "Un trait d'union :\n- au-dessus\n- au-dessous\nMais **parce que** s'écrit en deux mots (parce qu'il).",
          "Les accents :\n- gu**è**re et voil**à** : accent grave\n- h**é**las : accent aigu, et on entend le **s**",
          "**jusque** devient **jusqu'** devant une voyelle : jusqu'à demain, jusqu'ici."
        ],
        "examples": [
          "L'avion vole **au-dessus** des nuages.",
          "🧠 au-de**ss**us, au-de**ss**ous : deux **s**, comme dans **dessus** et **dessous**."
        ]
      },
      "exercises": [
        {
          "id": "a42c07c7-1f24-4aa0-ad5b-95ab5ba734a0",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "guère",
              "right": "pas beaucoup (ne… guère)"
            },
            {
              "left": "parmi",
              "right": "au milieu de"
            },
            {
              "left": "sinon",
              "right": "autrement"
            },
            {
              "left": "hélas",
              "right": "malheureusement"
            },
            {
              "left": "combien",
              "right": "quelle quantité ?"
            }
          ],
          "explanation": "Ces mots ne changent jamais : on les apprend avec leurs accents et leurs traits d'union."
        },
        {
          "id": "4416ec9b-26a9-4611-94f1-fd64db4eec92",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "o-dessus",
            "au dessus",
            "au-dessus",
            "au-dessu"
          ],
          "answer": 2,
          "explanation": "**au-dessus** : un trait d'union, deux **s** et un **s** muet à la fin."
        },
        {
          "id": "0662b6e9-545d-474f-a8a7-806cc2824bc2",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "parse que",
            "parsque",
            "parce que",
            "parceque"
          ],
          "answer": 2,
          "explanation": "**parce que** s'écrit en **deux mots**."
        },
        {
          "id": "d36d8aa5-d206-441c-8d0e-ce9f983f9202",
          "type": "sort",
          "prompt": "Range chaque mot : un trait d'union, un accent, ou deux mots ?",
          "categories": [
            {
              "id": "trait",
              "label": "➖ Un trait d'union"
            },
            {
              "id": "accent",
              "label": "✏️ Un accent"
            },
            {
              "id": "deux",
              "label": "✌️ Deux mots"
            }
          ],
          "items": [
            {
              "text": "au-dessus",
              "cat": "trait"
            },
            {
              "text": "au-dessous",
              "cat": "trait"
            },
            {
              "text": "guère",
              "cat": "accent"
            },
            {
              "text": "hélas",
              "cat": "accent"
            },
            {
              "text": "voilà",
              "cat": "accent"
            },
            {
              "text": "parce que",
              "cat": "deux"
            }
          ],
          "explanation": "Un trait d'union :\n- **au-dessus**\n- **au-dessous**\nUn accent :\n- **guère**\n- **hélas**\n- **voilà**\nDeux mots :\n- **parce que**"
        },
        {
          "id": "0c7e1f2a-f733-44ff-a745-0480cd3e3fa8",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Combien de billes as-tu ?",
          "sentence": "___ de billes as-tu ?",
          "answers": [
            "combien"
          ],
          "hint": "Quelle quantité ?",
          "explanation": "**combien** : **m** devant **b**, et **ien** à la fin."
        },
        {
          "id": "6db0ac85-46c9-405e-9c21-1913a406eb1c",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Il court comme un lapin.",
          "sentence": "Il court ___ un lapin.",
          "answers": [
            "comme"
          ],
          "hint": "Il sert à comparer.",
          "explanation": "**comme** : deux **m**."
        },
        {
          "id": "1ed30459-81db-4295-b349-586a8253577c",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "Je cherche mon ami parmi les élèves.",
          "sentence": "Je cherche mon ami ___ les élèves.",
          "answers": [
            "parmi"
          ],
          "hint": "Au milieu de.",
          "explanation": "**parmi** ne prend jamais de **s** à la fin."
        },
        {
          "id": "0d3a9b0e-9fb3-49aa-be6a-116db03b9de6",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 4 qui veut dire « malheureusement ».",
          "sentence": "___, le match a été annulé à cause de la pluie.",
          "answers": [
            "hélas"
          ],
          "explanation": "**hélas** : un accent aigu sur le **é**, et on prononce le **s** final."
        },
        {
          "id": "9bfaa897-629c-4ae7-b2ca-35b5bf0b1958",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 4.",
          "sentence": "Dépêche-toi, ___ tu vas rater le bus !",
          "answers": [
            "sinon"
          ],
          "explanation": "**sinon** = autrement : **si** + **non**, en un seul mot.",
          "hint": "Autrement, si tu ne le fais pas."
        },
        {
          "id": "7c731855-0339-4802-bf3a-31b5f412746e",
          "type": "mcq",
          "prompt": "Complète : « Il n'a ___ dormi cette nuit. »",
          "options": [
            "guère",
            "guerre",
            "gère",
            "guèrre"
          ],
          "answer": 0,
          "explanation": "**guère** (ne… guère = pas beaucoup) : accent grave et un seul **r**. La **guerre**, c'est un combat."
        },
        {
          "id": "70e4bc70-cbf3-48be-990b-73bbb9d68c33",
          "type": "mcq",
          "prompt": "Complète : « Nous marchons ___ la rivière. »",
          "options": [
            "jusk'à",
            "jusqu'à",
            "jusca",
            "jusque à"
          ],
          "answer": 1,
          "explanation": "Devant une voyelle, **jusque** devient **jusqu'** : **jusqu'à** la rivière."
        },
        {
          "id": "1bc5542a-9ff1-42de-9756-49f4fb413f08",
          "type": "fill",
          "prompt": "Complète avec un mot de la liste 4.",
          "sentence": "Voici le livre ___ je t'ai parlé.",
          "answers": [
            "dont"
          ],
          "explanation": "**dont** remplace un nom précédé de **de** : je t'ai parlé **de** ce livre. Il finit par un **t**.",
          "hint": "Il remplace « de ce livre »."
        },
        {
          "id": "b01bfa73-7827-474c-ab85-1ab347e5643c",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Voila",
            "le",
            "train",
            "qui",
            "arrive",
            "!"
          ],
          "wrongIndex": 0,
          "correction": "Voilà",
          "explanation": "**voilà** prend un accent grave sur le **a**."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le grand défi",
      "subtitle": "Les 48 mots des listes 1 à 4",
      "icon": "🏆",
      "color": "#BE123C",
      "draw": 12,
      "lesson": {
        "title": "Le grand défi",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Pense aux pièges :\n- les lettres muettes à la fin\n- les accents\n- les traits d'union\n- les mots en un seul morceau ou en deux"
        ],
        "examples": [
          "**quelquefois** (un mot), **parce que** (deux mots), **au-dessus** (trait d'union)."
        ]
      },
      "exercises": [
        {
          "id": "42bdb1cf-14e9-4e15-883f-74f0e1942cee",
          "type": "question",
          "prompt": "Écris correctement ce mot : « boucoup ».",
          "answers": [
            "beaucoup"
          ],
          "explanation": "**beaucoup** : **eau** et un **p** muet (liste 1)."
        },
        {
          "id": "37cd73f8-9d1d-4b13-8e08-11e0da563a94",
          "type": "question",
          "prompt": "Complète avec le contraire de « avec » : « Il est parti ___ son manteau. »",
          "answers": [
            "sans"
          ],
          "explanation": "**sans** : **an** et un **s** muet (liste 1)."
        },
        {
          "id": "84bb1eb8-f16e-4ac3-978b-9ed6f5c8bf69",
          "type": "question",
          "prompt": "Écris le mot de la liste 1 qui veut dire « pourtant ».",
          "answers": [
            "cependant"
          ],
          "explanation": "**cependant** : **ce** + **pen** + **dant**, en un seul mot (liste 1)."
        },
        {
          "id": "edd07847-e5e0-43ed-9a73-4e877d01b975",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « tout le temps » : « Je mets ___ mon casque à vélo. »",
          "answers": [
            "toujours"
          ],
          "explanation": "**toujours** : un **s** muet à la fin (liste 1)."
        },
        {
          "id": "641da665-f922-41bd-bdf6-fd13debe4d61",
          "type": "question",
          "prompt": "Écris correctement : « a traver » (en passant au milieu de).",
          "answers": [
            "à travers"
          ],
          "explanation": "**à travers** : deux mots, un accent sur **à** et un **s** muet (liste 1)."
        },
        {
          "id": "24e36b85-ecbb-4731-b2dc-56409c3e9cc9",
          "type": "question",
          "prompt": "Complète : « Il faut être gentil ___ les plus petits. »",
          "answers": [
            "envers"
          ],
          "explanation": "**envers** = à l'égard de. **vers** indique une direction (liste 1)."
        },
        {
          "id": "1b8ac70b-e0f3-4820-8bb8-4fc82d0db2ed",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « à quel moment » : « ___ il pleut, nous jouons à l'intérieur. »",
          "answers": [
            "quand"
          ],
          "explanation": "**quand** finit par un **d** muet (liste 1)."
        },
        {
          "id": "8e2f1023-5b2f-4b2b-9323-78c7a53fdd21",
          "type": "question",
          "prompt": "Écris correctement : « diférament » (d'une autre façon).",
          "answers": [
            "différemment"
          ],
          "explanation": "**différemment** : deux **f** et **emm** (liste 2)."
        },
        {
          "id": "1ef7988b-5b43-4ef4-8504-0cf8a34a04b7",
          "type": "question",
          "prompt": "Complète : « Il ne l'a pas fait ___ : c'était un accident. »",
          "answers": [
            "exprès"
          ],
          "explanation": "**exprès** : accent grave et **s** muet (liste 2)."
        },
        {
          "id": "ccb82991-daac-4a08-96cc-5568b6a964d0",
          "type": "question",
          "prompt": "Écris le mot de la liste 2 qui veut dire « suffisamment ».",
          "answers": [
            "assez"
          ],
          "explanation": "**assez** : deux **s** et un **z** muet (liste 2)."
        },
        {
          "id": "dd08d6e2-701b-425f-872a-d7e2d0d13c7b",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « dans peu de temps » : « Le spectacle va ___ commencer. »",
          "answers": [
            "bientôt"
          ],
          "explanation": "**bientôt** : accent circonflexe, comme **tôt** (liste 2)."
        },
        {
          "id": "3eb62779-8639-4300-8419-63232be2d6a2",
          "type": "question",
          "prompt": "Complète : « Je dors ___ ma grand-mère ce soir. »",
          "answers": [
            "chez"
          ],
          "explanation": "**chez** finit par un **z** muet (liste 2)."
        },
        {
          "id": "77f07711-2670-4c99-869e-f1aee90bf22d",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « à part » : « Tout le monde est venu, ___ Paul qui était malade. »",
          "answers": [
            "sauf"
          ],
          "explanation": "**sauf** = à part (liste 2)."
        },
        {
          "id": "29931d77-7ae6-4273-8fea-fc0ad3d50a71",
          "type": "question",
          "prompt": "Écris correctement : « labas » (un endroit éloigné).",
          "answers": [
            "là-bas"
          ],
          "explanation": "**là-bas** : accent grave et trait d'union (liste 2)."
        },
        {
          "id": "749d4dad-ec6a-4ac0-b50d-72c631254b8f",
          "type": "question",
          "prompt": "Écris correctement : « quelque fois » (de temps en temps).",
          "answers": [
            "quelquefois"
          ],
          "explanation": "**quelquefois** s'écrit en un seul mot (liste 3)."
        },
        {
          "id": "b6c378ff-deab-4e51-a916-cd2eb0ba565d",
          "type": "question",
          "prompt": "Écris correctement : « celà ».",
          "answers": [
            "cela"
          ],
          "explanation": "**cela** ne prend pas d'accent (liste 3)."
        },
        {
          "id": "2e67670e-5ee7-4992-8a30-1d9b87054ecf",
          "type": "question",
          "prompt": "Complète : « Nous sommes sortis ___ la pluie. »",
          "answers": [
            "malgré"
          ],
          "explanation": "**malgré** : accent aigu sur le **é** final (liste 3)."
        },
        {
          "id": "1833b203-7e7a-44fb-97eb-53aa886ba938",
          "type": "question",
          "prompt": "Écris le mot de la liste 3 qui veut dire « dans un autre endroit ».",
          "answers": [
            "ailleurs"
          ],
          "explanation": "**ailleurs** : deux **l** et un **s** muet (liste 3)."
        },
        {
          "id": "64e4a83f-a8f7-4f8d-b962-b701e2bb3ae6",
          "type": "question",
          "prompt": "Complète avec un mot qui donne la cause : « ___ tu as fini tes devoirs, tu peux jouer. »",
          "answers": [
            "puisque"
          ],
          "explanation": "**puisque** s'écrit en un seul mot (liste 3)."
        },
        {
          "id": "310494c7-6af8-4797-bb3c-1025f10a8875",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « à aucun moment » : « Il ne ment ___ à ses amis. »",
          "answers": [
            "jamais"
          ],
          "explanation": "**jamais** : **ai** et un **s** muet (liste 3)."
        },
        {
          "id": "329c6a84-2c7e-4b4b-bb40-1f56c9376fa2",
          "type": "question",
          "prompt": "Écris le mot de la liste 3 qui veut dire « le plus souvent ».",
          "answers": [
            "généralement"
          ],
          "explanation": "**généralement** : deux accents aigus (liste 3)."
        },
        {
          "id": "a63640af-80e3-4054-a70f-a98f0022e1f1",
          "type": "question",
          "prompt": "Complète avec un mot qui annonce une conséquence : « Il fait nuit, ___ j'allume la lampe. »",
          "answers": [
            "donc"
          ],
          "explanation": "**donc** finit par un **c** (liste 3)."
        },
        {
          "id": "2c908418-93b7-499d-a3f6-3d1ba40c7c68",
          "type": "question",
          "prompt": "Écris correctement : « au dessus ».",
          "answers": [
            "au-dessus"
          ],
          "explanation": "**au-dessus** : un trait d'union et deux **s** (liste 4)."
        },
        {
          "id": "c0a6949c-2b75-4ee2-8867-a64bd492b078",
          "type": "question",
          "prompt": "Écris correctement : « parceque ».",
          "answers": [
            "parce que"
          ],
          "explanation": "**parce que** s'écrit en deux mots (liste 4)."
        },
        {
          "id": "748b67b7-f20a-4131-953e-2bf40ab43569",
          "type": "question",
          "prompt": "Écris le mot de la liste 4 qui veut dire « malheureusement ».",
          "answers": [
            "hélas"
          ],
          "explanation": "**hélas** : accent aigu sur le **é** (liste 4)."
        },
        {
          "id": "dff29b81-15ac-44a7-b6d0-37fdc8a87309",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « autrement » : « Dépêche-toi, ___ tu vas rater le bus ! »",
          "answers": [
            "sinon"
          ],
          "explanation": "**sinon** : **si** + **non**, en un seul mot (liste 4)."
        },
        {
          "id": "f89a3b28-c509-4e8b-9dbc-f6d31f304fa9",
          "type": "question",
          "prompt": "Complète avec un mot qui veut dire « au milieu de » : « Je cherche mon ami ___ les élèves. »",
          "answers": [
            "parmi"
          ],
          "explanation": "**parmi** ne prend jamais de **s** (liste 4)."
        },
        {
          "id": "ccdad3ab-c19f-41f8-89d2-80cda96d0af8",
          "type": "question",
          "prompt": "Complète : « Il n'a ___ dormi cette nuit. » (pas beaucoup)",
          "answers": [
            "guère"
          ],
          "explanation": "**guère** : accent grave, un seul **r** (liste 4)."
        },
        {
          "id": "c5d1ea67-62dd-485e-9fa0-49d59dcac36d",
          "type": "question",
          "prompt": "Complète avec un mot qui demande une quantité : « ___ de billes as-tu ? »",
          "answers": [
            "combien"
          ],
          "explanation": "**combien** : **m** devant **b** (liste 4)."
        },
        {
          "id": "19ca040f-158d-4eb5-bfb5-9547ddaa8a99",
          "type": "question",
          "prompt": "Écris correctement : « voila ».",
          "answers": [
            "voilà"
          ],
          "explanation": "**voilà** : accent grave sur le **a** (liste 4)."
        }
      ]
    }
  ]
});
