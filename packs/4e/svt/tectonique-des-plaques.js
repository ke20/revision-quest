/* Pack « Des plaques en mouvement » — SVT 4e.
   Source : cahier de SVT (chapitre II « À la surface de la Terre, des plaques en mouvement ») : carte des
   plaques, activité sur les ondes sismiques (docs 1 à 3, schéma à compléter), dorsales (éruptions, basaltes en
   coussins, âge des roches), fosses et subduction (foyers des séismes), conséquences et formation de l'Himalaya.
   Valeurs du graphique des ondes arrondies d'après le doc 2 ; âges des basaltes simplifiés. La date de la
   collision Inde-Asie n'est pas donnée (le cours dit 10 Ma ; elle a commencé il y a environ 50 Ma).
   Monde « Le moteur des plaques » : fiche sur la chaleur interne (environ 5 000 °C au centre de la Terre,
   conduction, convection, cellules de convection). « Arrivées à la surface » est précisé : les roches
   refroidissent en haut de l'asthénosphère, sous les plaques.
   Format : voir packs/README.md */
window.registerPack({
  "path": "4e/svt/tectonique-des-plaques",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Des plaques en mouvement",
    "description": "Lithosphère et asthénosphère, ondes sismiques, dorsales, subduction, collision, convection : la tectonique des plaques et son moteur, avec des graphiques et des coupes à analyser.",
    "icon": "🌋",
    "color": "#EA580C"
  },
  "documents": [
    {
      "id": "ondes",
      "title": "Les ondes sismiques en profondeur",
      "from": "",
      "text": "Les **sismogrammes** enregistrent les ondes sismiques. Leur vitesse dépend du milieu qu'elles traversent :\n- milieu **très rigide** : les ondes vont **plus vite** ;\n- milieu **moins rigide** (solide mais plus « mou ») : les ondes sont **ralenties** ;\n- milieu **liquide** : ces ondes ne passent **pas**."
    },
    {
      "id": "himalaya",
      "title": "La naissance de l'Himalaya",
      "from": "",
      "screen": true,
      "text": "Il y a **71 millions d'années**, l'Inde est une **île** au milieu de l'océan Indien. Elle est portée par la **plaque indienne**.\nCette plaque entre en **subduction** sous la plaque **eurasiatique** : l'Inde se rapproche de l'Asie et l'océan entre les deux **se ferme**.\nPuis l'Inde arrive contre l'Asie : c'est la **collision**. La lithosphère continentale de l'Inde ne peut pas passer sous l'Asie : la subduction **s'arrête**.\nLes forces de **compression** continuent : les roches se **plissent**, des **failles** se créent et la chaîne de l'**Himalaya** se forme.\nAujourd'hui encore, il y a des **séismes** dans l'Himalaya, mais **pas de volcans**."
    }
  ],
  "worlds": [
    {
      "id": 1,
      "title": "Lithosphère et asthénosphère",
      "subtitle": "Les plaques, des morceaux de lithosphère",
      "icon": "🧱",
      "color": "#B45309",
      "lesson": {
        "title": "Deux couches de roches solides",
        "points": [
          "La couche externe du globe est la **lithosphère** :\n- des roches **solides** et **très rigides** ;\n- une épaisseur de **100 à 150 km**.",
          "La lithosphère est découpée en morceaux : les **plaques** (ou [[plaques lithosphériques|plaques faites de lithosphère]]).",
          "Sous les plaques se trouve l'**asthénosphère** :\n- des roches **solides mais moins rigides** ;\n- jusqu'à environ **700 km** de profondeur.",
          "Cette différence de rigidité permet aux plaques de **se déplacer** sur l'asthénosphère.",
          "⚠️ L'asthénosphère n'est **pas liquide** : elle est solide, seulement **moins rigide**."
        ],
        "examples": [
          "La lithosphère est plus fine sous un océan (environ **100 km**) que sous un continent (environ **150 km**)."
        ],
        "figures": [
          {
            "w": 16,
            "h": 10,
            "points": {
              "P0": [
                0,
                1.5,
                "hidden"
              ],
              "P1": [
                7.5,
                1.5,
                "hidden"
              ],
              "P2": [
                6.5,
                2.3,
                "hidden"
              ],
              "P3": [
                0,
                2.3,
                "hidden"
              ],
              "P4": [
                8,
                1.1,
                "hidden"
              ],
              "P5": [
                16,
                1.1,
                "hidden"
              ],
              "P6": [
                16,
                6.5,
                "hidden"
              ],
              "P7": [
                9.5,
                6.5,
                "hidden"
              ],
              "P8": [
                7,
                4.5,
                "hidden"
              ],
              "P9": [
                0,
                4.5,
                "hidden"
              ],
              "P10": [
                16,
                9.2,
                "hidden"
              ],
              "P11": [
                0,
                9.2,
                "hidden"
              ],
              "P12": [
                1,
                3.4,
                "hidden"
              ],
              "P13": [
                1,
                2.35,
                "hidden"
              ],
              "P14": [
                1,
                4.45,
                "hidden"
              ],
              "P15": [
                15.2,
                3.8,
                "hidden"
              ],
              "P16": [
                15.2,
                1.15,
                "hidden"
              ],
              "P17": [
                15.2,
                6.45,
                "hidden"
              ],
              "P18": [
                2.6,
                3.55,
                "hidden"
              ],
              "P19": [
                13.8,
                5.4,
                "hidden"
              ],
              "P20": [
                3.5,
                0.6,
                "hidden"
              ],
              "P21": [
                12,
                0.4,
                "hidden"
              ],
              "P22": [
                3.4,
                1.95,
                "hidden"
              ],
              "P23": [
                10.8,
                3.1,
                "hidden"
              ],
              "P24": [
                10.8,
                3.9,
                "hidden"
              ],
              "P25": [
                8,
                7.6,
                "hidden"
              ],
              "P26": [
                8,
                8.4,
                "hidden"
              ],
              "P27": [
                8,
                9.75,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P3",
                  "P2",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P9",
                  "P8",
                  "P7",
                  "P6",
                  "P10",
                  "P11"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P8",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P12",
                  "P13"
                ]
              },
              {
                "arrow": [
                  "P12",
                  "P14"
                ]
              },
              {
                "arrow": [
                  "P15",
                  "P16"
                ]
              },
              {
                "arrow": [
                  "P15",
                  "P17"
                ]
              },
              {
                "note": [
                  "P18"
                ],
                "label": "100 km"
              },
              {
                "note": [
                  "P19"
                ],
                "label": "150 km"
              },
              {
                "note": [
                  "P20"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P21"
                ],
                "label": "Continent"
              },
              {
                "note": [
                  "P22"
                ],
                "label": "eau de mer"
              },
              {
                "note": [
                  "P23"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "solide et très rigide"
              },
              {
                "note": [
                  "P25"
                ],
                "label": "Asthénosphère"
              },
              {
                "note": [
                  "P26"
                ],
                "label": "solide mais moins rigide"
              },
              {
                "note": [
                  "P27"
                ],
                "label": "schéma non à l'échelle"
              }
            ],
            "alt": "Coupe du globe, sous un océan à gauche et sous un continent à droite. En haut, la lithosphère, solide et très rigide : environ 100 km d'épaisseur sous l'océan, 150 km sous le continent. En dessous, l'asthénosphère, solide mais moins rigide.",
            "caption": "La lithosphère rigide (les plaques) repose sur l'asthénosphère",
            "legend": [
              {
                "arrow": "plain",
                "label": "épaisseur de la lithosphère"
              },
              {
                "line": "hl",
                "label": "base de la lithosphère"
              }
            ],
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "e410f286-1f4d-4242-9aba-38a812ef0841",
          "type": "mcq",
          "prompt": "Comment s'appelle la couche externe du globe, solide et très rigide ?",
          "options": [
            "l'atmosphère",
            "la lithosphère",
            "le noyau",
            "l'asthénosphère"
          ],
          "answer": 1,
          "explanation": "✅ La **lithosphère**, la couche très rigide qui forme les plaques."
        },
        {
          "id": "c971f243-0059-48d8-b71e-83781ce2cda5",
          "type": "mcq",
          "prompt": "L'asthénosphère, sous les plaques, est faite de roches…",
          "options": [
            "solides et très rigides",
            "solides mais moins rigides",
            "liquides, comme de la lave",
            "gazeuses"
          ],
          "answer": 1,
          "explanation": "✅ Elle est **solide**, mais **moins rigide** que la lithosphère. Ce n'est pas un liquide !"
        },
        {
          "id": "5b1fe63e-b117-4f5e-b401-2051c5bb7438",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Les plaques sont des morceaux de ___.",
          "answers": [
            "lithosphère",
            "la lithosphère"
          ],
          "explanation": "✅ Les plaques sont des morceaux de **lithosphère**.",
          "hint": "La couche du dessus, très rigide."
        },
        {
          "id": "88064350-c4a5-46ab-ac1f-95a676f9f04d",
          "type": "sort",
          "prompt": "Range chaque idée avec sa couche.",
          "categories": [
            {
              "id": "litho",
              "label": "🧱 Lithosphère"
            },
            {
              "id": "astheno",
              "label": "🔥 Asthénosphère"
            }
          ],
          "items": [
            {
              "text": "Très rigide",
              "cat": "litho"
            },
            {
              "text": "Moins rigide",
              "cat": "astheno"
            },
            {
              "text": "Découpée en plaques",
              "cat": "litho"
            },
            {
              "text": "Sous les plaques",
              "cat": "astheno"
            },
            {
              "text": "Épaisse de 100 à 150 km",
              "cat": "litho"
            },
            {
              "text": "Jusqu'à environ 700 km de profondeur",
              "cat": "astheno"
            }
          ],
          "explanation": "✅ La lithosphère rigide (les plaques) repose sur l'asthénosphère, solide mais moins rigide."
        },
        {
          "id": "51734944-4006-4da8-9c3b-7f8730994f3f",
          "type": "mcq",
          "prompt": "Quelle est l'épaisseur de la lithosphère ?",
          "options": [
            "10 à 15 km",
            "environ 700 km",
            "1 000 à 1 500 km",
            "100 à 150 km"
          ],
          "answer": 3,
          "explanation": "✅ La lithosphère est épaisse de **100 à 150 km**."
        },
        {
          "id": "6b667c06-c382-4f17-b19c-40906232d0fe",
          "type": "match",
          "prompt": "Légende la coupe : relie chaque numéro à son nom.",
          "pairs": [
            {
              "left": "1",
              "right": "océan"
            },
            {
              "left": "2",
              "right": "continent"
            },
            {
              "left": "3",
              "right": "lithosphère"
            },
            {
              "left": "4",
              "right": "asthénosphère"
            }
          ],
          "explanation": "✅ La lithosphère (3) est au-dessus, sous l'océan (1) comme sous le continent (2) ; l'asthénosphère (4) est en dessous.",
          "figure": {
            "w": 16,
            "h": 10,
            "points": {
              "P0": [
                0,
                1.5,
                "hidden"
              ],
              "P1": [
                7.5,
                1.5,
                "hidden"
              ],
              "P2": [
                6.5,
                2.3,
                "hidden"
              ],
              "P3": [
                0,
                2.3,
                "hidden"
              ],
              "P4": [
                8,
                1.1,
                "hidden"
              ],
              "P5": [
                16,
                1.1,
                "hidden"
              ],
              "P6": [
                16,
                6.5,
                "hidden"
              ],
              "P7": [
                9.5,
                6.5,
                "hidden"
              ],
              "P8": [
                7,
                4.5,
                "hidden"
              ],
              "P9": [
                0,
                4.5,
                "hidden"
              ],
              "P10": [
                16,
                9.2,
                "hidden"
              ],
              "P11": [
                0,
                9.2,
                "hidden"
              ],
              "P12": [
                1,
                3.4,
                "hidden"
              ],
              "P13": [
                1,
                2.35,
                "hidden"
              ],
              "P14": [
                1,
                4.45,
                "hidden"
              ],
              "P15": [
                15.2,
                3.8,
                "hidden"
              ],
              "P16": [
                15.2,
                1.15,
                "hidden"
              ],
              "P17": [
                15.2,
                6.45,
                "hidden"
              ],
              "P18": [
                2.6,
                3.55,
                "hidden"
              ],
              "P19": [
                13.8,
                5.4,
                "hidden"
              ],
              "P20": [
                3.4,
                1.95,
                "hidden"
              ],
              "P21": [
                12,
                0.4,
                "hidden"
              ],
              "P22": [
                10.8,
                3.5,
                "hidden"
              ],
              "P23": [
                8,
                8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P3",
                  "P2",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P9",
                  "P8",
                  "P7",
                  "P6",
                  "P10",
                  "P11"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P8",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P12",
                  "P13"
                ]
              },
              {
                "arrow": [
                  "P12",
                  "P14"
                ]
              },
              {
                "arrow": [
                  "P15",
                  "P16"
                ]
              },
              {
                "arrow": [
                  "P15",
                  "P17"
                ]
              },
              {
                "note": [
                  "P18"
                ],
                "label": "100 km"
              },
              {
                "note": [
                  "P19"
                ],
                "label": "150 km"
              },
              {
                "note": [
                  "P20"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P21"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P22"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P23"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Coupe du globe, sous un océan à gauche et sous un continent à droite. En haut, la lithosphère, solide et très rigide : environ 100 km d'épaisseur sous l'océan, 150 km sous le continent. En dessous, l'asthénosphère, solide mais moins rigide.",
            "caption": "Légende la coupe",
            "legend": [
              {
                "arrow": "plain",
                "label": "épaisseur de la lithosphère"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "fc5cfefa-d059-46eb-a9a3-f49ab5ea9e15",
          "type": "mcq",
          "prompt": "Sur le bloc-diagramme, où la lithosphère est-elle la plus épaisse ?",
          "options": [
            "sous le continent",
            "c'est la même épaisseur partout",
            "sous l'océan"
          ],
          "answer": 0,
          "explanation": "✅ Environ **150 km** sous le continent, contre **100 km** sous l'océan.",
          "figure": {
            "w": 16.5,
            "h": 10,
            "points": {
              "P0": [
                0,
                2.9,
                "hidden"
              ],
              "P1": [
                7.5,
                2.9,
                "hidden"
              ],
              "P2": [
                8,
                1.6,
                "hidden"
              ],
              "P3": [
                0.5,
                1.6,
                "hidden"
              ],
              "P4": [
                8,
                2.5,
                "hidden"
              ],
              "P5": [
                16,
                2.5,
                "hidden"
              ],
              "P6": [
                16.5,
                1.2,
                "hidden"
              ],
              "P7": [
                8.5,
                1.2,
                "hidden"
              ],
              "P8": [
                16.5,
                6.6,
                "hidden"
              ],
              "P9": [
                16,
                7.9,
                "hidden"
              ],
              "P10": [
                16.5,
                8.5,
                "hidden"
              ],
              "P11": [
                16,
                9.8,
                "hidden"
              ],
              "P12": [
                6.5,
                3.7,
                "hidden"
              ],
              "P13": [
                0,
                3.7,
                "hidden"
              ],
              "P14": [
                9.5,
                7.9,
                "hidden"
              ],
              "P15": [
                7,
                5.9,
                "hidden"
              ],
              "P16": [
                0,
                5.9,
                "hidden"
              ],
              "P17": [
                0,
                9.8,
                "hidden"
              ],
              "P18": [
                1,
                4.8,
                "hidden"
              ],
              "P19": [
                1,
                3.75,
                "hidden"
              ],
              "P20": [
                1,
                5.85,
                "hidden"
              ],
              "P21": [
                15.2,
                5.2,
                "hidden"
              ],
              "P22": [
                15.2,
                2.55,
                "hidden"
              ],
              "P23": [
                15.2,
                7.85,
                "hidden"
              ],
              "P24": [
                2.6,
                4.95,
                "hidden"
              ],
              "P25": [
                13.8,
                6.6,
                "hidden"
              ],
              "P26": [
                3.6,
                2.1,
                "hidden"
              ],
              "P27": [
                12,
                1.95,
                "hidden"
              ],
              "P28": [
                3.4,
                3.35,
                "hidden"
              ],
              "P29": [
                10.8,
                4.2,
                "hidden"
              ],
              "P30": [
                10.8,
                5,
                "hidden"
              ],
              "P31": [
                8,
                8.5,
                "hidden"
              ],
              "P32": [
                8,
                9.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P1",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P2"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P8",
                  "P9"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P9",
                  "P8",
                  "P10",
                  "P11"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P12",
                  "P13"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P13",
                  "P12",
                  "P4",
                  "P5",
                  "P9",
                  "P14",
                  "P15",
                  "P16"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P16",
                  "P15",
                  "P14",
                  "P9",
                  "P11",
                  "P17"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P17",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P16",
                  "P15"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P14",
                  "P9"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P18",
                  "P19"
                ]
              },
              {
                "arrow": [
                  "P18",
                  "P20"
                ]
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ]
              },
              {
                "arrow": [
                  "P21",
                  "P23"
                ]
              },
              {
                "note": [
                  "P24"
                ],
                "label": "100 km"
              },
              {
                "note": [
                  "P25"
                ],
                "label": "150 km"
              },
              {
                "note": [
                  "P26"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P27"
                ],
                "label": "Continent"
              },
              {
                "note": [
                  "P28"
                ],
                "label": "eau de mer"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "solide et très rigide"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "Asthénosphère"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "solide mais moins rigide"
              }
            ],
            "alt": "Bloc-diagramme : sous un océan à gauche et sous un continent à droite, la lithosphère, solide et très rigide (environ 100 km sous l'océan, 150 km sous le continent), repose sur l'asthénosphère, solide mais moins rigide. Le dessus montre la surface de l'océan et du continent.",
            "caption": "Bloc-diagramme : la lithosphère sur l'asthénosphère (non à l'échelle)",
            "legend": [
              {
                "arrow": "plain",
                "label": "épaisseur de la lithosphère"
              },
              {
                "line": "hl",
                "label": "base de la lithosphère"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "6f0f92d0-b5b8-498d-a945-3859168ccc65",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "L'asthénosphère",
            "est",
            "une",
            "couche",
            "liquide",
            "située",
            "sous",
            "les",
            "plaques",
            "."
          ],
          "wrongIndex": 4,
          "correction": "solide",
          "explanation": "✅ L'asthénosphère est **solide**, mais moins rigide que la lithosphère."
        },
        {
          "id": "20134478-a02f-4ab5-a78c-a777b8bd6d1f",
          "type": "mcq",
          "prompt": "Pourquoi les plaques peuvent-elles se déplacer ?",
          "options": [
            "Les plaques sont poussées par le vent.",
            "Les plaques flottent sur un océan de lave liquide.",
            "La lithosphère est plus molle que l'asthénosphère.",
            "La lithosphère rigide se déplace sur l'asthénosphère moins rigide."
          ],
          "answer": 3,
          "explanation": "✅ C'est la **différence de rigidité** entre les deux couches qui permet le déplacement."
        }
      ]
    },
    {
      "id": 2,
      "title": "Les ondes sismiques",
      "subtitle": "Lire un graphique pour trouver l'épaisseur des plaques",
      "icon": "📈",
      "color": "#2563EB",
      "lesson": {
        "title": "Les ondes révèlent les couches",
        "points": [
          "Les **sismogrammes** enregistrent les ondes sismiques. Leur vitesse dépend de la **rigidité** du milieu :\n- très rigide : elles vont **plus vite** ;\n- moins rigide : elles sont **ralenties** ;\n- liquide : elles ne passent **pas**.",
          "Pour lire le graphique :\n1. Je repère où la vitesse **diminue**.\n2. Je lis la **profondeur** à cet endroit.\n3. Là commence un milieu **moins rigide** : c'est la **base de la lithosphère**.",
          "Résultat du cours :\n- sous un **océan**, la vitesse diminue vers **100 km** ;\n- sous un **continent**, vers **150 km**.",
          "Pour rédiger :\n- **Je vois que…** : je décris le document (chiffres, mots) ;\n- **J'en déduis que…** : j'explique ce que cela veut dire."
        ],
        "examples": [
          "Je vois que la vitesse diminue à partir de 100 km sous l'océan. J'en déduis que la lithosphère océanique est épaisse d'environ 100 km."
        ],
        "figures": [
          {
            "w": 12,
            "h": 10,
            "points": {
              "P0": [
                2,
                1,
                "hidden"
              ],
              "P1": [
                11,
                1,
                "hidden"
              ],
              "P2": [
                1.4,
                1,
                "hidden"
              ],
              "P3": [
                1.4,
                8.5,
                "hidden"
              ],
              "P4": [
                6.5,
                0.1,
                "hidden"
              ],
              "P5": [
                4,
                9.6,
                "hidden"
              ],
              "P6": [
                10.1,
                1,
                "hidden"
              ],
              "P7": [
                10.1,
                3.5,
                "hidden"
              ],
              "P8": [
                7.4,
                8.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "P0",
                  "P1"
                ],
                "from": 3,
                "to": 5,
                "step": 0.5
              },
              {
                "segment": [
                  "P2",
                  "P0"
                ]
              },
              {
                "axis": [
                  "P2",
                  "P3"
                ],
                "from": 50,
                "to": 200,
                "step": 50
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Vitesse (km/s)"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "Profondeur (km)"
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ],
                "hl": true
              }
            ],
            "alt": "Graphique sous un océan : la vitesse reste à 4,8 km/s de 50 à 100 km de profondeur, puis diminue jusqu'à 4,2 km/s à 200 km.",
            "caption": "Vitesse des ondes sismiques : sous un océan"
          }
        ],
        "tables": [
          {
            "rows": [
              [
                "Profondeur (km)",
                "50",
                "100",
                "150",
                "200"
              ],
              [
                "Océan (km/s)",
                "4,8",
                "4,8",
                "4,5",
                "4,2"
              ],
              [
                "Continent (km/s)",
                "4,7",
                "4,7",
                "4,7",
                "4,1"
              ]
            ],
            "head": 1,
            "caption": "Vitesse des ondes sismiques",
            "alt": "Tableau de la vitesse des ondes sismiques selon la profondeur. Sous l'océan : 4,8 km/s à 50 et 100 km, 4,5 à 150 km, 4,2 à 200 km. Sous le continent : 4,7 km/s à 50, 100 et 150 km, 4,1 à 200 km."
          }
        ]
      },
      "exercises": [
        {
          "id": "edabef16-692b-4604-bcd3-86e6776d6cac",
          "type": "mcq",
          "prompt": "Comment s'appelle l'enregistrement des ondes sismiques ?",
          "options": [
            "un thermomètre",
            "une carte des plaques",
            "un sismogramme",
            "un télescope"
          ],
          "answer": 2,
          "explanation": "✅ Un **sismogramme** enregistre les ondes sismiques.",
          "docId": "ondes"
        },
        {
          "id": "4b0857c8-f9ae-4d15-a917-6b526c2284e9",
          "type": "mcq",
          "prompt": "Dans un milieu très rigide, les ondes sismiques…",
          "options": [
            "ne passent pas",
            "vont plus vite",
            "sont ralenties"
          ],
          "answer": 1,
          "explanation": "✅ Plus le milieu est **rigide**, plus les ondes vont **vite**.",
          "docId": "ondes"
        },
        {
          "id": "d6e8fe4b-4f2f-4672-9815-926c28b73a88",
          "type": "mcq",
          "prompt": "Les ondes sismiques sont ralenties. Le milieu est donc…",
          "options": [
            "liquide",
            "plus rigide",
            "moins rigide"
          ],
          "answer": 2,
          "explanation": "✅ Ralenties = milieu **moins rigide** (solide mais plus « mou »). Dans un liquide, elles ne passeraient pas.",
          "docId": "ondes"
        },
        {
          "id": "d5d01fb3-7d65-40c3-ad27-69f2406ecaa1",
          "type": "mcq",
          "prompt": "Entre 50 et 100 km sous l'océan, comment varie la vitesse des ondes ?",
          "options": [
            "Elle augmente.",
            "Elle reste la même.",
            "Elle diminue."
          ],
          "answer": 1,
          "explanation": "✅ La courbe est **verticale** : la vitesse ne change pas (4,8 km/s).",
          "figure": {
            "w": 12,
            "h": 10,
            "points": {
              "P0": [
                2,
                1,
                "hidden"
              ],
              "P1": [
                11,
                1,
                "hidden"
              ],
              "P2": [
                1.4,
                1,
                "hidden"
              ],
              "P3": [
                1.4,
                8.5,
                "hidden"
              ],
              "P4": [
                6.5,
                0.1,
                "hidden"
              ],
              "P5": [
                4,
                9.6,
                "hidden"
              ],
              "P6": [
                10.1,
                1,
                "hidden"
              ],
              "P7": [
                10.1,
                3.5,
                "hidden"
              ],
              "P8": [
                7.4,
                8.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "P0",
                  "P1"
                ],
                "from": 3,
                "to": 5,
                "step": 0.5
              },
              {
                "segment": [
                  "P2",
                  "P0"
                ]
              },
              {
                "axis": [
                  "P2",
                  "P3"
                ],
                "from": 50,
                "to": 200,
                "step": 50
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Vitesse (km/s)"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "Profondeur (km)"
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ],
                "hl": true
              }
            ],
            "alt": "Graphique sous un océan : la vitesse reste à 4,8 km/s de 50 à 100 km de profondeur, puis diminue jusqu'à 4,2 km/s à 200 km.",
            "caption": "Vitesse des ondes sismiques : sous un océan"
          }
        },
        {
          "id": "e8852a9e-1193-40de-bcc0-eb37850d0cf6",
          "type": "fill",
          "prompt": "Lis le graphique.",
          "sentence": "Sous l'océan, la vitesse commence à diminuer à ___ km de profondeur.",
          "answers": [
            "100"
          ],
          "explanation": "✅ Vers **100 km** : la roche devient moins rigide.",
          "hint": "Cherche où la courbe penche.",
          "figure": {
            "w": 12,
            "h": 10,
            "points": {
              "P0": [
                2,
                1,
                "hidden"
              ],
              "P1": [
                11,
                1,
                "hidden"
              ],
              "P2": [
                1.4,
                1,
                "hidden"
              ],
              "P3": [
                1.4,
                8.5,
                "hidden"
              ],
              "P4": [
                6.5,
                0.1,
                "hidden"
              ],
              "P5": [
                4,
                9.6,
                "hidden"
              ],
              "P6": [
                10.1,
                1,
                "hidden"
              ],
              "P7": [
                10.1,
                3.5,
                "hidden"
              ],
              "P8": [
                7.4,
                8.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "P0",
                  "P1"
                ],
                "from": 3,
                "to": 5,
                "step": 0.5
              },
              {
                "segment": [
                  "P2",
                  "P0"
                ]
              },
              {
                "axis": [
                  "P2",
                  "P3"
                ],
                "from": 50,
                "to": 200,
                "step": 50
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Vitesse (km/s)"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "Profondeur (km)"
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ],
                "hl": true
              }
            ],
            "alt": "Graphique sous un océan : la vitesse reste à 4,8 km/s de 50 à 100 km de profondeur, puis diminue jusqu'à 4,2 km/s à 200 km.",
            "caption": "Vitesse des ondes sismiques : sous un océan"
          }
        },
        {
          "id": "126cbea3-43c3-4c93-87a3-158979ec2b81",
          "type": "fill",
          "prompt": "Lis le graphique.",
          "sentence": "Sous le continent, la vitesse commence à diminuer à ___ km de profondeur.",
          "answers": [
            "150"
          ],
          "explanation": "✅ Vers **150 km**.",
          "hint": "Cherche où la courbe penche.",
          "figure": {
            "w": 12,
            "h": 10,
            "points": {
              "P0": [
                2,
                1,
                "hidden"
              ],
              "P1": [
                11,
                1,
                "hidden"
              ],
              "P2": [
                1.4,
                1,
                "hidden"
              ],
              "P3": [
                1.4,
                8.5,
                "hidden"
              ],
              "P4": [
                6.5,
                0.1,
                "hidden"
              ],
              "P5": [
                4,
                9.6,
                "hidden"
              ],
              "P6": [
                9.65,
                1,
                "hidden"
              ],
              "P7": [
                9.65,
                6,
                "hidden"
              ],
              "P8": [
                6.95,
                8.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "P0",
                  "P1"
                ],
                "from": 3,
                "to": 5,
                "step": 0.5
              },
              {
                "segment": [
                  "P2",
                  "P0"
                ]
              },
              {
                "axis": [
                  "P2",
                  "P3"
                ],
                "from": 50,
                "to": 200,
                "step": 50
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Vitesse (km/s)"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "Profondeur (km)"
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ],
                "hl": true
              }
            ],
            "alt": "Graphique sous un continent : la vitesse reste à 4,7 km/s de 50 à 150 km de profondeur, puis diminue jusqu'à 4,1 km/s à 200 km.",
            "caption": "Vitesse des ondes sismiques : sous un continent"
          }
        },
        {
          "id": "2a6ad3df-eb6d-4d0d-bc95-da433c8f4963",
          "type": "mcq",
          "prompt": "Je vois que la vitesse diminue à partir de 100 km sous l'océan. J'en déduis que…",
          "options": [
            "la lithosphère océanique est épaisse d'environ 100 km.",
            "la lithosphère océanique est épaisse de 200 km.",
            "les ondes s'arrêtent à 100 km.",
            "l'asthénosphère est liquide à 100 km."
          ],
          "answer": 0,
          "explanation": "✅ La vitesse diminue là où commence l'asthénosphère, moins rigide : la base de la plaque est vers 100 km.",
          "figure": {
            "w": 12,
            "h": 10,
            "points": {
              "P0": [
                2,
                1,
                "hidden"
              ],
              "P1": [
                11,
                1,
                "hidden"
              ],
              "P2": [
                1.4,
                1,
                "hidden"
              ],
              "P3": [
                1.4,
                8.5,
                "hidden"
              ],
              "P4": [
                6.5,
                0.1,
                "hidden"
              ],
              "P5": [
                4,
                9.6,
                "hidden"
              ],
              "P6": [
                10.1,
                1,
                "hidden"
              ],
              "P7": [
                10.1,
                3.5,
                "hidden"
              ],
              "P8": [
                7.4,
                8.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "P0",
                  "P1"
                ],
                "from": 3,
                "to": 5,
                "step": 0.5
              },
              {
                "segment": [
                  "P2",
                  "P0"
                ]
              },
              {
                "axis": [
                  "P2",
                  "P3"
                ],
                "from": 50,
                "to": 200,
                "step": 50
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Vitesse (km/s)"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "Profondeur (km)"
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ],
                "hl": true
              }
            ],
            "alt": "Graphique sous un océan : la vitesse reste à 4,8 km/s de 50 à 100 km de profondeur, puis diminue jusqu'à 4,2 km/s à 200 km.",
            "caption": "Vitesse des ondes sismiques : sous un océan"
          }
        },
        {
          "id": "e6c7a13e-8024-410a-9182-5caaea0f5135",
          "type": "mcq",
          "prompt": "D'après le tableau, sous le continent, entre quelles profondeurs la vitesse diminue-t-elle ?",
          "options": [
            "entre 150 et 200 km",
            "entre 50 et 100 km",
            "entre 100 et 150 km"
          ],
          "answer": 0,
          "explanation": "✅ 4,7 km/s jusqu'à 150 km, puis 4,1 km/s à 200 km.",
          "table": {
            "rows": [
              [
                "Profondeur (km)",
                "50",
                "100",
                "150",
                "200"
              ],
              [
                "Océan (km/s)",
                "4,8",
                "4,8",
                "4,5",
                "4,2"
              ],
              [
                "Continent (km/s)",
                "4,7",
                "4,7",
                "4,7",
                "4,1"
              ]
            ],
            "head": 1,
            "caption": "Vitesse des ondes sismiques",
            "alt": "Tableau de la vitesse des ondes sismiques selon la profondeur. Sous l'océan : 4,8 km/s à 50 et 100 km, 4,5 à 150 km, 4,2 à 200 km. Sous le continent : 4,7 km/s à 50, 100 et 150 km, 4,1 à 200 km."
          }
        },
        {
          "id": "d4e24056-bc77-4f37-ad0a-74fe391699e6",
          "type": "sort",
          "prompt": "« Je vois que » ou « J'en déduis que » ?",
          "categories": [
            {
              "id": "vois",
              "label": "👀 Je vois que"
            },
            {
              "id": "deduis",
              "label": "💡 J'en déduis que"
            }
          ],
          "items": [
            {
              "text": "La vitesse diminue à partir de 100 km.",
              "cat": "vois"
            },
            {
              "text": "La vitesse est la même de 50 à 100 km.",
              "cat": "vois"
            },
            {
              "text": "Sous le continent, les ondes ralentissent après 150 km.",
              "cat": "vois"
            },
            {
              "text": "La lithosphère océanique fait environ 100 km.",
              "cat": "deduis"
            },
            {
              "text": "Sous 100 km, la roche est moins rigide.",
              "cat": "deduis"
            },
            {
              "text": "La lithosphère est plus épaisse sous les continents.",
              "cat": "deduis"
            }
          ],
          "explanation": "✅ « Je vois » décrit le document ; « j'en déduis » l'explique."
        },
        {
          "id": "2def759b-6874-4713-8806-3c5cd483f474",
          "type": "mcq",
          "prompt": "Où la lithosphère est-elle la plus épaisse ?",
          "options": [
            "pareil partout",
            "sous les océans",
            "sous les continents"
          ],
          "answer": 2,
          "explanation": "✅ Environ 150 km sous un continent, 100 km sous un océan.",
          "table": {
            "rows": [
              [
                "Profondeur (km)",
                "50",
                "100",
                "150",
                "200"
              ],
              [
                "Océan (km/s)",
                "4,8",
                "4,8",
                "4,5",
                "4,2"
              ],
              [
                "Continent (km/s)",
                "4,7",
                "4,7",
                "4,7",
                "4,1"
              ]
            ],
            "head": 1,
            "caption": "Vitesse des ondes sismiques",
            "alt": "Tableau de la vitesse des ondes sismiques selon la profondeur. Sous l'océan : 4,8 km/s à 50 et 100 km, 4,5 à 150 km, 4,2 à 200 km. Sous le continent : 4,7 km/s à 50, 100 et 150 km, 4,1 à 200 km."
          }
        }
      ]
    },
    {
      "id": 3,
      "title": "La carte des plaques",
      "subtitle": "Une douzaine de grandes plaques",
      "icon": "🗺️",
      "color": "#0D9488",
      "lesson": {
        "title": "Les grandes plaques",
        "points": [
          "Les grandes plaques de la carte du cours :\n- eurasiatique\n- africaine\n- arabique\n- nord-américaine\n- sud-américaine\n- des Caraïbes\n- des Cocos\n- de Nazca\n- pacifique\n- des Philippines\n- australo-indienne\n- antarctique",
          "La plaque **pacifique** est la plus grande.",
          "Une plaque peut porter un continent **et** une partie d'océan : la plaque africaine porte l'Afrique et une partie de l'Atlantique.",
          "Pour lire la carte : je cherche le lieu, puis le nom écrit dans la même zone."
        ],
        "examples": [
          "La France est sur la plaque **eurasiatique**.",
          "Buenos Aires (Argentine) est sur la plaque **sud-américaine** ; Le Cap (Afrique du Sud) sur la plaque **africaine**."
        ]
      },
      "exercises": [
        {
          "id": "e15ede8c-6c09-4f90-869d-63d0c50dfb36",
          "type": "mcq",
          "prompt": "Sur quelle plaque se trouve la France ?",
          "options": [
            "africaine",
            "eurasiatique",
            "nord-américaine",
            "arabique"
          ],
          "answer": 1,
          "explanation": "✅ La France, comme presque toute l'Europe et l'Asie, est sur la plaque **eurasiatique**."
        },
        {
          "id": "a7e88077-85a5-4ea4-b461-1b568041e5f0",
          "type": "mcq",
          "prompt": "Sur quelle plaque se trouve Buenos Aires (Argentine) ?",
          "options": [
            "de Nazca",
            "antarctique",
            "sud-américaine",
            "africaine"
          ],
          "answer": 2,
          "explanation": "✅ Plaque **sud-américaine**."
        },
        {
          "id": "27973f7b-79d1-4cd8-a135-a9ba76e9d35a",
          "type": "mcq",
          "prompt": "Sur quelle plaque se trouve Le Cap (Afrique du Sud) ?",
          "options": [
            "australo-indienne",
            "sud-américaine",
            "africaine",
            "antarctique"
          ],
          "answer": 2,
          "explanation": "✅ Plaque **africaine**."
        },
        {
          "id": "ce0a2c4a-1712-4cbd-8423-b0eb2d1d4143",
          "type": "mcq",
          "prompt": "Sur quelle plaque se trouve Hawaï, au milieu de l'océan Pacifique ?",
          "options": [
            "de Nazca",
            "eurasiatique",
            "nord-américaine",
            "pacifique"
          ],
          "answer": 3,
          "explanation": "✅ Plaque **pacifique**, la plus grande."
        },
        {
          "id": "0e8f7d7f-5a07-4dd7-9968-148238eb363e",
          "type": "mcq",
          "prompt": "Sur quelle plaque de la carte du cours se trouve l'Inde ?",
          "options": [
            "australo-indienne",
            "arabique",
            "africaine",
            "eurasiatique"
          ],
          "answer": 0,
          "explanation": "✅ Plaque **australo-indienne** (le texte sur l'Himalaya l'appelle « plaque indienne »)."
        },
        {
          "id": "f62dcc39-fd7f-4e29-846b-851eaa99491c",
          "type": "mcq",
          "prompt": "Quelle est la plus grande plaque ?",
          "options": [
            "la plaque pacifique",
            "la plaque de Nazca",
            "la plaque arabique",
            "la plaque des Caraïbes"
          ],
          "answer": 0,
          "explanation": "✅ La plaque **pacifique**."
        },
        {
          "id": "478a5d92-ab00-4972-9aa7-6739d7864e48",
          "type": "match",
          "prompt": "Relie chaque lieu à sa plaque.",
          "pairs": [
            {
              "left": "France",
              "right": "eurasiatique"
            },
            {
              "left": "Argentine",
              "right": "sud-américaine"
            },
            {
              "left": "Hawaï",
              "right": "pacifique"
            },
            {
              "left": "Afrique du Sud",
              "right": "africaine"
            },
            {
              "left": "Australie",
              "right": "australo-indienne"
            }
          ],
          "explanation": "✅ Bravo, tu sais lire la carte des plaques."
        },
        {
          "id": "ed9a2854-8565-43a0-af65-62cec73c8f9d",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Buenos Aires et Le Cap sont sur deux plaques ___.",
          "answers": [
            "différentes"
          ],
          "explanation": "✅ Deux plaques **différentes** : la sud-américaine et l'africaine. Leur limite est la dorsale médio-atlantique."
        }
      ]
    },
    {
      "id": 4,
      "title": "Les dorsales",
      "subtitle": "Les plaques s'écartent",
      "icon": "🌊",
      "color": "#0891B2",
      "lesson": {
        "title": "Au niveau des dorsales, les plaques s'écartent",
        "points": [
          "La distance entre Buenos Aires et Le Cap **augmente de quelques centimètres par an**. Leur limite est la **dorsale médio-atlantique** : une chaîne de montagnes sous-marine, avec des failles.",
          "Ce que montrent les documents :\n- des **éruptions volcaniques sous-marines** tout le long de la dorsale ;\n- un fond d'océan en **basalte** (en coussins), une **roche volcanique** ;\n- des basaltes **plus vieux** quand on **s'éloigne** de la dorsale, de la même façon des deux côtés.",
          "J'en déduis que :\n1. Les plaques s'écartent.\n2. Les éruptions fabriquent du basalte qui **remplit l'espace** entre elles.\n3. Avec le temps, les roches anciennes s'éloignent et les plus jeunes se mettent au milieu.",
          "Deux plaques qui s'écartent : c'est la **divergence**."
        ],
        "examples": [
          "Les roches les plus **jeunes** sont au niveau de la dorsale ; les plus **vieilles** près des continents."
        ],
        "figures": [
          {
            "w": 21,
            "h": 12.3,
            "points": {
              "P0": [
                0,
                3.6,
                "hidden"
              ],
              "P1": [
                2.4,
                3.6,
                "hidden"
              ],
              "P2": [
                2.6,
                4.3,
                "hidden"
              ],
              "P3": [
                3.3,
                4.3,
                "hidden"
              ],
              "P4": [
                3.8,
                2.7,
                "hidden"
              ],
              "P5": [
                3.1,
                2.7,
                "hidden"
              ],
              "P6": [
                2.9,
                2,
                "hidden"
              ],
              "P7": [
                0.5,
                2,
                "hidden"
              ],
              "P8": [
                16.7,
                4.3,
                "hidden"
              ],
              "P9": [
                17.4,
                4.3,
                "hidden"
              ],
              "P10": [
                17.6,
                3.6,
                "hidden"
              ],
              "P11": [
                20,
                3.6,
                "hidden"
              ],
              "P12": [
                20.5,
                2,
                "hidden"
              ],
              "P13": [
                18.1,
                2,
                "hidden"
              ],
              "P14": [
                17.9,
                2.7,
                "hidden"
              ],
              "P15": [
                17.2,
                2.7,
                "hidden"
              ],
              "P16": [
                20.5,
                7.2,
                "hidden"
              ],
              "P17": [
                20,
                8.8,
                "hidden"
              ],
              "P18": [
                20.5,
                10.4,
                "hidden"
              ],
              "P19": [
                20,
                12,
                "hidden"
              ],
              "P20": [
                16.5,
                5,
                "hidden"
              ],
              "P21": [
                10,
                4.6,
                "hidden"
              ],
              "P22": [
                3.5,
                5,
                "hidden"
              ],
              "P23": [
                14,
                8.4,
                "hidden"
              ],
              "P24": [
                11.4,
                7.3,
                "hidden"
              ],
              "P25": [
                10,
                5.2,
                "hidden"
              ],
              "P26": [
                8.6,
                7.3,
                "hidden"
              ],
              "P27": [
                6,
                8.4,
                "hidden"
              ],
              "P28": [
                0,
                8.8,
                "hidden"
              ],
              "P29": [
                0,
                12,
                "hidden"
              ],
              "P30": [
                9.2,
                10.6,
                "hidden"
              ],
              "P31": [
                9.5,
                10.05,
                "hidden"
              ],
              "P32": [
                9.82,
                9.9,
                "hidden"
              ],
              "P33": [
                10.18,
                9.9,
                "hidden"
              ],
              "P34": [
                10.5,
                10.05,
                "hidden"
              ],
              "P35": [
                10.8,
                10.6,
                "hidden"
              ],
              "P36": [
                10.55,
                11.15,
                "hidden"
              ],
              "P37": [
                10,
                11.35,
                "hidden"
              ],
              "P38": [
                9.45,
                11.15,
                "hidden"
              ],
              "P39": [
                10,
                4.3,
                "hidden"
              ],
              "P40": [
                10.5,
                2.7,
                "hidden"
              ],
              "P41": [
                10,
                9.7,
                "hidden"
              ],
              "P42": [
                10,
                5,
                "hidden"
              ],
              "P43": [
                8.4,
                6,
                "hidden"
              ],
              "P44": [
                5.4,
                6,
                "hidden"
              ],
              "P45": [
                11.6,
                6,
                "hidden"
              ],
              "P46": [
                14.6,
                6,
                "hidden"
              ],
              "P47": [
                10.25,
                0.9,
                "hidden"
              ],
              "P48": [
                10.25,
                3.45,
                "hidden"
              ],
              "P49": [
                13.6,
                1.75,
                "hidden"
              ],
              "P50": [
                10.12,
                4.5,
                "hidden"
              ],
              "P51": [
                10.25,
                0.5,
                "hidden"
              ],
              "P52": [
                17.2,
                1.3,
                "hidden"
              ],
              "P53": [
                6.5,
                3.4,
                "hidden"
              ],
              "P54": [
                2.4,
                6.6,
                "hidden"
              ],
              "P55": [
                5,
                10.6,
                "hidden"
              ],
              "P56": [
                11.9,
                10.8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P15",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P11",
                  "P12",
                  "P16",
                  "P17"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P17",
                  "P16",
                  "P18",
                  "P19"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P20",
                  "P21",
                  "P22"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P22",
                  "P21",
                  "P20",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P17",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P17",
                  "P19",
                  "P29"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P30",
                  "P31",
                  "P32",
                  "P21",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P22"
                ]
              },
              {
                "segment": [
                  "P22",
                  "P21"
                ]
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P20",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P14",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P29"
                ]
              },
              {
                "segment": [
                  "P29",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P28",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P25",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P17",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P39",
                  "P40"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P41",
                  "P42"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P43",
                  "P44"
                ]
              },
              {
                "arrow": [
                  "P45",
                  "P46"
                ]
              },
              {
                "arrow": [
                  "P47",
                  "P48"
                ]
              },
              {
                "arrow": [
                  "P49",
                  "P50"
                ]
              },
              {
                "note": [
                  "P51"
                ],
                "label": "Axe de la dorsale"
              },
              {
                "note": [
                  "P52"
                ],
                "label": "Formation de basalte"
              },
              {
                "note": [
                  "P53"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P54"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P55"
                ],
                "label": "Asthénosphère"
              },
              {
                "note": [
                  "P56"
                ],
                "label": "Magma"
              }
            ],
            "alt": "Bloc-diagramme d'une dorsale, entre deux continents : de face, la lithosphère (plus fine sous la dorsale) sur l'asthénosphère ; au milieu, le magma monte d'une poche dans l'asthénosphère jusqu'à l'axe de la dorsale, où il forme du basalte ; de chaque côté, la lithosphère s'écarte.",
            "caption": "Bloc-diagramme d'une dorsale océanique",
            "legend": [
              {
                "arrow": "plain",
                "label": "mouvement de divergence"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "line": "hl",
                "label": "base de la lithosphère"
              },
              {
                "line": "dashed",
                "label": "axe de la dorsale (sous l'eau)"
              }
            ],
            "sketch": true
          },
          {
            "w": 16,
            "h": 8.64,
            "points": {
              "P0": [
                6.579,
                0,
                "hidden"
              ],
              "P1": [
                7.224,
                1.44,
                "hidden"
              ],
              "P2": [
                7.695,
                1.44,
                "hidden"
              ],
              "P3": [
                7.795,
                2.64,
                "hidden"
              ],
              "P4": [
                7.594,
                3.84,
                "hidden"
              ],
              "P5": [
                7.366,
                3.84,
                "hidden"
              ],
              "P6": [
                7.487,
                5.76,
                "hidden"
              ],
              "P7": [
                7.379,
                7.2,
                "hidden"
              ],
              "P8": [
                7.151,
                7.2,
                "hidden"
              ],
              "P9": [
                7.026,
                8.64,
                "hidden"
              ],
              "P10": [
                9.277,
                8.64,
                "hidden"
              ],
              "P11": [
                9.163,
                7.2,
                "hidden"
              ],
              "P12": [
                9.392,
                7.2,
                "hidden"
              ],
              "P13": [
                9.234,
                5.76,
                "hidden"
              ],
              "P14": [
                8.981,
                3.84,
                "hidden"
              ],
              "P15": [
                9.209,
                3.84,
                "hidden"
              ],
              "P16": [
                9.313,
                2.64,
                "hidden"
              ],
              "P17": [
                9.251,
                1.44,
                "hidden"
              ],
              "P18": [
                8.78,
                1.44,
                "hidden"
              ],
              "P19": [
                8.451,
                0,
                "hidden"
              ],
              "P20": [
                5.319,
                0,
                "hidden"
              ],
              "P21": [
                6.344,
                1.44,
                "hidden"
              ],
              "P22": [
                6.683,
                1.44,
                "hidden"
              ],
              "P23": [
                6.911,
                2.64,
                "hidden"
              ],
              "P24": [
                6.586,
                3.84,
                "hidden"
              ],
              "P25": [
                6.422,
                3.84,
                "hidden"
              ],
              "P26": [
                6.387,
                5.76,
                "hidden"
              ],
              "P27": [
                5.963,
                7.2,
                "hidden"
              ],
              "P28": [
                5.799,
                7.2,
                "hidden"
              ],
              "P29": [
                5.47,
                8.64,
                "hidden"
              ],
              "P30": [
                10.597,
                8.64,
                "hidden"
              ],
              "P31": [
                10.383,
                7.2,
                "hidden"
              ],
              "P32": [
                10.548,
                7.2,
                "hidden"
              ],
              "P33": [
                10.366,
                5.76,
                "hidden"
              ],
              "P34": [
                10.101,
                3.84,
                "hidden"
              ],
              "P35": [
                10.265,
                3.84,
                "hidden"
              ],
              "P36": [
                10.369,
                2.64,
                "hidden"
              ],
              "P37": [
                10.227,
                1.44,
                "hidden"
              ],
              "P38": [
                9.888,
                1.44,
                "hidden"
              ],
              "P39": [
                9.583,
                0,
                "hidden"
              ],
              "P40": [
                3.511,
                0,
                "hidden"
              ],
              "P41": [
                5.082,
                1.44,
                "hidden"
              ],
              "P42": [
                5.231,
                1.44,
                "hidden"
              ],
              "P43": [
                5.643,
                2.64,
                "hidden"
              ],
              "P44": [
                5.139,
                3.84,
                "hidden"
              ],
              "P45": [
                5.067,
                3.84,
                "hidden"
              ],
              "P46": [
                4.809,
                5.76,
                "hidden"
              ],
              "P47": [
                3.931,
                7.2,
                "hidden"
              ],
              "P48": [
                3.859,
                7.2,
                "hidden"
              ],
              "P49": [
                3.237,
                8.64,
                "hidden"
              ],
              "P50": [
                12.49,
                8.64,
                "hidden"
              ],
              "P51": [
                12.134,
                7.2,
                "hidden"
              ],
              "P52": [
                12.206,
                7.2,
                "hidden"
              ],
              "P53": [
                11.99,
                5.76,
                "hidden"
              ],
              "P54": [
                11.708,
                3.84,
                "hidden"
              ],
              "P55": [
                11.78,
                3.84,
                "hidden"
              ],
              "P56": [
                11.885,
                2.64,
                "hidden"
              ],
              "P57": [
                11.627,
                1.44,
                "hidden"
              ],
              "P58": [
                11.478,
                1.44,
                "hidden"
              ],
              "P59": [
                11.207,
                0,
                "hidden"
              ],
              "P60": [
                2.087,
                0,
                "hidden"
              ],
              "P61": [
                4.087,
                1.44,
                "hidden"
              ],
              "P62": [
                4.643,
                2.64,
                "hidden"
              ],
              "P63": [
                4,
                3.84,
                "hidden"
              ],
              "P64": [
                3.565,
                5.76,
                "hidden"
              ],
              "P65": [
                2.33,
                7.2,
                "hidden"
              ],
              "P66": [
                1.478,
                8.64,
                "hidden"
              ],
              "P67": [
                13.983,
                8.64,
                "hidden"
              ],
              "P68": [
                13.513,
                7.2,
                "hidden"
              ],
              "P69": [
                13.27,
                5.76,
                "hidden"
              ],
              "P70": [
                12.974,
                3.84,
                "hidden"
              ],
              "P71": [
                13.078,
                2.64,
                "hidden"
              ],
              "P72": [
                12.73,
                1.44,
                "hidden"
              ],
              "P73": [
                12.487,
                0,
                "hidden"
              ],
              "P74": [
                0,
                0,
                "hidden"
              ],
              "P75": [
                0,
                8.64,
                "hidden"
              ],
              "P76": [
                16,
                8.64,
                "hidden"
              ],
              "P77": [
                16,
                0,
                "hidden"
              ],
              "P78": [
                7.565,
                0,
                "hidden"
              ],
              "P79": [
                7.913,
                1.44,
                "hidden"
              ],
              "P80": [
                8.487,
                1.44,
                "hidden"
              ],
              "P81": [
                8.487,
                2.64,
                "hidden"
              ],
              "P82": [
                8.383,
                3.84,
                "hidden"
              ],
              "P83": [
                8.104,
                3.84,
                "hidden"
              ],
              "P84": [
                8.348,
                5.76,
                "hidden"
              ],
              "P85": [
                8.487,
                7.2,
                "hidden"
              ],
              "P86": [
                8.209,
                7.2,
                "hidden"
              ],
              "P87": [
                8.243,
                8.64,
                "hidden"
              ],
              "P88": [
                1.9,
                2.5,
                "hidden"
              ],
              "P89": [
                1.9,
                3.3,
                "hidden"
              ],
              "P90": [
                14.6,
                4.6,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15",
                  "P16",
                  "P17",
                  "P18",
                  "P19"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P20",
                  "P21",
                  "P22",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28",
                  "P29",
                  "P9",
                  "P8",
                  "P7",
                  "P6",
                  "P5",
                  "P4",
                  "P3",
                  "P2",
                  "P1",
                  "P0"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P19",
                  "P18",
                  "P17",
                  "P16",
                  "P15",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P10",
                  "P30",
                  "P31",
                  "P32",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38",
                  "P39"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P40",
                  "P41",
                  "P42",
                  "P43",
                  "P44",
                  "P45",
                  "P46",
                  "P47",
                  "P48",
                  "P49",
                  "P29",
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P22",
                  "P21",
                  "P20"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P39",
                  "P38",
                  "P37",
                  "P36",
                  "P35",
                  "P34",
                  "P33",
                  "P32",
                  "P31",
                  "P30",
                  "P50",
                  "P51",
                  "P52",
                  "P53",
                  "P54",
                  "P55",
                  "P56",
                  "P57",
                  "P58",
                  "P59"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P60",
                  "P61",
                  "P62",
                  "P63",
                  "P64",
                  "P65",
                  "P66",
                  "P49",
                  "P48",
                  "P47",
                  "P46",
                  "P45",
                  "P44",
                  "P43",
                  "P42",
                  "P41",
                  "P40"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P59",
                  "P58",
                  "P57",
                  "P56",
                  "P55",
                  "P54",
                  "P53",
                  "P52",
                  "P51",
                  "P50",
                  "P67",
                  "P68",
                  "P69",
                  "P70",
                  "P71",
                  "P72",
                  "P73"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P74",
                  "P60",
                  "P61",
                  "P62",
                  "P63",
                  "P64",
                  "P65",
                  "P66",
                  "P75"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P73",
                  "P72",
                  "P71",
                  "P70",
                  "P69",
                  "P68",
                  "P67",
                  "P76",
                  "P77"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "P60",
                  "P61"
                ]
              },
              {
                "segment": [
                  "P61",
                  "P62"
                ]
              },
              {
                "segment": [
                  "P62",
                  "P63"
                ]
              },
              {
                "segment": [
                  "P63",
                  "P64"
                ]
              },
              {
                "segment": [
                  "P64",
                  "P65"
                ]
              },
              {
                "segment": [
                  "P65",
                  "P66"
                ]
              },
              {
                "segment": [
                  "P73",
                  "P72"
                ]
              },
              {
                "segment": [
                  "P72",
                  "P71"
                ]
              },
              {
                "segment": [
                  "P71",
                  "P70"
                ]
              },
              {
                "segment": [
                  "P70",
                  "P69"
                ]
              },
              {
                "segment": [
                  "P69",
                  "P68"
                ]
              },
              {
                "segment": [
                  "P68",
                  "P67"
                ]
              },
              {
                "segment": [
                  "P78",
                  "P79"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P79",
                  "P80"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P80",
                  "P81"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P81",
                  "P82"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P82",
                  "P83"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P83",
                  "P84"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P84",
                  "P85"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P85",
                  "P86"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P86",
                  "P87"
                ],
                "hl": true
              },
              {
                "note": [
                  "P88"
                ],
                "label": "Amérique"
              },
              {
                "note": [
                  "P89"
                ],
                "label": "du Sud"
              },
              {
                "note": [
                  "P90"
                ],
                "label": "Afrique"
              }
            ],
            "alt": "Carte du fond de l'Atlantique sud, entre l'Amérique du Sud (à gauche) et l'Afrique (à droite). Au milieu, la dorsale, décalée par des failles. Les bandes de couleur donnent l'âge du basalte : de 0 à 23 millions d'années (Ma) le long de la dorsale, puis 23 à 53 Ma, 53 à 96 Ma et 96 à 135 Ma près des continents, de la même façon des deux côtés.",
            "caption": "Âge des basaltes du fond de l'Atlantique sud (simplifié)",
            "legend": [
              {
                "fill": "red",
                "label": "0 à 23 Ma : les plus jeunes"
              },
              {
                "fill": "orange",
                "label": "23 à 53 Ma"
              },
              {
                "fill": "sand",
                "label": "53 à 96 Ma"
              },
              {
                "fill": "brown",
                "label": "96 à 135 Ma : les plus vieux"
              },
              {
                "fill": "grey",
                "label": "continent"
              },
              {
                "line": "hl",
                "label": "axe de la dorsale"
              }
            ]
          }
        ]
      },
      "exercises": [
        {
          "id": "285da937-f876-41f7-a75e-91d289a27fff",
          "type": "mcq",
          "prompt": "Au niveau d'une dorsale océanique, les plaques…",
          "options": [
            "se rapprochent",
            "ne bougent pas",
            "s'écartent"
          ],
          "answer": 2,
          "explanation": "✅ Elles **s'écartent** : la distance entre Buenos Aires et Le Cap augmente."
        },
        {
          "id": "1d72967a-75ea-40e2-97e8-ae4bb51d6d17",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Deux plaques qui s'écartent : c'est la ___.",
          "answers": [
            "divergence"
          ],
          "explanation": "✅ La **divergence**.",
          "hint": "Le contraire de « convergence »."
        },
        {
          "id": "24ce6a99-017d-47b2-abe4-ee95ea86e7a1",
          "type": "mcq",
          "prompt": "De combien Buenos Aires et Le Cap s'éloignent-elles ?",
          "options": [
            "de quelques centimètres par an",
            "de quelques kilomètres par an",
            "de quelques mètres par jour"
          ],
          "answer": 0,
          "explanation": "✅ **Quelques centimètres par an** : c'est lent, mais en millions d'années cela fait des milliers de km."
        },
        {
          "id": "2d994aef-16fc-4b82-b129-461fe066af25",
          "type": "mcq",
          "prompt": "Le basalte du fond de l'océan est une roche…",
          "options": [
            "faite de sable",
            "faite de coquillages",
            "volcanique"
          ],
          "answer": 2,
          "explanation": "✅ Le basalte est une **roche volcanique** : il vient des éruptions de la dorsale."
        },
        {
          "id": "ff7032ba-a067-453f-8385-5203df032ab2",
          "type": "mcq",
          "prompt": "D'après le document, où sont les basaltes les plus jeunes ?",
          "options": [
            "ils ont tous le même âge",
            "près des continents",
            "au niveau de la dorsale"
          ],
          "answer": 2,
          "explanation": "✅ 0 an à la dorsale : c'est là qu'ils se forment.",
          "figure": {
            "w": 16,
            "h": 8.64,
            "points": {
              "P0": [
                6.579,
                0,
                "hidden"
              ],
              "P1": [
                7.224,
                1.44,
                "hidden"
              ],
              "P2": [
                7.695,
                1.44,
                "hidden"
              ],
              "P3": [
                7.795,
                2.64,
                "hidden"
              ],
              "P4": [
                7.594,
                3.84,
                "hidden"
              ],
              "P5": [
                7.366,
                3.84,
                "hidden"
              ],
              "P6": [
                7.487,
                5.76,
                "hidden"
              ],
              "P7": [
                7.379,
                7.2,
                "hidden"
              ],
              "P8": [
                7.151,
                7.2,
                "hidden"
              ],
              "P9": [
                7.026,
                8.64,
                "hidden"
              ],
              "P10": [
                9.277,
                8.64,
                "hidden"
              ],
              "P11": [
                9.163,
                7.2,
                "hidden"
              ],
              "P12": [
                9.392,
                7.2,
                "hidden"
              ],
              "P13": [
                9.234,
                5.76,
                "hidden"
              ],
              "P14": [
                8.981,
                3.84,
                "hidden"
              ],
              "P15": [
                9.209,
                3.84,
                "hidden"
              ],
              "P16": [
                9.313,
                2.64,
                "hidden"
              ],
              "P17": [
                9.251,
                1.44,
                "hidden"
              ],
              "P18": [
                8.78,
                1.44,
                "hidden"
              ],
              "P19": [
                8.451,
                0,
                "hidden"
              ],
              "P20": [
                5.319,
                0,
                "hidden"
              ],
              "P21": [
                6.344,
                1.44,
                "hidden"
              ],
              "P22": [
                6.683,
                1.44,
                "hidden"
              ],
              "P23": [
                6.911,
                2.64,
                "hidden"
              ],
              "P24": [
                6.586,
                3.84,
                "hidden"
              ],
              "P25": [
                6.422,
                3.84,
                "hidden"
              ],
              "P26": [
                6.387,
                5.76,
                "hidden"
              ],
              "P27": [
                5.963,
                7.2,
                "hidden"
              ],
              "P28": [
                5.799,
                7.2,
                "hidden"
              ],
              "P29": [
                5.47,
                8.64,
                "hidden"
              ],
              "P30": [
                10.597,
                8.64,
                "hidden"
              ],
              "P31": [
                10.383,
                7.2,
                "hidden"
              ],
              "P32": [
                10.548,
                7.2,
                "hidden"
              ],
              "P33": [
                10.366,
                5.76,
                "hidden"
              ],
              "P34": [
                10.101,
                3.84,
                "hidden"
              ],
              "P35": [
                10.265,
                3.84,
                "hidden"
              ],
              "P36": [
                10.369,
                2.64,
                "hidden"
              ],
              "P37": [
                10.227,
                1.44,
                "hidden"
              ],
              "P38": [
                9.888,
                1.44,
                "hidden"
              ],
              "P39": [
                9.583,
                0,
                "hidden"
              ],
              "P40": [
                3.511,
                0,
                "hidden"
              ],
              "P41": [
                5.082,
                1.44,
                "hidden"
              ],
              "P42": [
                5.231,
                1.44,
                "hidden"
              ],
              "P43": [
                5.643,
                2.64,
                "hidden"
              ],
              "P44": [
                5.139,
                3.84,
                "hidden"
              ],
              "P45": [
                5.067,
                3.84,
                "hidden"
              ],
              "P46": [
                4.809,
                5.76,
                "hidden"
              ],
              "P47": [
                3.931,
                7.2,
                "hidden"
              ],
              "P48": [
                3.859,
                7.2,
                "hidden"
              ],
              "P49": [
                3.237,
                8.64,
                "hidden"
              ],
              "P50": [
                12.49,
                8.64,
                "hidden"
              ],
              "P51": [
                12.134,
                7.2,
                "hidden"
              ],
              "P52": [
                12.206,
                7.2,
                "hidden"
              ],
              "P53": [
                11.99,
                5.76,
                "hidden"
              ],
              "P54": [
                11.708,
                3.84,
                "hidden"
              ],
              "P55": [
                11.78,
                3.84,
                "hidden"
              ],
              "P56": [
                11.885,
                2.64,
                "hidden"
              ],
              "P57": [
                11.627,
                1.44,
                "hidden"
              ],
              "P58": [
                11.478,
                1.44,
                "hidden"
              ],
              "P59": [
                11.207,
                0,
                "hidden"
              ],
              "P60": [
                2.087,
                0,
                "hidden"
              ],
              "P61": [
                4.087,
                1.44,
                "hidden"
              ],
              "P62": [
                4.643,
                2.64,
                "hidden"
              ],
              "P63": [
                4,
                3.84,
                "hidden"
              ],
              "P64": [
                3.565,
                5.76,
                "hidden"
              ],
              "P65": [
                2.33,
                7.2,
                "hidden"
              ],
              "P66": [
                1.478,
                8.64,
                "hidden"
              ],
              "P67": [
                13.983,
                8.64,
                "hidden"
              ],
              "P68": [
                13.513,
                7.2,
                "hidden"
              ],
              "P69": [
                13.27,
                5.76,
                "hidden"
              ],
              "P70": [
                12.974,
                3.84,
                "hidden"
              ],
              "P71": [
                13.078,
                2.64,
                "hidden"
              ],
              "P72": [
                12.73,
                1.44,
                "hidden"
              ],
              "P73": [
                12.487,
                0,
                "hidden"
              ],
              "P74": [
                0,
                0,
                "hidden"
              ],
              "P75": [
                0,
                8.64,
                "hidden"
              ],
              "P76": [
                16,
                8.64,
                "hidden"
              ],
              "P77": [
                16,
                0,
                "hidden"
              ],
              "P78": [
                7.565,
                0,
                "hidden"
              ],
              "P79": [
                7.913,
                1.44,
                "hidden"
              ],
              "P80": [
                8.487,
                1.44,
                "hidden"
              ],
              "P81": [
                8.487,
                2.64,
                "hidden"
              ],
              "P82": [
                8.383,
                3.84,
                "hidden"
              ],
              "P83": [
                8.104,
                3.84,
                "hidden"
              ],
              "P84": [
                8.348,
                5.76,
                "hidden"
              ],
              "P85": [
                8.487,
                7.2,
                "hidden"
              ],
              "P86": [
                8.209,
                7.2,
                "hidden"
              ],
              "P87": [
                8.243,
                8.64,
                "hidden"
              ],
              "P88": [
                1.9,
                2.5,
                "hidden"
              ],
              "P89": [
                1.9,
                3.3,
                "hidden"
              ],
              "P90": [
                14.6,
                4.6,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15",
                  "P16",
                  "P17",
                  "P18",
                  "P19"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P20",
                  "P21",
                  "P22",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28",
                  "P29",
                  "P9",
                  "P8",
                  "P7",
                  "P6",
                  "P5",
                  "P4",
                  "P3",
                  "P2",
                  "P1",
                  "P0"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P19",
                  "P18",
                  "P17",
                  "P16",
                  "P15",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P10",
                  "P30",
                  "P31",
                  "P32",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38",
                  "P39"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P40",
                  "P41",
                  "P42",
                  "P43",
                  "P44",
                  "P45",
                  "P46",
                  "P47",
                  "P48",
                  "P49",
                  "P29",
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P22",
                  "P21",
                  "P20"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P39",
                  "P38",
                  "P37",
                  "P36",
                  "P35",
                  "P34",
                  "P33",
                  "P32",
                  "P31",
                  "P30",
                  "P50",
                  "P51",
                  "P52",
                  "P53",
                  "P54",
                  "P55",
                  "P56",
                  "P57",
                  "P58",
                  "P59"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P60",
                  "P61",
                  "P62",
                  "P63",
                  "P64",
                  "P65",
                  "P66",
                  "P49",
                  "P48",
                  "P47",
                  "P46",
                  "P45",
                  "P44",
                  "P43",
                  "P42",
                  "P41",
                  "P40"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P59",
                  "P58",
                  "P57",
                  "P56",
                  "P55",
                  "P54",
                  "P53",
                  "P52",
                  "P51",
                  "P50",
                  "P67",
                  "P68",
                  "P69",
                  "P70",
                  "P71",
                  "P72",
                  "P73"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P74",
                  "P60",
                  "P61",
                  "P62",
                  "P63",
                  "P64",
                  "P65",
                  "P66",
                  "P75"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P73",
                  "P72",
                  "P71",
                  "P70",
                  "P69",
                  "P68",
                  "P67",
                  "P76",
                  "P77"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "P60",
                  "P61"
                ]
              },
              {
                "segment": [
                  "P61",
                  "P62"
                ]
              },
              {
                "segment": [
                  "P62",
                  "P63"
                ]
              },
              {
                "segment": [
                  "P63",
                  "P64"
                ]
              },
              {
                "segment": [
                  "P64",
                  "P65"
                ]
              },
              {
                "segment": [
                  "P65",
                  "P66"
                ]
              },
              {
                "segment": [
                  "P73",
                  "P72"
                ]
              },
              {
                "segment": [
                  "P72",
                  "P71"
                ]
              },
              {
                "segment": [
                  "P71",
                  "P70"
                ]
              },
              {
                "segment": [
                  "P70",
                  "P69"
                ]
              },
              {
                "segment": [
                  "P69",
                  "P68"
                ]
              },
              {
                "segment": [
                  "P68",
                  "P67"
                ]
              },
              {
                "segment": [
                  "P78",
                  "P79"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P79",
                  "P80"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P80",
                  "P81"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P81",
                  "P82"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P82",
                  "P83"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P83",
                  "P84"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P84",
                  "P85"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P85",
                  "P86"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P86",
                  "P87"
                ],
                "hl": true
              },
              {
                "note": [
                  "P88"
                ],
                "label": "Amérique"
              },
              {
                "note": [
                  "P89"
                ],
                "label": "du Sud"
              },
              {
                "note": [
                  "P90"
                ],
                "label": "Afrique"
              }
            ],
            "alt": "Carte du fond de l'Atlantique sud, entre l'Amérique du Sud (à gauche) et l'Afrique (à droite). Au milieu, la dorsale, décalée par des failles. Les bandes de couleur donnent l'âge du basalte : de 0 à 23 millions d'années (Ma) le long de la dorsale, puis 23 à 53 Ma, 53 à 96 Ma et 96 à 135 Ma près des continents, de la même façon des deux côtés.",
            "caption": "Âge des basaltes du fond de l'Atlantique sud (simplifié)",
            "legend": [
              {
                "fill": "red",
                "label": "0 à 23 Ma : les plus jeunes"
              },
              {
                "fill": "orange",
                "label": "23 à 53 Ma"
              },
              {
                "fill": "sand",
                "label": "53 à 96 Ma"
              },
              {
                "fill": "brown",
                "label": "96 à 135 Ma : les plus vieux"
              },
              {
                "fill": "grey",
                "label": "continent"
              },
              {
                "line": "hl",
                "label": "axe de la dorsale"
              }
            ]
          }
        },
        {
          "id": "be56e927-f213-4513-b17d-bd9096ef1eaa",
          "type": "fill",
          "prompt": "Lis le document.",
          "sentence": "Plus on s'éloigne de la dorsale, plus les roches sont ___.",
          "answers": [
            "vieilles",
            "anciennes",
            "âgées"
          ],
          "explanation": "✅ Plus **vieilles** : 30, puis 65, puis 130 millions d'années.",
          "figure": {
            "w": 20,
            "h": 5.5,
            "points": {
              "P0": [
                0,
                2,
                "hidden"
              ],
              "P1": [
                20,
                2,
                "hidden"
              ],
              "P2": [
                10,
                1.7,
                "hidden"
              ],
              "P3": [
                10,
                2.3,
                "hidden"
              ],
              "P4": [
                10,
                2.9,
                "hidden"
              ],
              "P5": [
                7,
                1.7,
                "hidden"
              ],
              "P6": [
                7,
                2.3,
                "hidden"
              ],
              "P7": [
                7,
                2.9,
                "hidden"
              ],
              "P8": [
                13,
                1.7,
                "hidden"
              ],
              "P9": [
                13,
                2.3,
                "hidden"
              ],
              "P10": [
                13,
                2.9,
                "hidden"
              ],
              "P11": [
                4,
                1.7,
                "hidden"
              ],
              "P12": [
                4,
                2.3,
                "hidden"
              ],
              "P13": [
                4,
                2.9,
                "hidden"
              ],
              "P14": [
                16,
                1.7,
                "hidden"
              ],
              "P15": [
                16,
                2.3,
                "hidden"
              ],
              "P16": [
                16,
                2.9,
                "hidden"
              ],
              "P17": [
                1.2,
                1.7,
                "hidden"
              ],
              "P18": [
                1.2,
                2.3,
                "hidden"
              ],
              "P19": [
                1.2,
                2.9,
                "hidden"
              ],
              "P20": [
                18.8,
                1.7,
                "hidden"
              ],
              "P21": [
                18.8,
                2.3,
                "hidden"
              ],
              "P22": [
                18.8,
                2.9,
                "hidden"
              ],
              "P23": [
                3,
                0.7,
                "hidden"
              ],
              "P24": [
                10,
                0.7,
                "hidden"
              ],
              "P25": [
                17,
                0.7,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ],
                "hl": true
              },
              {
                "note": [
                  "P4"
                ],
                "label": "0"
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ],
                "hl": false
              },
              {
                "note": [
                  "P7"
                ],
                "label": "30 Ma"
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ],
                "hl": false
              },
              {
                "note": [
                  "P10"
                ],
                "label": "30 Ma"
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ],
                "hl": false
              },
              {
                "note": [
                  "P13"
                ],
                "label": "65 Ma"
              },
              {
                "segment": [
                  "P14",
                  "P15"
                ],
                "hl": false
              },
              {
                "note": [
                  "P16"
                ],
                "label": "65 Ma"
              },
              {
                "segment": [
                  "P17",
                  "P18"
                ],
                "hl": false
              },
              {
                "note": [
                  "P19"
                ],
                "label": "130 Ma"
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "hl": false
              },
              {
                "note": [
                  "P22"
                ],
                "label": "130 Ma"
              },
              {
                "note": [
                  "P23"
                ],
                "label": "Amérique du Sud"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "Dorsale"
              },
              {
                "note": [
                  "P25"
                ],
                "label": "Afrique"
              }
            ],
            "alt": "Fond de l'Atlantique sud, de l'Amérique du Sud à l'Afrique : les basaltes ont 0 an à la dorsale, puis 30, 65 et 130 millions d'années (Ma) en s'éloignant, de la même façon des deux côtés.",
            "caption": "Âge des basaltes du fond de l'Atlantique sud (simplifié)"
          }
        },
        {
          "id": "e9953c99-02f0-40a8-a4d4-27e3ab2fd080",
          "type": "mcq",
          "prompt": "D'après le document, comment sont les âges de chaque côté de la dorsale ?",
          "options": [
            "les mêmes des deux côtés (symétriques)",
            "plus vieux côté Amérique",
            "plus vieux côté Afrique"
          ],
          "answer": 0,
          "explanation": "✅ Ils sont **symétriques** : la dorsale fabrique du basalte qui part des deux côtés.",
          "figure": {
            "w": 16,
            "h": 8.64,
            "points": {
              "P0": [
                6.579,
                0,
                "hidden"
              ],
              "P1": [
                7.224,
                1.44,
                "hidden"
              ],
              "P2": [
                7.695,
                1.44,
                "hidden"
              ],
              "P3": [
                7.795,
                2.64,
                "hidden"
              ],
              "P4": [
                7.594,
                3.84,
                "hidden"
              ],
              "P5": [
                7.366,
                3.84,
                "hidden"
              ],
              "P6": [
                7.487,
                5.76,
                "hidden"
              ],
              "P7": [
                7.379,
                7.2,
                "hidden"
              ],
              "P8": [
                7.151,
                7.2,
                "hidden"
              ],
              "P9": [
                7.026,
                8.64,
                "hidden"
              ],
              "P10": [
                9.277,
                8.64,
                "hidden"
              ],
              "P11": [
                9.163,
                7.2,
                "hidden"
              ],
              "P12": [
                9.392,
                7.2,
                "hidden"
              ],
              "P13": [
                9.234,
                5.76,
                "hidden"
              ],
              "P14": [
                8.981,
                3.84,
                "hidden"
              ],
              "P15": [
                9.209,
                3.84,
                "hidden"
              ],
              "P16": [
                9.313,
                2.64,
                "hidden"
              ],
              "P17": [
                9.251,
                1.44,
                "hidden"
              ],
              "P18": [
                8.78,
                1.44,
                "hidden"
              ],
              "P19": [
                8.451,
                0,
                "hidden"
              ],
              "P20": [
                5.319,
                0,
                "hidden"
              ],
              "P21": [
                6.344,
                1.44,
                "hidden"
              ],
              "P22": [
                6.683,
                1.44,
                "hidden"
              ],
              "P23": [
                6.911,
                2.64,
                "hidden"
              ],
              "P24": [
                6.586,
                3.84,
                "hidden"
              ],
              "P25": [
                6.422,
                3.84,
                "hidden"
              ],
              "P26": [
                6.387,
                5.76,
                "hidden"
              ],
              "P27": [
                5.963,
                7.2,
                "hidden"
              ],
              "P28": [
                5.799,
                7.2,
                "hidden"
              ],
              "P29": [
                5.47,
                8.64,
                "hidden"
              ],
              "P30": [
                10.597,
                8.64,
                "hidden"
              ],
              "P31": [
                10.383,
                7.2,
                "hidden"
              ],
              "P32": [
                10.548,
                7.2,
                "hidden"
              ],
              "P33": [
                10.366,
                5.76,
                "hidden"
              ],
              "P34": [
                10.101,
                3.84,
                "hidden"
              ],
              "P35": [
                10.265,
                3.84,
                "hidden"
              ],
              "P36": [
                10.369,
                2.64,
                "hidden"
              ],
              "P37": [
                10.227,
                1.44,
                "hidden"
              ],
              "P38": [
                9.888,
                1.44,
                "hidden"
              ],
              "P39": [
                9.583,
                0,
                "hidden"
              ],
              "P40": [
                3.511,
                0,
                "hidden"
              ],
              "P41": [
                5.082,
                1.44,
                "hidden"
              ],
              "P42": [
                5.231,
                1.44,
                "hidden"
              ],
              "P43": [
                5.643,
                2.64,
                "hidden"
              ],
              "P44": [
                5.139,
                3.84,
                "hidden"
              ],
              "P45": [
                5.067,
                3.84,
                "hidden"
              ],
              "P46": [
                4.809,
                5.76,
                "hidden"
              ],
              "P47": [
                3.931,
                7.2,
                "hidden"
              ],
              "P48": [
                3.859,
                7.2,
                "hidden"
              ],
              "P49": [
                3.237,
                8.64,
                "hidden"
              ],
              "P50": [
                12.49,
                8.64,
                "hidden"
              ],
              "P51": [
                12.134,
                7.2,
                "hidden"
              ],
              "P52": [
                12.206,
                7.2,
                "hidden"
              ],
              "P53": [
                11.99,
                5.76,
                "hidden"
              ],
              "P54": [
                11.708,
                3.84,
                "hidden"
              ],
              "P55": [
                11.78,
                3.84,
                "hidden"
              ],
              "P56": [
                11.885,
                2.64,
                "hidden"
              ],
              "P57": [
                11.627,
                1.44,
                "hidden"
              ],
              "P58": [
                11.478,
                1.44,
                "hidden"
              ],
              "P59": [
                11.207,
                0,
                "hidden"
              ],
              "P60": [
                2.087,
                0,
                "hidden"
              ],
              "P61": [
                4.087,
                1.44,
                "hidden"
              ],
              "P62": [
                4.643,
                2.64,
                "hidden"
              ],
              "P63": [
                4,
                3.84,
                "hidden"
              ],
              "P64": [
                3.565,
                5.76,
                "hidden"
              ],
              "P65": [
                2.33,
                7.2,
                "hidden"
              ],
              "P66": [
                1.478,
                8.64,
                "hidden"
              ],
              "P67": [
                13.983,
                8.64,
                "hidden"
              ],
              "P68": [
                13.513,
                7.2,
                "hidden"
              ],
              "P69": [
                13.27,
                5.76,
                "hidden"
              ],
              "P70": [
                12.974,
                3.84,
                "hidden"
              ],
              "P71": [
                13.078,
                2.64,
                "hidden"
              ],
              "P72": [
                12.73,
                1.44,
                "hidden"
              ],
              "P73": [
                12.487,
                0,
                "hidden"
              ],
              "P74": [
                0,
                0,
                "hidden"
              ],
              "P75": [
                0,
                8.64,
                "hidden"
              ],
              "P76": [
                16,
                8.64,
                "hidden"
              ],
              "P77": [
                16,
                0,
                "hidden"
              ],
              "P78": [
                7.565,
                0,
                "hidden"
              ],
              "P79": [
                7.913,
                1.44,
                "hidden"
              ],
              "P80": [
                8.487,
                1.44,
                "hidden"
              ],
              "P81": [
                8.487,
                2.64,
                "hidden"
              ],
              "P82": [
                8.383,
                3.84,
                "hidden"
              ],
              "P83": [
                8.104,
                3.84,
                "hidden"
              ],
              "P84": [
                8.348,
                5.76,
                "hidden"
              ],
              "P85": [
                8.487,
                7.2,
                "hidden"
              ],
              "P86": [
                8.209,
                7.2,
                "hidden"
              ],
              "P87": [
                8.243,
                8.64,
                "hidden"
              ],
              "P88": [
                1.9,
                2.5,
                "hidden"
              ],
              "P89": [
                1.9,
                3.3,
                "hidden"
              ],
              "P90": [
                14.6,
                4.6,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15",
                  "P16",
                  "P17",
                  "P18",
                  "P19"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P20",
                  "P21",
                  "P22",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28",
                  "P29",
                  "P9",
                  "P8",
                  "P7",
                  "P6",
                  "P5",
                  "P4",
                  "P3",
                  "P2",
                  "P1",
                  "P0"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P19",
                  "P18",
                  "P17",
                  "P16",
                  "P15",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P10",
                  "P30",
                  "P31",
                  "P32",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38",
                  "P39"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P40",
                  "P41",
                  "P42",
                  "P43",
                  "P44",
                  "P45",
                  "P46",
                  "P47",
                  "P48",
                  "P49",
                  "P29",
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P22",
                  "P21",
                  "P20"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P39",
                  "P38",
                  "P37",
                  "P36",
                  "P35",
                  "P34",
                  "P33",
                  "P32",
                  "P31",
                  "P30",
                  "P50",
                  "P51",
                  "P52",
                  "P53",
                  "P54",
                  "P55",
                  "P56",
                  "P57",
                  "P58",
                  "P59"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P60",
                  "P61",
                  "P62",
                  "P63",
                  "P64",
                  "P65",
                  "P66",
                  "P49",
                  "P48",
                  "P47",
                  "P46",
                  "P45",
                  "P44",
                  "P43",
                  "P42",
                  "P41",
                  "P40"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P59",
                  "P58",
                  "P57",
                  "P56",
                  "P55",
                  "P54",
                  "P53",
                  "P52",
                  "P51",
                  "P50",
                  "P67",
                  "P68",
                  "P69",
                  "P70",
                  "P71",
                  "P72",
                  "P73"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P74",
                  "P60",
                  "P61",
                  "P62",
                  "P63",
                  "P64",
                  "P65",
                  "P66",
                  "P75"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P73",
                  "P72",
                  "P71",
                  "P70",
                  "P69",
                  "P68",
                  "P67",
                  "P76",
                  "P77"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "P60",
                  "P61"
                ]
              },
              {
                "segment": [
                  "P61",
                  "P62"
                ]
              },
              {
                "segment": [
                  "P62",
                  "P63"
                ]
              },
              {
                "segment": [
                  "P63",
                  "P64"
                ]
              },
              {
                "segment": [
                  "P64",
                  "P65"
                ]
              },
              {
                "segment": [
                  "P65",
                  "P66"
                ]
              },
              {
                "segment": [
                  "P73",
                  "P72"
                ]
              },
              {
                "segment": [
                  "P72",
                  "P71"
                ]
              },
              {
                "segment": [
                  "P71",
                  "P70"
                ]
              },
              {
                "segment": [
                  "P70",
                  "P69"
                ]
              },
              {
                "segment": [
                  "P69",
                  "P68"
                ]
              },
              {
                "segment": [
                  "P68",
                  "P67"
                ]
              },
              {
                "segment": [
                  "P78",
                  "P79"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P79",
                  "P80"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P80",
                  "P81"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P81",
                  "P82"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P82",
                  "P83"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P83",
                  "P84"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P84",
                  "P85"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P85",
                  "P86"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P86",
                  "P87"
                ],
                "hl": true
              },
              {
                "note": [
                  "P88"
                ],
                "label": "Amérique"
              },
              {
                "note": [
                  "P89"
                ],
                "label": "du Sud"
              },
              {
                "note": [
                  "P90"
                ],
                "label": "Afrique"
              }
            ],
            "alt": "Carte du fond de l'Atlantique sud, entre l'Amérique du Sud (à gauche) et l'Afrique (à droite). Au milieu, la dorsale, décalée par des failles. Les bandes de couleur donnent l'âge du basalte : de 0 à 23 millions d'années (Ma) le long de la dorsale, puis 23 à 53 Ma, 53 à 96 Ma et 96 à 135 Ma près des continents, de la même façon des deux côtés.",
            "caption": "Âge des basaltes du fond de l'Atlantique sud (simplifié)",
            "legend": [
              {
                "fill": "red",
                "label": "0 à 23 Ma : les plus jeunes"
              },
              {
                "fill": "orange",
                "label": "23 à 53 Ma"
              },
              {
                "fill": "sand",
                "label": "53 à 96 Ma"
              },
              {
                "fill": "brown",
                "label": "96 à 135 Ma : les plus vieux"
              },
              {
                "fill": "grey",
                "label": "continent"
              },
              {
                "line": "hl",
                "label": "axe de la dorsale"
              }
            ]
          }
        },
        {
          "id": "dbdfc76a-4753-4d72-8bf5-260e344ac741",
          "type": "order",
          "prompt": "Remets dans l'ordre le fonctionnement d'une dorsale.",
          "words": [
            "Les plaques s'écartent.",
            "Du magma monte sous la dorsale.",
            "Une éruption sous-marine produit du basalte.",
            "Le basalte remplit l'espace entre les plaques.",
            "Ce basalte s'éloigne peu à peu de la dorsale."
          ],
          "explanation": "✅ Les éruptions comblent sans cesse l'espace créé par l'écartement.",
          "translation": "Les plaques s'écartent et le basalte des éruptions comble l'espace."
        },
        {
          "id": "11fdf103-d5f5-4280-a502-13965318d712",
          "type": "match",
          "prompt": "Légende la coupe : relie chaque numéro à son nom.",
          "pairs": [
            {
              "left": "1",
              "right": "dorsale"
            },
            {
              "left": "2",
              "right": "lithosphère"
            },
            {
              "left": "3",
              "right": "asthénosphère"
            },
            {
              "left": "4",
              "right": "magma qui monte"
            }
          ],
          "explanation": "✅ Le magma (4) monte de l'asthénosphère (3) jusqu'à la dorsale (1) ; la lithosphère (2) s'écarte.",
          "figure": {
            "w": 16,
            "h": 8,
            "points": {
              "P0": [
                0,
                1,
                "hidden"
              ],
              "P1": [
                16,
                1,
                "hidden"
              ],
              "P2": [
                16,
                3,
                "hidden"
              ],
              "P3": [
                9,
                2.5,
                "hidden"
              ],
              "P4": [
                8,
                2,
                "hidden"
              ],
              "P5": [
                7,
                2.5,
                "hidden"
              ],
              "P6": [
                0,
                3,
                "hidden"
              ],
              "P7": [
                16,
                6.5,
                "hidden"
              ],
              "P8": [
                8,
                3.5,
                "hidden"
              ],
              "P9": [
                0,
                6.5,
                "hidden"
              ],
              "P10": [
                16,
                8,
                "hidden"
              ],
              "P11": [
                0,
                8,
                "hidden"
              ],
              "P12": [
                7.55,
                8,
                "hidden"
              ],
              "P13": [
                8.45,
                8,
                "hidden"
              ],
              "P14": [
                8.2,
                2.6,
                "hidden"
              ],
              "P15": [
                7.8,
                2.6,
                "hidden"
              ],
              "P16": [
                8,
                7.8,
                "hidden"
              ],
              "P17": [
                8,
                2.3,
                "hidden"
              ],
              "P18": [
                6,
                3.6,
                "hidden"
              ],
              "P19": [
                2.5,
                3.6,
                "hidden"
              ],
              "P20": [
                10,
                3.6,
                "hidden"
              ],
              "P21": [
                13.5,
                3.6,
                "hidden"
              ],
              "P22": [
                8,
                1.4,
                "hidden"
              ],
              "P23": [
                2.1,
                4.4,
                "hidden"
              ],
              "P24": [
                4,
                7.3,
                "hidden"
              ],
              "P25": [
                9.2,
                6.4,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P6",
                  "P5",
                  "P4",
                  "P3",
                  "P2",
                  "P7",
                  "P8",
                  "P9"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P9",
                  "P8",
                  "P7",
                  "P10",
                  "P11"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P12",
                  "P13",
                  "P14",
                  "P4",
                  "P15"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P8",
                  "P7"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P16",
                  "P17"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P18",
                  "P19"
                ]
              },
              {
                "arrow": [
                  "P20",
                  "P21"
                ]
              },
              {
                "note": [
                  "P22"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P23"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P24"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P25"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Coupe d'une dorsale : au milieu, le magma monte de l'asthénosphère et forme du basalte ; de chaque côté, la lithosphère s'écarte (flèches vers l'extérieur).",
            "caption": "Légende la coupe de la dorsale",
            "sketch": true
          }
        },
        {
          "id": "182a30f1-84dc-40bc-9b96-93ca667e3814",
          "type": "sort",
          "prompt": "« Je vois que » ou « J'en déduis que » ?",
          "categories": [
            {
              "id": "vois",
              "label": "👀 Je vois que"
            },
            {
              "id": "deduis",
              "label": "💡 J'en déduis que"
            }
          ],
          "items": [
            {
              "text": "Il y a des éruptions le long de la dorsale.",
              "cat": "vois"
            },
            {
              "text": "Le fond de l'Atlantique est en basalte.",
              "cat": "vois"
            },
            {
              "text": "Les basaltes sont plus vieux loin de la dorsale.",
              "cat": "vois"
            },
            {
              "text": "Les éruptions fabriquent du nouveau fond d'océan.",
              "cat": "deduis"
            },
            {
              "text": "Le basalte remplit l'espace entre les plaques.",
              "cat": "deduis"
            },
            {
              "text": "L'Atlantique s'ouvre depuis des millions d'années.",
              "cat": "deduis"
            }
          ],
          "explanation": "✅ Les observations viennent des documents ; les déductions les expliquent."
        }
      ]
    },
    {
      "id": 5,
      "title": "Les fosses océaniques",
      "subtitle": "Les plaques se rapprochent : la subduction",
      "icon": "🌀",
      "color": "#7C3AED",
      "lesson": {
        "title": "Au niveau des fosses, les plaques se rapprochent",
        "points": [
          "Hawaï (océan Pacifique) et Tokyo (Japon) se **rapprochent de 11 cm par an**.",
          "Au niveau des **fosses océaniques**, la **lithosphère océanique plonge** sous la **lithosphère continentale** : c'est la **subduction**.",
          "Les foyers des séismes forment un **plan incliné** : ils sont de plus en plus **profonds** quand on va vers le continent. Ils suivent la plaque qui plonge.",
          "La subduction provoque :\n- des **séismes**, à cause du **frottement** entre les plaques ;\n- du **volcanisme**, sur le continent.",
          "Deux plaques qui se rapprochent : c'est la **convergence**."
        ],
        "examples": [
          "Le Japon est au-dessus d'une zone de subduction : beaucoup de séismes et de volcans."
        ],
        "figures": [
          {
            "w": 18,
            "h": 10,
            "points": {
              "P0": [
                8.5,
                1.6,
                "hidden"
              ],
              "P1": [
                18,
                1.6,
                "hidden"
              ],
              "P2": [
                18,
                2.6,
                "hidden"
              ],
              "P3": [
                11,
                2.6,
                "hidden"
              ],
              "P4": [
                10,
                3.4,
                "hidden"
              ],
              "P5": [
                0,
                1.6,
                "hidden"
              ],
              "P6": [
                4.6,
                1.6,
                "hidden"
              ],
              "P7": [
                5.3,
                0.6,
                "hidden"
              ],
              "P8": [
                6,
                1.6,
                "hidden"
              ],
              "P9": [
                7.85,
                5,
                "hidden"
              ],
              "P10": [
                0,
                5,
                "hidden"
              ],
              "P11": [
                18,
                4.6,
                "hidden"
              ],
              "P12": [
                11,
                4.6,
                "hidden"
              ],
              "P13": [
                4.4,
                9.5,
                "hidden"
              ],
              "P14": [
                3,
                8.6,
                "hidden"
              ],
              "P15": [
                18,
                10,
                "hidden"
              ],
              "P16": [
                0,
                10,
                "hidden"
              ],
              "P17": [
                4.6,
                3.3,
                "hidden"
              ],
              "P18": [
                6,
                3.3,
                "hidden"
              ],
              "P19": [
                5.8,
                4,
                "hidden"
              ],
              "P20": [
                4.8,
                4,
                "hidden"
              ],
              "P21": [
                5.5,
                6.4,
                "hidden"
              ],
              "P22": [
                5.3,
                0.9,
                "hidden"
              ],
              "P23": [
                17,
                1,
                "hidden"
              ],
              "P24": [
                13.5,
                1,
                "hidden"
              ],
              "P25": [
                5.32,
                7.85,
                "hidden"
              ],
              "P26": [
                3.92,
                8.89,
                "hidden"
              ],
              "P27": [
                9.2,
                4.53,
                "hidden"
              ],
              "P28": [
                8.01,
                5.414,
                "hidden"
              ],
              "P29": [
                6.82,
                6.298,
                "hidden"
              ],
              "P30": [
                5.63,
                7.182,
                "hidden"
              ],
              "P31": [
                10.6,
                2.35,
                "hidden"
              ],
              "P32": [
                14,
                2.05,
                "hidden"
              ],
              "P33": [
                5.3,
                0.1,
                "hidden"
              ],
              "P34": [
                2.4,
                2.8,
                "hidden"
              ],
              "P35": [
                2.4,
                3.6,
                "hidden"
              ],
              "P36": [
                7.2,
                3.9,
                "hidden"
              ],
              "P37": [
                14.5,
                3.3,
                "hidden"
              ],
              "P38": [
                14.5,
                4.1,
                "hidden"
              ],
              "P39": [
                14,
                7.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P0",
                  "P4",
                  "P9",
                  "P10"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P3",
                  "P2",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P10",
                  "P9",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P15",
                  "P16"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P17",
                  "P18",
                  "P19",
                  "P20"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P0"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P23",
                  "P24"
                ],
                "label": "convergence"
              },
              {
                "arrow": [
                  "P25",
                  "P26"
                ],
                "hl": true
              },
              {
                "note": [
                  "P27"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P28"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "Fosse"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "Volcan"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "continentale"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "magma"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "océanique"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "Asthénosphère"
              }
            ],
            "alt": "Coupe d'une zone de subduction : à droite, la lithosphère océanique avance (flèche) et plonge sous la lithosphère continentale au niveau de la fosse ; les foyers des séismes (✱) suivent la plaque qui plonge, de plus en plus profonds sous le continent ; un volcan se trouve sur le continent.",
            "caption": "Coupe d'une zone de subduction",
            "legend": [
              {
                "symbol": "✱",
                "label": "foyer de séisme"
              },
              {
                "arrow": "plain",
                "label": "déplacement de la plaque océanique"
              },
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "e2b0bf18-ce93-4ed9-a103-4861236021b3",
          "type": "mcq",
          "prompt": "Au niveau d'une fosse océanique, les plaques…",
          "options": [
            "se rapprochent",
            "s'écartent",
            "ne bougent pas"
          ],
          "answer": 0,
          "explanation": "✅ Elles **se rapprochent** : Hawaï et Tokyo se rapprochent de 11 cm par an."
        },
        {
          "id": "ee046b4a-de0b-4948-af6d-896ede93d5d3",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La lithosphère océanique plonge sous la lithosphère continentale : c'est la ___.",
          "answers": [
            "subduction"
          ],
          "explanation": "✅ La **subduction**.",
          "hint": "Un mot qui commence par « sub- » (dessous)."
        },
        {
          "id": "fd7646e8-95a9-4304-bd1e-1dfa94735dde",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Deux plaques qui se rapprochent : c'est la ___.",
          "answers": [
            "convergence"
          ],
          "explanation": "✅ La **convergence** (le contraire de la divergence)."
        },
        {
          "id": "c289eb4b-ac40-4ab9-befe-eb3438191537",
          "type": "mcq",
          "prompt": "Sur le bloc-diagramme, que représentent les ✱ ?",
          "options": [
            "des foyers de séismes",
            "des volcans",
            "des basaltes en coussins"
          ],
          "answer": 0,
          "explanation": "✅ Les ✱ sont les **foyers des séismes**.",
          "figure": {
            "w": 18.5,
            "h": 11.4,
            "points": {
              "P0": [
                0,
                3.3,
                "hidden"
              ],
              "P1": [
                4.6,
                3.3,
                "hidden"
              ],
              "P2": [
                5.3,
                2.3,
                "hidden"
              ],
              "P3": [
                6,
                3.3,
                "hidden"
              ],
              "P4": [
                8.5,
                3.3,
                "hidden"
              ],
              "P5": [
                9,
                2.1,
                "hidden"
              ],
              "P6": [
                6.5,
                2.1,
                "hidden"
              ],
              "P7": [
                5.8,
                1.1,
                "hidden"
              ],
              "P8": [
                5.1,
                2.1,
                "hidden"
              ],
              "P9": [
                0.5,
                2.1,
                "hidden"
              ],
              "P10": [
                18,
                3.3,
                "hidden"
              ],
              "P11": [
                18.5,
                2.1,
                "hidden"
              ],
              "P12": [
                18.5,
                3.1,
                "hidden"
              ],
              "P13": [
                18,
                4.3,
                "hidden"
              ],
              "P14": [
                18.5,
                5.1,
                "hidden"
              ],
              "P15": [
                18,
                6.3,
                "hidden"
              ],
              "P16": [
                18.5,
                10.2,
                "hidden"
              ],
              "P17": [
                18,
                11.4,
                "hidden"
              ],
              "P18": [
                11,
                4.3,
                "hidden"
              ],
              "P19": [
                10,
                5.1,
                "hidden"
              ],
              "P20": [
                7.85,
                6.7,
                "hidden"
              ],
              "P21": [
                0,
                6.7,
                "hidden"
              ],
              "P22": [
                11,
                6.3,
                "hidden"
              ],
              "P23": [
                4.4,
                11.2,
                "hidden"
              ],
              "P24": [
                3,
                10.3,
                "hidden"
              ],
              "P25": [
                0,
                11.4,
                "hidden"
              ],
              "P26": [
                4.6,
                5,
                "hidden"
              ],
              "P27": [
                6,
                5,
                "hidden"
              ],
              "P28": [
                5.8,
                5.7,
                "hidden"
              ],
              "P29": [
                4.8,
                5.7,
                "hidden"
              ],
              "P30": [
                5.5,
                8.1,
                "hidden"
              ],
              "P31": [
                5.3,
                2.6,
                "hidden"
              ],
              "P32": [
                17,
                2.7,
                "hidden"
              ],
              "P33": [
                13.5,
                2.7,
                "hidden"
              ],
              "P34": [
                5.32,
                9.55,
                "hidden"
              ],
              "P35": [
                3.92,
                10.59,
                "hidden"
              ],
              "P36": [
                9.2,
                6.23,
                "hidden"
              ],
              "P37": [
                8.01,
                7.114,
                "hidden"
              ],
              "P38": [
                6.82,
                7.998,
                "hidden"
              ],
              "P39": [
                5.63,
                8.882,
                "hidden"
              ],
              "P40": [
                10.6,
                4.05,
                "hidden"
              ],
              "P41": [
                14.5,
                5.4,
                "hidden"
              ],
              "P42": [
                14,
                9.2,
                "hidden"
              ],
              "P43": [
                5.8,
                0.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P10",
                  "P11",
                  "P5"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P13",
                  "P12",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P15",
                  "P14",
                  "P16",
                  "P17"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P4",
                  "P10",
                  "P13",
                  "P18",
                  "P19"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P19",
                  "P20",
                  "P21"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P19",
                  "P18",
                  "P13",
                  "P15",
                  "P22",
                  "P23",
                  "P24"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P21",
                  "P20",
                  "P24",
                  "P23",
                  "P22",
                  "P15",
                  "P17",
                  "P25"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P26",
                  "P27",
                  "P28",
                  "P29"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P30",
                  "P31"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P24"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P22"
                ]
              },
              {
                "segment": [
                  "P22",
                  "P23"
                ]
              },
              {
                "segment": [
                  "P23",
                  "P24"
                ]
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P25"
                ]
              },
              {
                "segment": [
                  "P25",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P17",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P16"
                ]
              },
              {
                "segment": [
                  "P16",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ],
                "hl": false
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ],
                "hl": false
              },
              {
                "segment": [
                  "P5",
                  "P11"
                ]
              },
              {
                "arrow": [
                  "P32",
                  "P33"
                ]
              },
              {
                "arrow": [
                  "P34",
                  "P35"
                ],
                "hl": true
              },
              {
                "note": [
                  "P36"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P40"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P41"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P42"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P43"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Bloc-diagramme d'une zone de subduction : à droite, la lithosphère océanique avance et plonge sous la lithosphère continentale au niveau de la fosse, qui s'allonge vers l'arrière ; les foyers des séismes (✱) suivent la plaque qui plonge ; sur le continent, une ligne de volcans.",
            "caption": "Légende le bloc-diagramme de la subduction",
            "legend": [
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "3b33b35f-3333-4d3b-adea-013e8e6c648f",
          "type": "mcq",
          "prompt": "Sur la coupe, comment sont répartis les foyers des séismes ?",
          "options": [
            "sur une ligne horizontale",
            "au hasard",
            "sur un plan incliné qui plonge sous le continent"
          ],
          "answer": 2,
          "explanation": "✅ Ils suivent la plaque qui **plonge** : un **plan incliné**.",
          "figure": {
            "w": 18,
            "h": 10,
            "points": {
              "P0": [
                8.5,
                1.6,
                "hidden"
              ],
              "P1": [
                18,
                1.6,
                "hidden"
              ],
              "P2": [
                18,
                2.6,
                "hidden"
              ],
              "P3": [
                11,
                2.6,
                "hidden"
              ],
              "P4": [
                10,
                3.4,
                "hidden"
              ],
              "P5": [
                0,
                1.6,
                "hidden"
              ],
              "P6": [
                4.6,
                1.6,
                "hidden"
              ],
              "P7": [
                5.3,
                0.6,
                "hidden"
              ],
              "P8": [
                6,
                1.6,
                "hidden"
              ],
              "P9": [
                7.85,
                5,
                "hidden"
              ],
              "P10": [
                0,
                5,
                "hidden"
              ],
              "P11": [
                18,
                4.6,
                "hidden"
              ],
              "P12": [
                11,
                4.6,
                "hidden"
              ],
              "P13": [
                4.4,
                9.5,
                "hidden"
              ],
              "P14": [
                3,
                8.6,
                "hidden"
              ],
              "P15": [
                18,
                10,
                "hidden"
              ],
              "P16": [
                0,
                10,
                "hidden"
              ],
              "P17": [
                4.6,
                3.3,
                "hidden"
              ],
              "P18": [
                6,
                3.3,
                "hidden"
              ],
              "P19": [
                5.8,
                4,
                "hidden"
              ],
              "P20": [
                4.8,
                4,
                "hidden"
              ],
              "P21": [
                5.5,
                6.4,
                "hidden"
              ],
              "P22": [
                5.3,
                0.9,
                "hidden"
              ],
              "P23": [
                17,
                1,
                "hidden"
              ],
              "P24": [
                13.5,
                1,
                "hidden"
              ],
              "P25": [
                5.32,
                7.85,
                "hidden"
              ],
              "P26": [
                3.92,
                8.89,
                "hidden"
              ],
              "P27": [
                9.2,
                4.53,
                "hidden"
              ],
              "P28": [
                8.01,
                5.414,
                "hidden"
              ],
              "P29": [
                6.82,
                6.298,
                "hidden"
              ],
              "P30": [
                5.63,
                7.182,
                "hidden"
              ],
              "P31": [
                10.6,
                2.35,
                "hidden"
              ],
              "P32": [
                14,
                2.05,
                "hidden"
              ],
              "P33": [
                5.3,
                0.1,
                "hidden"
              ],
              "P34": [
                2.4,
                2.8,
                "hidden"
              ],
              "P35": [
                2.4,
                3.6,
                "hidden"
              ],
              "P36": [
                7.2,
                3.9,
                "hidden"
              ],
              "P37": [
                14.5,
                3.3,
                "hidden"
              ],
              "P38": [
                14.5,
                4.1,
                "hidden"
              ],
              "P39": [
                14,
                7.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P0",
                  "P4",
                  "P9",
                  "P10"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P3",
                  "P2",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P10",
                  "P9",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P15",
                  "P16"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P17",
                  "P18",
                  "P19",
                  "P20"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P0"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P23",
                  "P24"
                ],
                "label": "convergence"
              },
              {
                "arrow": [
                  "P25",
                  "P26"
                ],
                "hl": true
              },
              {
                "note": [
                  "P27"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P28"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "Fosse"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "Volcan"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "continentale"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "magma"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "océanique"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "Asthénosphère"
              }
            ],
            "alt": "Coupe d'une zone de subduction : à droite, la lithosphère océanique avance (flèche) et plonge sous la lithosphère continentale au niveau de la fosse ; les foyers des séismes (✱) suivent la plaque qui plonge, de plus en plus profonds sous le continent ; un volcan se trouve sur le continent.",
            "caption": "Coupe d'une zone de subduction",
            "legend": [
              {
                "symbol": "✱",
                "label": "foyer de séisme"
              },
              {
                "arrow": "plain",
                "label": "déplacement de la plaque océanique"
              },
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "138f2c0a-a783-45dc-939a-87864df6bbb7",
          "type": "mcq",
          "prompt": "Quand on va de la fosse vers le continent, les séismes sont…",
          "options": [
            "toujours à la même profondeur",
            "de moins en moins profonds",
            "de plus en plus profonds"
          ],
          "answer": 2,
          "explanation": "✅ De plus en plus **profonds** : la plaque océanique s'enfonce.",
          "figure": {
            "w": 18.5,
            "h": 11.4,
            "points": {
              "P0": [
                0,
                3.3,
                "hidden"
              ],
              "P1": [
                4.6,
                3.3,
                "hidden"
              ],
              "P2": [
                5.3,
                2.3,
                "hidden"
              ],
              "P3": [
                6,
                3.3,
                "hidden"
              ],
              "P4": [
                8.5,
                3.3,
                "hidden"
              ],
              "P5": [
                9,
                2.1,
                "hidden"
              ],
              "P6": [
                6.5,
                2.1,
                "hidden"
              ],
              "P7": [
                5.8,
                1.1,
                "hidden"
              ],
              "P8": [
                5.1,
                2.1,
                "hidden"
              ],
              "P9": [
                0.5,
                2.1,
                "hidden"
              ],
              "P10": [
                18,
                3.3,
                "hidden"
              ],
              "P11": [
                18.5,
                2.1,
                "hidden"
              ],
              "P12": [
                18.5,
                3.1,
                "hidden"
              ],
              "P13": [
                18,
                4.3,
                "hidden"
              ],
              "P14": [
                18.5,
                5.1,
                "hidden"
              ],
              "P15": [
                18,
                6.3,
                "hidden"
              ],
              "P16": [
                18.5,
                10.2,
                "hidden"
              ],
              "P17": [
                18,
                11.4,
                "hidden"
              ],
              "P18": [
                11,
                4.3,
                "hidden"
              ],
              "P19": [
                10,
                5.1,
                "hidden"
              ],
              "P20": [
                7.85,
                6.7,
                "hidden"
              ],
              "P21": [
                0,
                6.7,
                "hidden"
              ],
              "P22": [
                11,
                6.3,
                "hidden"
              ],
              "P23": [
                4.4,
                11.2,
                "hidden"
              ],
              "P24": [
                3,
                10.3,
                "hidden"
              ],
              "P25": [
                0,
                11.4,
                "hidden"
              ],
              "P26": [
                4.6,
                5,
                "hidden"
              ],
              "P27": [
                6,
                5,
                "hidden"
              ],
              "P28": [
                5.8,
                5.7,
                "hidden"
              ],
              "P29": [
                4.8,
                5.7,
                "hidden"
              ],
              "P30": [
                5.5,
                8.1,
                "hidden"
              ],
              "P31": [
                5.3,
                2.6,
                "hidden"
              ],
              "P32": [
                17,
                2.7,
                "hidden"
              ],
              "P33": [
                13.5,
                2.7,
                "hidden"
              ],
              "P34": [
                5.32,
                9.55,
                "hidden"
              ],
              "P35": [
                3.92,
                10.59,
                "hidden"
              ],
              "P36": [
                9.2,
                6.23,
                "hidden"
              ],
              "P37": [
                8.01,
                7.114,
                "hidden"
              ],
              "P38": [
                6.82,
                7.998,
                "hidden"
              ],
              "P39": [
                5.63,
                8.882,
                "hidden"
              ],
              "P40": [
                10.6,
                4.05,
                "hidden"
              ],
              "P41": [
                14,
                3.75,
                "hidden"
              ],
              "P42": [
                5.8,
                0.3,
                "hidden"
              ],
              "P43": [
                2.4,
                4.5,
                "hidden"
              ],
              "P44": [
                2.4,
                5.3,
                "hidden"
              ],
              "P45": [
                7.2,
                5.6,
                "hidden"
              ],
              "P46": [
                14.5,
                5,
                "hidden"
              ],
              "P47": [
                14.5,
                5.8,
                "hidden"
              ],
              "P48": [
                14,
                9.2,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P10",
                  "P11",
                  "P5"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P13",
                  "P12",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P15",
                  "P14",
                  "P16",
                  "P17"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P4",
                  "P10",
                  "P13",
                  "P18",
                  "P19"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P19",
                  "P20",
                  "P21"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P19",
                  "P18",
                  "P13",
                  "P15",
                  "P22",
                  "P23",
                  "P24"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P21",
                  "P20",
                  "P24",
                  "P23",
                  "P22",
                  "P15",
                  "P17",
                  "P25"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P26",
                  "P27",
                  "P28",
                  "P29"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P30",
                  "P31"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P24"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P22"
                ]
              },
              {
                "segment": [
                  "P22",
                  "P23"
                ]
              },
              {
                "segment": [
                  "P23",
                  "P24"
                ]
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P25"
                ]
              },
              {
                "segment": [
                  "P25",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P17",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P16"
                ]
              },
              {
                "segment": [
                  "P16",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ],
                "hl": false
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ],
                "hl": false
              },
              {
                "segment": [
                  "P5",
                  "P11"
                ]
              },
              {
                "arrow": [
                  "P32",
                  "P33"
                ]
              },
              {
                "arrow": [
                  "P34",
                  "P35"
                ],
                "hl": true
              },
              {
                "note": [
                  "P36"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P40"
                ],
                "label": "Fosse"
              },
              {
                "note": [
                  "P41"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P42"
                ],
                "label": "Volcans"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "continentale"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "magma"
              },
              {
                "note": [
                  "P46"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P47"
                ],
                "label": "océanique"
              },
              {
                "note": [
                  "P48"
                ],
                "label": "Asthénosphère"
              }
            ],
            "alt": "Bloc-diagramme d'une zone de subduction : à droite, la lithosphère océanique avance et plonge sous la lithosphère continentale au niveau de la fosse, qui s'allonge vers l'arrière ; les foyers des séismes (✱) suivent la plaque qui plonge ; sur le continent, une ligne de volcans.",
            "caption": "Bloc-diagramme d'une zone de subduction",
            "legend": [
              {
                "symbol": "✱",
                "label": "foyer de séisme"
              },
              {
                "arrow": "plain",
                "label": "déplacement de la plaque océanique"
              },
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "06acc86d-594e-4467-b352-168de5a4ef75",
          "type": "mcq",
          "prompt": "Pourquoi la subduction provoque-t-elle des séismes ?",
          "options": [
            "à cause du vent",
            "à cause des vagues de l'océan",
            "à cause du frottement entre les plaques"
          ],
          "answer": 2,
          "explanation": "✅ La plaque qui plonge **frotte** contre l'autre : cela provoque des séismes."
        },
        {
          "id": "3b07cc88-ee48-40a3-b3d9-115e4662eca9",
          "type": "match",
          "prompt": "Légende la coupe : relie chaque numéro à son nom.",
          "pairs": [
            {
              "left": "1",
              "right": "fosse océanique"
            },
            {
              "left": "2",
              "right": "lithosphère océanique"
            },
            {
              "left": "3",
              "right": "asthénosphère"
            },
            {
              "left": "4",
              "right": "volcan"
            }
          ],
          "explanation": "✅ La lithosphère océanique (2) plonge dans l'asthénosphère (3) au niveau de la fosse (1) ; un volcan (4) se forme sur le continent.",
          "figure": {
            "w": 18,
            "h": 10,
            "points": {
              "P0": [
                8.5,
                1.6,
                "hidden"
              ],
              "P1": [
                18,
                1.6,
                "hidden"
              ],
              "P2": [
                18,
                2.6,
                "hidden"
              ],
              "P3": [
                11,
                2.6,
                "hidden"
              ],
              "P4": [
                10,
                3.4,
                "hidden"
              ],
              "P5": [
                0,
                1.6,
                "hidden"
              ],
              "P6": [
                4.6,
                1.6,
                "hidden"
              ],
              "P7": [
                5.3,
                0.6,
                "hidden"
              ],
              "P8": [
                6,
                1.6,
                "hidden"
              ],
              "P9": [
                7.85,
                5,
                "hidden"
              ],
              "P10": [
                0,
                5,
                "hidden"
              ],
              "P11": [
                18,
                4.6,
                "hidden"
              ],
              "P12": [
                11,
                4.6,
                "hidden"
              ],
              "P13": [
                4.4,
                9.5,
                "hidden"
              ],
              "P14": [
                3,
                8.6,
                "hidden"
              ],
              "P15": [
                18,
                10,
                "hidden"
              ],
              "P16": [
                0,
                10,
                "hidden"
              ],
              "P17": [
                4.6,
                3.3,
                "hidden"
              ],
              "P18": [
                6,
                3.3,
                "hidden"
              ],
              "P19": [
                5.8,
                4,
                "hidden"
              ],
              "P20": [
                4.8,
                4,
                "hidden"
              ],
              "P21": [
                5.5,
                6.4,
                "hidden"
              ],
              "P22": [
                5.3,
                0.9,
                "hidden"
              ],
              "P23": [
                17,
                1,
                "hidden"
              ],
              "P24": [
                13.5,
                1,
                "hidden"
              ],
              "P25": [
                5.32,
                7.85,
                "hidden"
              ],
              "P26": [
                3.92,
                8.89,
                "hidden"
              ],
              "P27": [
                9.2,
                4.53,
                "hidden"
              ],
              "P28": [
                8.01,
                5.414,
                "hidden"
              ],
              "P29": [
                6.82,
                6.298,
                "hidden"
              ],
              "P30": [
                5.63,
                7.182,
                "hidden"
              ],
              "P31": [
                10.3,
                2.4,
                "hidden"
              ],
              "P32": [
                14.5,
                3.7,
                "hidden"
              ],
              "P33": [
                14,
                7.5,
                "hidden"
              ],
              "P34": [
                5.3,
                0.1,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P0",
                  "P4",
                  "P9",
                  "P10"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P3",
                  "P2",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P10",
                  "P9",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P15",
                  "P16"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P17",
                  "P18",
                  "P19",
                  "P20"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P0"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P23",
                  "P24"
                ]
              },
              {
                "arrow": [
                  "P25",
                  "P26"
                ],
                "hl": true
              },
              {
                "note": [
                  "P27"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P28"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Coupe d'une zone de subduction : à droite, la lithosphère océanique avance (flèche) et plonge sous la lithosphère continentale au niveau de la fosse ; les foyers des séismes (✱) suivent la plaque qui plonge, de plus en plus profonds sous le continent ; un volcan se trouve sur le continent.",
            "caption": "Légende la coupe de la subduction",
            "legend": [
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "fe551a9a-1f3a-4088-b8e0-6db52b1fed17",
          "type": "sort",
          "prompt": "Dorsale ou fosse ?",
          "categories": [
            {
              "id": "dorsale",
              "label": "🌊 Dorsale"
            },
            {
              "id": "fosse",
              "label": "🌀 Fosse"
            }
          ],
          "items": [
            {
              "text": "Les plaques s'écartent",
              "cat": "dorsale"
            },
            {
              "text": "Les plaques se rapprochent",
              "cat": "fosse"
            },
            {
              "text": "Divergence",
              "cat": "dorsale"
            },
            {
              "text": "Convergence",
              "cat": "fosse"
            },
            {
              "text": "Du basalte neuf se forme",
              "cat": "dorsale"
            },
            {
              "text": "Une plaque plonge sous l'autre",
              "cat": "fosse"
            },
            {
              "text": "Séismes sur un plan incliné",
              "cat": "fosse"
            }
          ],
          "explanation": "✅ Dorsale : écartement et basalte neuf. Fosse : rapprochement et subduction."
        },
        {
          "id": "a499bbe4-34bd-46c1-a5ba-5665b8dc44ed",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Au",
            "niveau",
            "des",
            "fosses",
            ",",
            "la",
            "lithosphère",
            "océanique",
            "remonte",
            "sous",
            "la",
            "lithosphère",
            "continentale",
            "."
          ],
          "wrongIndex": 8,
          "correction": "plonge",
          "explanation": "✅ La lithosphère océanique **plonge** sous la lithosphère continentale."
        }
      ]
    },
    {
      "id": 6,
      "title": "Collision et montagnes",
      "subtitle": "La naissance de l'Himalaya",
      "icon": "🏔️",
      "color": "#15803D",
      "lesson": {
        "title": "Quand deux continents se rencontrent",
        "points": [
          "Quand la subduction a fermé l'océan, deux continents se rencontrent : c'est la **collision**. La lithosphère continentale ne peut pas plonger : la subduction **s'arrête**.",
          "Les forces de **compression** continuent :\n- les roches se **plissent** ;\n- des **failles** se créent ;\n- une **chaîne de montagnes** se forme.",
          "Dans une chaîne de collision : des **séismes**, mais **pas de volcanisme**.",
          "Les conséquences du mouvement des plaques :\n- les continents se déplacent ;\n- des océans s'ouvrent (dorsales) ;\n- des océans se ferment (subduction) ;\n- des montagnes se forment (collision)."
        ],
        "examples": [
          "L'Inde est entrée en collision avec l'Asie : l'**Himalaya** s'est formé."
        ],
        "figures": [
          {
            "w": 16,
            "h": 7,
            "points": {
              "P0": [
                0,
                2.6,
                "hidden"
              ],
              "P1": [
                5,
                2.6,
                "hidden"
              ],
              "P2": [
                6.5,
                1,
                "hidden"
              ],
              "P3": [
                7.5,
                1.9,
                "hidden"
              ],
              "P4": [
                8.5,
                0.6,
                "hidden"
              ],
              "P5": [
                9.5,
                1.7,
                "hidden"
              ],
              "P6": [
                11,
                2.6,
                "hidden"
              ],
              "P7": [
                16,
                2.6,
                "hidden"
              ],
              "P8": [
                16,
                5,
                "hidden"
              ],
              "P9": [
                11,
                5,
                "hidden"
              ],
              "P10": [
                8,
                6.6,
                "hidden"
              ],
              "P11": [
                5,
                5,
                "hidden"
              ],
              "P12": [
                0,
                5,
                "hidden"
              ],
              "P13": [
                16,
                7,
                "hidden"
              ],
              "P14": [
                0,
                7,
                "hidden"
              ],
              "P15": [
                7.3,
                4.4,
                "hidden"
              ],
              "P16": [
                8.8,
                4.6,
                "hidden"
              ],
              "P17": [
                0.5,
                1.4,
                "hidden"
              ],
              "P18": [
                4,
                1.4,
                "hidden"
              ],
              "P19": [
                15.5,
                1.4,
                "hidden"
              ],
              "P20": [
                12,
                1.4,
                "hidden"
              ],
              "P21": [
                2.5,
                3.7,
                "hidden"
              ],
              "P22": [
                13.5,
                3.7,
                "hidden"
              ],
              "P23": [
                8,
                0,
                "hidden"
              ],
              "P24": [
                2.5,
                6.1,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P12",
                  "P11",
                  "P10",
                  "P9",
                  "P8",
                  "P13",
                  "P14"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P11"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P11",
                  "P10"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P2",
                  "P15"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P4",
                  "P16"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P17",
                  "P18"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P19",
                  "P20"
                ],
                "hl": true
              },
              {
                "note": [
                  "P21"
                ],
                "label": "Inde"
              },
              {
                "note": [
                  "P22"
                ],
                "label": "Asie"
              },
              {
                "note": [
                  "P23"
                ],
                "label": "Himalaya"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "Asthénosphère"
              }
            ],
            "alt": "Coupe d'une collision : l'Inde (à gauche) et l'Asie (à droite) sont poussées l'une contre l'autre (flèches) ; entre les deux, les roches plissées forment l'Himalaya.",
            "caption": "Collision de l'Inde et de l'Asie",
            "legend": [
              {
                "arrow": "hl",
                "label": "forces de compression"
              },
              {
                "line": "dashed",
                "label": "faille"
              },
              {
                "line": "hl",
                "label": "base de la lithosphère"
              }
            ],
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "8db55386-5e44-4254-b214-ab3c8fb5eb63",
          "type": "order",
          "prompt": "Remets dans l'ordre l'histoire de l'Himalaya.",
          "words": [
            "L'Inde est une île dans l'océan Indien.",
            "La plaque indienne plonge sous l'Asie.",
            "L'océan entre l'Inde et l'Asie se ferme.",
            "L'Inde entre en collision avec l'Asie.",
            "Les roches se plissent : l'Himalaya se forme."
          ],
          "explanation": "✅ Subduction, fermeture de l'océan, collision, puis formation de la chaîne.",
          "docId": "himalaya",
          "translation": "L'océan se ferme par subduction, puis la collision forme l'Himalaya."
        },
        {
          "id": "2e27d6e6-d13e-4cc4-9aa1-97e5857044af",
          "type": "mcq",
          "prompt": "Il y a 71 millions d'années, l'Inde était…",
          "options": [
            "au milieu de l'océan Pacifique",
            "une île au milieu de l'océan Indien",
            "déjà collée à l'Asie"
          ],
          "answer": 1,
          "explanation": "✅ Une **île**, portée par la plaque indienne.",
          "docId": "himalaya"
        },
        {
          "id": "bf7d6713-455f-406a-9f61-ef8cf721dd11",
          "type": "mcq",
          "prompt": "Pourquoi la subduction s'arrête-t-elle lors de la collision ?",
          "options": [
            "La lithosphère continentale de l'Inde ne peut pas passer sous l'Asie.",
            "Les volcans ont bouché la fosse.",
            "L'océan Indien a gelé."
          ],
          "answer": 0,
          "explanation": "✅ Un continent ne plonge pas : la subduction s'arrête et la compression plisse les roches.",
          "docId": "himalaya"
        },
        {
          "id": "f64adcc5-d1e6-4a96-b926-e94e1eb17050",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "L'Inde est entrée en ___ avec l'Asie.",
          "answers": [
            "collision"
          ],
          "explanation": "✅ La **collision**.",
          "docId": "himalaya"
        },
        {
          "id": "180b6a1c-26d8-4b24-936d-c43e71832697",
          "type": "mcq",
          "prompt": "Les forces qui plissent les roches de l'Himalaya sont des forces de…",
          "options": [
            "compression",
            "dilatation",
            "divergence"
          ],
          "answer": 0,
          "explanation": "✅ **Compression** : les deux continents sont poussés l'un contre l'autre.",
          "docId": "himalaya"
        },
        {
          "id": "ed997b83-05cb-4cc4-9f3e-22218edcfb2d",
          "type": "mcq",
          "prompt": "Dans une chaîne de montagnes comme l'Himalaya, on trouve…",
          "options": [
            "ni séismes ni volcans",
            "des séismes, mais pas de volcans",
            "des séismes et beaucoup de volcans",
            "des volcans, mais pas de séismes"
          ],
          "answer": 1,
          "explanation": "✅ Des **séismes** (les failles bougent) mais **pas de volcanisme**.",
          "docId": "himalaya"
        },
        {
          "id": "f7a05fef-1892-4b3f-84f3-bf0c3b33f5f5",
          "type": "match",
          "prompt": "Légende le bloc-diagramme de la collision : relie chaque numéro à son nom.",
          "pairs": [
            {
              "left": "1",
              "right": "Himalaya"
            },
            {
              "left": "2",
              "right": "Inde"
            },
            {
              "left": "3",
              "right": "Asie"
            },
            {
              "left": "4",
              "right": "asthénosphère"
            }
          ],
          "explanation": "✅ L'Inde (2) est poussée contre l'Asie (3) : les roches se plissent et forment l'Himalaya (1). Dessous, l'asthénosphère (4).",
          "figure": {
            "w": 16.5,
            "h": 9,
            "points": {
              "P0": [
                0,
                4.6,
                "hidden"
              ],
              "P1": [
                5,
                4.6,
                "hidden"
              ],
              "P2": [
                6.5,
                3,
                "hidden"
              ],
              "P3": [
                7.5,
                3.9,
                "hidden"
              ],
              "P4": [
                8.5,
                2.6,
                "hidden"
              ],
              "P5": [
                9.5,
                3.7,
                "hidden"
              ],
              "P6": [
                11,
                4.6,
                "hidden"
              ],
              "P7": [
                16,
                4.6,
                "hidden"
              ],
              "P8": [
                16.5,
                3.2,
                "hidden"
              ],
              "P9": [
                11.5,
                3.2,
                "hidden"
              ],
              "P10": [
                10,
                2.3,
                "hidden"
              ],
              "P11": [
                9,
                1.2,
                "hidden"
              ],
              "P12": [
                8,
                2.5,
                "hidden"
              ],
              "P13": [
                7,
                1.6,
                "hidden"
              ],
              "P14": [
                5.5,
                3.2,
                "hidden"
              ],
              "P15": [
                0.5,
                3.2,
                "hidden"
              ],
              "P16": [
                16.5,
                5.6,
                "hidden"
              ],
              "P17": [
                16,
                7,
                "hidden"
              ],
              "P18": [
                16.5,
                7.6,
                "hidden"
              ],
              "P19": [
                16,
                9,
                "hidden"
              ],
              "P20": [
                11,
                7,
                "hidden"
              ],
              "P21": [
                8,
                8.6,
                "hidden"
              ],
              "P22": [
                5,
                7,
                "hidden"
              ],
              "P23": [
                0,
                7,
                "hidden"
              ],
              "P24": [
                0,
                9,
                "hidden"
              ],
              "P25": [
                7.3,
                6.4,
                "hidden"
              ],
              "P26": [
                8.8,
                6.6,
                "hidden"
              ],
              "P27": [
                0.9,
                3.9,
                "hidden"
              ],
              "P28": [
                4,
                3.9,
                "hidden"
              ],
              "P29": [
                15.6,
                3.9,
                "hidden"
              ],
              "P30": [
                12.5,
                3.9,
                "hidden"
              ],
              "P31": [
                9,
                0.4,
                "hidden"
              ],
              "P32": [
                2.5,
                5.7,
                "hidden"
              ],
              "P33": [
                13.5,
                5.7,
                "hidden"
              ],
              "P34": [
                2.5,
                8.1,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P7",
                  "P8",
                  "P16",
                  "P17"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P17",
                  "P16",
                  "P18",
                  "P19"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P17",
                  "P20",
                  "P21",
                  "P22",
                  "P23"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P23",
                  "P22",
                  "P21",
                  "P20",
                  "P17",
                  "P19",
                  "P24"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P24"
                ]
              },
              {
                "segment": [
                  "P24",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P14",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P17",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P22"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P21"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P2",
                  "P25"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P4",
                  "P26"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P27",
                  "P28"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P29",
                  "P30"
                ],
                "hl": true
              },
              {
                "note": [
                  "P31"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Bloc-diagramme d'une collision : l'Inde (à gauche) et l'Asie (à droite) sont poussées l'une contre l'autre (flèches) ; entre les deux, les roches plissées forment la chaîne de l'Himalaya, qui s'allonge vers l'arrière.",
            "caption": "Légende le bloc-diagramme de la collision",
            "legend": [
              {
                "arrow": "hl",
                "label": "forces de compression"
              },
              {
                "line": "dashed",
                "label": "faille"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "3967c91d-38d7-4d2c-b741-f508e369b32c",
          "type": "sort",
          "prompt": "Dorsale, subduction ou collision ?",
          "categories": [
            {
              "id": "dorsale",
              "label": "🌊 Dorsale"
            },
            {
              "id": "subduction",
              "label": "🌀 Subduction"
            },
            {
              "id": "collision",
              "label": "🏔️ Collision"
            }
          ],
          "items": [
            {
              "text": "Un océan s'ouvre",
              "cat": "dorsale"
            },
            {
              "text": "Du basalte neuf se forme",
              "cat": "dorsale"
            },
            {
              "text": "Un océan se ferme",
              "cat": "subduction"
            },
            {
              "text": "Une plaque plonge sous l'autre",
              "cat": "subduction"
            },
            {
              "text": "Les roches se plissent",
              "cat": "collision"
            },
            {
              "text": "Une chaîne de montagnes se forme",
              "cat": "collision"
            }
          ],
          "explanation": "✅ Chaque limite de plaques a ses conséquences."
        },
        {
          "id": "ca5122ec-1a87-491c-b1c5-dadc925a1ba1",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "L'Himalaya",
            "s'est",
            "formé",
            "par",
            "écartement",
            "de",
            "deux",
            "plaques",
            "."
          ],
          "wrongIndex": 4,
          "correction": "collision",
          "explanation": "✅ L'Himalaya s'est formé par **collision** de deux plaques."
        },
        {
          "id": "7528eb7a-0485-43fa-9c76-88924e6799f0",
          "type": "mcq",
          "prompt": "Laquelle n'est PAS une conséquence du mouvement des plaques ?",
          "options": [
            "Les continents se déplacent.",
            "Des montagnes se forment.",
            "Des océans s'ouvrent et se ferment.",
            "Les saisons changent."
          ],
          "answer": 3,
          "explanation": "✅ Les saisons viennent de l'inclinaison de la Terre, pas des plaques."
        }
      ]
    },
    {
      "id": "convection",
      "title": "Le moteur des plaques",
      "subtitle": "La chaleur interne et la convection",
      "icon": "🔥",
      "color": "#C2410C",
      "lesson": {
        "title": "La chaleur interne, moteur des plaques",
        "points": [
          "Au centre de la Terre, il fait environ **5 000 °C**. Depuis sa formation, la Terre **se refroidit** : sa chaleur interne s'évacue vers la surface.",
          "La chaleur passe de deux façons :\n- par **conduction** dans les roches **très rigides** (la lithosphère) : **sans déplacement** de matière ;\n- par **convection** dans les roches **moins rigides** (l'asthénosphère) : la **matière se déplace**, même à l'état **solide**.",
          "Le cycle de la convection :\n1. la chaleur interne chauffe les roches profondes ;\n2. chaudes, donc **moins denses** (plus légères), elles **remontent** ;\n3. en haut, sous les plaques, elles **refroidissent** ;\n4. elles deviennent **plus denses** ;\n5. elles partent sur les côtés en **entraînant les plaques** ;\n6. elles **redescendent**.\nCes boucles sont des **cellules de convection**.",
          "C'est donc la **chaleur interne** de la Terre qui est le **moteur** du déplacement des plaques."
        ],
        "examples": [
          "Comme une soupe qui chauffe dans une casserole : le chaud monte, refroidit en haut, puis redescend. Mais l'asthénosphère, elle, reste **solide** !"
        ],
        "figures": [
          {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                1,
                "hidden"
              ],
              "P1": [
                16,
                1,
                "hidden"
              ],
              "P2": [
                16,
                2.4,
                "hidden"
              ],
              "P3": [
                0,
                2.4,
                "hidden"
              ],
              "P4": [
                16,
                8.4,
                "hidden"
              ],
              "P5": [
                0,
                8.4,
                "hidden"
              ],
              "P6": [
                16,
                9.6,
                "hidden"
              ],
              "P7": [
                0,
                9.6,
                "hidden"
              ],
              "P8": [
                8,
                1,
                "hidden"
              ],
              "P9": [
                8,
                2.4,
                "hidden"
              ],
              "P10": [
                7.2,
                7.6,
                "hidden"
              ],
              "P11": [
                7.2,
                3.3,
                "hidden"
              ],
              "P12": [
                6.9,
                3,
                "hidden"
              ],
              "P13": [
                1.6,
                3,
                "hidden"
              ],
              "P14": [
                1.2,
                3.3,
                "hidden"
              ],
              "P15": [
                1.2,
                7.6,
                "hidden"
              ],
              "P16": [
                1.5,
                7.9,
                "hidden"
              ],
              "P17": [
                6.9,
                7.9,
                "hidden"
              ],
              "P18": [
                7.3,
                0.5,
                "hidden"
              ],
              "P19": [
                4.3,
                0.5,
                "hidden"
              ],
              "P20": [
                8.8,
                7.6,
                "hidden"
              ],
              "P21": [
                8.8,
                3.3,
                "hidden"
              ],
              "P22": [
                9.1,
                3,
                "hidden"
              ],
              "P23": [
                14.4,
                3,
                "hidden"
              ],
              "P24": [
                14.8,
                3.3,
                "hidden"
              ],
              "P25": [
                14.8,
                7.6,
                "hidden"
              ],
              "P26": [
                14.5,
                7.9,
                "hidden"
              ],
              "P27": [
                9.1,
                7.9,
                "hidden"
              ],
              "P28": [
                8.7,
                0.5,
                "hidden"
              ],
              "P29": [
                11.7,
                0.5,
                "hidden"
              ],
              "P30": [
                8,
                9.15,
                "hidden"
              ],
              "P31": [
                3,
                1.85,
                "hidden"
              ],
              "P32": [
                13,
                1.85,
                "hidden"
              ],
              "P33": [
                4.2,
                5.4,
                "hidden"
              ],
              "P34": [
                11.8,
                5.1,
                "hidden"
              ],
              "P35": [
                11.8,
                5.8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P3",
                  "P2",
                  "P4",
                  "P5"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P5",
                  "P4",
                  "P6",
                  "P7"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P10",
                  "P11"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P12",
                  "P13"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P14",
                  "P15"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P16",
                  "P17"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P18",
                  "P19"
                ]
              },
              {
                "arrow": [
                  "P20",
                  "P21"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P22",
                  "P23"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P24",
                  "P25"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P28",
                  "P29"
                ]
              },
              {
                "note": [
                  "P30"
                ],
                "label": "Chaleur venue du centre"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "Asthénosphère"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "Cellule de"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "convection"
              }
            ],
            "legend": [
              {
                "arrow": "hl",
                "label": "roches chaudes, moins denses"
              },
              {
                "arrow": "dashed",
                "label": "roches refroidies, plus denses"
              },
              {
                "arrow": "plain",
                "label": "déplacement des plaques"
              }
            ],
            "alt": "Coupe : en haut, la lithosphère, découpée en deux plaques ; dessous, l'asthénosphère ; tout en bas, la chaleur venue du centre de la Terre. Dans l'asthénosphère, deux boucles de flèches : les roches chaudes montent au milieu et partent sur les côtés, les roches refroidies descendent sur les bords et reviennent en bas. Au-dessus, les deux plaques s'écartent.",
            "caption": "Les cellules de convection (schéma non à l'échelle)",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "abe0943a-dba7-481e-b730-eb312e588cbf",
          "type": "sort",
          "prompt": "Conduction ou convection ?",
          "categories": [
            {
              "id": "conduction",
              "label": "🧱 Conduction"
            },
            {
              "id": "convection",
              "label": "🔄 Convection"
            }
          ],
          "items": [
            {
              "text": "Roches très rigides",
              "cat": "conduction"
            },
            {
              "text": "Sans déplacement de matière",
              "cat": "conduction"
            },
            {
              "text": "Dans la lithosphère",
              "cat": "conduction"
            },
            {
              "text": "Roches moins rigides",
              "cat": "convection"
            },
            {
              "text": "La matière se déplace",
              "cat": "convection"
            },
            {
              "text": "Dans l'asthénosphère",
              "cat": "convection"
            },
            {
              "text": "Roches chaudes qui remontent",
              "cat": "convection"
            }
          ],
          "explanation": "✅ Roches très rigides : la chaleur passe sans que la matière bouge (**conduction**). Roches moins rigides : la matière se déplace (**convection**)."
        },
        {
          "id": "b732a4b4-2ea7-4f56-baf1-2c1d8bfd3155",
          "type": "order",
          "prompt": "Remets dans l'ordre le cycle de la convection.",
          "words": [
            "La chaleur interne chauffe les roches profondes",
            "Moins denses, les roches chaudes remontent",
            "Sous les plaques, elles refroidissent",
            "Elles deviennent plus denses",
            "Elles partent sur les côtés en entraînant les plaques",
            "Elles redescendent"
          ],
          "explanation": "✅ Chaudes, les roches montent ; refroidies, elles redescendent : elles tournent en boucle et entraînent les plaques.",
          "translation": "Les roches chaudes montent, les roches refroidies descendent : ces boucles sont les cellules de convection."
        },
        {
          "id": "0bc6003a-40cc-461e-8af2-90c54ef08fac",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Dans l'asthénosphère s'installent des cellules de ___.",
          "answers": [
            "convection"
          ],
          "explanation": "✅ Les **cellules de convection** : des boucles de roches qui montent et descendent."
        },
        {
          "id": "a8ac02fc-c9d4-43ba-a8a2-1bc0b4d7b271",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "roches",
            "chaudes",
            ",",
            "plus",
            "denses",
            ",",
            "remontent",
            "vers",
            "les",
            "plaques",
            "."
          ],
          "wrongIndex": 4,
          "correction": "moins",
          "explanation": "✅ Les roches chaudes sont **moins denses** (plus légères) : c'est pour cela qu'elles remontent."
        },
        {
          "id": "57afd7ed-80a8-41a5-ad66-9be46aff7584",
          "type": "match",
          "prompt": "Légende la coupe : relie chaque numéro à son nom.",
          "figure": {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                1,
                "hidden"
              ],
              "P1": [
                16,
                1,
                "hidden"
              ],
              "P2": [
                16,
                2.4,
                "hidden"
              ],
              "P3": [
                0,
                2.4,
                "hidden"
              ],
              "P4": [
                16,
                8.4,
                "hidden"
              ],
              "P5": [
                0,
                8.4,
                "hidden"
              ],
              "P6": [
                16,
                9.6,
                "hidden"
              ],
              "P7": [
                0,
                9.6,
                "hidden"
              ],
              "P8": [
                8,
                1,
                "hidden"
              ],
              "P9": [
                8,
                2.4,
                "hidden"
              ],
              "P10": [
                7.2,
                7.6,
                "hidden"
              ],
              "P11": [
                7.2,
                3.3,
                "hidden"
              ],
              "P12": [
                6.9,
                3,
                "hidden"
              ],
              "P13": [
                1.6,
                3,
                "hidden"
              ],
              "P14": [
                1.2,
                3.3,
                "hidden"
              ],
              "P15": [
                1.2,
                7.6,
                "hidden"
              ],
              "P16": [
                1.5,
                7.9,
                "hidden"
              ],
              "P17": [
                6.9,
                7.9,
                "hidden"
              ],
              "P18": [
                7.3,
                0.5,
                "hidden"
              ],
              "P19": [
                4.3,
                0.5,
                "hidden"
              ],
              "P20": [
                8.8,
                7.6,
                "hidden"
              ],
              "P21": [
                8.8,
                3.3,
                "hidden"
              ],
              "P22": [
                9.1,
                3,
                "hidden"
              ],
              "P23": [
                14.4,
                3,
                "hidden"
              ],
              "P24": [
                14.8,
                3.3,
                "hidden"
              ],
              "P25": [
                14.8,
                7.6,
                "hidden"
              ],
              "P26": [
                14.5,
                7.9,
                "hidden"
              ],
              "P27": [
                9.1,
                7.9,
                "hidden"
              ],
              "P28": [
                8.7,
                0.5,
                "hidden"
              ],
              "P29": [
                11.7,
                0.5,
                "hidden"
              ],
              "P30": [
                8,
                9.15,
                "hidden"
              ],
              "P31": [
                3,
                1.85,
                "hidden"
              ],
              "P32": [
                4.2,
                5.4,
                "hidden"
              ],
              "P33": [
                9.3,
                5.4,
                "hidden"
              ],
              "P34": [
                14.25,
                5.4,
                "hidden"
              ],
              "P35": [
                10.2,
                0.15,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P3",
                  "P2",
                  "P4",
                  "P5"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P5",
                  "P4",
                  "P6",
                  "P7"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P10",
                  "P11"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P12",
                  "P13"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P14",
                  "P15"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P16",
                  "P17"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P18",
                  "P19"
                ]
              },
              {
                "arrow": [
                  "P20",
                  "P21"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P22",
                  "P23"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P24",
                  "P25"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P28",
                  "P29"
                ]
              },
              {
                "note": [
                  "P30"
                ],
                "label": "Chaleur venue du centre"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P35"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "alt": "Coupe à légender : 1 la couche du haut, découpée au milieu ; 2 la couche du dessous ; 3 les flèches qui montent au milieu ; 4 les flèches qui descendent sur les bords ; 5 les flèches du haut, qui s'écartent du milieu. En bas, la chaleur venue du centre de la Terre.",
            "caption": "Légende la coupe",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "lithosphère"
            },
            {
              "left": "2",
              "right": "asthénosphère"
            },
            {
              "left": "3",
              "right": "montée de roches chaudes"
            },
            {
              "left": "4",
              "right": "descente de roches refroidies"
            },
            {
              "left": "5",
              "right": "déplacement des plaques"
            }
          ],
          "explanation": "✅ Dans l'asthénosphère (2), les roches chaudes montent (3) et les roches refroidies descendent (4) ; en haut, elles entraînent les plaques de lithosphère (1), qui se déplacent (5)."
        },
        {
          "id": "8a2ab5d0-cb90-47e2-8df9-b83c4c7b4a92",
          "type": "match",
          "prompt": "Légende le bloc-diagramme (le même modèle que la coupe de la leçon) : relie chaque numéro à son nom.",
          "figure": {
            "w": 17.6,
            "h": 10.6,
            "points": {
              "P0": [
                0.3,
                2.6,
                "hidden"
              ],
              "P1": [
                14.6,
                2.6,
                "hidden"
              ],
              "P2": [
                17.2,
                0.6,
                "hidden"
              ],
              "P3": [
                2.9,
                0.6,
                "hidden"
              ],
              "P4": [
                17.2,
                1.8,
                "hidden"
              ],
              "P5": [
                14.6,
                3.8,
                "hidden"
              ],
              "P6": [
                17.2,
                8.4,
                "hidden"
              ],
              "P7": [
                14.6,
                10.4,
                "hidden"
              ],
              "P8": [
                0.3,
                3.8,
                "hidden"
              ],
              "P9": [
                0.3,
                10.4,
                "hidden"
              ],
              "P10": [
                7.45,
                2.6,
                "hidden"
              ],
              "P11": [
                7.45,
                3.8,
                "hidden"
              ],
              "P12": [
                10.05,
                0.6,
                "hidden"
              ],
              "P13": [
                6.75,
                9.6,
                "hidden"
              ],
              "P14": [
                6.75,
                4.5,
                "hidden"
              ],
              "P15": [
                6.45,
                4.2,
                "hidden"
              ],
              "P16": [
                1.3,
                4.2,
                "hidden"
              ],
              "P17": [
                0.95,
                4.5,
                "hidden"
              ],
              "P18": [
                0.95,
                9.6,
                "hidden"
              ],
              "P19": [
                1.25,
                9.9,
                "hidden"
              ],
              "P20": [
                6.45,
                9.9,
                "hidden"
              ],
              "P21": [
                8.15,
                9.6,
                "hidden"
              ],
              "P22": [
                8.15,
                4.5,
                "hidden"
              ],
              "P23": [
                8.45,
                4.2,
                "hidden"
              ],
              "P24": [
                13.6,
                4.2,
                "hidden"
              ],
              "P25": [
                13.95,
                4.5,
                "hidden"
              ],
              "P26": [
                13.95,
                9.6,
                "hidden"
              ],
              "P27": [
                13.65,
                9.9,
                "hidden"
              ],
              "P28": [
                8.45,
                9.9,
                "hidden"
              ],
              "P29": [
                7.61,
                1.9,
                "hidden"
              ],
              "P30": [
                4.81,
                1.9,
                "hidden"
              ],
              "P31": [
                9.11,
                1.9,
                "hidden"
              ],
              "P32": [
                11.91,
                1.9,
                "hidden"
              ],
              "P33": [
                3.6,
                3.4,
                "hidden"
              ],
              "P34": [
                15.9,
                5.6,
                "hidden"
              ],
              "P35": [
                11,
                7.3,
                "hidden"
              ],
              "P36": [
                10.26,
                1.05,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P1",
                  "P2",
                  "P4",
                  "P5"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P5",
                  "P4",
                  "P6",
                  "P7"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P5",
                  "P8"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P8",
                  "P5",
                  "P7",
                  "P9"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P0"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P12"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P13",
                  "P14"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P15",
                  "P16"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P17",
                  "P18"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P19",
                  "P20"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P23",
                  "P24"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P25",
                  "P26"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P27",
                  "P28"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P29",
                  "P30"
                ]
              },
              {
                "arrow": [
                  "P31",
                  "P32"
                ]
              },
              {
                "note": [
                  "P33"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P35"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P36"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "blue",
                "label": "océan"
              },
              {
                "arrow": "hl",
                "label": "roches chaudes, moins denses"
              },
              {
                "arrow": "dashed",
                "label": "roches refroidies, plus denses"
              },
              {
                "arrow": "plain",
                "label": "déplacement des plaques"
              }
            ],
            "alt": "Bloc-diagramme à légender. Le dessus est le fond de l'océan ; 4 : un trait au milieu du dessus, de part et d'autre duquel deux flèches s'écartent. Face avant : 1 la couche du haut, rigide ; 2 la couche du dessous, aussi visible sur la face de droite ; 3 une boucle de flèches dans cette couche (montée au milieu, descente sur le bord).",
            "caption": "Bloc-diagramme à légender",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "lithosphère"
            },
            {
              "left": "2",
              "right": "asthénosphère"
            },
            {
              "left": "3",
              "right": "cellule de convection"
            },
            {
              "left": "4",
              "right": "dorsale"
            }
          ],
          "explanation": "✅ Même modèle qu'en coupe : une cellule de convection (3) tourne dans l'asthénosphère (2), sous la lithosphère (1) ; là où les plaques s'écartent se trouve une dorsale (4)."
        },
        {
          "id": "846c0732-b816-4f7c-9ef1-20cece811786",
          "type": "mcq",
          "prompt": "Quelle est la température au centre de la Terre ?",
          "options": [
            "environ 500 °C",
            "environ 50 000 °C",
            "environ 50 °C",
            "environ 5 000 °C"
          ],
          "answer": 3,
          "explanation": "✅ Environ **5 000 °C** au centre : la Terre est très chaude à l'intérieur et se refroidit lentement."
        },
        {
          "id": "01cf4a05-c03b-46fb-9bfb-733a7025f1e8",
          "type": "mcq",
          "prompt": "Pourquoi les roches chaudes de l'asthénosphère remontent-elles ?",
          "options": [
            "Les plaques les aspirent",
            "Elles sont moins denses, donc plus légères",
            "Elles sont plus denses",
            "Elles sont devenues liquides"
          ],
          "answer": 1,
          "explanation": "✅ Chauffées, les roches sont **moins denses** : elles remontent, tout en restant **solides**."
        },
        {
          "id": "b04a1394-2013-4e73-b542-5f2371f2a7e7",
          "type": "mcq",
          "prompt": "Quel est le moteur du déplacement des plaques ?",
          "options": [
            "Les séismes",
            "La rotation de la Terre",
            "L'attraction de la Lune",
            "La chaleur interne de la Terre"
          ],
          "answer": 3,
          "explanation": "✅ La **chaleur interne** fait tourner les cellules de convection, qui entraînent les plaques."
        }
      ]
    },
    {
      "id": 7,
      "title": "Analyser des documents",
      "subtitle": "Observer, déduire, légender",
      "icon": "🔎",
      "color": "#DB2777",
      "lesson": {
        "title": "La méthode du contrôle",
        "points": [
          "Pour répondre avec des documents :\n1. Je lis la question.\n2. **Je vois que…** : pour chaque document, j'écris ce que j'observe (chiffres, mots).\n3. **J'en déduis que…** : je relie les observations pour répondre.",
          "Un schéma :\n- je lis la **légende** et le titre ;\n- les **flèches** montrent les mouvements ;\n- je repère les couches (lithosphère, asthénosphère) ;\n- un **bloc-diagramme** est un schéma en 3D : sa face avant est une coupe, le dessus montre la surface.",
          "Pour reconnaître la limite de plaques :\n- **dorsale** : éruptions sous-marines, basalte jeune, divergence ;\n- **fosse** : séismes sur un plan incliné, volcans, convergence ;\n- **chaîne de collision** : roches plissées, failles, séismes sans volcans."
        ],
        "examples": [
          "Je vois que les séismes sont de plus en plus profonds sous le Japon. J'en déduis qu'une plaque plonge sous l'autre."
        ]
      },
      "exercises": [
        {
          "id": "4d496137-c247-4775-a39e-eb5906c80463",
          "type": "mcq",
          "prompt": "Je vois que les séismes sont de plus en plus profonds sous le Japon. J'en déduis que…",
          "options": [
            "le Japon est sur une dorsale.",
            "une plaque plonge sous l'autre.",
            "les plaques s'écartent."
          ],
          "answer": 1,
          "explanation": "✅ Les foyers suivent la plaque qui plonge : c'est une **subduction**.",
          "figure": {
            "w": 18,
            "h": 10,
            "points": {
              "P0": [
                8.5,
                1.6,
                "hidden"
              ],
              "P1": [
                18,
                1.6,
                "hidden"
              ],
              "P2": [
                18,
                2.6,
                "hidden"
              ],
              "P3": [
                11,
                2.6,
                "hidden"
              ],
              "P4": [
                10,
                3.4,
                "hidden"
              ],
              "P5": [
                0,
                1.6,
                "hidden"
              ],
              "P6": [
                4.6,
                1.6,
                "hidden"
              ],
              "P7": [
                5.3,
                0.6,
                "hidden"
              ],
              "P8": [
                6,
                1.6,
                "hidden"
              ],
              "P9": [
                7.85,
                5,
                "hidden"
              ],
              "P10": [
                0,
                5,
                "hidden"
              ],
              "P11": [
                18,
                4.6,
                "hidden"
              ],
              "P12": [
                11,
                4.6,
                "hidden"
              ],
              "P13": [
                4.4,
                9.5,
                "hidden"
              ],
              "P14": [
                3,
                8.6,
                "hidden"
              ],
              "P15": [
                18,
                10,
                "hidden"
              ],
              "P16": [
                0,
                10,
                "hidden"
              ],
              "P17": [
                4.6,
                3.3,
                "hidden"
              ],
              "P18": [
                6,
                3.3,
                "hidden"
              ],
              "P19": [
                5.8,
                4,
                "hidden"
              ],
              "P20": [
                4.8,
                4,
                "hidden"
              ],
              "P21": [
                5.5,
                6.4,
                "hidden"
              ],
              "P22": [
                5.3,
                0.9,
                "hidden"
              ],
              "P23": [
                17,
                1,
                "hidden"
              ],
              "P24": [
                13.5,
                1,
                "hidden"
              ],
              "P25": [
                5.32,
                7.85,
                "hidden"
              ],
              "P26": [
                3.92,
                8.89,
                "hidden"
              ],
              "P27": [
                9.2,
                4.53,
                "hidden"
              ],
              "P28": [
                8.01,
                5.414,
                "hidden"
              ],
              "P29": [
                6.82,
                6.298,
                "hidden"
              ],
              "P30": [
                5.63,
                7.182,
                "hidden"
              ],
              "P31": [
                10.6,
                2.35,
                "hidden"
              ],
              "P32": [
                14,
                2.05,
                "hidden"
              ],
              "P33": [
                5.3,
                0.1,
                "hidden"
              ],
              "P34": [
                2.4,
                2.8,
                "hidden"
              ],
              "P35": [
                2.4,
                3.6,
                "hidden"
              ],
              "P36": [
                7.2,
                3.9,
                "hidden"
              ],
              "P37": [
                14.5,
                3.3,
                "hidden"
              ],
              "P38": [
                14.5,
                4.1,
                "hidden"
              ],
              "P39": [
                14,
                7.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P0",
                  "P4",
                  "P9",
                  "P10"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P3",
                  "P2",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P10",
                  "P9",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P15",
                  "P16"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P17",
                  "P18",
                  "P19",
                  "P20"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P0"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P23",
                  "P24"
                ],
                "label": "convergence"
              },
              {
                "arrow": [
                  "P25",
                  "P26"
                ],
                "hl": true
              },
              {
                "note": [
                  "P27"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P28"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "Fosse"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "Volcan"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "continentale"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "magma"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "océanique"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "Asthénosphère"
              }
            ],
            "alt": "Coupe d'une zone de subduction : à droite, la lithosphère océanique avance (flèche) et plonge sous la lithosphère continentale au niveau de la fosse ; les foyers des séismes (✱) suivent la plaque qui plonge, de plus en plus profonds sous le continent ; un volcan se trouve sur le continent.",
            "caption": "Coupe d'une zone de subduction",
            "legend": [
              {
                "symbol": "✱",
                "label": "foyer de séisme"
              },
              {
                "arrow": "plain",
                "label": "déplacement de la plaque océanique"
              },
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "b0d09253-1e0a-47cd-9604-189b7576ca7e",
          "type": "mcq",
          "prompt": "Que montrent les flèches horizontales du bloc-diagramme ?",
          "options": [
            "le trajet des ondes sismiques",
            "les plaques qui se rapprochent (convergence)",
            "les plaques qui s'écartent (divergence)"
          ],
          "answer": 2,
          "explanation": "✅ Les flèches partent de la dorsale vers l'extérieur : **divergence**.",
          "figure": {
            "w": 21,
            "h": 12.3,
            "points": {
              "P0": [
                0,
                3.6,
                "hidden"
              ],
              "P1": [
                2.4,
                3.6,
                "hidden"
              ],
              "P2": [
                2.6,
                4.3,
                "hidden"
              ],
              "P3": [
                3.3,
                4.3,
                "hidden"
              ],
              "P4": [
                3.8,
                2.7,
                "hidden"
              ],
              "P5": [
                3.1,
                2.7,
                "hidden"
              ],
              "P6": [
                2.9,
                2,
                "hidden"
              ],
              "P7": [
                0.5,
                2,
                "hidden"
              ],
              "P8": [
                16.7,
                4.3,
                "hidden"
              ],
              "P9": [
                17.4,
                4.3,
                "hidden"
              ],
              "P10": [
                17.6,
                3.6,
                "hidden"
              ],
              "P11": [
                20,
                3.6,
                "hidden"
              ],
              "P12": [
                20.5,
                2,
                "hidden"
              ],
              "P13": [
                18.1,
                2,
                "hidden"
              ],
              "P14": [
                17.9,
                2.7,
                "hidden"
              ],
              "P15": [
                17.2,
                2.7,
                "hidden"
              ],
              "P16": [
                20.5,
                7.2,
                "hidden"
              ],
              "P17": [
                20,
                8.8,
                "hidden"
              ],
              "P18": [
                20.5,
                10.4,
                "hidden"
              ],
              "P19": [
                20,
                12,
                "hidden"
              ],
              "P20": [
                16.5,
                5,
                "hidden"
              ],
              "P21": [
                10,
                4.6,
                "hidden"
              ],
              "P22": [
                3.5,
                5,
                "hidden"
              ],
              "P23": [
                14,
                8.4,
                "hidden"
              ],
              "P24": [
                11.4,
                7.3,
                "hidden"
              ],
              "P25": [
                10,
                5.2,
                "hidden"
              ],
              "P26": [
                8.6,
                7.3,
                "hidden"
              ],
              "P27": [
                6,
                8.4,
                "hidden"
              ],
              "P28": [
                0,
                8.8,
                "hidden"
              ],
              "P29": [
                0,
                12,
                "hidden"
              ],
              "P30": [
                9.2,
                10.6,
                "hidden"
              ],
              "P31": [
                9.5,
                10.05,
                "hidden"
              ],
              "P32": [
                9.82,
                9.9,
                "hidden"
              ],
              "P33": [
                10.18,
                9.9,
                "hidden"
              ],
              "P34": [
                10.5,
                10.05,
                "hidden"
              ],
              "P35": [
                10.8,
                10.6,
                "hidden"
              ],
              "P36": [
                10.55,
                11.15,
                "hidden"
              ],
              "P37": [
                10,
                11.35,
                "hidden"
              ],
              "P38": [
                9.45,
                11.15,
                "hidden"
              ],
              "P39": [
                10,
                4.3,
                "hidden"
              ],
              "P40": [
                10.5,
                2.7,
                "hidden"
              ],
              "P41": [
                10,
                9.7,
                "hidden"
              ],
              "P42": [
                10,
                5,
                "hidden"
              ],
              "P43": [
                8.4,
                6,
                "hidden"
              ],
              "P44": [
                5.4,
                6,
                "hidden"
              ],
              "P45": [
                11.6,
                6,
                "hidden"
              ],
              "P46": [
                14.6,
                6,
                "hidden"
              ],
              "P47": [
                10.25,
                0.9,
                "hidden"
              ],
              "P48": [
                10.25,
                3.45,
                "hidden"
              ],
              "P49": [
                13.6,
                1.75,
                "hidden"
              ],
              "P50": [
                10.12,
                4.5,
                "hidden"
              ],
              "P51": [
                10.25,
                0.5,
                "hidden"
              ],
              "P52": [
                13.9,
                1.3,
                "hidden"
              ],
              "P53": [
                2.4,
                6.6,
                "hidden"
              ],
              "P54": [
                5,
                10.6,
                "hidden"
              ],
              "P55": [
                11.6,
                10.8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P15",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P11",
                  "P12",
                  "P16",
                  "P17"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P17",
                  "P16",
                  "P18",
                  "P19"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P20",
                  "P21",
                  "P22"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P22",
                  "P21",
                  "P20",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P17",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P17",
                  "P19",
                  "P29"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P30",
                  "P31",
                  "P32",
                  "P21",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P22"
                ]
              },
              {
                "segment": [
                  "P22",
                  "P21"
                ]
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P20",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P14",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P29"
                ]
              },
              {
                "segment": [
                  "P29",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P28",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P25",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P17",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P39",
                  "P40"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P41",
                  "P42"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P43",
                  "P44"
                ]
              },
              {
                "arrow": [
                  "P45",
                  "P46"
                ]
              },
              {
                "arrow": [
                  "P47",
                  "P48"
                ]
              },
              {
                "arrow": [
                  "P49",
                  "P50"
                ]
              },
              {
                "note": [
                  "P51"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P52"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P53"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P54"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P55"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "alt": "Bloc-diagramme d'une dorsale, entre deux continents : de face, la lithosphère (plus fine sous la dorsale) sur l'asthénosphère ; au milieu, le magma monte d'une poche dans l'asthénosphère jusqu'à l'axe de la dorsale, où il forme du basalte ; de chaque côté, la lithosphère s'écarte.",
            "caption": "Légende le bloc-diagramme de la dorsale",
            "sketch": true
          }
        },
        {
          "id": "f27c1b48-0c9f-4e02-a6b3-7f1264863785",
          "type": "match",
          "prompt": "Légende le bloc-diagramme : relie chaque numéro à son nom.",
          "pairs": [
            {
              "left": "1",
              "right": "axe de la dorsale"
            },
            {
              "left": "2",
              "right": "formation de basalte"
            },
            {
              "left": "3",
              "right": "lithosphère"
            },
            {
              "left": "4",
              "right": "asthénosphère"
            },
            {
              "left": "5",
              "right": "magma"
            }
          ],
          "explanation": "✅ Le magma (5) monte de l'asthénosphère (4) jusqu'à l'axe de la dorsale (1), où il forme du basalte (2) ; la lithosphère (3) s'écarte.",
          "figure": {
            "w": 21,
            "h": 12.3,
            "points": {
              "P0": [
                0,
                3.6,
                "hidden"
              ],
              "P1": [
                2.4,
                3.6,
                "hidden"
              ],
              "P2": [
                2.6,
                4.3,
                "hidden"
              ],
              "P3": [
                3.3,
                4.3,
                "hidden"
              ],
              "P4": [
                3.8,
                2.7,
                "hidden"
              ],
              "P5": [
                3.1,
                2.7,
                "hidden"
              ],
              "P6": [
                2.9,
                2,
                "hidden"
              ],
              "P7": [
                0.5,
                2,
                "hidden"
              ],
              "P8": [
                16.7,
                4.3,
                "hidden"
              ],
              "P9": [
                17.4,
                4.3,
                "hidden"
              ],
              "P10": [
                17.6,
                3.6,
                "hidden"
              ],
              "P11": [
                20,
                3.6,
                "hidden"
              ],
              "P12": [
                20.5,
                2,
                "hidden"
              ],
              "P13": [
                18.1,
                2,
                "hidden"
              ],
              "P14": [
                17.9,
                2.7,
                "hidden"
              ],
              "P15": [
                17.2,
                2.7,
                "hidden"
              ],
              "P16": [
                20.5,
                7.2,
                "hidden"
              ],
              "P17": [
                20,
                8.8,
                "hidden"
              ],
              "P18": [
                20.5,
                10.4,
                "hidden"
              ],
              "P19": [
                20,
                12,
                "hidden"
              ],
              "P20": [
                16.5,
                5,
                "hidden"
              ],
              "P21": [
                10,
                4.6,
                "hidden"
              ],
              "P22": [
                3.5,
                5,
                "hidden"
              ],
              "P23": [
                14,
                8.4,
                "hidden"
              ],
              "P24": [
                11.4,
                7.3,
                "hidden"
              ],
              "P25": [
                10,
                5.2,
                "hidden"
              ],
              "P26": [
                8.6,
                7.3,
                "hidden"
              ],
              "P27": [
                6,
                8.4,
                "hidden"
              ],
              "P28": [
                0,
                8.8,
                "hidden"
              ],
              "P29": [
                0,
                12,
                "hidden"
              ],
              "P30": [
                9.2,
                10.6,
                "hidden"
              ],
              "P31": [
                9.5,
                10.05,
                "hidden"
              ],
              "P32": [
                9.82,
                9.9,
                "hidden"
              ],
              "P33": [
                10.18,
                9.9,
                "hidden"
              ],
              "P34": [
                10.5,
                10.05,
                "hidden"
              ],
              "P35": [
                10.8,
                10.6,
                "hidden"
              ],
              "P36": [
                10.55,
                11.15,
                "hidden"
              ],
              "P37": [
                10,
                11.35,
                "hidden"
              ],
              "P38": [
                9.45,
                11.15,
                "hidden"
              ],
              "P39": [
                10,
                4.3,
                "hidden"
              ],
              "P40": [
                10.5,
                2.7,
                "hidden"
              ],
              "P41": [
                10,
                9.7,
                "hidden"
              ],
              "P42": [
                10,
                5,
                "hidden"
              ],
              "P43": [
                8.4,
                6,
                "hidden"
              ],
              "P44": [
                5.4,
                6,
                "hidden"
              ],
              "P45": [
                11.6,
                6,
                "hidden"
              ],
              "P46": [
                14.6,
                6,
                "hidden"
              ],
              "P47": [
                10.25,
                0.9,
                "hidden"
              ],
              "P48": [
                10.25,
                3.45,
                "hidden"
              ],
              "P49": [
                13.6,
                1.75,
                "hidden"
              ],
              "P50": [
                10.12,
                4.5,
                "hidden"
              ],
              "P51": [
                10.25,
                0.5,
                "hidden"
              ],
              "P52": [
                13.9,
                1.3,
                "hidden"
              ],
              "P53": [
                2.4,
                6.6,
                "hidden"
              ],
              "P54": [
                5,
                10.6,
                "hidden"
              ],
              "P55": [
                11.6,
                10.8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P15",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P11",
                  "P12",
                  "P16",
                  "P17"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P17",
                  "P16",
                  "P18",
                  "P19"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P20",
                  "P21",
                  "P22"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P22",
                  "P21",
                  "P20",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P17",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P17",
                  "P19",
                  "P29"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P30",
                  "P31",
                  "P32",
                  "P21",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P22"
                ]
              },
              {
                "segment": [
                  "P22",
                  "P21"
                ]
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P20",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P14",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P29"
                ]
              },
              {
                "segment": [
                  "P29",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P28",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P25",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P17",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P39",
                  "P40"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P41",
                  "P42"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P43",
                  "P44"
                ]
              },
              {
                "arrow": [
                  "P45",
                  "P46"
                ]
              },
              {
                "arrow": [
                  "P47",
                  "P48"
                ]
              },
              {
                "arrow": [
                  "P49",
                  "P50"
                ]
              },
              {
                "note": [
                  "P51"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P52"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P53"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P54"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P55"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "alt": "Bloc-diagramme d'une dorsale, entre deux continents : de face, la lithosphère (plus fine sous la dorsale) sur l'asthénosphère ; au milieu, le magma monte d'une poche dans l'asthénosphère jusqu'à l'axe de la dorsale, où il forme du basalte ; de chaque côté, la lithosphère s'écarte.",
            "caption": "Légende le bloc-diagramme de la dorsale",
            "sketch": true
          }
        },
        {
          "id": "a15b5eb0-6242-4e61-9878-bd38b54d973f",
          "type": "mcq",
          "prompt": "Sur ce bloc-diagramme, la face avant est…",
          "options": [
            "une carte des plaques",
            "la surface de l'océan vue de dessus",
            "une coupe, comme un schéma en 2D"
          ],
          "answer": 2,
          "explanation": "✅ La face avant est une **coupe** ; le dessus du bloc montre la surface (l'océan, les continents).",
          "figure": {
            "w": 21,
            "h": 12.3,
            "points": {
              "P0": [
                0,
                3.6,
                "hidden"
              ],
              "P1": [
                2.4,
                3.6,
                "hidden"
              ],
              "P2": [
                2.6,
                4.3,
                "hidden"
              ],
              "P3": [
                3.3,
                4.3,
                "hidden"
              ],
              "P4": [
                3.8,
                2.7,
                "hidden"
              ],
              "P5": [
                3.1,
                2.7,
                "hidden"
              ],
              "P6": [
                2.9,
                2,
                "hidden"
              ],
              "P7": [
                0.5,
                2,
                "hidden"
              ],
              "P8": [
                16.7,
                4.3,
                "hidden"
              ],
              "P9": [
                17.4,
                4.3,
                "hidden"
              ],
              "P10": [
                17.6,
                3.6,
                "hidden"
              ],
              "P11": [
                20,
                3.6,
                "hidden"
              ],
              "P12": [
                20.5,
                2,
                "hidden"
              ],
              "P13": [
                18.1,
                2,
                "hidden"
              ],
              "P14": [
                17.9,
                2.7,
                "hidden"
              ],
              "P15": [
                17.2,
                2.7,
                "hidden"
              ],
              "P16": [
                20.5,
                7.2,
                "hidden"
              ],
              "P17": [
                20,
                8.8,
                "hidden"
              ],
              "P18": [
                20.5,
                10.4,
                "hidden"
              ],
              "P19": [
                20,
                12,
                "hidden"
              ],
              "P20": [
                16.5,
                5,
                "hidden"
              ],
              "P21": [
                10,
                4.6,
                "hidden"
              ],
              "P22": [
                3.5,
                5,
                "hidden"
              ],
              "P23": [
                14,
                8.4,
                "hidden"
              ],
              "P24": [
                11.4,
                7.3,
                "hidden"
              ],
              "P25": [
                10,
                5.2,
                "hidden"
              ],
              "P26": [
                8.6,
                7.3,
                "hidden"
              ],
              "P27": [
                6,
                8.4,
                "hidden"
              ],
              "P28": [
                0,
                8.8,
                "hidden"
              ],
              "P29": [
                0,
                12,
                "hidden"
              ],
              "P30": [
                9.2,
                10.6,
                "hidden"
              ],
              "P31": [
                9.5,
                10.05,
                "hidden"
              ],
              "P32": [
                9.82,
                9.9,
                "hidden"
              ],
              "P33": [
                10.18,
                9.9,
                "hidden"
              ],
              "P34": [
                10.5,
                10.05,
                "hidden"
              ],
              "P35": [
                10.8,
                10.6,
                "hidden"
              ],
              "P36": [
                10.55,
                11.15,
                "hidden"
              ],
              "P37": [
                10,
                11.35,
                "hidden"
              ],
              "P38": [
                9.45,
                11.15,
                "hidden"
              ],
              "P39": [
                10,
                4.3,
                "hidden"
              ],
              "P40": [
                10.5,
                2.7,
                "hidden"
              ],
              "P41": [
                10,
                9.7,
                "hidden"
              ],
              "P42": [
                10,
                5,
                "hidden"
              ],
              "P43": [
                8.4,
                6,
                "hidden"
              ],
              "P44": [
                5.4,
                6,
                "hidden"
              ],
              "P45": [
                11.6,
                6,
                "hidden"
              ],
              "P46": [
                14.6,
                6,
                "hidden"
              ],
              "P47": [
                10.25,
                0.9,
                "hidden"
              ],
              "P48": [
                10.25,
                3.45,
                "hidden"
              ],
              "P49": [
                13.6,
                1.75,
                "hidden"
              ],
              "P50": [
                10.12,
                4.5,
                "hidden"
              ],
              "P51": [
                10.25,
                0.5,
                "hidden"
              ],
              "P52": [
                17.2,
                1.3,
                "hidden"
              ],
              "P53": [
                6.5,
                3.4,
                "hidden"
              ],
              "P54": [
                2.4,
                6.6,
                "hidden"
              ],
              "P55": [
                5,
                10.6,
                "hidden"
              ],
              "P56": [
                11.9,
                10.8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P15",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P11",
                  "P12",
                  "P16",
                  "P17"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P17",
                  "P16",
                  "P18",
                  "P19"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P20",
                  "P21",
                  "P22"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P22",
                  "P21",
                  "P20",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P17",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P17",
                  "P19",
                  "P29"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P30",
                  "P31",
                  "P32",
                  "P21",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P22"
                ]
              },
              {
                "segment": [
                  "P22",
                  "P21"
                ]
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P20",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P14",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P29"
                ]
              },
              {
                "segment": [
                  "P29",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P28",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P25",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P17",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P39",
                  "P40"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P41",
                  "P42"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P43",
                  "P44"
                ]
              },
              {
                "arrow": [
                  "P45",
                  "P46"
                ]
              },
              {
                "arrow": [
                  "P47",
                  "P48"
                ]
              },
              {
                "arrow": [
                  "P49",
                  "P50"
                ]
              },
              {
                "note": [
                  "P51"
                ],
                "label": "Axe de la dorsale"
              },
              {
                "note": [
                  "P52"
                ],
                "label": "Formation de basalte"
              },
              {
                "note": [
                  "P53"
                ],
                "label": "Océan"
              },
              {
                "note": [
                  "P54"
                ],
                "label": "Lithosphère"
              },
              {
                "note": [
                  "P55"
                ],
                "label": "Asthénosphère"
              },
              {
                "note": [
                  "P56"
                ],
                "label": "Magma"
              }
            ],
            "alt": "Bloc-diagramme d'une dorsale, entre deux continents : de face, la lithosphère (plus fine sous la dorsale) sur l'asthénosphère ; au milieu, le magma monte d'une poche dans l'asthénosphère jusqu'à l'axe de la dorsale, où il forme du basalte ; de chaque côté, la lithosphère s'écarte.",
            "caption": "Bloc-diagramme d'une dorsale océanique",
            "legend": [
              {
                "arrow": "plain",
                "label": "mouvement de divergence"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "line": "hl",
                "label": "base de la lithosphère"
              },
              {
                "line": "dashed",
                "label": "axe de la dorsale (sous l'eau)"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "25cb2d84-874d-431a-a58b-c76f5a79fa05",
          "type": "mcq",
          "prompt": "Que montre la flèche en haut à droite de la coupe ?",
          "options": [
            "un volcan qui se forme",
            "la plaque océanique qui avance vers la fosse",
            "la plaque océanique qui s'éloigne de la fosse"
          ],
          "answer": 1,
          "explanation": "✅ La plaque océanique avance vers la fosse et plonge : **convergence**.",
          "figure": {
            "w": 18,
            "h": 10,
            "points": {
              "P0": [
                8.5,
                1.6,
                "hidden"
              ],
              "P1": [
                18,
                1.6,
                "hidden"
              ],
              "P2": [
                18,
                2.6,
                "hidden"
              ],
              "P3": [
                11,
                2.6,
                "hidden"
              ],
              "P4": [
                10,
                3.4,
                "hidden"
              ],
              "P5": [
                0,
                1.6,
                "hidden"
              ],
              "P6": [
                4.6,
                1.6,
                "hidden"
              ],
              "P7": [
                5.3,
                0.6,
                "hidden"
              ],
              "P8": [
                6,
                1.6,
                "hidden"
              ],
              "P9": [
                7.85,
                5,
                "hidden"
              ],
              "P10": [
                0,
                5,
                "hidden"
              ],
              "P11": [
                18,
                4.6,
                "hidden"
              ],
              "P12": [
                11,
                4.6,
                "hidden"
              ],
              "P13": [
                4.4,
                9.5,
                "hidden"
              ],
              "P14": [
                3,
                8.6,
                "hidden"
              ],
              "P15": [
                18,
                10,
                "hidden"
              ],
              "P16": [
                0,
                10,
                "hidden"
              ],
              "P17": [
                4.6,
                3.3,
                "hidden"
              ],
              "P18": [
                6,
                3.3,
                "hidden"
              ],
              "P19": [
                5.8,
                4,
                "hidden"
              ],
              "P20": [
                4.8,
                4,
                "hidden"
              ],
              "P21": [
                5.5,
                6.4,
                "hidden"
              ],
              "P22": [
                5.3,
                0.9,
                "hidden"
              ],
              "P23": [
                17,
                1,
                "hidden"
              ],
              "P24": [
                13.5,
                1,
                "hidden"
              ],
              "P25": [
                5.32,
                7.85,
                "hidden"
              ],
              "P26": [
                3.92,
                8.89,
                "hidden"
              ],
              "P27": [
                9.2,
                4.53,
                "hidden"
              ],
              "P28": [
                8.01,
                5.414,
                "hidden"
              ],
              "P29": [
                6.82,
                6.298,
                "hidden"
              ],
              "P30": [
                5.63,
                7.182,
                "hidden"
              ],
              "P31": [
                10.3,
                2.4,
                "hidden"
              ],
              "P32": [
                14.5,
                3.7,
                "hidden"
              ],
              "P33": [
                14,
                7.5,
                "hidden"
              ],
              "P34": [
                5.3,
                0.1,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P0",
                  "P4",
                  "P9",
                  "P10"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P3",
                  "P2",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P10",
                  "P9",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P15",
                  "P16"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P17",
                  "P18",
                  "P19",
                  "P20"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P0"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P23",
                  "P24"
                ]
              },
              {
                "arrow": [
                  "P25",
                  "P26"
                ],
                "hl": true
              },
              {
                "note": [
                  "P27"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P28"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Coupe d'une zone de subduction : à droite, la lithosphère océanique avance (flèche) et plonge sous la lithosphère continentale au niveau de la fosse ; les foyers des séismes (✱) suivent la plaque qui plonge, de plus en plus profonds sous le continent ; un volcan se trouve sur le continent.",
            "caption": "Légende la coupe de la subduction",
            "legend": [
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "8b63e126-e57f-4aec-aef3-9138c61c09ab",
          "type": "mcq",
          "prompt": "Je vois que la vitesse des ondes diminue après 150 km sous le continent. J'en déduis que…",
          "options": [
            "la lithosphère continentale fait 50 km.",
            "l'asthénosphère est liquide.",
            "la lithosphère continentale est épaisse d'environ 150 km."
          ],
          "answer": 2,
          "explanation": "✅ La base de la plaque est là où les ondes ralentissent.",
          "figure": {
            "w": 12,
            "h": 10,
            "points": {
              "P0": [
                2,
                1,
                "hidden"
              ],
              "P1": [
                11,
                1,
                "hidden"
              ],
              "P2": [
                1.4,
                1,
                "hidden"
              ],
              "P3": [
                1.4,
                8.5,
                "hidden"
              ],
              "P4": [
                6.5,
                0.1,
                "hidden"
              ],
              "P5": [
                4,
                9.6,
                "hidden"
              ],
              "P6": [
                9.65,
                1,
                "hidden"
              ],
              "P7": [
                9.65,
                6,
                "hidden"
              ],
              "P8": [
                6.95,
                8.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "P0",
                  "P1"
                ],
                "from": 3,
                "to": 5,
                "step": 0.5
              },
              {
                "segment": [
                  "P2",
                  "P0"
                ]
              },
              {
                "axis": [
                  "P2",
                  "P3"
                ],
                "from": 50,
                "to": 200,
                "step": 50
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Vitesse (km/s)"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "Profondeur (km)"
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ],
                "hl": true
              }
            ],
            "alt": "Graphique sous un continent : la vitesse reste à 4,7 km/s de 50 à 150 km de profondeur, puis diminue jusqu'à 4,1 km/s à 200 km.",
            "caption": "Vitesse des ondes sismiques : sous un continent"
          }
        },
        {
          "id": "018d6579-5677-4f52-b654-4aa3c3a35a9e",
          "type": "sort",
          "prompt": "Range chaque observation avec sa limite de plaques.",
          "categories": [
            {
              "id": "dorsale",
              "label": "🌊 Dorsale"
            },
            {
              "id": "fosse",
              "label": "🌀 Fosse"
            },
            {
              "id": "collision",
              "label": "🏔️ Collision"
            }
          ],
          "items": [
            {
              "text": "Basaltes en coussins",
              "cat": "dorsale"
            },
            {
              "text": "Éruptions sous-marines",
              "cat": "dorsale"
            },
            {
              "text": "Séismes de plus en plus profonds",
              "cat": "fosse"
            },
            {
              "text": "Volcans sur le continent",
              "cat": "fosse"
            },
            {
              "text": "Roches plissées",
              "cat": "collision"
            },
            {
              "text": "Séismes sans volcans",
              "cat": "collision"
            }
          ],
          "explanation": "✅ Chaque limite laisse des indices différents."
        },
        {
          "id": "ce3af191-ef87-4bd6-b2d2-2f56af4e1d7b",
          "type": "mcq",
          "prompt": "Quelle phrase commence une déduction ?",
          "options": [
            "Je vois que…",
            "J'en déduis que…",
            "Le document montre…"
          ],
          "answer": 1,
          "explanation": "✅ « Je vois que » et « le document montre » décrivent ; « j'en déduis que » explique."
        },
        {
          "id": "b0a136e7-847a-46e3-b017-2a88ab30f034",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La base de la plaque se trouve à la profondeur où les ondes sismiques ___.",
          "answers": [
            "ralentissent",
            "sont ralenties",
            "diminuent"
          ],
          "explanation": "✅ Les ondes **ralentissent** en entrant dans l'asthénosphère, moins rigide.",
          "docId": "ondes"
        },
        {
          "id": "9eb05a6d-bdd3-437e-9300-b5e7ce4f44a2",
          "type": "mcq",
          "prompt": "Dans un liquide, ces ondes sismiques ne passent pas. Sous les plaques, elles passent. L'asthénosphère est donc…",
          "options": [
            "solide",
            "gazeuse",
            "liquide"
          ],
          "answer": 0,
          "explanation": "✅ Les ondes la traversent (ralenties) : l'asthénosphère est **solide**, moins rigide.",
          "docId": "ondes"
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le contrôle",
      "subtitle": "Des plaques en mouvement",
      "icon": "🏆",
      "color": "#DC2626",
      "draw": 12,
      "lesson": {
        "title": "Le contrôle final",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Réponds par un mot ou quelques mots."
        ]
      },
      "exercises": [
        {
          "id": "28b5d93f-9d47-4bfa-8c8c-8144ca5aa287",
          "type": "question",
          "prompt": "Comment s'appelle la couche externe du globe, solide et très rigide ?",
          "answers": [
            "lithosphère",
            "la lithosphère"
          ],
          "explanation": "✅ La **lithosphère** (monde 1)."
        },
        {
          "id": "d0cb2b63-d614-457e-b270-3f69b6835fdd",
          "type": "question",
          "prompt": "Comment s'appelle la couche solide mais moins rigide située sous les plaques ?",
          "answers": [
            "asthénosphère",
            "l'asthénosphère"
          ],
          "explanation": "✅ L'**asthénosphère** (monde 1)."
        },
        {
          "id": "2731b226-1ae8-4fcd-aabd-82cf7bdff0e5",
          "type": "question",
          "prompt": "Les plaques sont des morceaux de quelle couche ?",
          "answers": [
            "lithosphère",
            "la lithosphère",
            "de lithosphère",
            "de la lithosphère"
          ],
          "explanation": "✅ De la **lithosphère** (monde 1)."
        },
        {
          "id": "004de40e-e416-4190-a5b7-9dfab9f73fcc",
          "type": "question",
          "prompt": "L'asthénosphère est-elle solide ou liquide ?",
          "answers": [
            "solide",
            "elle est solide"
          ],
          "explanation": "✅ **Solide**, mais moins rigide (monde 1)."
        },
        {
          "id": "32b04de1-81d6-4dd8-9fa1-f6b004aac93c",
          "type": "question",
          "prompt": "Quelle est l'épaisseur de la lithosphère sous un océan, en km ?",
          "answers": [
            "100",
            "100 km",
            "environ 100 km"
          ],
          "explanation": "✅ Environ **100 km** (monde 2)."
        },
        {
          "id": "c546768b-9593-4163-9765-52cb4153e6ad",
          "type": "question",
          "prompt": "Quelle est l'épaisseur de la lithosphère sous un continent, en km ?",
          "answers": [
            "150",
            "150 km",
            "environ 150 km"
          ],
          "explanation": "✅ Environ **150 km** (monde 2)."
        },
        {
          "id": "54af9627-d175-427d-926c-273886decd4b",
          "type": "question",
          "prompt": "Dans un milieu très rigide, les ondes sismiques vont-elles plus vite ou moins vite ?",
          "answers": [
            "plus vite",
            "elles vont plus vite"
          ],
          "explanation": "✅ **Plus vite** (monde 2)."
        },
        {
          "id": "d8efaa9b-6efe-4d53-b8f9-60350d30d013",
          "type": "question",
          "prompt": "Comment s'appelle l'enregistrement des ondes sismiques ?",
          "answers": [
            "sismogramme",
            "un sismogramme",
            "les sismogrammes",
            "sismogrammes"
          ],
          "explanation": "✅ Un **sismogramme** (monde 2)."
        },
        {
          "id": "28fe9a3d-79c1-45a0-82ea-4a3fc1f1c9a2",
          "type": "question",
          "prompt": "D'après le graphique, à quelle profondeur (en km) la vitesse commence-t-elle à diminuer ?",
          "answers": [
            "100",
            "100 km"
          ],
          "explanation": "✅ Vers **100 km** sous l'océan (monde 2).",
          "figure": {
            "w": 12,
            "h": 10,
            "points": {
              "P0": [
                2,
                1,
                "hidden"
              ],
              "P1": [
                11,
                1,
                "hidden"
              ],
              "P2": [
                1.4,
                1,
                "hidden"
              ],
              "P3": [
                1.4,
                8.5,
                "hidden"
              ],
              "P4": [
                6.5,
                0.1,
                "hidden"
              ],
              "P5": [
                4,
                9.6,
                "hidden"
              ],
              "P6": [
                10.1,
                1,
                "hidden"
              ],
              "P7": [
                10.1,
                3.5,
                "hidden"
              ],
              "P8": [
                7.4,
                8.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "P0",
                  "P1"
                ],
                "from": 3,
                "to": 5,
                "step": 0.5
              },
              {
                "segment": [
                  "P2",
                  "P0"
                ]
              },
              {
                "axis": [
                  "P2",
                  "P3"
                ],
                "from": 50,
                "to": 200,
                "step": 50
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Vitesse (km/s)"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "Profondeur (km)"
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ],
                "hl": true
              }
            ],
            "alt": "Graphique sous un océan : la vitesse reste à 4,8 km/s de 50 à 100 km de profondeur, puis diminue jusqu'à 4,2 km/s à 200 km.",
            "caption": "Vitesse des ondes sismiques : sous un océan"
          }
        },
        {
          "id": "e37d8c0c-3514-47de-a21e-d89ae1f71176",
          "type": "question",
          "prompt": "Sur quelle plaque se trouve la France ?",
          "answers": [
            "eurasiatique",
            "la plaque eurasiatique",
            "plaque eurasiatique"
          ],
          "explanation": "✅ Plaque **eurasiatique** (monde 3)."
        },
        {
          "id": "ee2b4d84-040c-4119-a86f-ec93ad554ec8",
          "type": "question",
          "prompt": "Sur quelle plaque se trouve Hawaï ?",
          "answers": [
            "pacifique",
            "la plaque pacifique",
            "plaque pacifique"
          ],
          "explanation": "✅ Plaque **pacifique** (monde 3)."
        },
        {
          "id": "b3cb213f-c521-49fe-bdc6-88bb239fa7f5",
          "type": "question",
          "prompt": "Au niveau d'une dorsale, les plaques s'écartent-elles ou se rapprochent-elles ?",
          "answers": [
            "elles s'écartent",
            "s'écartent",
            "écartent"
          ],
          "explanation": "✅ Elles **s'écartent** (monde 4)."
        },
        {
          "id": "56c660fc-8ef8-4d2b-8b58-01e9e72ebfe4",
          "type": "question",
          "prompt": "Comment s'appelle le mouvement de deux plaques qui s'écartent ?",
          "answers": [
            "divergence",
            "la divergence"
          ],
          "explanation": "✅ La **divergence** (monde 4)."
        },
        {
          "id": "901694d8-0407-4cac-8c01-c68445a738b6",
          "type": "question",
          "prompt": "Quelle roche volcanique forme le fond des océans ?",
          "answers": [
            "basalte",
            "le basalte",
            "du basalte"
          ],
          "explanation": "✅ Le **basalte** (monde 4)."
        },
        {
          "id": "ff8d7a00-0741-4216-a086-f476c48b11b3",
          "type": "question",
          "prompt": "Où se trouvent les roches les plus jeunes du fond de l'Atlantique ?",
          "answers": [
            "dorsale",
            "à la dorsale",
            "au niveau de la dorsale",
            "près de la dorsale",
            "sur la dorsale",
            "la dorsale"
          ],
          "explanation": "✅ Au niveau de la **dorsale** (monde 4)."
        },
        {
          "id": "9b11602f-eb14-4982-afa4-c7038475cd0d",
          "type": "question",
          "prompt": "Plus on s'éloigne de la dorsale, les roches sont-elles plus jeunes ou plus vieilles ?",
          "answers": [
            "plus vieilles",
            "plus anciennes",
            "plus âgées"
          ],
          "explanation": "✅ Plus **vieilles** (monde 4)."
        },
        {
          "id": "d40f662a-0204-4016-9a23-88784bed0ea6",
          "type": "question",
          "prompt": "Comment s'appelle la chaîne de montagnes sous-marine entre l'Amérique du Sud et l'Afrique ?",
          "answers": [
            "dorsale médio-atlantique",
            "la dorsale médio-atlantique",
            "dorsale",
            "la dorsale",
            "dorsale atlantique",
            "la dorsale atlantique"
          ],
          "explanation": "✅ La **dorsale médio-atlantique** (monde 4)."
        },
        {
          "id": "760bd39f-be0b-446c-945c-e8523b708f92",
          "type": "question",
          "prompt": "Comment s'appelle le plongement de la lithosphère océanique sous la lithosphère continentale ?",
          "answers": [
            "subduction",
            "la subduction"
          ],
          "explanation": "✅ La **subduction** (monde 5)."
        },
        {
          "id": "7b57c802-c362-4a35-9048-aec7297df4e3",
          "type": "question",
          "prompt": "Comment s'appelle le mouvement de deux plaques qui se rapprochent ?",
          "answers": [
            "convergence",
            "la convergence"
          ],
          "explanation": "✅ La **convergence** (monde 5)."
        },
        {
          "id": "057aca5c-86cf-4d95-bc2f-6c63685cbcdc",
          "type": "question",
          "prompt": "Dans quel relief sous-marin la lithosphère océanique plonge-t-elle ?",
          "answers": [
            "fosse",
            "une fosse",
            "fosse océanique",
            "une fosse océanique",
            "les fosses océaniques",
            "dans une fosse océanique",
            "dans une fosse"
          ],
          "explanation": "✅ Une **fosse océanique** (monde 5)."
        },
        {
          "id": "9b28cc06-caf0-4eca-80e2-698cbd7ddabd",
          "type": "question",
          "prompt": "Qu'est-ce qui provoque les séismes dans une zone de subduction ?",
          "answers": [
            "frottement",
            "le frottement",
            "frottement entre les plaques",
            "le frottement entre les plaques",
            "les frottements",
            "frottements"
          ],
          "explanation": "✅ Le **frottement** entre les plaques (monde 5)."
        },
        {
          "id": "053aede2-26d2-420d-b625-b7dd0de68185",
          "type": "question",
          "prompt": "À part des séismes, que provoque la subduction ?",
          "answers": [
            "volcanisme",
            "le volcanisme",
            "du volcanisme",
            "des volcans",
            "volcans",
            "des éruptions volcaniques"
          ],
          "explanation": "✅ Du **volcanisme** (monde 5)."
        },
        {
          "id": "55574700-eb2d-4095-8828-fe6795e2eabb",
          "type": "question",
          "prompt": "Sur la coupe, que représentent les ✱ ?",
          "answers": [
            "foyers de séismes",
            "des foyers de séismes",
            "séismes",
            "des séismes",
            "les foyers des séismes",
            "foyers des séismes"
          ],
          "explanation": "✅ Les **foyers des séismes** (monde 5).",
          "figure": {
            "w": 18,
            "h": 10,
            "points": {
              "P0": [
                8.5,
                1.6,
                "hidden"
              ],
              "P1": [
                18,
                1.6,
                "hidden"
              ],
              "P2": [
                18,
                2.6,
                "hidden"
              ],
              "P3": [
                11,
                2.6,
                "hidden"
              ],
              "P4": [
                10,
                3.4,
                "hidden"
              ],
              "P5": [
                0,
                1.6,
                "hidden"
              ],
              "P6": [
                4.6,
                1.6,
                "hidden"
              ],
              "P7": [
                5.3,
                0.6,
                "hidden"
              ],
              "P8": [
                6,
                1.6,
                "hidden"
              ],
              "P9": [
                7.85,
                5,
                "hidden"
              ],
              "P10": [
                0,
                5,
                "hidden"
              ],
              "P11": [
                18,
                4.6,
                "hidden"
              ],
              "P12": [
                11,
                4.6,
                "hidden"
              ],
              "P13": [
                4.4,
                9.5,
                "hidden"
              ],
              "P14": [
                3,
                8.6,
                "hidden"
              ],
              "P15": [
                18,
                10,
                "hidden"
              ],
              "P16": [
                0,
                10,
                "hidden"
              ],
              "P17": [
                4.6,
                3.3,
                "hidden"
              ],
              "P18": [
                6,
                3.3,
                "hidden"
              ],
              "P19": [
                5.8,
                4,
                "hidden"
              ],
              "P20": [
                4.8,
                4,
                "hidden"
              ],
              "P21": [
                5.5,
                6.4,
                "hidden"
              ],
              "P22": [
                5.3,
                0.9,
                "hidden"
              ],
              "P23": [
                17,
                1,
                "hidden"
              ],
              "P24": [
                13.5,
                1,
                "hidden"
              ],
              "P25": [
                5.32,
                7.85,
                "hidden"
              ],
              "P26": [
                3.92,
                8.89,
                "hidden"
              ],
              "P27": [
                9.2,
                4.53,
                "hidden"
              ],
              "P28": [
                8.01,
                5.414,
                "hidden"
              ],
              "P29": [
                6.82,
                6.298,
                "hidden"
              ],
              "P30": [
                5.63,
                7.182,
                "hidden"
              ],
              "P31": [
                10.3,
                2.4,
                "hidden"
              ],
              "P32": [
                14.5,
                3.7,
                "hidden"
              ],
              "P33": [
                14,
                7.5,
                "hidden"
              ],
              "P34": [
                5.3,
                0.1,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8",
                  "P0",
                  "P4",
                  "P9",
                  "P10"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P3",
                  "P2",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P10",
                  "P9",
                  "P14",
                  "P13",
                  "P12",
                  "P11",
                  "P15",
                  "P16"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P17",
                  "P18",
                  "P19",
                  "P20"
                ],
                "fill": "red"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P0"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P9"
                ]
              },
              {
                "arrow": [
                  "P23",
                  "P24"
                ]
              },
              {
                "arrow": [
                  "P25",
                  "P26"
                ],
                "hl": true
              },
              {
                "note": [
                  "P27"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P28"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Coupe d'une zone de subduction : à droite, la lithosphère océanique avance (flèche) et plonge sous la lithosphère continentale au niveau de la fosse ; les foyers des séismes (✱) suivent la plaque qui plonge, de plus en plus profonds sous le continent ; un volcan se trouve sur le continent.",
            "caption": "Légende la coupe de la subduction",
            "legend": [
              {
                "fill": "red",
                "label": "chambre magmatique"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "arrow": "hl",
                "label": "enfoncement de la plaque"
              }
            ],
            "sketch": true
          }
        },
        {
          "id": "52538cf2-86d2-423e-8a46-7acb3074e6dd",
          "type": "question",
          "prompt": "Sur le bloc-diagramme, que montre la flèche 2 ?",
          "answers": [
            "formation de basalte",
            "la formation de basalte",
            "formation du basalte",
            "la formation du basalte",
            "du basalte qui se forme",
            "le basalte qui se forme",
            "basalte",
            "du basalte",
            "le basalte"
          ],
          "explanation": "✅ La **formation de basalte**, à l'axe de la dorsale (monde 8).",
          "figure": {
            "w": 21,
            "h": 12.3,
            "points": {
              "P0": [
                0,
                3.6,
                "hidden"
              ],
              "P1": [
                2.4,
                3.6,
                "hidden"
              ],
              "P2": [
                2.6,
                4.3,
                "hidden"
              ],
              "P3": [
                3.3,
                4.3,
                "hidden"
              ],
              "P4": [
                3.8,
                2.7,
                "hidden"
              ],
              "P5": [
                3.1,
                2.7,
                "hidden"
              ],
              "P6": [
                2.9,
                2,
                "hidden"
              ],
              "P7": [
                0.5,
                2,
                "hidden"
              ],
              "P8": [
                16.7,
                4.3,
                "hidden"
              ],
              "P9": [
                17.4,
                4.3,
                "hidden"
              ],
              "P10": [
                17.6,
                3.6,
                "hidden"
              ],
              "P11": [
                20,
                3.6,
                "hidden"
              ],
              "P12": [
                20.5,
                2,
                "hidden"
              ],
              "P13": [
                18.1,
                2,
                "hidden"
              ],
              "P14": [
                17.9,
                2.7,
                "hidden"
              ],
              "P15": [
                17.2,
                2.7,
                "hidden"
              ],
              "P16": [
                20.5,
                7.2,
                "hidden"
              ],
              "P17": [
                20,
                8.8,
                "hidden"
              ],
              "P18": [
                20.5,
                10.4,
                "hidden"
              ],
              "P19": [
                20,
                12,
                "hidden"
              ],
              "P20": [
                16.5,
                5,
                "hidden"
              ],
              "P21": [
                10,
                4.6,
                "hidden"
              ],
              "P22": [
                3.5,
                5,
                "hidden"
              ],
              "P23": [
                14,
                8.4,
                "hidden"
              ],
              "P24": [
                11.4,
                7.3,
                "hidden"
              ],
              "P25": [
                10,
                5.2,
                "hidden"
              ],
              "P26": [
                8.6,
                7.3,
                "hidden"
              ],
              "P27": [
                6,
                8.4,
                "hidden"
              ],
              "P28": [
                0,
                8.8,
                "hidden"
              ],
              "P29": [
                0,
                12,
                "hidden"
              ],
              "P30": [
                9.2,
                10.6,
                "hidden"
              ],
              "P31": [
                9.5,
                10.05,
                "hidden"
              ],
              "P32": [
                9.82,
                9.9,
                "hidden"
              ],
              "P33": [
                10.18,
                9.9,
                "hidden"
              ],
              "P34": [
                10.5,
                10.05,
                "hidden"
              ],
              "P35": [
                10.8,
                10.6,
                "hidden"
              ],
              "P36": [
                10.55,
                11.15,
                "hidden"
              ],
              "P37": [
                10,
                11.35,
                "hidden"
              ],
              "P38": [
                9.45,
                11.15,
                "hidden"
              ],
              "P39": [
                10,
                4.3,
                "hidden"
              ],
              "P40": [
                10.5,
                2.7,
                "hidden"
              ],
              "P41": [
                10,
                9.7,
                "hidden"
              ],
              "P42": [
                10,
                5,
                "hidden"
              ],
              "P43": [
                8.4,
                6,
                "hidden"
              ],
              "P44": [
                5.4,
                6,
                "hidden"
              ],
              "P45": [
                11.6,
                6,
                "hidden"
              ],
              "P46": [
                14.6,
                6,
                "hidden"
              ],
              "P47": [
                10.25,
                0.9,
                "hidden"
              ],
              "P48": [
                10.25,
                3.45,
                "hidden"
              ],
              "P49": [
                13.6,
                1.75,
                "hidden"
              ],
              "P50": [
                10.12,
                4.5,
                "hidden"
              ],
              "P51": [
                10.25,
                0.5,
                "hidden"
              ],
              "P52": [
                13.9,
                1.3,
                "hidden"
              ],
              "P53": [
                2.4,
                6.6,
                "hidden"
              ],
              "P54": [
                5,
                10.6,
                "hidden"
              ],
              "P55": [
                11.6,
                10.8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P4",
                  "P5",
                  "P6",
                  "P7"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P15",
                  "P4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P11",
                  "P12",
                  "P16",
                  "P17"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P17",
                  "P16",
                  "P18",
                  "P19"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P3",
                  "P8",
                  "P20",
                  "P21",
                  "P22"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "P0",
                  "P1",
                  "P2",
                  "P3",
                  "P22",
                  "P21",
                  "P20",
                  "P8",
                  "P9",
                  "P10",
                  "P11",
                  "P17",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P28",
                  "P27",
                  "P26",
                  "P25",
                  "P24",
                  "P23",
                  "P17",
                  "P19",
                  "P29"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "P30",
                  "P31",
                  "P32",
                  "P21",
                  "P33",
                  "P34",
                  "P35",
                  "P36",
                  "P37",
                  "P38"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P22"
                ]
              },
              {
                "segment": [
                  "P22",
                  "P21"
                ]
              },
              {
                "segment": [
                  "P21",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P20",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P8"
                ]
              },
              {
                "segment": [
                  "P7",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P6",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P4",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P15",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P14",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P13",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P7"
                ]
              },
              {
                "segment": [
                  "P1",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P5"
                ]
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ]
              },
              {
                "segment": [
                  "P8",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P9",
                  "P14"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P13"
                ]
              },
              {
                "segment": [
                  "P11",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P0",
                  "P29"
                ]
              },
              {
                "segment": [
                  "P29",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P11"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P18"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P12"
                ]
              },
              {
                "segment": [
                  "P28",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P25",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P17",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P39",
                  "P40"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P41",
                  "P42"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P43",
                  "P44"
                ]
              },
              {
                "arrow": [
                  "P45",
                  "P46"
                ]
              },
              {
                "arrow": [
                  "P47",
                  "P48"
                ]
              },
              {
                "arrow": [
                  "P49",
                  "P50"
                ]
              },
              {
                "note": [
                  "P51"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P52"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P53"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P54"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P55"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "alt": "Bloc-diagramme d'une dorsale, entre deux continents : de face, la lithosphère (plus fine sous la dorsale) sur l'asthénosphère ; au milieu, le magma monte d'une poche dans l'asthénosphère jusqu'à l'axe de la dorsale, où il forme du basalte ; de chaque côté, la lithosphère s'écarte.",
            "caption": "Légende le bloc-diagramme de la dorsale",
            "sketch": true
          }
        },
        {
          "id": "01b5df05-0018-4db5-b6a2-941648100cdb",
          "type": "question",
          "prompt": "Comment s'appelle la rencontre de deux continents ?",
          "answers": [
            "collision",
            "la collision",
            "une collision"
          ],
          "explanation": "✅ La **collision** (monde 6)."
        },
        {
          "id": "67f78a65-be92-4176-b9f5-2c2c2824c21d",
          "type": "question",
          "prompt": "Quelle chaîne de montagnes est née de la collision de l'Inde et de l'Asie ?",
          "answers": [
            "Himalaya",
            "l'Himalaya"
          ],
          "explanation": "✅ L'**Himalaya** (monde 6)."
        },
        {
          "id": "4ea6588e-b8ce-4b2d-a477-3409a5c4f6f3",
          "type": "question",
          "prompt": "Il y a 71 millions d'années, qu'était l'Inde ?",
          "answers": [
            "une île",
            "île",
            "c'était une île"
          ],
          "explanation": "✅ Une **île** de l'océan Indien (monde 6)."
        },
        {
          "id": "9506dda3-7b42-4304-b636-2a5a3670e8fc",
          "type": "question",
          "prompt": "Comment s'appellent les cassures des roches dans une chaîne de montagnes ?",
          "answers": [
            "failles",
            "des failles",
            "les failles",
            "faille"
          ],
          "explanation": "✅ Des **failles** (monde 6)."
        },
        {
          "id": "f2d7f15d-2cb9-45c7-b027-8dbb137b5e4a",
          "type": "question",
          "prompt": "Y a-t-il des volcans dans une chaîne de montagnes de collision comme l'Himalaya ?",
          "answers": [
            "non"
          ],
          "explanation": "✅ **Non** : des séismes, mais pas de volcanisme (monde 6)."
        },
        {
          "id": "ae863328-d5ce-40eb-992d-dbea97e148f8",
          "type": "question",
          "prompt": "Quel est le moteur du déplacement des plaques ?",
          "answers": [
            "la chaleur interne de la Terre",
            "chaleur interne de la Terre",
            "la chaleur interne",
            "chaleur interne",
            "la chaleur de la Terre",
            "chaleur de la Terre"
          ],
          "explanation": "✅ La **chaleur interne** de la Terre (monde 7)."
        },
        {
          "id": "8a0fa583-9c57-4fb2-911d-6436f94f74c3",
          "type": "question",
          "prompt": "Comment s'appelle le transport de la chaleur avec déplacement de matière, dans l'asthénosphère ?",
          "answers": [
            "convection",
            "la convection"
          ],
          "explanation": "✅ La **convection** (monde 7)."
        },
        {
          "id": "24fee7de-949a-4b8a-ac90-71322db8a4e4",
          "type": "question",
          "prompt": "Comment s'appelle le transport de la chaleur sans déplacement de matière, dans les roches très rigides ?",
          "answers": [
            "conduction",
            "la conduction"
          ],
          "explanation": "✅ La **conduction** (monde 7)."
        },
        {
          "id": "7a7d3c5b-b144-41a0-9c61-62205714c2a0",
          "type": "question",
          "prompt": "Quelle est la température au centre de la Terre, en °C ?",
          "answers": [
            "5 000",
            "5 000 °C",
            "environ 5 000",
            "environ 5 000 °C",
            "5 000 degrés",
            "environ 5 000 degrés"
          ],
          "explanation": "✅ Environ **5 000 °C** (monde 7)."
        }
      ]
    }
  ]
});
