/* Pack « Types et formes de phrases » — français CM2 (path: cm2/francais/types-et-formes-de-phrases).
   Format : voir packs/README.md.
   Source : cahier de CM2 (leçon « Les types de phrases », fiche « Les signes de ponctuation ») et manuel,
   chapitre « 8 — Les types de phrases » (exercices 1 à 17, « Je retiens » sur les formes affirmative et négative).
   Phrases d'exercice reformulées ou reprises du manuel. Le type se reconnait à la construction : une phrase
   impérative a un verbe à l'impératif sans sujet ; « Tu dois porter un bonnet » donne un conseil mais reste
   déclarative (piège expliqué dans le monde 4 et le boss). */
window.registerPack({
  "path": "cm2/francais/types-et-formes-de-phrases",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Types et formes de phrases",
    "description": "Phrases déclaratives, interrogatives et impératives, formes négative et exclamative, ponctuation et dialogue.",
    "icon": "💬",
    "color": "#1D4ED8"
  },
  "worlds": [
    {
      "id": "ponctuation",
      "title": "La phrase et la ponctuation",
      "subtitle": "Majuscule, point, dialogue",
      "icon": "✍️",
      "color": "#0369A1",
      "lesson": {
        "title": "Qu'est-ce qu'une phrase ?",
        "points": [
          "Une **phrase** est une suite de mots qui a un **sens**. Elle commence par une **majuscule** et finit par un **point**.",
          "Les points :\n- **.** termine une phrase qui raconte\n- **?** termine une question\n- **!** exprime la surprise, l'énervement, ou donne un ordre\n- **…** laisse la phrase en suspens",
          "Dans un **dialogue** :\n- les **guillemets** « » ouvrent et ferment le dialogue\n- un **tiret** (-) montre qu'une autre personne parle"
        ],
        "examples": [
          "« Tu viens au parc ?\n- Oui, j'arrive ! » répond Léo."
        ]
      },
      "exercises": [
        {
          "id": "9272feaf-f0b6-4bd1-be90-605f8ca79e3d",
          "type": "mcq",
          "prompt": "Quelle suite de mots est une phrase bien écrite ?",
          "options": [
            "le chat dort sur le canapé",
            "dort chat le canapé sur",
            "Le chat dort sur le canapé.",
            "Le chat sur le."
          ],
          "answer": 2,
          "explanation": "Une phrase :\n- a un **sens**\n- commence par une **majuscule**\n- finit par un **point**"
        },
        {
          "id": "1eb26c0c-298b-491f-8135-837866a00d31",
          "type": "match",
          "prompt": "Relie chaque signe à son rôle.",
          "pairs": [
            {
              "left": ".",
              "right": "termine une phrase qui raconte"
            },
            {
              "left": "?",
              "right": "termine une question"
            },
            {
              "left": "!",
              "right": "exprime la surprise ou un ordre"
            },
            {
              "left": "« »",
              "right": "ouvrent et ferment un dialogue"
            }
          ],
          "explanation": "Chaque signe a un rôle :\n- **.** raconte\n- **?** questionne\n- **!** s'exclame\n- **« »** encadrent le dialogue"
        },
        {
          "id": "57e86249-0321-46ba-a95b-9d25ac721032",
          "type": "mcq",
          "prompt": "Quel signe termine cette phrase : « Quel âge as-tu… » ?",
          "options": [
            "!",
            ".",
            "?"
          ],
          "answer": 2,
          "explanation": "C'est une question : elle finit par un **point d'interrogation**."
        },
        {
          "id": "9064838d-35ad-42af-9c7b-c7ef8f6e6c1a",
          "type": "mcq",
          "prompt": "« Ta sœur a déjà dix ans… » On veut montrer la surprise. Quel signe met-on à la fin ?",
          "options": [
            "!",
            ".",
            "?"
          ],
          "answer": 0,
          "explanation": "La surprise s'exprime avec un **point d'exclamation** : Ta sœur a déjà dix ans !"
        },
        {
          "id": "246f8310-03c2-4680-bd36-96405a2af0e4",
          "type": "sort",
          "prompt": "Range chaque phrase selon le signe qui la termine.",
          "categories": [
            {
              "id": "point",
              "label": ". Point"
            },
            {
              "id": "inter",
              "label": "? Point d'interrogation"
            },
            {
              "id": "excl",
              "label": "! Point d'exclamation"
            }
          ],
          "items": [
            {
              "text": "Où habites-tu",
              "cat": "inter"
            },
            {
              "text": "Est-ce que tu viens",
              "cat": "inter"
            },
            {
              "text": "Quelle belle journée",
              "cat": "excl"
            },
            {
              "text": "Comme il fait chaud",
              "cat": "excl"
            },
            {
              "text": "Il pleut depuis ce matin",
              "cat": "point"
            },
            {
              "text": "Mon frère a dix ans",
              "cat": "point"
            }
          ],
          "explanation": "Une question finit par **?**. Un sentiment fort, par **!**. Une information, par **.**"
        },
        {
          "id": "b8c6ba4e-7052-49f7-ad03-fe1f8cb39c21",
          "type": "spot",
          "prompt": "Touche le mot qui devrait commencer par une majuscule.",
          "tokens": [
            "hier",
            ",",
            "nous",
            "sommes",
            "allés",
            "à",
            "la",
            "plage",
            "."
          ],
          "wrongIndex": 0,
          "correction": "Hier",
          "explanation": "Une phrase commence toujours par une **majuscule** : **Hier**, nous sommes allés à la plage."
        },
        {
          "id": "d11dcfc0-f9dd-4384-b548-c6f2289c85a9",
          "type": "mcq",
          "prompt": "Dans un dialogue, que montre le tiret (-) ?",
          "options": [
            "qu'une autre personne prend la parole",
            "un mot oublié",
            "une question",
            "la fin de la phrase"
          ],
          "answer": 0,
          "explanation": "Le **tiret** annonce un changement de personne qui parle."
        },
        {
          "id": "e2479a55-ac2d-43de-a6c2-5e55762411d2",
          "type": "mcq",
          "prompt": "Quels signes ouvrent et ferment un dialogue ?",
          "options": [
            "les parenthèses ( )",
            "les guillemets « »",
            "les tirets -",
            "les points …"
          ],
          "answer": 1,
          "explanation": "Les **guillemets** « » ouvrent et ferment le dialogue ; les tirets marquent chaque réplique."
        }
      ]
    },
    {
      "id": "declarative",
      "title": "La phrase déclarative",
      "subtitle": "Donner une information",
      "icon": "📝",
      "color": "#0F766E",
      "lesson": {
        "title": "La phrase déclarative",
        "points": [
          "La phrase **déclarative** sert à donner une **information**, une **opinion** ou une **description**.",
          "Elle se termine par un **point** (.)."
        ],
        "examples": [
          "Le liquide devient vert après 30 secondes.",
          "L'eau bout à 100 degrés."
        ]
      },
      "exercises": [
        {
          "id": "46cd2820-79cc-488b-bb22-558c571702e9",
          "type": "mcq",
          "prompt": "Quelle phrase est déclarative ?",
          "options": [
            "Le microscope permet d'observer des détails.",
            "Range ton téléphone.",
            "Observe la solution.",
            "Est-ce que l'eau est potable ?"
          ],
          "answer": 0,
          "explanation": "Elle donne une **information** et finit par un point : phrase **déclarative**."
        },
        {
          "id": "03c57499-c104-4e8a-8fb2-dea85727e725",
          "type": "mcq",
          "prompt": "Tu veux donner une information précise sur ce que tu observes. Quelle phrase choisis-tu ?",
          "options": [
            "Regarde ce qu'il se passe !",
            "Le liquide devient vert après 30 secondes.",
            "Est-ce que le liquide change de couleur ?"
          ],
          "answer": 1,
          "explanation": "Pour informer, on utilise une phrase **déclarative** : elle dit ce qu'on observe."
        },
        {
          "id": "68c43e3a-e8f1-42aa-adb3-0f19c9b3b0e8",
          "type": "mcq",
          "prompt": "Une phrase déclarative sert à…",
          "options": [
            "poser une question",
            "donner une information",
            "donner un ordre"
          ],
          "answer": 1,
          "explanation": "La phrase **déclarative** donne une information, une opinion ou une description."
        },
        {
          "id": "22756f50-f6c2-414c-a434-e95d477cecc2",
          "type": "sort",
          "prompt": "Range chaque phrase : déclarative ou pas ?",
          "categories": [
            {
              "id": "decl",
              "label": "📝 Déclarative"
            },
            {
              "id": "autre",
              "label": "✖️ Pas déclarative"
            }
          ],
          "items": [
            {
              "text": "L'eau bout à 100 degrés.",
              "cat": "decl"
            },
            {
              "text": "Mon voisin entre dans son allée.",
              "cat": "decl"
            },
            {
              "text": "Il aime les mathématiques.",
              "cat": "decl"
            },
            {
              "text": "Ferme la fenêtre.",
              "cat": "autre"
            },
            {
              "text": "As-tu fini ?",
              "cat": "autre"
            },
            {
              "text": "Viens ici.",
              "cat": "autre"
            }
          ],
          "explanation": "Les phrases déclaratives donnent une information. Les autres posent une question (?) ou donnent un ordre (verbe à l'impératif)."
        },
        {
          "id": "5758b2cd-5b30-4c42-9ec7-3c1d9cc052de",
          "type": "order",
          "prompt": "Transforme en phrase déclarative : « Est-ce que la voiture est cassée ? »",
          "words": [
            "La",
            "voiture",
            "est",
            "cassée",
            "."
          ],
          "translation": "La voiture est cassée.",
          "explanation": "On enlève **est-ce que** et le point d'interrogation : La voiture est cassée.",
          "distractors": [
            "Est-ce",
            "que",
            "?"
          ]
        },
        {
          "id": "aeb0ecba-9579-44ba-b867-459127cec018",
          "type": "fill",
          "prompt": "Transforme en phrase déclarative.",
          "sentence": "« As-tu fini tes calculs ? » → Tu ___ fini tes calculs.",
          "answers": [
            "as"
          ],
          "explanation": "Dans la phrase déclarative, le sujet revient devant le verbe : **Tu as** fini tes calculs."
        },
        {
          "id": "43aff32c-b0e2-4a08-ba2a-8be1c80961a6",
          "type": "mcq",
          "prompt": "Par quel signe se termine une phrase déclarative ?",
          "options": [
            "un point",
            "un point d'interrogation",
            "des guillemets"
          ],
          "answer": 0,
          "explanation": "La phrase déclarative se termine par un **point**."
        }
      ]
    },
    {
      "id": "interrogative",
      "title": "La phrase interrogative",
      "subtitle": "Poser une question",
      "icon": "❓",
      "color": "#7C3AED",
      "lesson": {
        "title": "La phrase interrogative",
        "points": [
          "La phrase **interrogative** sert à poser une **question**. Elle se termine par un **point d'interrogation** (?).",
          "Trois façons de poser la même question :\n- l'intonation : Tu viens ?\n- **est-ce que** : Est-ce que tu viens ?\n- l'**inversion** du sujet : Viens-tu ?",
          "À l'inversion, un **trait d'union** relie le verbe et le sujet. Entre deux voyelles, on ajoute **-t-** : A-t-elle fini ? Invente-t-il ?"
        ],
        "examples": [
          "Au passé composé, le sujet se met après l'auxiliaire : **As-tu** fini tes calculs ?"
        ]
      },
      "exercises": [
        {
          "id": "51c4a51c-ee35-43e1-98a4-8f98884e14d1",
          "type": "mcq",
          "prompt": "Quelle phrase est interrogative ?",
          "options": [
            "La solution change de couleur.",
            "La solution change-t-elle de couleur ?",
            "Observe si la solution change de couleur."
          ],
          "answer": 1,
          "explanation": "Elle pose une question et finit par **?** : phrase **interrogative**."
        },
        {
          "id": "adbce5a3-b2ef-4354-9fb7-b3e9473e2fd9",
          "type": "sort",
          "prompt": "Range chaque question selon sa construction.",
          "categories": [
            {
              "id": "into",
              "label": "🎵 Intonation"
            },
            {
              "id": "esque",
              "label": "❔ Est-ce que"
            },
            {
              "id": "inv",
              "label": "🔄 Inversion"
            }
          ],
          "items": [
            {
              "text": "Vous comprenez les consignes ?",
              "cat": "into"
            },
            {
              "text": "Tu as fini ?",
              "cat": "into"
            },
            {
              "text": "Est-ce que vous travaillez dans l'espace ?",
              "cat": "esque"
            },
            {
              "text": "Est-ce que l'eau est potable ?",
              "cat": "esque"
            },
            {
              "text": "Invente-t-elle une machine ?",
              "cat": "inv"
            },
            {
              "text": "As-tu fini tes calculs ?",
              "cat": "inv"
            }
          ],
          "explanation": "Trois constructions :\n- **intonation** : la phrase reste dans l'ordre, avec ?\n- **est-ce que** au début\n- **inversion** : le sujet passe après le verbe"
        },
        {
          "id": "3c4c826d-4fce-4c56-8536-7bdabad18ec7",
          "type": "spot",
          "prompt": "Touche le groupe de mots faux.",
          "tokens": [
            "Est-ce",
            "que",
            "avez-vous",
            "bougé",
            "?"
          ],
          "wrongIndex": 2,
          "correction": "vous avez",
          "explanation": "Avec **est-ce que**, le sujet reste devant le verbe : Est-ce que **vous avez** bougé ? (ou : Avez-vous bougé ?)"
        },
        {
          "id": "c9abafaa-37f8-47f2-b398-93051c63e176",
          "type": "mcq",
          "prompt": "Quelle question est bien écrite ?",
          "options": [
            "A-elle vérifié la position de son bras ?",
            "A-t-elle vérifié la position de son bras ?",
            "At-elle vérifié la position de son bras ?",
            "A elle vérifié la position de son bras ?"
          ],
          "answer": 1,
          "explanation": "Entre deux voyelles (**a** et **elle**), on ajoute **-t-** avec deux traits d'union : **A-t-elle**."
        },
        {
          "id": "3cfe8461-8015-4e45-b8dd-1605efd30ef5",
          "type": "mcq",
          "prompt": "Quelle question est bien écrite ?",
          "options": [
            "As-tu fait l'exposition correctement ?",
            "As-tu fais l'exposition correctement ?",
            "As fait-tu l'exposition correctement ?"
          ],
          "answer": 0,
          "explanation": "Au passé composé, le sujet se met juste après l'auxiliaire : **As-tu** fait…"
        },
        {
          "id": "13d00b1c-5a31-4fea-a250-edf8c25bee06",
          "type": "order",
          "prompt": "Pose la question avec l'inversion : « Elle invente une machine. »",
          "words": [
            "Invente-t-elle",
            "une",
            "machine",
            "?"
          ],
          "translation": "Invente-t-elle une machine ?",
          "explanation": "**invente** finit par une voyelle et **elle** commence par une voyelle : on ajoute **-t-**.",
          "distractors": [
            "Invente-elle"
          ]
        },
        {
          "id": "9d3332bc-2a35-4d26-859c-2e7d7dad06a3",
          "type": "order",
          "prompt": "Pose la question avec est-ce que : « Vous travaillez dans l'espace. »",
          "words": [
            "Est-ce",
            "que",
            "vous",
            "travaillez",
            "dans",
            "l'espace",
            "?"
          ],
          "translation": "Est-ce que vous travaillez dans l'espace ?",
          "explanation": "Avec **est-ce que**, le reste de la phrase garde son ordre.",
          "distractors": [
            "travaillez-vous"
          ]
        },
        {
          "id": "25bdf556-1132-41a2-9626-6991573e8e2a",
          "type": "fill",
          "prompt": "Pose la question avec l'inversion.",
          "sentence": "Tu as fini tes calculs. → ___ fini tes calculs ?",
          "answers": [
            "As-tu"
          ],
          "explanation": "Au passé composé, on inverse l'auxiliaire et le sujet : **As-tu** fini tes calculs ?"
        },
        {
          "id": "b2fd4a0e-2d23-4ab5-9280-45856842955e",
          "type": "mcq",
          "prompt": "Pose la question avec l'inversion : « Il contient un liquide toxique. »",
          "options": [
            "Il contient-il un liquide toxique ?",
            "Contient-il un liquide toxique ?",
            "Contient-t-il un liquide toxique ?"
          ],
          "answer": 1,
          "explanation": "**contient** finit déjà par un **t** : pas besoin d'ajouter **-t-**."
        }
      ]
    },
    {
      "id": "imperative",
      "title": "La phrase impérative",
      "subtitle": "Donner un ordre ou un conseil",
      "icon": "📢",
      "color": "#B45309",
      "lesson": {
        "title": "La phrase impérative",
        "points": [
          "La phrase **impérative** (ou injonctive) sert à donner un **ordre** ou un **conseil**, ou à exprimer une **demande**.",
          "Elle contient un verbe à l'**impératif**, **sans sujet** :\n- Range ta chambre.\n- Prenons des notes.\n- Fermez la porte.",
          "Elle finit par un **point**, ou par un **point d'exclamation** quand on exprime un sentiment : Fais attention !",
          "⚠️ Piège : une phrase peut donner un conseil **sans** être impérative. Dans « Tu **dois** porter un bonnet », le sujet **tu** est écrit : c'est une phrase **déclarative**."
        ],
        "examples": [
          "Porte un bonnet quand il neige. → impérative (pas de sujet)",
          "Tu dois porter un bonnet quand il neige. → déclarative (sujet tu)"
        ]
      },
      "exercises": [
        {
          "id": "2c9316a8-c290-4cc3-80f3-a3dc8c0cd133",
          "type": "mcq",
          "prompt": "Quelle phrase est impérative ?",
          "options": [
            "Tu ranges ton téléphone pendant le film.",
            "Range ton téléphone pendant le film.",
            "Ranges-tu ton téléphone pendant le film ?"
          ],
          "answer": 1,
          "explanation": "**Range** est à l'impératif, sans sujet : phrase **impérative**."
        },
        {
          "id": "7c05bdf1-54b5-4dfa-ac3b-4a7cd163e969",
          "type": "mcq",
          "prompt": "Tu veux donner un ordre clair. Quelle phrase choisis-tu ?",
          "options": [
            "Referme bien la boîte !",
            "Est-ce que la boîte est bien fermée ?",
            "Peut-être pourrais-tu refermer la boîte ?"
          ],
          "answer": 0,
          "explanation": "Un ordre clair : un verbe à l'**impératif** (Referme), sans sujet."
        },
        {
          "id": "119406c6-bf00-49df-9e00-7a352560d461",
          "type": "mcq",
          "prompt": "« Tu dois porter un bonnet quand il neige. » De quel type est cette phrase ?",
          "options": [
            "déclarative",
            "interrogative",
            "impérative"
          ],
          "answer": 0,
          "explanation": "Elle donne un conseil, mais elle est **déclarative** :\n- le sujet **tu** est écrit\n- **dois** est à l'indicatif, pas à l'impératif\nÀ l'impératif, il n'y a jamais de sujet : **Porte** un bonnet quand il neige."
        },
        {
          "id": "e4ad6b94-7140-4f0a-a987-3062c1de749e",
          "type": "sort",
          "prompt": "Range chaque phrase : impérative ou déclarative ?",
          "categories": [
            {
              "id": "imp",
              "label": "📢 Impérative (pas de sujet)"
            },
            {
              "id": "decl",
              "label": "📝 Déclarative (sujet écrit)"
            }
          ],
          "items": [
            {
              "text": "Porte un bonnet.",
              "cat": "imp"
            },
            {
              "text": "Mettons nos gants.",
              "cat": "imp"
            },
            {
              "text": "Fermez la porte, s'il vous plaît.",
              "cat": "imp"
            },
            {
              "text": "Tu dois porter un bonnet.",
              "cat": "decl"
            },
            {
              "text": "Il faut porter un bonnet.",
              "cat": "decl"
            },
            {
              "text": "Vous devez fermer la porte.",
              "cat": "decl"
            }
          ],
          "explanation": "Le test : y a-t-il un sujet ?\n- pas de sujet, verbe à l'impératif → **impérative**\n- un sujet (tu, il, vous) → **déclarative**, même si la phrase donne un conseil"
        },
        {
          "id": "540a0957-1052-4d40-97c9-ed4d5d7aaa30",
          "type": "order",
          "prompt": "Transforme en phrase impérative : « Peux-tu m'apporter la pince ? »",
          "words": [
            "Apporte-moi",
            "la",
            "pince",
            "."
          ],
          "translation": "Apporte-moi la pince.",
          "explanation": "À l'impératif, pas de sujet : **Apporte-moi** la pince.",
          "distractors": [
            "Peux-tu",
            "?"
          ]
        },
        {
          "id": "910df6f0-1a80-4899-a518-97d19823786a",
          "type": "mcq",
          "prompt": "« Mettons-nous ensemble pour travailler… » Quel signe met-on à la fin ?",
          "options": [
            "?",
            "."
          ],
          "answer": 1,
          "explanation": "**Mettons** est à l'impératif, sans sujet : c'est une phrase impérative, qui finit par un point. N'oublie pas le trait d'union : Mettons-**nous**."
        },
        {
          "id": "3d8bedd6-9d4f-4dae-af24-47095f93f2cc",
          "type": "fill",
          "prompt": "Complète avec le verbe refermer à l'impératif (tu).",
          "sentence": "___ bien la boîte avant de partir.",
          "answers": [
            "Referme"
          ],
          "explanation": "À l'impératif, **refermer** → **Referme**, sans s et sans sujet."
        },
        {
          "id": "88ae52ac-601c-428e-8130-03fe814e6e3a",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Ranges",
            "ton",
            "téléphone",
            "pendant",
            "le",
            "film",
            "."
          ],
          "wrongIndex": 0,
          "correction": "Range",
          "explanation": "À l'impératif, les verbes en **-er** n'ont pas de **s** : **Range** ton téléphone."
        },
        {
          "id": "345d4f79-6aec-451a-a375-edace73bf80a",
          "type": "mcq",
          "prompt": "Quelle phrase donne un conseil avec un verbe à l'impératif ?",
          "options": [
            "Bois de l'eau pendant l'effort.",
            "Il faut boire de l'eau pendant l'effort.",
            "Tu devrais boire de l'eau pendant l'effort."
          ],
          "answer": 0,
          "explanation": "**Bois** est à l'impératif, sans sujet. Les deux autres phrases donnent aussi un conseil, mais elles ont un sujet (tu, il) : elles sont déclaratives."
        }
      ]
    },
    {
      "id": "negative",
      "title": "La forme négative",
      "subtitle": "ne … pas, jamais, plus, rien…",
      "icon": "🚫",
      "color": "#BE123C",
      "lesson": {
        "title": "Affirmative ou négative",
        "points": [
          "Chaque type de phrase peut être à la forme **affirmative** ou **négative**.",
          "À la forme négative, deux mots entourent le verbe :\n- ne … pas\n- ne … plus\n- ne … jamais\n- ne … rien\n- ne … personne\n- ne … aucun (aucune)\n- ne … ni … ni",
          "Certains mots changent :\n- toujours → jamais\n- encore → plus\n- quelqu'un → personne\n- quelque chose → rien",
          "⚠️ **ne … que** est une négation partielle : « Je n'achète que des fruits » veut dire « j'achète seulement des fruits »."
        ],
        "examples": [
          "Il achète **toujours** des fruits. → Il **n'**achète **jamais** de fruits."
        ]
      },
      "exercises": [
        {
          "id": "fddbacb5-5644-4394-abc8-5cb6289d1d45",
          "type": "match",
          "prompt": "Relie chaque phrase à sa forme négative.",
          "pairs": [
            {
              "left": "Il parle à son camarade.",
              "right": "Il ne parle pas à son camarade."
            },
            {
              "left": "Il parle toujours à son camarade.",
              "right": "Il ne parle jamais à son camarade."
            },
            {
              "left": "Il parle à quelqu'un.",
              "right": "Il ne parle à personne."
            },
            {
              "left": "Il dit tout à son camarade.",
              "right": "Il ne dit rien à son camarade."
            }
          ],
          "explanation": "Les mots changent :\n- toujours → **jamais**\n- quelqu'un → **personne**\n- tout → **rien**"
        },
        {
          "id": "f844a01c-f44c-46db-8609-a226ddae1af2",
          "type": "mcq",
          "prompt": "Quelle phrase est à la forme négative ?",
          "options": [
            "Il ne faisait jamais de macarons.",
            "Fais des macarons !",
            "Il faisait souvent des macarons."
          ],
          "answer": 0,
          "explanation": "**ne … jamais** entoure le verbe : forme **négative**."
        },
        {
          "id": "43c59293-1c7e-43c0-8c4d-e33337f3d4d3",
          "type": "order",
          "prompt": "Mets à la forme négative : « Il prépare son cartable. »",
          "words": [
            "Il",
            "ne",
            "prépare",
            "pas",
            "son",
            "cartable",
            "."
          ],
          "translation": "Il ne prépare pas son cartable.",
          "explanation": "**ne** et **pas** entourent le verbe : Il **ne** prépare **pas** son cartable."
        },
        {
          "id": "cfe3b281-2d94-437b-9d6e-dfd928a9b229",
          "type": "fill",
          "prompt": "Mets à la forme négative avec ne … jamais.",
          "sentence": "Il achète toujours des fruits. → Il n'achète ___ de fruits.",
          "answers": [
            "jamais"
          ],
          "explanation": "**toujours** devient **jamais** à la forme négative."
        },
        {
          "id": "3b72b5f5-97a3-41be-b716-1763c956f32c",
          "type": "fill",
          "prompt": "Mets à la forme négative.",
          "sentence": "Il parle à quelqu'un. → Il ne parle à ___.",
          "answers": [
            "personne"
          ],
          "explanation": "**quelqu'un** devient **personne** à la forme négative."
        },
        {
          "id": "68ec3bbd-894b-44f1-a254-46e22eef7721",
          "type": "fill",
          "prompt": "Mets à la forme négative.",
          "sentence": "Il pleut encore. → Il ne pleut ___.",
          "answers": [
            "plus"
          ],
          "explanation": "**encore** devient **plus** à la forme négative."
        },
        {
          "id": "863e4527-7c2a-435b-b623-eefa38893a8d",
          "type": "mcq",
          "prompt": "Quelle phrase négative est bien écrite ?",
          "options": [
            "Mon chat est pas courageux.",
            "Mon chat n'est pas courageux.",
            "Mon chat ne est pas courageux."
          ],
          "answer": 1,
          "explanation": "À l'écrit, il faut les **deux** mots : **ne** (n' devant une voyelle) et **pas**."
        },
        {
          "id": "16be8ea0-3c19-4d91-9cda-16b6b40d84f3",
          "type": "mcq",
          "prompt": "« Je n'achète que des fruits. » Que veut dire cette phrase ?",
          "options": [
            "Je n'achète rien.",
            "J'achète seulement des fruits.",
            "Je n'achète jamais de fruits."
          ],
          "answer": 1,
          "explanation": "**ne … que** veut dire **seulement** : c'est une négation partielle."
        },
        {
          "id": "9e0908f4-c0db-4b82-8c7d-396fd0072bf5",
          "type": "sort",
          "prompt": "Range chaque phrase : affirmative ou négative ?",
          "categories": [
            {
              "id": "aff",
              "label": "✅ Affirmative"
            },
            {
              "id": "neg",
              "label": "🚫 Négative"
            }
          ],
          "items": [
            {
              "text": "Elle a gagné !",
              "cat": "aff"
            },
            {
              "text": "Mon voisin entre dans son allée.",
              "cat": "aff"
            },
            {
              "text": "Veux-tu partir maintenant ?",
              "cat": "aff"
            },
            {
              "text": "Ne renverse pas ton verre.",
              "cat": "neg"
            },
            {
              "text": "Il ne faisait jamais de macarons.",
              "cat": "neg"
            },
            {
              "text": "Personne n'est venu.",
              "cat": "neg"
            }
          ],
          "explanation": "Une phrase négative contient **ne** (ou n') et un mot de négation :\n- pas\n- jamais\n- personne"
        }
      ]
    },
    {
      "id": "exclamative",
      "title": "La forme exclamative",
      "subtitle": "Exprimer un sentiment",
      "icon": "❗",
      "color": "#EA580C",
      "lesson": {
        "title": "La forme exclamative",
        "points": [
          "La forme **exclamative** exprime un **sentiment** :\n- la surprise\n- la joie\n- la colère\n- la peur",
          "Elle se termine par un **point d'exclamation** (!). Des mots peuvent la renforcer :\n- **Comme**\n- **Que**\n- **Quel**",
          "Elle s'ajoute au type de la phrase :\n- Fais attention ! → impérative et exclamative\n- Il n'a pas hésité à appeler les pompiers ! → déclarative, négative et exclamative"
        ],
        "examples": [
          "Ta sœur a déjà dix ans ! (surprise)",
          "Comme ils sont déçus !"
        ]
      },
      "exercises": [
        {
          "id": "a5330312-857f-4d7b-8e96-37cc355096e9",
          "type": "mcq",
          "prompt": "Quelle phrase est à la forme exclamative ?",
          "options": [
            "Ta sœur a dix ans.",
            "Quel âge a ta sœur ?",
            "Ta sœur a déjà dix ans !"
          ],
          "answer": 2,
          "explanation": "Elle exprime la **surprise** et finit par **!** : forme **exclamative**."
        },
        {
          "id": "22dea007-7c51-424f-b86b-32af4c53ce8f",
          "type": "mcq",
          "prompt": "« L'athlète lance son javelot très loin. » Quelle phrase est à la forme exclamative ?",
          "options": [
            "L'athlète lance-t-il son javelot loin ?",
            "Comme l'athlète lance son javelot loin !",
            "Lance ton javelot loin."
          ],
          "answer": 1,
          "explanation": "**Comme** et le **!** expriment l'admiration : forme **exclamative**."
        },
        {
          "id": "91d0399a-6652-4984-9f49-79a3f3316e87",
          "type": "order",
          "prompt": "Mets à la forme exclamative : « Ils sont très déçus. »",
          "words": [
            "Comme",
            "ils",
            "sont",
            "déçus",
            "!"
          ],
          "translation": "Comme ils sont déçus !",
          "explanation": "**Comme** … **!** renforce le sentiment : Comme ils sont déçus !"
        },
        {
          "id": "0eb3f766-ad07-43b9-8414-d270e85152bf",
          "type": "order",
          "prompt": "Mets à la forme négative et exclamative : « Ils se relèvent. »",
          "words": [
            "Ils",
            "ne",
            "se",
            "relèvent",
            "pas",
            "!"
          ],
          "translation": "Ils ne se relèvent pas !",
          "explanation": "**ne … pas** pour la forme négative, **!** pour la forme exclamative."
        },
        {
          "id": "83a50b9a-5b1b-443f-8752-4549dd61110a",
          "type": "mcq",
          "prompt": "Quel sentiment exprime « Oh non, j'ai encore perdu mes clés ! » ?",
          "options": [
            "le calme",
            "la joie",
            "l'énervement"
          ],
          "answer": 2,
          "explanation": "Le **!** et « Oh non » montrent l'**énervement**."
        },
        {
          "id": "7d4d7977-e18e-40cb-9e9f-3f44baf4fd3b",
          "type": "sort",
          "prompt": "Range chaque phrase : exclamative ou pas ?",
          "categories": [
            {
              "id": "excl",
              "label": "❗ Exclamative"
            },
            {
              "id": "non",
              "label": "✖️ Pas exclamative"
            }
          ],
          "items": [
            {
              "text": "Quelle belle journée !",
              "cat": "excl"
            },
            {
              "text": "Comme il fait chaud !",
              "cat": "excl"
            },
            {
              "text": "Fais attention !",
              "cat": "excl"
            },
            {
              "text": "Il fait chaud.",
              "cat": "non"
            },
            {
              "text": "Ferme la porte.",
              "cat": "non"
            },
            {
              "text": "Est-ce qu'il fait chaud ?",
              "cat": "non"
            }
          ],
          "explanation": "Une phrase exclamative exprime un sentiment et finit par **!**."
        },
        {
          "id": "f80f30ad-98b5-4b2f-8ef8-0aff34f527c8",
          "type": "mcq",
          "prompt": "« Fais attention ! » : quel type et quelle forme ?",
          "options": [
            "impérative et exclamative",
            "déclarative et exclamative",
            "impérative et négative"
          ],
          "answer": 0,
          "explanation": "**Fais** est à l'impératif sans sujet (impérative), et la phrase finit par **!** (exclamative)."
        },
        {
          "id": "07016d6c-be44-4089-a35e-dddedc764a84",
          "type": "mcq",
          "prompt": "« Il n'a pas hésité à appeler les pompiers ! » : quel type et quelles formes ?",
          "options": [
            "déclarative, négative et exclamative",
            "impérative et exclamative",
            "interrogative et négative"
          ],
          "answer": 0,
          "explanation": "Elle donne une information (déclarative), avec **ne … pas** (négative) et **!** (exclamative)."
        }
      ]
    },
    {
      "id": "melange",
      "title": "Types et formes",
      "subtitle": "Tout reconnaitre",
      "icon": "🧩",
      "color": "#16A34A",
      "lesson": {
        "title": "Un type, des formes",
        "points": [
          "Une phrase a **un type** :\n- déclarative\n- interrogative\n- impérative",
          "Et des **formes** :\n- affirmative **ou** négative\n- exclamative (ou non)",
          "Méthode :\n1. Une question ? → interrogative\n2. Un verbe à l'impératif, sans sujet ? → impérative\n3. Sinon → déclarative\n4. Cherche ensuite **ne … pas** et le **!**"
        ],
        "examples": [
          "« Ne renverse pas ton verre. » → impérative, négative"
        ]
      },
      "exercises": [
        {
          "id": "4ab8a6c4-74a7-4d7e-8499-38724e945f0f",
          "type": "mcq",
          "prompt": "« Est-ce que tu veux gagner ? » : quel type et quelle forme ?",
          "options": [
            "interrogative, négative",
            "interrogative, affirmative",
            "déclarative, affirmative"
          ],
          "answer": 1,
          "explanation": "**Est-ce que** et **?** : interrogative. Pas de **ne** : affirmative."
        },
        {
          "id": "cfe58eee-1d3a-48b5-8081-4f84bc8e5403",
          "type": "mcq",
          "prompt": "« Ne chante pas trop fort ! » : quel type et quelles formes ?",
          "options": [
            "déclarative, négative",
            "impérative, négative et exclamative",
            "impérative, affirmative"
          ],
          "answer": 1,
          "explanation": "**chante** sans sujet : impérative. **ne … pas** : négative. **!** : exclamative."
        },
        {
          "id": "2e992175-74fe-4ae6-8929-46c7bb02579c",
          "type": "mcq",
          "prompt": "« Elle s'avance sur le tatami. » : quel type et quelle forme ?",
          "options": [
            "déclarative, négative",
            "impérative, affirmative",
            "déclarative, affirmative"
          ],
          "answer": 2,
          "explanation": "Elle donne une information : déclarative, sans négation : affirmative."
        },
        {
          "id": "6e700c78-b85b-466f-b2cd-db4b8c261774",
          "type": "mcq",
          "prompt": "« Veux-tu vraiment partir maintenant ? » Coche son type et sa forme.",
          "options": [
            "affirmative",
            "exclamative",
            "interrogative",
            "négative"
          ],
          "answer": [
            0,
            2
          ],
          "explanation": "Une question (inversion, **?**) sans négation : **interrogative** et **affirmative**."
        },
        {
          "id": "fdc7df27-f17d-4fc4-80f3-29775cd2daed",
          "type": "mcq",
          "prompt": "« Mon chat n'est pas courageux. » Coche son type et sa forme.",
          "options": [
            "exclamative",
            "déclarative",
            "négative",
            "impérative"
          ],
          "answer": [
            1,
            2
          ],
          "explanation": "Elle donne une information (**déclarative**), avec **n' … pas** (**négative**)."
        },
        {
          "id": "96a10194-f81e-4a66-a3ae-ef012e67f342",
          "type": "mcq",
          "prompt": "« Ne renverse pas ton verre. » Coche son type et sa forme.",
          "options": [
            "impérative",
            "exclamative",
            "négative",
            "déclarative"
          ],
          "answer": [
            0,
            2
          ],
          "explanation": "Dans cette phrase :\n- **renverse** sans sujet → **impérative**\n- **ne … pas** → **négative**"
        },
        {
          "id": "9aec7d8a-f158-4ffd-804c-66ee5587409e",
          "type": "order",
          "prompt": "Transforme en phrase interrogative : « Tu as bien nettoyé la terrasse. »",
          "words": [
            "As-tu",
            "bien",
            "nettoyé",
            "la",
            "terrasse",
            "?"
          ],
          "translation": "As-tu bien nettoyé la terrasse ?",
          "explanation": "Inversion au passé composé : **As-tu** bien nettoyé la terrasse ?"
        },
        {
          "id": "9814124b-b360-4a20-8a55-a33755b316e3",
          "type": "order",
          "prompt": "Transforme en phrase déclarative : « N'oublie pas de prendre des notes ! »",
          "words": [
            "Tu",
            "n'oublies",
            "pas",
            "de",
            "prendre",
            "des",
            "notes",
            "."
          ],
          "translation": "Tu n'oublies pas de prendre des notes.",
          "explanation": "Avec le sujet **tu**, le verbe prend un **s** : tu n'oublie**s** pas.",
          "distractors": [
            "N'oublie"
          ]
        },
        {
          "id": "330736f3-24a2-4da5-82e3-7b4321b93ebd",
          "type": "mcq",
          "prompt": "« Il faut ranger ta chambre. » De quel type est cette phrase ?",
          "options": [
            "déclarative",
            "interrogative",
            "impérative"
          ],
          "answer": 0,
          "explanation": "Elle donne un ordre, mais **faut** a un sujet (**il**) : elle est **déclarative**. À l'impératif : **Range** ta chambre."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le grand défi",
      "subtitle": "Types et formes de phrases",
      "icon": "🏆",
      "color": "#1D4ED8",
      "lesson": {
        "title": "Le grand défi",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Pour trouver le type :\n1. Une question ? → interrogative\n2. Un verbe à l'impératif, sans sujet ? → impérative\n3. Sinon → déclarative"
        ]
      },
      "exercises": [
        {
          "id": "6fbc92af-6984-41a0-a3b7-54b7b9433c46",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Range ton téléphone pendant le film. »",
          "answers": [
            "impérative",
            "phrase impérative",
            "la phrase impérative"
          ],
          "explanation": "**Range** est à l'impératif, sans sujet (monde « La phrase impérative »)."
        },
        {
          "id": "f2b1b3c0-ddcf-45db-a9df-d1364cb738dd",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Le microscope permet d'observer des détails. »",
          "answers": [
            "déclarative",
            "phrase déclarative",
            "la phrase déclarative"
          ],
          "explanation": "Elle donne une information (monde « La phrase déclarative »)."
        },
        {
          "id": "8da4f802-cc2c-4406-b7b6-9a00338597a9",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « L'appareil fonctionne-t-il correctement ? »",
          "answers": [
            "interrogative",
            "phrase interrogative",
            "la phrase interrogative"
          ],
          "explanation": "Une question avec inversion et **-t-** (monde « La phrase interrogative »)."
        },
        {
          "id": "91b7d1e6-e424-4ad0-a1a8-1abea2173472",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Tu dois porter un bonnet quand il neige. »",
          "answers": [
            "déclarative",
            "phrase déclarative",
            "la phrase déclarative"
          ],
          "explanation": "Elle donne un conseil, mais elle est **déclarative** :\n- le sujet **tu** est écrit\n- **dois** est à l'indicatif, pas à l'impératif\nÀ l'impératif, il n'y a jamais de sujet : **Porte** un bonnet quand il neige. (monde « La phrase impérative »)"
        },
        {
          "id": "5128dfbe-0e50-48cc-96b2-a8e0b5ee71a8",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Porte un bonnet quand il neige. »",
          "answers": [
            "impérative",
            "phrase impérative",
            "la phrase impérative"
          ],
          "explanation": "**Porte** est à l'impératif, sans sujet (monde « La phrase impérative »)."
        },
        {
          "id": "8529ea78-5662-49f7-bdbf-64d4a8a9d15b",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Est-ce que cette eau est potable ? »",
          "answers": [
            "interrogative",
            "phrase interrogative",
            "la phrase interrogative"
          ],
          "explanation": "**Est-ce que** et **?** (monde « La phrase interrogative »)."
        },
        {
          "id": "705f0fc4-167e-42ba-afb0-2eff166cb71f",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Il faut ranger ta chambre. »",
          "answers": [
            "déclarative",
            "phrase déclarative",
            "la phrase déclarative"
          ],
          "explanation": "Elle donne un ordre, mais le sujet **il** est écrit : déclarative (monde « Types et formes »)."
        },
        {
          "id": "05d5b975-8fcc-4753-94ea-c5e2a386061d",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Ne renverse pas ton verre. »",
          "answers": [
            "impérative",
            "phrase impérative",
            "la phrase impérative"
          ],
          "explanation": "**renverse** sans sujet : impérative, à la forme négative (monde « Types et formes »)."
        },
        {
          "id": "11e814f4-4f10-40f3-ad8e-527572cdad97",
          "type": "question",
          "prompt": "Écris le type de cette phrase : « Mettons-nous ensemble pour travailler. »",
          "answers": [
            "impérative",
            "phrase impérative",
            "la phrase impérative"
          ],
          "explanation": "**Mettons** est à l'impératif, sans sujet (monde « La phrase impérative »)."
        },
        {
          "id": "89420648-63b2-40de-b19d-151b1e736b07",
          "type": "question",
          "prompt": "« Il ne faisait jamais de macarons. » Cette phrase est-elle affirmative ou négative ?",
          "answers": [
            "négative",
            "forme négative",
            "la forme négative"
          ],
          "explanation": "**ne … jamais** : forme négative (monde « La forme négative »)."
        },
        {
          "id": "c5f27f89-73ff-4014-b7c0-fb678e4ed8c1",
          "type": "question",
          "prompt": "« Elle a gagné ! » Cette phrase est-elle affirmative ou négative ?",
          "answers": [
            "affirmative",
            "forme affirmative",
            "la forme affirmative"
          ],
          "explanation": "Pas de négation : affirmative (et exclamative) (monde « La forme négative »)."
        },
        {
          "id": "afd1c6a9-5eeb-4470-b56c-fda5c2fa5c83",
          "type": "question",
          "prompt": "Quel signe termine une phrase interrogative ? Écris son nom.",
          "answers": [
            "point d'interrogation",
            "le point d'interrogation",
            "un point d'interrogation"
          ],
          "explanation": "Une question finit par un **point d'interrogation** (monde « La phrase et la ponctuation »)."
        },
        {
          "id": "8ea0c937-880d-4caf-a363-9f6baa607e29",
          "type": "question",
          "prompt": "Quel signe termine une phrase exclamative ? Écris son nom.",
          "answers": [
            "point d'exclamation",
            "le point d'exclamation",
            "un point d'exclamation"
          ],
          "explanation": "Un sentiment s'exprime avec un **point d'exclamation** (monde « La forme exclamative »)."
        },
        {
          "id": "1180c711-4cb6-496c-a756-5f3ed4b4b7ff",
          "type": "question",
          "prompt": "Comment s'appellent les signes « » qui ouvrent et ferment un dialogue ?",
          "answers": [
            "guillemets",
            "les guillemets",
            "des guillemets"
          ],
          "explanation": "Les **guillemets** (monde « La phrase et la ponctuation »)."
        },
        {
          "id": "4d47f7bc-9d0e-4eb0-b1f8-ce35a87f3366",
          "type": "question",
          "prompt": "Mets à la forme négative avec ne … pas : « Il prépare son cartable. »",
          "answers": [
            "Il ne prépare pas son cartable."
          ],
          "explanation": "**ne** et **pas** entourent le verbe (monde « La forme négative »)."
        },
        {
          "id": "d9e46197-0134-4ba0-8f56-6ae3927cf8b8",
          "type": "question",
          "prompt": "Mets à la forme négative : « Il achète toujours des fruits. »",
          "answers": [
            "Il n'achète jamais de fruits."
          ],
          "explanation": "**toujours** devient **jamais** (monde « La forme négative »)."
        },
        {
          "id": "de907680-250e-4aa0-a7ed-55f56f6516e5",
          "type": "question",
          "prompt": "Mets à la forme négative : « Il parle à quelqu'un. »",
          "answers": [
            "Il ne parle à personne."
          ],
          "explanation": "**quelqu'un** devient **personne** (monde « La forme négative »)."
        },
        {
          "id": "1cd6c517-995a-4f26-b2bd-42022e94f789",
          "type": "question",
          "prompt": "Mets à la forme négative : « Il pleut encore. »",
          "answers": [
            "Il ne pleut plus."
          ],
          "explanation": "**encore** devient **plus** (monde « La forme négative »)."
        },
        {
          "id": "c7fdc75d-3772-4ac3-ad1a-1b356a94d0bf",
          "type": "question",
          "prompt": "Mets à la forme négative : « Il dit tout à son camarade. »",
          "answers": [
            "Il ne dit rien à son camarade."
          ],
          "explanation": "**tout** devient **rien** (monde « La forme négative »)."
        },
        {
          "id": "fb4c9e9e-a220-40f4-a231-2edb1bddfd07",
          "type": "question",
          "prompt": "Écris le mot qui veut dire la même chose que « ne … que » dans « Je n'achète que des fruits ».",
          "answers": [
            "seulement"
          ],
          "explanation": "**ne … que** = **seulement** (monde « La forme négative »)."
        },
        {
          "id": "a0e31f51-9897-4c3e-a844-66860f719ad0",
          "type": "question",
          "prompt": "Pose la question avec l'inversion : « Tu as fini tes calculs. »",
          "answers": [
            "As-tu fini tes calculs ?"
          ],
          "explanation": "Inversion de l'auxiliaire et du sujet (monde « La phrase interrogative »)."
        },
        {
          "id": "d0ac1c5b-8777-45ed-9fa7-31c18369106a",
          "type": "question",
          "prompt": "Pose la question avec l'inversion : « Elle invente une machine. »",
          "answers": [
            "Invente-t-elle une machine ?"
          ],
          "explanation": "Entre deux voyelles, on ajoute **-t-** (monde « La phrase interrogative »)."
        },
        {
          "id": "24000474-10c3-4838-9f64-e1e711834383",
          "type": "question",
          "prompt": "Pose la question avec est-ce que : « Vous travaillez dans l'espace. »",
          "answers": [
            "Est-ce que vous travaillez dans l'espace ?"
          ],
          "explanation": "**Est-ce que** au début, le reste ne bouge pas (monde « La phrase interrogative »)."
        },
        {
          "id": "1893f9ae-cbce-45b9-b136-b6b6c99ad106",
          "type": "question",
          "prompt": "Pose la question avec l'inversion : « Il contient un liquide toxique. »",
          "answers": [
            "Contient-il un liquide toxique ?"
          ],
          "explanation": "**contient** finit par un t : pas de **-t-** à ajouter (monde « La phrase interrogative »)."
        },
        {
          "id": "1650cc13-d000-4325-966d-7c86059bd54f",
          "type": "question",
          "prompt": "Corrige la question : « A elle vérifié la position de son bras ? »",
          "answers": [
            "A-t-elle vérifié la position de son bras ?"
          ],
          "explanation": "Entre deux voyelles : **A-t-elle** (monde « La phrase interrogative »)."
        },
        {
          "id": "866c1028-d690-4696-b1fc-7cd916e05bb2",
          "type": "question",
          "prompt": "Transforme en phrase impérative : « Peux-tu m'apporter la pince ? »",
          "answers": [
            "Apporte-moi la pince."
          ],
          "explanation": "À l'impératif, pas de sujet (monde « La phrase impérative »)."
        },
        {
          "id": "3f420890-3d68-40ac-ba48-4b9030e5c18c",
          "type": "question",
          "prompt": "Transforme en phrase déclarative : « Est-ce que la voiture est cassée ? »",
          "answers": [
            "La voiture est cassée."
          ],
          "explanation": "On enlève **est-ce que** (monde « La phrase déclarative »)."
        },
        {
          "id": "fdfa750b-b730-459c-a2f7-3756b5dc691c",
          "type": "question",
          "prompt": "Complète avec le verbe ranger à l'impératif (tu) : « ___ ton téléphone pendant le film. »",
          "answers": [
            "Range"
          ],
          "explanation": "À l'impératif, pas de **s** pour les verbes en -er (monde « La phrase impérative »)."
        },
        {
          "id": "3ee9331d-4f9d-4623-95de-9b0e0ec5987d",
          "type": "question",
          "prompt": "Mets à la forme exclamative en commençant par « Comme » : « Ils sont très déçus. »",
          "answers": [
            "Comme ils sont déçus !"
          ],
          "explanation": "**Comme** … **!** (monde « La forme exclamative »)."
        }
      ],
      "draw": 12
    }
  ]
});
