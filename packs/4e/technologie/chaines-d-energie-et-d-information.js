/* Pack « Chaîne d'énergie et chaîne d'information » — technologie 4e
   (path: 4e/technologie/chaines-d-energie-et-d-information). Format : voir packs/README.md.
   Source : programme de technologie du cycle 4 (BO n° 9 du 29 février 2024), repères de progressivité de 4e
   (identifier les constituants des chaînes d'énergie et d'information et les associer à leurs fonctions, repérer
   les transformations d'énergie, nature des énergies en entrée et en sortie) et connaissances listées (formes
   d'énergie électrique, cinétique, potentielle, thermique, lumineuse ; conversions du moteur, de la lampe, du
   radiateur, de la génératrice et du vérin ; batterie, relais, interrupteur ; engrenages, courroies, chaînes ;
   capteurs, microcontrôleur, interface humain-machine). Fonctions alimenter, distribuer, convertir, transmettre et
   acquérir, traiter, communiquer : vocabulaire des ressources Eduscol STI (18030). Pas encore de cours de la classe
   sur ce sujet : chapitre écrit d'après le programme, dans la suite de « Les systèmes automatisés » ; à comparer au
   cours quand il arrivera. Portail coulissant : exemple générique, sans marque. */
window.registerPack({
  "path": "4e/technologie/chaines-d-energie-et-d-information",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Chaîne d'énergie et chaîne d'information",
    "description": "Formes et conversions d'énergie, alimenter, distribuer, convertir, transmettre, engrenages et crémaillère, acquérir, traiter, communiquer : les deux chaînes d'un objet technique.",
    "icon": "🔋",
    "color": "#CA8A04"
  },
  "documents": [
    {
      "id": "portail",
      "title": "Le portail coulissant automatique",
      "from": "",
      "text": "Le portail est branché sur la **prise secteur**. Une **batterie de secours** prend le relais en cas de coupure de courant.\nTu appuies sur le **bouton** de la **télécommande** : un **récepteur** capte le signal. La **carte électronique** (un microcontrôleur) lit ce signal et son **programme** décide d'ouvrir. Un **voyant clignotant** s'allume pour prévenir les passants.\nLa carte donne l'**ordre** au **relais**, qui laisse passer le courant vers le **moteur électrique**. Le moteur tourne : le **pignon** fixé sur son axe fait avancer la **crémaillère** fixée au portail, qui coulisse.\nQuand le portail est ouvert, un **capteur de fin de course** prévient la carte, qui coupe le moteur. Si une voiture passe entre les deux **cellules photoélectriques**, la carte ne referme pas le portail.",
      "screen": true
    }
  ],
  "worlds": [
    {
      "id": "formes",
      "title": "Les formes d'énergie",
      "subtitle": "Électrique, cinétique, potentielle, thermique, lumineuse",
      "icon": "⚡",
      "color": "#CA8A04",
      "lesson": {
        "title": "Cinq formes d'énergie",
        "points": [
          "Un objet technique a besoin d'**énergie** pour fonctionner. Cinq formes à connaître :\n- **électrique** : le courant (pile, batterie, prise)\n- **cinétique** : l'énergie d'un objet **en mouvement**\n- **potentielle** : l'énergie d'un objet **placé en hauteur** (énergie de position)\n- **thermique** : la **chaleur**\n- **lumineuse** : la **lumière** (on dit aussi énergie **rayonnante**)",
          "L'énergie ne se crée pas : elle se **transforme** d'une forme en une autre. L'eau retenue en haut d'un barrage a de l'énergie **potentielle** ; en tombant, elle prend de la vitesse : son énergie devient **cinétique**.",
          "Une **batterie** **stocke** l'énergie, puis la rend sous forme **électrique**."
        ],
        "examples": [
          "Un vélo qui roule : énergie cinétique.",
          "Un radiateur allumé : énergie thermique."
        ]
      },
      "exercises": [
        {
          "id": "45a8dcf0-3310-4297-9bb8-ca51de796841",
          "type": "mcq",
          "prompt": "Une voiture roule sur la route. Quelle forme d'énergie a-t-elle grâce à son mouvement ?",
          "options": [
            "L'énergie cinétique",
            "L'énergie potentielle",
            "L'énergie thermique",
            "L'énergie lumineuse"
          ],
          "answer": 0,
          "explanation": "Un objet **en mouvement** a de l'énergie **cinétique**."
        },
        {
          "id": "d2d01b3b-629a-4785-8cfe-8aee74ed2ace",
          "type": "match",
          "prompt": "Relie chaque situation à sa forme d'énergie.",
          "pairs": [
            {
              "left": "une balle qui roule",
              "right": "cinétique"
            },
            {
              "left": "l'eau en haut d'un barrage",
              "right": "potentielle"
            },
            {
              "left": "un four chaud",
              "right": "thermique"
            },
            {
              "left": "le soleil qui éclaire",
              "right": "lumineuse"
            },
            {
              "left": "le courant d'une prise",
              "right": "électrique"
            }
          ],
          "explanation": "Les cinq formes :\n- mouvement : **cinétique**\n- hauteur : **potentielle**\n- chaleur : **thermique**\n- lumière : **lumineuse**\n- courant : **électrique**"
        },
        {
          "id": "8e5a168d-b410-4bc0-ada7-6b42e8283600",
          "type": "mcq",
          "prompt": "Quelle énergie possède un objet placé en hauteur ?",
          "options": [
            "L'énergie cinétique",
            "L'énergie électrique",
            "L'énergie potentielle",
            "L'énergie lumineuse"
          ],
          "answer": 2,
          "explanation": "Un objet en hauteur a de l'énergie **potentielle** (énergie de position) : il peut tomber."
        },
        {
          "id": "31bc8a64-162b-4618-8181-84a50e1a0f3a",
          "type": "sort",
          "prompt": "Mouvement ou hauteur ?",
          "categories": [
            {
              "id": "cinetique",
              "label": "🏃 Cinétique (mouvement)"
            },
            {
              "id": "potentielle",
              "label": "⛰️ Potentielle (hauteur)"
            }
          ],
          "items": [
            {
              "text": "un vélo qui roule",
              "cat": "cinetique"
            },
            {
              "text": "un train lancé à pleine vitesse",
              "cat": "cinetique"
            },
            {
              "text": "une éolienne qui tourne",
              "cat": "cinetique"
            },
            {
              "text": "un rocher en haut d'une falaise",
              "cat": "potentielle"
            },
            {
              "text": "l'eau retenue par un barrage",
              "cat": "potentielle"
            },
            {
              "text": "une pomme accrochée à l'arbre",
              "cat": "potentielle"
            }
          ],
          "explanation": "Ce qui **bouge** a de l'énergie **cinétique** ; ce qui est **en hauteur** et peut tomber a de l'énergie **potentielle**."
        },
        {
          "id": "4459bd20-c695-4040-b403-986030e48b33",
          "type": "mcq",
          "prompt": "Une éolienne tourne grâce au vent. Quelle énergie le vent possède-t-il ?",
          "options": [
            "L'énergie thermique",
            "L'énergie potentielle",
            "L'énergie cinétique",
            "L'énergie lumineuse"
          ],
          "answer": 2,
          "explanation": "Le vent est de l'air **en mouvement** : il a de l'énergie **cinétique**."
        },
        {
          "id": "1fd57666-056a-4088-9ebd-59ccd21d8b14",
          "type": "mcq",
          "prompt": "Que fait une batterie ?",
          "options": [
            "Elle stocke l'énergie et la rend sous forme électrique",
            "Elle transforme la lumière en chaleur",
            "Elle mesure la température",
            "Elle transmet un mouvement de rotation"
          ],
          "answer": 0,
          "explanation": "La **batterie** **stocke** l'énergie, puis la rend sous forme **électrique**."
        },
        {
          "id": "a0d06c49-bc10-4c3f-abaa-5eb13c2385ab",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La chaleur est une énergie ___.",
          "answers": [
            "thermique"
          ],
          "explanation": "La chaleur est l'énergie **thermique**."
        },
        {
          "id": "c70e4631-53d5-4382-9381-34bea99c65d3",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La lumière est une énergie lumineuse, qu'on appelle aussi énergie ___.",
          "answers": [
            "rayonnante"
          ],
          "explanation": "On dit énergie **lumineuse** ou **rayonnante**."
        },
        {
          "id": "90727c2e-0fba-4fe0-b4b5-feccfe73cbca",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "objet",
            "placé",
            "en",
            "hauteur",
            "possède",
            "de",
            "l'",
            "énergie",
            "cinétique",
            "."
          ],
          "wrongIndex": 9,
          "correction": "potentielle",
          "explanation": "En hauteur, c'est l'énergie **potentielle** ; **cinétique** veut dire en mouvement."
        },
        {
          "id": "f2e1334a-b101-4db4-8099-337e9d0821d9",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "radiateur",
            "allumé",
            "produit",
            "de",
            "l'",
            "énergie",
            "lumineuse",
            "."
          ],
          "wrongIndex": 7,
          "correction": "thermique",
          "explanation": "Un radiateur produit de la **chaleur** : de l'énergie **thermique**."
        }
      ]
    },
    {
      "id": "conversions",
      "title": "Convertir l'énergie",
      "subtitle": "Ce qui entre, ce qui sort",
      "icon": "🔄",
      "color": "#DC2626",
      "lesson": {
        "title": "Entrée et sortie",
        "points": [
          "Un **convertisseur** transforme une forme d'énergie en une autre. On note l'énergie qu'il reçoit (**en entrée**) et celle qu'il produit (**en sortie**) : voir le tableau.",
          "Le mouvement produit est de l'énergie **cinétique** (on dit aussi **mécanique**) :\n- le **moteur** produit une **rotation** (il tourne)\n- la tige du **vérin** produit une **translation** (en ligne droite)",
          "La **génératrice** fait l'inverse du moteur : elle reçoit un **mouvement** et produit de l'**électricité**. Exemples :\n- la dynamo d'un vélo\n- la génératrice d'une éolienne ou d'un barrage",
          "Une partie de l'énergie se **perd**, souvent en **chaleur** : une lampe chauffe en éclairant, un moteur tiédit en tournant. C'est une **perte**."
        ],
        "tables": [
          {
            "rows": [
              [
                "Constituant",
                "Entrée",
                "Sortie"
              ],
              [
                "Moteur électrique",
                "électrique",
                "cinétique"
              ],
              [
                "Lampe",
                "électrique",
                "lumineuse"
              ],
              [
                "Radiateur",
                "électrique",
                "thermique"
              ],
              [
                "Génératrice",
                "cinétique",
                "électrique"
              ],
              [
                "Vérin pneumatique",
                "pneumatique (air)",
                "cinétique"
              ]
            ],
            "head": 1,
            "caption": "Énergie reçue (entrée) et produite (sortie)",
            "alt": "Tableau des conversions : moteur électrique, électrique vers cinétique ; lampe, électrique vers lumineuse ; radiateur, électrique vers thermique ; génératrice, cinétique vers électrique ; vérin pneumatique, pneumatique vers cinétique."
          }
        ]
      },
      "exercises": [
        {
          "id": "b3ccffb1-cfdb-4a15-825a-29b21613f9ed",
          "type": "mcq",
          "prompt": "Quelle énergie le moteur électrique reçoit-il en entrée ?",
          "options": [
            "L'énergie cinétique",
            "L'énergie thermique",
            "L'énergie lumineuse",
            "L'énergie électrique"
          ],
          "answer": 3,
          "explanation": "Le moteur reçoit de l'énergie **électrique** et produit de l'énergie **cinétique** (une rotation)."
        },
        {
          "id": "604ab504-3152-43d9-a89c-8ef16f1ab75f",
          "type": "mcq",
          "prompt": "Quelle énergie la génératrice produit-elle en sortie ?",
          "options": [
            "L'énergie cinétique",
            "L'énergie thermique",
            "L'énergie potentielle",
            "L'énergie électrique"
          ],
          "answer": 3,
          "explanation": "La génératrice reçoit un mouvement et produit de l'énergie **électrique**."
        },
        {
          "id": "a211de8f-49e2-4881-a14b-31fb721c14c7",
          "type": "match",
          "prompt": "Relie chaque constituant à l'énergie qu'il produit.",
          "pairs": [
            {
              "left": "lampe",
              "right": "lumineuse"
            },
            {
              "left": "radiateur",
              "right": "thermique"
            },
            {
              "left": "moteur électrique",
              "right": "cinétique"
            },
            {
              "left": "génératrice",
              "right": "électrique"
            }
          ],
          "explanation": "Regarde la colonne **sortie** du tableau de la leçon."
        },
        {
          "id": "58d74c25-2626-43d3-a9d0-25d3d38772c4",
          "type": "fill",
          "prompt": "Complète la case « ? » du tableau.",
          "sentence": "La génératrice reçoit de l'énergie ___.",
          "answers": [
            "cinétique",
            "mécanique"
          ],
          "explanation": "La génératrice reçoit un **mouvement** : de l'énergie **cinétique** (ou mécanique).",
          "table": {
            "rows": [
              [
                "Constituant",
                "Entrée",
                "Sortie"
              ],
              [
                "Lampe",
                "électrique",
                "lumineuse"
              ],
              [
                "Génératrice",
                "?",
                "électrique"
              ]
            ],
            "head": 1,
            "alt": "Tableau : la lampe reçoit de l'énergie électrique et produit de l'énergie lumineuse ; la génératrice reçoit une énergie « ? » et produit de l'énergie électrique."
          }
        },
        {
          "id": "2f53a70b-9036-43ed-a9e6-ee47546c6c38",
          "type": "sort",
          "prompt": "Rotation ou translation ?",
          "categories": [
            {
              "id": "rotation",
              "label": "🔄 Rotation"
            },
            {
              "id": "translation",
              "label": "➡️ Translation"
            }
          ],
          "items": [
            {
              "text": "l'axe d'un moteur électrique",
              "cat": "rotation"
            },
            {
              "text": "les pales d'un ventilateur",
              "cat": "rotation"
            },
            {
              "text": "la roue d'un vélo",
              "cat": "rotation"
            },
            {
              "text": "la tige d'un vérin",
              "cat": "translation"
            },
            {
              "text": "un portail coulissant",
              "cat": "translation"
            },
            {
              "text": "un tiroir qui s'ouvre",
              "cat": "translation"
            }
          ],
          "explanation": "**Rotation** : l'objet tourne autour d'un axe. **Translation** : il avance en ligne droite."
        },
        {
          "id": "76e18738-9447-49f2-aedc-b7e89833403e",
          "type": "order",
          "prompt": "Barrage : remets les étapes dans l'ordre.",
          "words": [
            "L'eau est retenue en hauteur",
            "L'eau tombe et fait tourner la turbine",
            "La génératrice produit l'électricité"
          ],
          "translation": "potentielle → cinétique → électrique",
          "explanation": "L'énergie **potentielle** de l'eau devient **cinétique**, puis la génératrice la convertit en énergie **électrique**."
        },
        {
          "id": "5d406eb4-98fe-4090-9191-5ba2dadcd144",
          "type": "mcq",
          "prompt": "Une lampe chauffe quand elle éclaire. Qu'est-ce que cette chaleur ?",
          "options": [
            "L'énergie que la lampe reçoit en entrée",
            "Une perte : de l'énergie qui n'éclaire pas",
            "De l'énergie potentielle",
            "Une information pour un capteur"
          ],
          "answer": 1,
          "explanation": "La lampe doit produire de la **lumière** ; la chaleur est une **perte**."
        },
        {
          "id": "7b99d990-c34f-4733-835c-a05868e560cb",
          "type": "mcq",
          "prompt": "Quel constituant reçoit de l'air comprimé et produit un mouvement en ligne droite ?",
          "options": [
            "Un moteur électrique",
            "Une génératrice",
            "Un vérin pneumatique",
            "Un radiateur"
          ],
          "answer": 2,
          "explanation": "Le **vérin pneumatique** convertit l'énergie de l'air comprimé en **translation**."
        },
        {
          "id": "524f6820-431d-4e43-af18-603bd0d009fb",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La dynamo d'un vélo est une ___ : elle transforme le mouvement de la roue en électricité.",
          "answers": [
            "génératrice"
          ],
          "explanation": "Comme toute **génératrice**, la dynamo reçoit un mouvement et produit de l'électricité."
        },
        {
          "id": "881a0def-114f-468b-b0a7-6a25dbe56559",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "radiateur",
            "électrique",
            "transforme",
            "l'",
            "énergie",
            "électrique",
            "en",
            "énergie",
            "cinétique",
            "."
          ],
          "wrongIndex": 9,
          "correction": "thermique",
          "explanation": "Un radiateur produit de la chaleur : de l'énergie **thermique**."
        },
        {
          "id": "82fd5b83-0e01-4c2b-8927-12d323550ee0",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "La",
            "tige",
            "du",
            "vérin",
            "produit",
            "un",
            "mouvement",
            "de",
            "rotation",
            "."
          ],
          "wrongIndex": 8,
          "correction": "translation",
          "explanation": "La tige du vérin sort ou rentre en ligne droite : c'est une **translation**."
        }
      ]
    },
    {
      "id": "chaine-energie",
      "title": "La chaîne d'énergie",
      "subtitle": "Alimenter, distribuer, convertir, transmettre",
      "icon": "🔌",
      "color": "#15803D",
      "lesson": {
        "title": "Quatre fonctions, dans l'ordre",
        "points": [
          "La **chaîne d'énergie** conduit l'énergie jusqu'à l'action, en quatre fonctions :\n1. **Alimenter** : fournir l'énergie (prise secteur, pile, **batterie**)\n2. **Distribuer** : laisser passer ou couper l'énergie (**interrupteur**, **relais**)\n3. **Convertir** : changer la forme de l'énergie (**moteur**, lampe, radiateur, vérin)\n4. **Transmettre** : amener le mouvement jusqu'à ce qui agit (**engrenages**, **courroie**, **chaîne**)",
          "Le **relais** est un [[interrupteur commandé|il s'ouvre ou se ferme sur un signal électrique, sans qu'on le touche]] : la chaîne d'information lui donne l'**ordre** de laisser passer le courant.",
          "Exemple, un **portail coulissant** :\n- la prise **alimente**\n- le relais **distribue**\n- le moteur **convertit**\n- le pignon et la crémaillère **transmettent** le mouvement au portail"
        ],
        "figures": [
          {
            "chain": {
              "blocks": [
                {
                  "label": "Alimenter",
                  "detail": "batterie, prise",
                  "icon": "🔋"
                },
                {
                  "label": "Distribuer",
                  "detail": "interrupteur, relais",
                  "icon": "🔀"
                },
                {
                  "label": "Convertir",
                  "detail": "moteur, lampe, vérin",
                  "icon": "🔄"
                },
                {
                  "label": "Transmettre",
                  "detail": "engrenages, courroie",
                  "icon": "⚙️"
                }
              ]
            },
            "alt": "La chaîne d'énergie : quatre blocs l'un sous l'autre, reliés par des flèches vers le bas : alimenter (batterie, prise), distribuer (interrupteur, relais), convertir (moteur, lampe, vérin), transmettre (engrenages, courroie).",
            "caption": "La chaîne d'énergie"
          }
        ]
      },
      "exercises": [
        {
          "id": "e3606aee-7f29-4084-9057-a85b56fb43db",
          "type": "mcq",
          "prompt": "Quelle est la première fonction de la chaîne d'énergie ?",
          "options": [
            "Alimenter",
            "Convertir",
            "Transmettre",
            "Distribuer"
          ],
          "answer": 0,
          "explanation": "Tout commence par l'énergie fournie : **alimenter**."
        },
        {
          "id": "feb06145-39e2-4ede-bc20-fcde9cc181dd",
          "type": "order",
          "prompt": "Remets les fonctions de la chaîne d'énergie dans l'ordre.",
          "words": [
            "Alimenter",
            "Distribuer",
            "Convertir",
            "Transmettre"
          ],
          "translation": "fournir → laisser passer → changer de forme → amener le mouvement",
          "explanation": "L'énergie est **fournie**, **distribuée**, **convertie**, puis le mouvement est **transmis**."
        },
        {
          "id": "69103b56-74df-4f9a-9930-8d7a6bc61987",
          "type": "match",
          "prompt": "Relie chaque fonction à son rôle.",
          "pairs": [
            {
              "left": "Alimenter",
              "right": "fournir l'énergie"
            },
            {
              "left": "Distribuer",
              "right": "laisser passer ou couper l'énergie"
            },
            {
              "left": "Convertir",
              "right": "changer la forme de l'énergie"
            },
            {
              "left": "Transmettre",
              "right": "amener le mouvement à l'action"
            }
          ],
          "explanation": "Les quatre fonctions de la **chaîne d'énergie**, dans l'ordre."
        },
        {
          "id": "13fcd819-6853-4175-a24f-13232ae6a149",
          "type": "sort",
          "prompt": "Quelle fonction remplit chaque constituant ?",
          "categories": [
            {
              "id": "alimenter",
              "label": "🔋 Alimenter"
            },
            {
              "id": "distribuer",
              "label": "🔀 Distribuer"
            },
            {
              "id": "convertir",
              "label": "🔄 Convertir"
            }
          ],
          "items": [
            {
              "text": "une batterie",
              "cat": "alimenter"
            },
            {
              "text": "une pile",
              "cat": "alimenter"
            },
            {
              "text": "une prise secteur",
              "cat": "alimenter"
            },
            {
              "text": "un interrupteur",
              "cat": "distribuer"
            },
            {
              "text": "un relais",
              "cat": "distribuer"
            },
            {
              "text": "un moteur électrique",
              "cat": "convertir"
            },
            {
              "text": "une lampe",
              "cat": "convertir"
            }
          ],
          "explanation": "Les fonctions :\n- la batterie, la pile et la prise **alimentent**\n- l'interrupteur et le relais **distribuent**\n- le moteur et la lampe **convertissent**"
        },
        {
          "id": "b9be4c22-51a7-43fa-b93f-3f948be468c1",
          "type": "mcq",
          "prompt": "Sur le schéma, quelle fonction remplit le bloc « ? » ?",
          "options": [
            "Alimenter",
            "Distribuer",
            "Transmettre",
            "Acquérir"
          ],
          "answer": 1,
          "explanation": "Entre l'alimentation et le moteur, le **relais** laisse passer ou coupe l'énergie : il **distribue**.",
          "figure": {
            "chain": {
              "blocks": [
                {
                  "label": "Alimenter",
                  "detail": "prise secteur",
                  "icon": "🔋"
                },
                {
                  "label": "?",
                  "detail": "relais"
                },
                {
                  "label": "Convertir",
                  "detail": "moteur électrique",
                  "icon": "🔄"
                },
                {
                  "label": "Transmettre",
                  "detail": "pignon et crémaillère",
                  "icon": "⚙️"
                }
              ]
            },
            "alt": "La chaîne d'énergie d'un portail : alimenter (prise secteur), un bloc « ? » (relais), convertir (moteur électrique), transmettre (pignon et crémaillère)."
          }
        },
        {
          "id": "514228a3-36fc-4b0b-94e0-54df2e64d794",
          "type": "mcq",
          "prompt": "Qu'est-ce qu'un relais ?",
          "options": [
            "Une batterie de secours",
            "Un capteur de présence",
            "Un mécanisme qui transmet la rotation",
            "Un interrupteur commandé par un signal électrique"
          ],
          "answer": 3,
          "explanation": "Le **relais** est un **interrupteur commandé** : il distribue l'énergie sur ordre."
        },
        {
          "id": "8470e5b6-bfd8-492e-af83-b230d01ac919",
          "type": "mcq",
          "prompt": "Dans une lampe de poche, quel constituant distribue l'énergie ?",
          "options": [
            "La pile",
            "L'interrupteur",
            "L'ampoule",
            "Le boîtier"
          ],
          "answer": 1,
          "explanation": "La pile **alimente**, l'**interrupteur** **distribue**, l'ampoule **convertit** en lumière."
        },
        {
          "id": "cc5f92bd-2786-426f-ad89-d5684294ebc9",
          "type": "mcq",
          "prompt": "Portail coulissant : quel constituant convertit l'énergie ?",
          "options": [
            "La prise secteur",
            "Le relais",
            "Le moteur électrique",
            "La crémaillère"
          ],
          "answer": 2,
          "explanation": "Le **moteur** change l'énergie électrique en mouvement : il **convertit**."
        },
        {
          "id": "b2cc4173-0f06-4a76-8258-3982304dab24",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Dans la chaîne d'énergie, la batterie remplit la fonction ___.",
          "answers": [
            "alimenter"
          ],
          "explanation": "La batterie fournit l'énergie : elle **alimente**."
        },
        {
          "id": "0f501ba9-871a-486e-8680-5eada373669b",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Le moteur électrique remplit la fonction ___ : il change la forme de l'énergie.",
          "answers": [
            "convertir"
          ],
          "explanation": "Changer la forme de l'énergie, c'est **convertir**."
        },
        {
          "id": "add60691-5894-4e95-b907-b4d82a43df7e",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "relais",
            "remplit",
            "la",
            "fonction",
            "alimenter",
            "."
          ],
          "wrongIndex": 5,
          "correction": "distribuer",
          "explanation": "Le relais laisse passer ou coupe l'énergie : il **distribue**."
        }
      ]
    },
    {
      "id": "mouvements",
      "title": "Transmettre le mouvement",
      "subtitle": "Engrenages, courroies, chaînes, crémaillère",
      "icon": "⚙️",
      "color": "#7C3AED",
      "lesson": {
        "title": "Du moteur à l'action",
        "points": [
          "La fonction **transmettre** amène le mouvement du moteur jusqu'à ce qui agit. Trois mécanismes transmettent une **rotation** :\n- les **engrenages** : des roues dentées qui s'emboîtent (essoreuse à salade à manivelle)\n- la **poulie et courroie** : une courroie relie deux poulies (lave-linge)\n- le **pignon et chaîne** : une chaîne relie deux roues dentées (vélo)",
          "Le sens de rotation :\n- deux roues dentées **en contact** tournent en **sens inverse**\n- avec une **courroie** ou une **chaîne**, les deux roues tournent dans le **même sens**",
          "La vitesse : quand une **petite roue** entraîne une grande, la petite tourne **plus vite**.",
          "Un mécanisme peut aussi **transformer** le mouvement : le **pignon et crémaillère** change une **rotation** en **translation** (portail coulissant)."
        ]
      },
      "exercises": [
        {
          "id": "f69d10dc-8d9a-401d-847e-5add80a413dd",
          "type": "mcq",
          "prompt": "Deux roues dentées s'emboîtent. La première tourne dans le sens des aiguilles d'une montre. Et la seconde ?",
          "options": [
            "Dans le même sens",
            "Dans le sens inverse",
            "Elle ne tourne pas",
            "Elle avance en ligne droite"
          ],
          "answer": 1,
          "explanation": "Deux roues dentées **en contact** tournent en **sens inverse**."
        },
        {
          "id": "3ce0e2ff-a751-457b-b6dd-eb5f4714f783",
          "type": "mcq",
          "prompt": "Sur un vélo, le pédalier et la roue arrière sont reliés par une chaîne. Comment tournent-ils ?",
          "options": [
            "En sens inverse",
            "Dans le même sens",
            "La roue ne tourne pas",
            "Le pédalier avance en ligne droite"
          ],
          "answer": 1,
          "explanation": "Avec une **chaîne** (ou une courroie), les deux roues tournent dans le **même sens**."
        },
        {
          "id": "41dc5f02-08ba-4493-917e-0e5bfcee6ff4",
          "type": "match",
          "prompt": "Relie chaque mécanisme à un objet qui l'utilise.",
          "pairs": [
            {
              "left": "pignon et chaîne",
              "right": "vélo"
            },
            {
              "left": "pignon et crémaillère",
              "right": "portail coulissant"
            },
            {
              "left": "poulie et courroie",
              "right": "lave-linge"
            },
            {
              "left": "engrenages",
              "right": "essoreuse à salade"
            }
          ],
          "explanation": "Les mécanismes :\n- la chaîne : **vélo**\n- la crémaillère : **portail coulissant**\n- la courroie : **lave-linge**\n- les roues dentées : **essoreuse à salade** à manivelle"
        },
        {
          "id": "ba0547ff-c3df-443f-b666-88b1a900e867",
          "type": "sort",
          "prompt": "Même sens ou sens inverse ?",
          "categories": [
            {
              "id": "meme",
              "label": "🔁 Même sens"
            },
            {
              "id": "inverse",
              "label": "🔃 Sens inverse"
            }
          ],
          "items": [
            {
              "text": "deux roues dentées en contact",
              "cat": "inverse"
            },
            {
              "text": "le pédalier et la roue d'un vélo",
              "cat": "meme"
            },
            {
              "text": "deux poulies reliées par une courroie",
              "cat": "meme"
            },
            {
              "text": "un pignon qui entraîne une grande roue dentée",
              "cat": "inverse"
            }
          ],
          "explanation": "Roues dentées **en contact** : **sens inverse**. Courroie ou chaîne : **même sens**."
        },
        {
          "id": "012dee59-bce5-47fe-966c-8303dc76aa7d",
          "type": "mcq",
          "prompt": "Quel mécanisme change une rotation en translation ?",
          "options": [
            "La poulie et courroie",
            "Le pignon et crémaillère",
            "Le pignon et chaîne",
            "Les engrenages"
          ],
          "answer": 1,
          "explanation": "Le **pignon** tourne et fait avancer la **crémaillère** en ligne droite : rotation → **translation**."
        },
        {
          "id": "6c8e8394-00a2-4dbd-8a65-5228b7d391e7",
          "type": "mcq",
          "prompt": "Une petite roue dentée entraîne une grande. Laquelle tourne le plus vite ?",
          "options": [
            "La grande",
            "Elles tournent à la même vitesse",
            "Aucune : elles se bloquent",
            "La petite"
          ],
          "answer": 3,
          "explanation": "La **petite** roue fait plusieurs tours pendant que la grande en fait un : elle tourne **plus vite**."
        },
        {
          "id": "1ec8c127-2a9c-4730-a6f4-1765a458a1f5",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Sur un portail coulissant, le moteur fait tourner un pignon qui fait avancer une ___.",
          "answers": [
            "crémaillère"
          ],
          "explanation": "Le **pignon** et la **crémaillère** transforment la rotation en translation."
        },
        {
          "id": "7ea2efc0-f7f1-4cc5-8676-329ef7259d15",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Sur un vélo, le pédalier et la roue arrière sont reliés par une ___.",
          "answers": [
            "chaîne",
            "chaine"
          ],
          "explanation": "Le vélo utilise un **pignon et chaîne**."
        },
        {
          "id": "b9a2ddb5-c0b8-47d1-9560-ba65c831c460",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Deux",
            "roues",
            "dentées",
            "en",
            "contact",
            "tournent",
            "en",
            "sens",
            "identique",
            "."
          ],
          "wrongIndex": 8,
          "correction": "inverse",
          "explanation": "Deux roues dentées en contact tournent en **sens inverse**."
        },
        {
          "id": "e786ae9a-2823-43d3-8b16-7bfa83a21594",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "La",
            "courroie",
            "transforme",
            "la",
            "rotation",
            "en",
            "translation",
            "."
          ],
          "wrongIndex": 1,
          "correction": "crémaillère",
          "explanation": "La courroie **transmet** une rotation ; c'est la **crémaillère** (avec le pignon) qui donne une translation."
        }
      ]
    },
    {
      "id": "chaine-information",
      "title": "La chaîne d'information",
      "subtitle": "Acquérir, traiter, communiquer",
      "icon": "📡",
      "color": "#0369A1",
      "lesson": {
        "title": "Trois fonctions pour décider",
        "points": [
          "La **chaîne d'information** décide de ce que fait l'objet, en trois fonctions :\n1. **Acquérir** : recueillir les informations (**capteurs**, **boutons**)\n2. **Traiter** : décider grâce au **programme** (**microcontrôleur**, carte programmable)\n3. **Communiquer** : donner les **ordres** à la chaîne d'énergie et informer l'utilisateur (**afficheur**, voyant)",
          "Des capteurs et ce qu'ils repèrent :\n- **sonde de température** : la température\n- **détecteur de présence** : une personne qui passe\n- **capteur à ultrasons** : la distance\n- **capteur de luminosité** : la lumière",
          "L'**interface humain-machine** (IHM) permet de dialoguer avec l'objet : on **agit** avec des **boutons**, un clavier, un écran tactile ; on **lit** un **afficheur** ou un voyant.",
          "⚠️ Dans « Les systèmes automatisés », le capteur est rangé dans la **partie opérative**, car il est placé sur la machine. Dans la chaîne d'information, il remplit la fonction **acquérir**."
        ],
        "figures": [
          {
            "chain": {
              "blocks": [
                {
                  "label": "Acquérir",
                  "detail": "capteurs, boutons",
                  "icon": "📡"
                },
                {
                  "label": "Traiter",
                  "detail": "microcontrôleur",
                  "icon": "🧠"
                },
                {
                  "label": "Communiquer",
                  "detail": "afficheur, ordres",
                  "icon": "📢"
                }
              ]
            },
            "alt": "La chaîne d'information : trois blocs l'un sous l'autre, reliés par des flèches vers le bas : acquérir (capteurs, boutons), traiter (microcontrôleur), communiquer (afficheur, ordres).",
            "caption": "La chaîne d'information"
          }
        ]
      },
      "exercises": [
        {
          "id": "c2b21d8d-6f4f-4f64-b18a-6e94025f359d",
          "type": "order",
          "prompt": "Remets les fonctions de la chaîne d'information dans l'ordre.",
          "words": [
            "Acquérir",
            "Traiter",
            "Communiquer"
          ],
          "translation": "recueillir → décider → donner les ordres et informer",
          "explanation": "L'objet **recueille** l'information, la **traite**, puis **communique** ses ordres et ses messages."
        },
        {
          "id": "4ad3452c-8beb-4214-a7c5-dc852e9b923b",
          "type": "match",
          "prompt": "Relie chaque fonction à son rôle.",
          "pairs": [
            {
              "left": "Acquérir",
              "right": "recueillir les informations"
            },
            {
              "left": "Traiter",
              "right": "décider grâce au programme"
            },
            {
              "left": "Communiquer",
              "right": "donner les ordres et informer"
            }
          ],
          "explanation": "Les trois fonctions de la **chaîne d'information**."
        },
        {
          "id": "58438f60-a794-4b85-b1b9-1db0f254dc81",
          "type": "match",
          "prompt": "Relie chaque capteur à ce qu'il repère.",
          "pairs": [
            {
              "left": "capteur à ultrasons",
              "right": "la distance"
            },
            {
              "left": "détecteur de présence",
              "right": "une personne qui passe"
            },
            {
              "left": "sonde de température",
              "right": "la température"
            },
            {
              "left": "capteur de luminosité",
              "right": "la lumière"
            }
          ],
          "explanation": "Chaque capteur **acquiert** une information précise."
        },
        {
          "id": "a835352e-02dc-4ff0-9006-94a4bf76b5d6",
          "type": "sort",
          "prompt": "Acquérir, traiter ou communiquer ?",
          "categories": [
            {
              "id": "acquerir",
              "label": "📥 Acquérir"
            },
            {
              "id": "traiter",
              "label": "🧠 Traiter"
            },
            {
              "id": "communiquer",
              "label": "📤 Communiquer"
            }
          ],
          "items": [
            {
              "text": "une sonde de température",
              "cat": "acquerir"
            },
            {
              "text": "un bouton-poussoir",
              "cat": "acquerir"
            },
            {
              "text": "un microcontrôleur",
              "cat": "traiter"
            },
            {
              "text": "une carte programmable",
              "cat": "traiter"
            },
            {
              "text": "un afficheur",
              "cat": "communiquer"
            },
            {
              "text": "un voyant lumineux",
              "cat": "communiquer"
            }
          ],
          "explanation": "Capteurs et boutons **acquièrent** ; la carte **traite** ; afficheurs et voyants **communiquent**."
        },
        {
          "id": "44be5ff1-a82a-4285-9fe7-6df52ed974e5",
          "type": "mcq",
          "prompt": "Sur le schéma, quelle fonction remplit le bloc « ? » ?",
          "options": [
            "Acquérir",
            "Traiter",
            "Communiquer",
            "Convertir"
          ],
          "answer": 1,
          "explanation": "La **carte programmable** décide grâce à son programme : elle **traite** l'information.",
          "figure": {
            "chain": {
              "blocks": [
                {
                  "label": "Acquérir",
                  "detail": "sonde de température",
                  "icon": "📡"
                },
                {
                  "label": "?",
                  "detail": "carte programmable"
                },
                {
                  "label": "Communiquer",
                  "detail": "afficheur",
                  "icon": "📢"
                }
              ]
            },
            "alt": "La chaîne d'information d'un thermomètre connecté : acquérir (sonde de température), un bloc « ? » (carte programmable), communiquer (afficheur)."
          }
        },
        {
          "id": "d9b5f32f-25bd-4b22-9c68-13f4c1398b3a",
          "type": "mcq",
          "prompt": "Quel constituant traite les informations ?",
          "options": [
            "Le capteur de présence",
            "L'afficheur",
            "Le microcontrôleur",
            "Le moteur"
          ],
          "answer": 2,
          "explanation": "Le **microcontrôleur** exécute le **programme** : il **traite**."
        },
        {
          "id": "65f68a51-e739-4e50-bf5b-bf723cb100c7",
          "type": "mcq",
          "prompt": "Un thermomètre connecté affiche la température. Quelle fonction remplit l'afficheur ?",
          "options": [
            "Acquérir",
            "Communiquer",
            "Traiter",
            "Convertir"
          ],
          "answer": 1,
          "explanation": "L'afficheur informe l'utilisateur : il **communique**."
        },
        {
          "id": "089a4d42-91f3-4488-bf6f-f7a230aaf6ea",
          "type": "mcq",
          "prompt": "Lesquels font partie de l'interface humain-machine ?",
          "options": [
            "un bouton",
            "un afficheur",
            "un moteur",
            "une batterie"
          ],
          "answer": [
            0,
            1
          ],
          "explanation": "Avec le **bouton**, on agit ; sur l'**afficheur**, on lit. Le moteur et la batterie sont dans la chaîne d'énergie."
        },
        {
          "id": "6eac4ae7-e402-4106-b457-7c43f668fb6e",
          "type": "mcq",
          "prompt": "Dans « Les systèmes automatisés », le capteur est dans la partie opérative. Dans la chaîne d'information, quelle fonction remplit-il ?",
          "options": [
            "Traiter",
            "Acquérir",
            "Communiquer",
            "Distribuer"
          ],
          "answer": 1,
          "explanation": "Placé sur la machine, le capteur **acquiert** l'information pour la chaîne d'information."
        },
        {
          "id": "4a1b3807-8c09-4554-ae54-05ab40676bdc",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Les boutons et l'afficheur forment l'interface ___.",
          "answers": [
            "humain-machine",
            "homme-machine"
          ],
          "explanation": "L'**interface humain-machine** (IHM) permet de dialoguer avec l'objet."
        },
        {
          "id": "4163dd83-e93a-4820-8f7c-2fbc65967d4a",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Le microcontrôleur exécute un ___ pour décider.",
          "answers": [
            "programme"
          ],
          "explanation": "Le microcontrôleur **traite** l'information grâce à son **programme**."
        },
        {
          "id": "3b96f174-b54e-42ba-b7dc-bb6821048413",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "capteur",
            "de",
            "distance",
            "remplit",
            "la",
            "fonction",
            "traiter",
            "."
          ],
          "wrongIndex": 7,
          "correction": "acquérir",
          "explanation": "Un capteur recueille l'information : il **acquiert**."
        }
      ]
    },
    {
      "id": "deux-chaines",
      "title": "Les deux chaînes ensemble",
      "subtitle": "Analyser un objet technique",
      "icon": "🏠",
      "color": "#B45309",
      "lesson": {
        "title": "Décider, puis agir",
        "points": [
          "Un objet automatique a **deux chaînes** :\n- la **chaîne d'information** décide (acquérir, traiter, communiquer)\n- la **chaîne d'énergie** agit (alimenter, distribuer, convertir, transmettre)",
          "Les deux chaînes travaillent ensemble : la chaîne d'information envoie des **ordres** à la chaîne d'énergie (au relais) ; ses **capteurs** surveillent ce que fait l'objet.",
          "Pour analyser un objet, demande-toi pour chaque constituant :\n1. dans quelle **chaîne** il est\n2. quelle **fonction** il remplit"
        ]
      },
      "exercises": [
        {
          "id": "0741a60b-54db-43b5-a23c-9f186976ee98",
          "type": "sort",
          "prompt": "Lis le texte. Range chaque constituant du portail dans sa chaîne.",
          "categories": [
            {
              "id": "info",
              "label": "📡 Chaîne d'information"
            },
            {
              "id": "energie",
              "label": "🔌 Chaîne d'énergie"
            }
          ],
          "items": [
            {
              "text": "le récepteur",
              "cat": "info"
            },
            {
              "text": "la carte électronique",
              "cat": "info"
            },
            {
              "text": "le capteur de fin de course",
              "cat": "info"
            },
            {
              "text": "le voyant clignotant",
              "cat": "info"
            },
            {
              "text": "la batterie de secours",
              "cat": "energie"
            },
            {
              "text": "le relais",
              "cat": "energie"
            },
            {
              "text": "le moteur électrique",
              "cat": "energie"
            },
            {
              "text": "la crémaillère",
              "cat": "energie"
            }
          ],
          "explanation": "Ce qui **repère**, **décide** ou **informe** : chaîne d'information. Ce qui fournit, distribue, convertit ou transmet l'énergie : chaîne d'énergie.",
          "docId": "portail"
        },
        {
          "id": "b3bb0fa1-0a1e-4a4e-a313-adac13928606",
          "type": "mcq",
          "prompt": "Quel constituant du portail convertit l'énergie ?",
          "options": [
            "Le relais",
            "La crémaillère",
            "La carte électronique",
            "Le moteur électrique"
          ],
          "answer": 3,
          "explanation": "Le **moteur** change l'énergie électrique en rotation : il **convertit**.",
          "docId": "portail"
        },
        {
          "id": "39ec79e2-cf3a-4ce5-8bd2-b7bcbb9b2c5d",
          "type": "mcq",
          "prompt": "Quelle fonction remplit le capteur de fin de course ?",
          "options": [
            "Acquérir",
            "Traiter",
            "Communiquer",
            "Transmettre"
          ],
          "answer": 0,
          "explanation": "Il repère que le portail est ouvert : il **acquiert** une information.",
          "docId": "portail"
        },
        {
          "id": "32a1e928-4f37-42d5-b154-ef9024a04abd",
          "type": "mcq",
          "prompt": "Qui donne l'ordre au relais de laisser passer le courant ?",
          "options": [
            "Le moteur",
            "La crémaillère",
            "La carte électronique",
            "Le voyant clignotant"
          ],
          "answer": 2,
          "explanation": "La **carte électronique** **traite** l'information puis **communique** l'ordre au relais.",
          "docId": "portail"
        },
        {
          "id": "a96adc9e-a749-4b49-bfb7-f9075fd3cf82",
          "type": "mcq",
          "prompt": "Le voyant clignotant prévient les passants. Quelle fonction remplit-il ?",
          "options": [
            "Acquérir",
            "Communiquer",
            "Distribuer",
            "Transmettre"
          ],
          "answer": 1,
          "explanation": "Le voyant informe les personnes autour : il **communique**.",
          "docId": "portail"
        },
        {
          "id": "31ad3d66-9cd4-4845-964e-2e81a5f0978a",
          "type": "order",
          "prompt": "Remets dans l'ordre ce qui se passe quand tu appuies sur la télécommande.",
          "words": [
            "Le récepteur capte le signal",
            "La carte décide d'ouvrir",
            "Le relais laisse passer le courant",
            "Le moteur tourne",
            "La crémaillère fait coulisser le portail"
          ],
          "translation": "acquérir → traiter → communiquer → distribuer → convertir → transmettre",
          "explanation": "D'abord la chaîne d'**information** (acquérir, traiter, communiquer), puis la chaîne d'**énergie** (distribuer, convertir, transmettre).",
          "docId": "portail"
        },
        {
          "id": "a5c9ada5-5515-49d3-ad6b-30fdd86566a6",
          "type": "match",
          "prompt": "Relie chaque constituant du portail à sa fonction.",
          "pairs": [
            {
              "left": "la batterie de secours",
              "right": "alimenter"
            },
            {
              "left": "le relais",
              "right": "distribuer"
            },
            {
              "left": "le moteur",
              "right": "convertir"
            },
            {
              "left": "le pignon et la crémaillère",
              "right": "transmettre"
            }
          ],
          "explanation": "La chaîne d'énergie du portail, dans l'ordre.",
          "docId": "portail"
        },
        {
          "id": "b8d336d9-8649-46f1-a135-83e0bbfe26f0",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Quand le portail est ouvert, le capteur de ___ prévient la carte.",
          "answers": [
            "fin de course"
          ],
          "explanation": "Le **capteur de fin de course** repère que le portail est arrivé au bout.",
          "docId": "portail"
        },
        {
          "id": "4dc30fc9-9f91-48fa-8716-e2bb8de5d506",
          "type": "mcq",
          "prompt": "Dans un couloir, une lampe s'allume quand quelqu'un passe. Quel constituant acquiert l'information ?",
          "options": [
            "La lampe",
            "Le relais",
            "Le détecteur de présence",
            "La carte programmable"
          ],
          "answer": 2,
          "explanation": "Le **détecteur de présence** repère la personne : il **acquiert**."
        },
        {
          "id": "c68c6c19-3016-4e16-825a-275244de284d",
          "type": "mcq",
          "prompt": "Un ventilateur démarre seul quand la sonde mesure plus de 28 °C. Quel constituant traite l'information ?",
          "options": [
            "La sonde de température",
            "Le moteur",
            "Les pales",
            "La carte programmable"
          ],
          "answer": 3,
          "explanation": "La **carte programmable** compare la température à 28 °C et décide : elle **traite**."
        },
        {
          "id": "48726eb2-efab-4fee-82f6-e776637479c7",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La chaîne d'information envoie des ___ à la chaîne d'énergie.",
          "answers": [
            "ordres"
          ],
          "explanation": "La chaîne d'information **décide** et envoie des **ordres** ; la chaîne d'énergie **agit**."
        },
        {
          "id": "8889cabf-f485-4610-b0e3-0d83f528ed79",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "moteur",
            "du",
            "portail",
            "fait",
            "partie",
            "de",
            "la",
            "chaîne",
            "d'",
            "information",
            "."
          ],
          "wrongIndex": 10,
          "correction": "énergie",
          "explanation": "Le moteur convertit l'énergie : il est dans la chaîne d'**énergie**."
        }
      ]
    },
    {
      "id": "controle",
      "title": "Le contrôle",
      "subtitle": "Les deux chaînes, sans indice",
      "icon": "🏆",
      "color": "#9333EA",
      "draw": 12,
      "lesson": {
        "title": "Prêt pour le contrôle ?",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "À revoir :\n- les formes d'énergie et les conversions\n- alimenter, distribuer, convertir, transmettre\n- engrenages, courroie, chaîne, crémaillère\n- acquérir, traiter, communiquer\n- un objet et ses deux chaînes"
        ]
      },
      "exercises": [
        {
          "id": "7a0bdf5c-a318-482a-887e-e27a0bcd54d5",
          "type": "question",
          "prompt": "Quelle forme d'énergie possède un objet en mouvement ?",
          "answers": [
            "cinétique",
            "énergie cinétique",
            "l'énergie cinétique"
          ],
          "explanation": "Un objet en mouvement a de l'énergie **cinétique** (monde 1)."
        },
        {
          "id": "82497c63-269a-4e9e-a576-dd602467d0a5",
          "type": "question",
          "prompt": "Quelle forme d'énergie possède un objet placé en hauteur ?",
          "answers": [
            "potentielle",
            "énergie potentielle",
            "l'énergie potentielle",
            "énergie de position",
            "de position"
          ],
          "explanation": "En hauteur : énergie **potentielle**, ou de position (monde 1)."
        },
        {
          "id": "23a8a737-5a95-4de2-9b97-7eb5b8f40e40",
          "type": "question",
          "prompt": "La chaleur est une énergie… ?",
          "answers": [
            "thermique",
            "énergie thermique"
          ],
          "explanation": "La chaleur est l'énergie **thermique** (monde 1)."
        },
        {
          "id": "98dc1243-2b28-4960-8c04-3c0d381c1b1d",
          "type": "question",
          "prompt": "La lumière est une énergie lumineuse. Quel autre nom lui donne-t-on ?",
          "answers": [
            "rayonnante",
            "énergie rayonnante"
          ],
          "explanation": "Énergie lumineuse = énergie **rayonnante** (monde 1)."
        },
        {
          "id": "bbb72cbb-2142-4f44-962f-dabd1c31f867",
          "type": "question",
          "prompt": "Quel constituant stocke l'énergie et la rend sous forme électrique ?",
          "answers": [
            "batterie",
            "une batterie",
            "la batterie",
            "pile",
            "une pile",
            "la pile"
          ],
          "explanation": "La **batterie** stocke l'énergie (monde 1)."
        },
        {
          "id": "6d21bd22-fc95-4a15-8d19-42282d7a7691",
          "type": "question",
          "prompt": "Quelle énergie un moteur électrique reçoit-il en entrée ?",
          "answers": [
            "électrique",
            "énergie électrique",
            "l'énergie électrique"
          ],
          "explanation": "Le moteur reçoit de l'énergie **électrique** et produit une rotation (monde 2)."
        },
        {
          "id": "a370a012-0a38-47d8-b0ee-e908653dc3c2",
          "type": "question",
          "prompt": "En quelle énergie un radiateur électrique transforme-t-il l'énergie électrique ?",
          "answers": [
            "thermique",
            "énergie thermique",
            "en énergie thermique",
            "chaleur",
            "en chaleur",
            "la chaleur"
          ],
          "explanation": "Le radiateur produit de l'énergie **thermique** (monde 2)."
        },
        {
          "id": "b7a1ce14-d8f5-4065-8e88-a328b035b353",
          "type": "question",
          "prompt": "Quel constituant reçoit un mouvement et produit de l'électricité (comme la dynamo d'un vélo) ?",
          "answers": [
            "génératrice",
            "une génératrice",
            "la génératrice"
          ],
          "explanation": "La **génératrice** fait l'inverse du moteur (monde 2)."
        },
        {
          "id": "7124847c-a652-4714-b9bf-b27ffa3624e0",
          "type": "question",
          "prompt": "Quel constituant reçoit de l'air comprimé et produit un mouvement de translation ?",
          "answers": [
            "vérin",
            "un vérin",
            "le vérin",
            "vérin pneumatique",
            "un vérin pneumatique",
            "le vérin pneumatique"
          ],
          "explanation": "Le **vérin pneumatique** produit une translation (monde 2)."
        },
        {
          "id": "48053b6c-6e34-46da-9f6d-a6c3af2c7d04",
          "type": "question",
          "prompt": "Une lampe chauffe en éclairant. Comment appelle-t-on cette chaleur qui n'éclaire pas ?",
          "answers": [
            "perte",
            "une perte",
            "pertes",
            "des pertes",
            "une perte d'énergie"
          ],
          "explanation": "C'est une **perte** d'énergie (monde 2)."
        },
        {
          "id": "bf196a7f-4753-4856-9d41-549cd3654d46",
          "type": "question",
          "prompt": "Quelle est la première fonction de la chaîne d'énergie ?",
          "answers": [
            "alimenter"
          ],
          "explanation": "La chaîne d'énergie commence par **alimenter** (monde 3)."
        },
        {
          "id": "389e1610-923c-448c-95fa-10d7249e1549",
          "type": "question",
          "prompt": "Quelle fonction de la chaîne d'énergie laisse passer ou coupe l'énergie ?",
          "answers": [
            "distribuer"
          ],
          "explanation": "Laisser passer ou couper l'énergie : **distribuer** (monde 3)."
        },
        {
          "id": "992eae07-8093-46a1-acd7-40e39540e657",
          "type": "question",
          "prompt": "Quelle fonction de la chaîne d'énergie change la forme de l'énergie ?",
          "answers": [
            "convertir"
          ],
          "explanation": "Changer la forme de l'énergie : **convertir** (monde 3)."
        },
        {
          "id": "540df2cc-859a-437d-9822-f0707c8bfdd9",
          "type": "question",
          "prompt": "Quelle fonction de la chaîne d'énergie amène le mouvement jusqu'à ce qui agit ?",
          "answers": [
            "transmettre"
          ],
          "explanation": "Amener le mouvement à l'action : **transmettre** (monde 3)."
        },
        {
          "id": "3c835ca6-fc67-4e92-b127-87826f4ad7b0",
          "type": "question",
          "prompt": "Comment appelle-t-on l'interrupteur commandé qui distribue l'énergie sur ordre ?",
          "answers": [
            "relais",
            "un relais",
            "le relais"
          ],
          "explanation": "Le **relais** est un interrupteur commandé (monde 3)."
        },
        {
          "id": "a06a06bb-2468-4cee-a427-3516c0fe5e3d",
          "type": "question",
          "prompt": "Dans une lampe de poche, quel constituant distribue l'énergie ?",
          "answers": [
            "interrupteur",
            "l'interrupteur",
            "un interrupteur"
          ],
          "explanation": "La pile alimente, l'**interrupteur** distribue (monde 3)."
        },
        {
          "id": "ef65b169-f685-49b1-97b1-db139f46ea3e",
          "type": "question",
          "prompt": "Deux roues dentées en contact tournent-elles dans le même sens ou en sens inverse ?",
          "answers": [
            "en sens inverse",
            "sens inverse",
            "inverse",
            "dans le sens inverse"
          ],
          "explanation": "Roues dentées en contact : **sens inverse** (monde 4)."
        },
        {
          "id": "af9a0c34-288a-485b-a805-33f03a234944",
          "type": "question",
          "prompt": "Avec une courroie, les deux poulies tournent-elles dans le même sens ou en sens inverse ?",
          "answers": [
            "dans le même sens",
            "même sens",
            "le même sens",
            "en même sens"
          ],
          "explanation": "Courroie ou chaîne : **même sens** (monde 4)."
        },
        {
          "id": "7ac214d2-73fb-4eeb-949a-4c81cce775f7",
          "type": "question",
          "prompt": "Sur un vélo, qu'est-ce qui relie le pédalier à la roue arrière ?",
          "answers": [
            "chaîne",
            "une chaîne",
            "la chaîne",
            "chaine",
            "une chaine",
            "la chaine",
            "pignon et chaîne",
            "un pignon et une chaîne"
          ],
          "explanation": "Le vélo utilise un **pignon et chaîne** (monde 4)."
        },
        {
          "id": "6ebe01ff-6032-4ed1-b298-f79d405e695b",
          "type": "question",
          "prompt": "Quel mécanisme change la rotation du moteur en translation sur un portail coulissant ?",
          "answers": [
            "pignon et crémaillère",
            "le pignon et la crémaillère",
            "un pignon et une crémaillère",
            "pignon-crémaillère",
            "crémaillère",
            "la crémaillère",
            "une crémaillère"
          ],
          "explanation": "Le **pignon et crémaillère** : rotation → translation (monde 4)."
        },
        {
          "id": "88b2a791-930a-4366-a3c1-e05d5ea126d5",
          "type": "question",
          "prompt": "Une petite roue dentée entraîne une grande. Laquelle tourne le plus vite ?",
          "answers": [
            "la petite",
            "petite",
            "la petite roue"
          ],
          "explanation": "La **petite** roue tourne plus vite (monde 4)."
        },
        {
          "id": "025d18ac-b4ed-450e-83f0-5afd5e2b2b19",
          "type": "question",
          "prompt": "Quelles sont les trois fonctions de la chaîne d'information, dans l'ordre ?",
          "answers": [
            "acquérir, traiter, communiquer",
            "acquérir, traiter et communiquer"
          ],
          "explanation": "**Acquérir**, **traiter**, **communiquer** (monde 5)."
        },
        {
          "id": "655e7113-8a07-49e7-a0bc-21927e35f8ac",
          "type": "question",
          "prompt": "Quelle fonction de la chaîne d'information remplit un capteur ?",
          "answers": [
            "acquérir"
          ],
          "explanation": "Un capteur **acquiert** l'information (monde 5)."
        },
        {
          "id": "f5f29b7f-8cda-4f4e-bb0c-6dce6017c6dc",
          "type": "question",
          "prompt": "Quel constituant traite les informations grâce à son programme ?",
          "answers": [
            "microcontrôleur",
            "le microcontrôleur",
            "un microcontrôleur",
            "carte programmable",
            "la carte programmable",
            "une carte programmable",
            "carte électronique",
            "la carte électronique"
          ],
          "explanation": "Le **microcontrôleur** (ou la carte programmable) traite (monde 5)."
        },
        {
          "id": "1bb6f56c-99b5-46e6-9ce4-6eecebca1102",
          "type": "question",
          "prompt": "Quelle fonction remplit un afficheur ?",
          "answers": [
            "communiquer"
          ],
          "explanation": "L'afficheur informe l'utilisateur : il **communique** (monde 5)."
        },
        {
          "id": "ab2f3267-11ee-4242-9458-a8b4095569f2",
          "type": "question",
          "prompt": "Que repère un capteur à ultrasons ?",
          "answers": [
            "distance",
            "la distance",
            "une distance"
          ],
          "explanation": "Le capteur à ultrasons mesure la **distance** (monde 5)."
        },
        {
          "id": "5d50da6c-e7c4-4692-a32f-f5b7f9b9a341",
          "type": "question",
          "prompt": "Comment appelle-t-on l'ensemble des boutons et afficheurs qui permettent de dialoguer avec un objet ?",
          "answers": [
            "interface humain-machine",
            "l'interface humain-machine",
            "une interface humain-machine",
            "IHM",
            "l'IHM",
            "interface homme-machine",
            "l'interface homme-machine"
          ],
          "explanation": "C'est l'**interface humain-machine** (IHM) (monde 5)."
        },
        {
          "id": "42c71b30-0745-49d8-8348-d7537ba00e1b",
          "type": "question",
          "prompt": "Quel capteur repère qu'une personne arrive dans un couloir ?",
          "answers": [
            "détecteur de présence",
            "un détecteur de présence",
            "le détecteur de présence",
            "capteur de présence",
            "un capteur de présence",
            "le capteur de présence",
            "détecteur de mouvement",
            "un détecteur de mouvement"
          ],
          "explanation": "Le **détecteur de présence** acquiert l'information (monde 6)."
        },
        {
          "id": "2f7ebecb-40b5-416a-a0e5-9d8cd83493cb",
          "type": "question",
          "prompt": "Qu'envoie la chaîne d'information à la chaîne d'énergie ?",
          "answers": [
            "des ordres",
            "ordres",
            "les ordres",
            "un ordre"
          ],
          "explanation": "La chaîne d'information envoie des **ordres** (monde 6)."
        },
        {
          "id": "babbcd04-d56b-42dd-8f39-b2d807a8229f",
          "type": "question",
          "prompt": "Dans quelle chaîne se trouve le moteur d'un portail automatique ?",
          "answers": [
            "chaîne d'énergie",
            "la chaîne d'énergie",
            "dans la chaîne d'énergie",
            "chaine d'énergie",
            "la chaine d'énergie"
          ],
          "explanation": "Le moteur convertit l'énergie : chaîne d'**énergie** (monde 6)."
        },
        {
          "id": "6fe69b84-9dcf-4df0-95e3-3d5d3408a393",
          "type": "question",
          "prompt": "Quel capteur prévient la carte du portail qu'il est complètement ouvert ?",
          "answers": [
            "capteur de fin de course",
            "le capteur de fin de course",
            "un capteur de fin de course",
            "fin de course"
          ],
          "explanation": "Le **capteur de fin de course** (monde 6)."
        }
      ]
    }
  ]
});
