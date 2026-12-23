/* Pack « Séismes, volcans et risques » — SVT 4e.
   Source : cahier de SVT (première partie « Les risques géologiques », chapitre « Évaluer les risques ») :
   article sur le double séisme du Venezuela (juin 2026), définitions, activité « Origine des tremblements de terre »
   (schéma et 7 étiquettes), risque, aléa, enjeux, prévision et prévention, cartes mondiales des foyers sismiques,
   du relief et des volcans, deux types de volcanisme, origine de la lave, carte mentale du risque volcanique, étude
   du séisme d'Haïti (2010) comparé à celui du Japon (1923).
   Faits vérifiés : Venezuela, 24 juin 2026, magnitudes 7,2 et 7,5 à 39 s d'intervalle, foyers vers 22 et 10 km,
   bilan officiel de 6 301 morts le 10 août 2026 (presse internationale) ; Bogotá est à environ 880 km de
   l'épicentre (l'article de la classe disait « plus de 1 000 km »). Mont St Helens : chaîne des Cascades (et non les
   Rocheuses). Faille d'Enriquillo-Plantain Garden (orthographe corrigée). Épicentre : à la verticale du foyer.
   Chiffres anciens gardés comme au cours, estimation actuelle dans l'explication : séisme de 1923 au Japon (plus de
   140 000 morts au cours ; environ 105 000 selon les historiens), foyer d'Haïti (7 km ; environ 13 km pour l'USGS),
   bilan d'Haïti (plus de 200 000 morts ; varie selon les sources).
   Laissés de côté : le barrage ou le détournement des coulées (classé différemment selon les pages du cours) et
   l'information des populations dans le tri protection / atténuation (la carte mentale la relie aux deux).
   Cartes du monde : positions simplifiées des zones de séismes, des volcans et des dorsales.
   Format : voir packs/README.md */
window.registerPack({
  "path": "4e/svt/risques-geologiques",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "Séismes, volcans et risques",
    "description": "Foyer, épicentre, magnitude et intensité, volcans effusifs et explosifs, origine de la lave, carte du monde des séismes et des volcans, aléa, enjeux, prévision et prévention.",
    "icon": "⛑️",
    "color": "#B91C1C"
  },
  "documents": [
    {
      "id": "venezuela",
      "title": "Un double séisme au Venezuela",
      "from": "D'après la presse internationale (juin et août 2026)",
      "screen": true,
      "text": "Le **24 juin 2026**, en fin de journée, le nord du **Venezuela** est frappé par **deux séismes**, à seulement **39 secondes** d'intervalle :\n- le premier a une **magnitude de 7,2** ; son **foyer** est à environ **22 km** de profondeur ;\n- le second a une **magnitude de 7,5** ; son foyer est à environ **10 km** de profondeur.\nLes secousses sont ressenties jusqu'à **Bogotá**, en Colombie, à près de 900 km de l'**épicentre**.\nLa région se trouve à la limite de la **plaque des Caraïbes** et de la **plaque sud-américaine**, traversée par de nombreuses **failles**. Dans cette région, le dernier très grand séisme datait de **1812** : pendant deux siècles, des contraintes se sont accumulées dans les roches. Pour les scientifiques, la rupture d'une première faille a reporté des contraintes sur une faille voisine, qui a cédé à son tour.\nLe **10 août 2026**, le bilan officiel est de **6 301 morts**. Beaucoup de bâtiments se sont effondrés : ils étaient anciens, ou construits sans respecter les règles de **construction parasismique**."
    },
    {
      "id": "haiti-faille",
      "title": "Haïti : la situation tectonique",
      "from": "Document de cours",
      "text": "L'île d'**Haïti** est à la limite de la plaque **nord-américaine** et de la plaque des **Caraïbes**, séparées par des **failles actives**, dont la faille d'**Enriquillo-Plantain Garden** : une **faille horizontale** (les deux plaques frottent à l'horizontale). Le **12 janvier 2010**, un séisme de **magnitude 7,0**, avec un foyer à **7 km** de profondeur, frappe la région de **Port-au-Prince**, la capitale : plus de **200 000 morts**."
    },
    {
      "id": "haiti-histoire",
      "title": "Haïti : l'histoire sismique de l'île",
      "from": "Document de cours",
      "text": "Les deux grandes failles qui traversent l'île ont provoqué des séismes dans le passé. Elles résistent d'abord au mouvement des plaques en **accumulant de l'énergie** pendant des **dizaines ou des centaines d'années**, puis la relâchent **brusquement** lors d'un séisme. Une longue période sans secousse ne veut pas dire que l'activité sismique a cessé : l'énergie s'accumule lentement. Chaque siècle a connu au moins un séisme majeur dans l'île."
    },
    {
      "id": "japon",
      "title": "Japon 1923, Haïti 2010",
      "from": "Document de cours",
      "screen": true,
      "text": "Le **1er septembre 1923**, un séisme de **magnitude 7,9** frappe **Tokyo** et ses environs : plus de **140 000 morts**. L'épicentre est à 80 km de Tokyo, le foyer à environ 20 km de profondeur.\nDepuis, le Japon, qui subit chaque année plus de 20 % des plus violentes secousses du monde, a vu le nombre de victimes **baisser** décennie après décennie, grâce à :\n- la **construction parasismique** : des bâtiments équipés d'amortisseurs et de renforts, qui résistent aux secousses ; le Japon y consacre plusieurs dizaines de milliards de dollars par an ;\n- la **prévention** : la population est informée et entraînée face aux séismes dès le plus jeune âge.\nAucune technique ne rend pourtant un nouveau drame impossible.\nEn 2010, **Haïti** n'investissait **ni** dans la construction parasismique **ni** dans la prévention."
    }
  ],
  "worlds": [
    {
      "id": 1,
      "title": "Le vocabulaire du séisme",
      "subtitle": "Foyer, épicentre, magnitude, intensité",
      "icon": "📖",
      "color": "#2563EB",
      "lesson": {
        "title": "Les mots du séisme",
        "points": [
          "Un **séisme** (tremblement de terre), ce sont des **secousses du sol**. La secousse principale est souvent suivie de secousses plus faibles : les **répliques**.",
          "Trois lieux à connaître :\n- le **foyer** : le lieu de la rupture des roches, **en profondeur** ;\n- l'**épicentre** : le point de la **surface** situé **juste au-dessus du foyer**, où les secousses sont en général les plus fortes ;\n- la **faille** : la cassure des roches où se produit la rupture.",
          "L'énergie libérée au foyer donne naissance aux **ondes sismiques** : des déformations des roches qui se propagent dans **toutes les directions**.",
          "Deux mesures à ne pas confondre :\n- la **magnitude** : l'**énergie libérée** au foyer, mesurée sur l'**échelle de Richter** ; une seule valeur par séisme ;\n- l'**intensité** : les **effets en surface** (victimes, dégâts, paysage) ; elle change d'un lieu à l'autre."
        ],
        "examples": [
          "Venezuela, 24 juin 2026 : magnitude **7,5**, foyer à environ **10 km** de profondeur."
        ],
        "figures": [
          {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                2,
                "hidden"
              ],
              "P1": [
                16,
                2,
                "hidden"
              ],
              "P2": [
                16,
                9.6,
                "hidden"
              ],
              "P3": [
                0,
                9.6,
                "hidden"
              ],
              "P4": [
                9.7,
                2,
                "hidden"
              ],
              "P5": [
                9.7,
                1.4,
                "hidden"
              ],
              "P6": [
                10.1,
                1.05,
                "hidden"
              ],
              "P7": [
                10.5,
                1.4,
                "hidden"
              ],
              "P8": [
                10.5,
                2,
                "hidden"
              ],
              "P9": [
                12.9,
                2,
                "hidden"
              ],
              "P10": [
                12.9,
                1.4,
                "hidden"
              ],
              "P11": [
                13.3,
                1.05,
                "hidden"
              ],
              "P12": [
                13.7,
                1.4,
                "hidden"
              ],
              "P13": [
                13.7,
                2,
                "hidden"
              ],
              "P14": [
                7.625,
                6.2,
                "hidden"
              ],
              "P15": [
                8.725,
                6.2,
                "hidden"
              ],
              "P16": [
                9.825,
                6.2,
                "hidden"
              ],
              "P17": [
                10.925,
                6.2,
                "hidden"
              ],
              "P18": [
                5.2,
                2,
                "hidden"
              ],
              "P19": [
                9.588,
                9.6,
                "hidden"
              ],
              "P20": [
                7.625,
                5.85,
                "hidden"
              ],
              "P21": [
                7.625,
                2,
                "hidden"
              ],
              "P22": [
                0.5,
                8.6,
                "hidden"
              ],
              "P23": [
                2.9,
                8.6,
                "hidden"
              ],
              "P24": [
                15.5,
                8.6,
                "hidden"
              ],
              "P25": [
                13.1,
                8.6,
                "hidden"
              ],
              "P26": [
                7.625,
                1.25,
                "hidden"
              ],
              "P27": [
                1.7,
                3.35,
                "hidden"
              ],
              "P28": [
                2.7,
                3.15,
                "hidden"
              ],
              "P29": [
                5.714,
                3.15,
                "hidden"
              ],
              "P30": [
                1.7,
                5.4,
                "hidden"
              ],
              "P31": [
                2.6,
                5.55,
                "hidden"
              ],
              "P32": [
                7.275,
                6.1,
                "hidden"
              ],
              "P33": [
                13.2,
                4.4,
                "hidden"
              ],
              "P34": [
                11,
                4.55,
                "hidden"
              ],
              "P35": [
                10.423,
                4.451,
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
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P15"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P16"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P22",
                  "P23"
                ]
              },
              {
                "arrow": [
                  "P24",
                  "P25"
                ]
              },
              {
                "note": [
                  "P14"
                ],
                "label": "✱",
                "hl": true
              },
              {
                "note": [
                  "P26"
                ],
                "label": "Épicentre"
              },
              {
                "note": [
                  "P27"
                ],
                "label": "Faille"
              },
              {
                "segment": [
                  "P28",
                  "P29"
                ]
              },
              {
                "note": [
                  "P30"
                ],
                "label": "Foyer"
              },
              {
                "segment": [
                  "P31",
                  "P32"
                ]
              },
              {
                "note": [
                  "P33"
                ],
                "label": "Ondes sismiques"
              },
              {
                "segment": [
                  "P34",
                  "P35"
                ]
              }
            ],
            "legend": [
              {
                "arrow": "plain",
                "label": "forces qui s'exercent sur les roches"
              },
              {
                "line": "dashed",
                "label": "verticale du foyer"
              },
              {
                "fill": "grey",
                "label": "habitations"
              }
            ],
            "alt": "Coupe du sous-sol lors d'un séisme. Une faille inclinée descend de la surface. En profondeur, sur la faille, le foyer (✱) ; des cercles autour de lui : les ondes sismiques. À la surface, juste au-dessus du foyer : l'épicentre. Des flèches de chaque côté : les forces qui s'exercent sur les roches.",
            "caption": "Le séisme vu en coupe",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "a3667e74-4009-41ae-9d53-ba803e4733cf",
          "type": "mcq",
          "prompt": "Comment s'appelle le lieu de la rupture des roches, en profondeur ?",
          "options": [
            "la magnitude",
            "le foyer",
            "l'épicentre",
            "la réplique"
          ],
          "answer": 1,
          "explanation": "✅ Le **foyer** est en profondeur ; l'épicentre est à la surface, juste au-dessus."
        },
        {
          "id": "c54d6449-9c9f-46d6-8e9c-097f60db56bc",
          "type": "mcq",
          "prompt": "Qu'est-ce que l'épicentre ?",
          "options": [
            "Une secousse qui suit le séisme",
            "Le lieu de la rupture, en profondeur",
            "Le point de la surface juste au-dessus du foyer",
            "La cassure des roches"
          ],
          "answer": 2,
          "explanation": "✅ L'**épicentre** est à la **surface**, à la verticale du foyer : c'est là que les secousses sont en général les plus fortes."
        },
        {
          "id": "c3a4f65f-7ce9-4fb9-a217-d2e776633dc8",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "séisme",
              "right": "secousses du sol"
            },
            {
              "left": "répliques",
              "right": "secousses plus faibles qui suivent"
            },
            {
              "left": "faille",
              "right": "cassure des roches"
            },
            {
              "left": "ondes sismiques",
              "right": "déformations des roches qui se propagent"
            },
            {
              "left": "foyer",
              "right": "lieu de la rupture, en profondeur"
            }
          ],
          "explanation": "✅ Le séisme naît au **foyer**, sur une **faille** ; les **ondes sismiques** transportent l'énergie jusqu'à la surface."
        },
        {
          "id": "485a1a32-eee0-4e03-a4d1-3125708b5afb",
          "type": "match",
          "prompt": "Légende la coupe : relie chaque numéro à son nom.",
          "figure": {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                2,
                "hidden"
              ],
              "P1": [
                16,
                2,
                "hidden"
              ],
              "P2": [
                16,
                9.6,
                "hidden"
              ],
              "P3": [
                0,
                9.6,
                "hidden"
              ],
              "P4": [
                9.7,
                2,
                "hidden"
              ],
              "P5": [
                9.7,
                1.4,
                "hidden"
              ],
              "P6": [
                10.1,
                1.05,
                "hidden"
              ],
              "P7": [
                10.5,
                1.4,
                "hidden"
              ],
              "P8": [
                10.5,
                2,
                "hidden"
              ],
              "P9": [
                12.9,
                2,
                "hidden"
              ],
              "P10": [
                12.9,
                1.4,
                "hidden"
              ],
              "P11": [
                13.3,
                1.05,
                "hidden"
              ],
              "P12": [
                13.7,
                1.4,
                "hidden"
              ],
              "P13": [
                13.7,
                2,
                "hidden"
              ],
              "P14": [
                7.625,
                6.2,
                "hidden"
              ],
              "P15": [
                8.725,
                6.2,
                "hidden"
              ],
              "P16": [
                9.825,
                6.2,
                "hidden"
              ],
              "P17": [
                10.925,
                6.2,
                "hidden"
              ],
              "P18": [
                5.2,
                2,
                "hidden"
              ],
              "P19": [
                9.588,
                9.6,
                "hidden"
              ],
              "P20": [
                7.625,
                5.85,
                "hidden"
              ],
              "P21": [
                7.625,
                2,
                "hidden"
              ],
              "P22": [
                0.5,
                8.6,
                "hidden"
              ],
              "P23": [
                2.9,
                8.6,
                "hidden"
              ],
              "P24": [
                15.5,
                8.6,
                "hidden"
              ],
              "P25": [
                13.1,
                8.6,
                "hidden"
              ],
              "P26": [
                6.875,
                6.7,
                "hidden"
              ],
              "P27": [
                7.625,
                1.3,
                "hidden"
              ],
              "P28": [
                4.75,
                2.95,
                "hidden"
              ],
              "P29": [
                4.284,
                7.695,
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
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P15"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P16"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P22",
                  "P23"
                ]
              },
              {
                "arrow": [
                  "P24",
                  "P25"
                ]
              },
              {
                "note": [
                  "P14"
                ],
                "label": "✱",
                "hl": true
              },
              {
                "note": [
                  "P26"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P27"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P28"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P29"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "legend": [
              {
                "arrow": "plain",
                "label": "forces qui s'exercent sur les roches"
              },
              {
                "line": "dashed",
                "label": "verticale du foyer"
              },
              {
                "fill": "grey",
                "label": "habitations"
              }
            ],
            "alt": "Coupe d'un séisme à légender : 1 sur la faille en profondeur, au centre des cercles ; 2 à la surface, juste au-dessus ; 3 sur le trait incliné qui descend de la surface ; 4 sur les cercles.",
            "caption": "Légende la coupe du séisme",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "foyer"
            },
            {
              "left": "2",
              "right": "épicentre"
            },
            {
              "left": "3",
              "right": "faille"
            },
            {
              "left": "4",
              "right": "ondes sismiques"
            }
          ],
          "explanation": "✅ Le foyer (1) est sur la faille (3), en profondeur ; l'épicentre (2) est juste au-dessus, à la surface ; les ondes (4) partent du foyer dans toutes les directions."
        },
        {
          "id": "525ec9d7-bce6-46c8-b8d0-96c6e9a82256",
          "type": "sort",
          "prompt": "Magnitude ou intensité ?",
          "categories": [
            {
              "id": "mag",
              "label": "⚡ Magnitude"
            },
            {
              "id": "int",
              "label": "🏚️ Intensité"
            }
          ],
          "items": [
            {
              "text": "Énergie libérée au foyer",
              "cat": "mag"
            },
            {
              "text": "Mesurée sur l'échelle de Richter",
              "cat": "mag"
            },
            {
              "text": "Une seule valeur pour un séisme",
              "cat": "mag"
            },
            {
              "text": "Victimes et dégâts",
              "cat": "int"
            },
            {
              "text": "Change d'un lieu à l'autre",
              "cat": "int"
            },
            {
              "text": "Effets observés à la surface",
              "cat": "int"
            }
          ],
          "explanation": "✅ La **magnitude** mesure l'énergie du séisme ; l'**intensité** mesure ses effets, qui dépendent du lieu."
        },
        {
          "id": "e931bea0-33b9-416c-b707-c1f7e2494dc6",
          "type": "mcq",
          "prompt": "Sur quelle échelle mesure-t-on la magnitude, d'après le cours ?",
          "options": [
            "l'échelle des intensités",
            "l'échelle de Richter",
            "l'échelle de la carte",
            "l'échelle des temps géologiques"
          ],
          "answer": 1,
          "explanation": "✅ Le cours utilise l'**échelle de Richter**. Les scientifiques calculent aujourd'hui une magnitude proche, la « magnitude de moment » ; dans les deux cas, plus le nombre est grand, plus l'énergie libérée est grande."
        },
        {
          "id": "610b4b6f-523e-4c95-a2f2-b6e1e77f93e2",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La quantité d'énergie libérée par un séisme est sa ___.",
          "answers": [
            "magnitude"
          ],
          "explanation": "✅ La **magnitude** : une seule valeur par séisme, quel que soit le lieu."
        },
        {
          "id": "bdc0dd40-7dc3-4169-a5cc-2e32aeb94d98",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Les secousses plus faibles qui suivent la secousse principale sont les ___.",
          "answers": [
            "répliques"
          ],
          "explanation": "✅ Les **répliques** peuvent durer des jours ou des semaines après le séisme.",
          "hint": "Elles « répondent » à la secousse principale."
        },
        {
          "id": "e900afc1-c2d8-46fd-a2f6-034d7f4d20fa",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "L'intensité",
            "mesure",
            "l'énergie",
            "libérée",
            "au",
            "foyer",
            "."
          ],
          "wrongIndex": 0,
          "correction": "La magnitude",
          "explanation": "✅ L'énergie libérée au foyer, c'est la **magnitude** ; l'intensité mesure les effets en surface."
        },
        {
          "id": "4bcf6687-c8e0-4330-a8e4-8fe158cd4e97",
          "type": "mcq",
          "prompt": "D'après le texte, quelle est la magnitude du second séisme ?",
          "docId": "venezuela",
          "options": [
            "39",
            "7,2",
            "7,5",
            "10"
          ],
          "answer": 2,
          "explanation": "✅ Le second séisme a une **magnitude de 7,5** ; le premier, de 7,2."
        },
        {
          "id": "5410f054-fa58-428c-b71f-e8b1baee9a66",
          "type": "mcq",
          "prompt": "D'après le texte, où se trouve le foyer du second séisme ?",
          "docId": "venezuela",
          "options": [
            "à environ 22 km de profondeur",
            "à Bogotá, en Colombie",
            "à la surface, à l'épicentre",
            "à environ 10 km de profondeur"
          ],
          "answer": 3,
          "explanation": "✅ Le **foyer** est toujours en **profondeur** : environ 10 km pour le second séisme (22 km pour le premier)."
        },
        {
          "id": "a44d7833-6da4-4094-9561-cfacdf9766ef",
          "type": "mcq",
          "prompt": "Les secousses sont très fortes près de l'épicentre et plus faibles à Bogotá. Qu'est-ce qui change d'un lieu à l'autre ?",
          "docId": "venezuela",
          "options": [
            "la magnitude",
            "la profondeur du foyer",
            "le nombre de failles",
            "l'intensité"
          ],
          "answer": 3,
          "explanation": "✅ Un séisme a **une seule magnitude**, mais son **intensité** change d'un lieu à l'autre : elle diminue quand on s'éloigne de l'épicentre."
        }
      ]
    },
    {
      "id": 2,
      "title": "Comment naît un séisme",
      "subtitle": "Des forces lentes à la rupture",
      "icon": "💥",
      "color": "#7C3AED",
      "lesson": {
        "title": "Des forces, une rupture, des secousses",
        "points": [
          "Des **forces lentes et continuelles** s'exercent sur les roches en profondeur. Les roches résistent et **accumulent de l'énergie**, parfois pendant des siècles, puis **cassent brutalement** : l'énergie est libérée d'un coup.",
          "À l'endroit où se produit un séisme, il y a donc forcément une **faille**. Souvent, c'est une faille qui existe déjà et dont les blocs bougent à nouveau.",
          "L'origine d'un séisme, étape par étape :\n1. des forces lentes et continuelles s'exercent sur les roches ;\n2. les roches cassent brutalement au niveau d'une faille, en profondeur ;\n3. de l'énergie est libérée au foyer ;\n4. des ondes sismiques naissent et se propagent ;\n5. le sol est secoué, surtout à l'épicentre ;\n6. il y a des dégâts en surface ;\n7. plus loin, l'intensité diminue."
        ],
        "examples": [
          "Haïti : les failles accumulent de l'énergie pendant des dizaines ou des centaines d'années, puis la libèrent d'un coup lors d'un séisme."
        ],
        "figures": [
          {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                2,
                "hidden"
              ],
              "P1": [
                16,
                2,
                "hidden"
              ],
              "P2": [
                16,
                9.6,
                "hidden"
              ],
              "P3": [
                0,
                9.6,
                "hidden"
              ],
              "P4": [
                9.7,
                2,
                "hidden"
              ],
              "P5": [
                9.7,
                1.4,
                "hidden"
              ],
              "P6": [
                10.1,
                1.05,
                "hidden"
              ],
              "P7": [
                10.5,
                1.4,
                "hidden"
              ],
              "P8": [
                10.5,
                2,
                "hidden"
              ],
              "P9": [
                12.9,
                2,
                "hidden"
              ],
              "P10": [
                12.9,
                1.4,
                "hidden"
              ],
              "P11": [
                13.3,
                1.05,
                "hidden"
              ],
              "P12": [
                13.7,
                1.4,
                "hidden"
              ],
              "P13": [
                13.7,
                2,
                "hidden"
              ],
              "P14": [
                7.625,
                6.2,
                "hidden"
              ],
              "P15": [
                8.725,
                6.2,
                "hidden"
              ],
              "P16": [
                9.825,
                6.2,
                "hidden"
              ],
              "P17": [
                10.925,
                6.2,
                "hidden"
              ],
              "P18": [
                5.2,
                2,
                "hidden"
              ],
              "P19": [
                9.588,
                9.6,
                "hidden"
              ],
              "P20": [
                7.625,
                5.85,
                "hidden"
              ],
              "P21": [
                7.625,
                2,
                "hidden"
              ],
              "P22": [
                0.5,
                8.6,
                "hidden"
              ],
              "P23": [
                2.9,
                8.6,
                "hidden"
              ],
              "P24": [
                15.5,
                8.6,
                "hidden"
              ],
              "P25": [
                13.1,
                8.6,
                "hidden"
              ],
              "P26": [
                9.4,
                0.5,
                "hidden"
              ],
              "P27": [
                15.5,
                0.5,
                "hidden"
              ],
              "P28": [
                1.7,
                8,
                "hidden"
              ],
              "P29": [
                14.3,
                8,
                "hidden"
              ],
              "P30": [
                7.575,
                7.15,
                "hidden"
              ],
              "P31": [
                8.225,
                5.85,
                "hidden"
              ],
              "P32": [
                11.076,
                7.329,
                "hidden"
              ],
              "P33": [
                7.025,
                1.45,
                "hidden"
              ],
              "P34": [
                9.25,
                1.55,
                "hidden"
              ],
              "P35": [
                12.45,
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
                  "P3"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P15"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P16"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P22",
                  "P23"
                ]
              },
              {
                "arrow": [
                  "P24",
                  "P25"
                ]
              },
              {
                "note": [
                  "P14"
                ],
                "label": "✱",
                "hl": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ],
                "hl": true
              },
              {
                "note": [
                  "P28"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P29"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P30"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P31"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "5",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "6",
                "hl": true
              },
              {
                "note": [
                  "P35"
                ],
                "label": "7",
                "hl": true
              }
            ],
            "legend": [
              {
                "symbol": "✱",
                "label": "foyer"
              },
              {
                "line": "hl",
                "label": "faille"
              },
              {
                "arrow": "plain",
                "label": "forces sur les roches"
              },
              {
                "arrow": "hl",
                "label": "secousses de plus en plus faibles"
              }
            ],
            "alt": "Coupe d'un séisme numérotée de 1 à 7 : 1 les flèches des forces de chaque côté ; 2 la faille sous le foyer ; 3 le foyer ; 4 les cercles des ondes ; 5 l'épicentre ; 6 la maison la plus proche ; 7 une flèche le long de la surface, qui part de l'épicentre vers le loin.",
            "caption": "L'origine d'un séisme, étape par étape",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "08f37216-c62f-4e4e-849f-53dd361d19d2",
          "type": "order",
          "prompt": "Remets dans l'ordre l'origine d'un séisme.",
          "words": [
            "Forces lentes sur les roches",
            "Rupture brutale d'une faille",
            "Libération d'énergie au foyer",
            "Propagation des ondes sismiques",
            "Secousses fortes à l'épicentre",
            "Dégâts en surface",
            "Intensité plus faible au loin"
          ],
          "explanation": "✅ Tout commence en profondeur (forces, rupture, foyer) et finit en surface (secousses, dégâts) ; l'intensité diminue avec la distance.",
          "translation": "Des forces cassent une faille ; l'énergie libérée au foyer part en ondes, qui secouent le sol et font des dégâts, de moins en moins loin de l'épicentre."
        },
        {
          "id": "300c9763-3662-4901-94b3-457486c170c8",
          "type": "mcq",
          "prompt": "Pourquoi les roches finissent-elles par casser ?",
          "options": [
            "Des forces lentes et continuelles s'exercent sur elles",
            "Les ondes sismiques les frappent",
            "La pluie les use",
            "Elles fondent à cause de la chaleur"
          ],
          "answer": 0,
          "explanation": "✅ Les roches accumulent l'énergie de ces **forces** jusqu'à la **rupture brutale**."
        },
        {
          "id": "fcb9f5d5-1185-4d93-9ca2-0276ea67671a",
          "type": "fill",
          "prompt": "Complète la phrase du cours.",
          "sentence": "À l'endroit où se produit un séisme, il y a forcément une ___.",
          "answers": [
            "faille"
          ],
          "explanation": "✅ Un séisme est la rupture des roches le long d'une **faille**."
        },
        {
          "id": "dc326a33-d7ff-4334-8d05-737c7679b2c8",
          "type": "mcq",
          "prompt": "Où les secousses sont-elles en général les plus fortes ?",
          "options": [
            "au fond des océans",
            "à l'épicentre",
            "partout avec la même force",
            "à 1 000 km de l'épicentre"
          ],
          "answer": 1,
          "explanation": "✅ L'**épicentre** est le point de la surface le plus proche du foyer : les secousses y sont en général les plus fortes."
        },
        {
          "id": "055be74c-cc5a-4b0e-840d-c77e1fa02444",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Plus",
            "on",
            "s'éloigne",
            "de",
            "l'épicentre",
            ",",
            "plus",
            "l'intensité",
            "augmente",
            "."
          ],
          "wrongIndex": 8,
          "correction": "diminue",
          "explanation": "✅ Les ondes perdent de l'énergie en s'éloignant : l'**intensité diminue** avec la distance."
        },
        {
          "id": "b3783db3-727b-4da3-a58a-b2afc538e230",
          "type": "mcq",
          "prompt": "Sur le schéma, que montre la flèche 7 ?",
          "figure": {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                2,
                "hidden"
              ],
              "P1": [
                16,
                2,
                "hidden"
              ],
              "P2": [
                16,
                9.6,
                "hidden"
              ],
              "P3": [
                0,
                9.6,
                "hidden"
              ],
              "P4": [
                9.7,
                2,
                "hidden"
              ],
              "P5": [
                9.7,
                1.4,
                "hidden"
              ],
              "P6": [
                10.1,
                1.05,
                "hidden"
              ],
              "P7": [
                10.5,
                1.4,
                "hidden"
              ],
              "P8": [
                10.5,
                2,
                "hidden"
              ],
              "P9": [
                12.9,
                2,
                "hidden"
              ],
              "P10": [
                12.9,
                1.4,
                "hidden"
              ],
              "P11": [
                13.3,
                1.05,
                "hidden"
              ],
              "P12": [
                13.7,
                1.4,
                "hidden"
              ],
              "P13": [
                13.7,
                2,
                "hidden"
              ],
              "P14": [
                7.625,
                6.2,
                "hidden"
              ],
              "P15": [
                8.725,
                6.2,
                "hidden"
              ],
              "P16": [
                9.825,
                6.2,
                "hidden"
              ],
              "P17": [
                10.925,
                6.2,
                "hidden"
              ],
              "P18": [
                5.2,
                2,
                "hidden"
              ],
              "P19": [
                9.588,
                9.6,
                "hidden"
              ],
              "P20": [
                7.625,
                5.85,
                "hidden"
              ],
              "P21": [
                7.625,
                2,
                "hidden"
              ],
              "P22": [
                0.5,
                8.6,
                "hidden"
              ],
              "P23": [
                2.9,
                8.6,
                "hidden"
              ],
              "P24": [
                15.5,
                8.6,
                "hidden"
              ],
              "P25": [
                13.1,
                8.6,
                "hidden"
              ],
              "P26": [
                9.4,
                0.5,
                "hidden"
              ],
              "P27": [
                15.5,
                0.5,
                "hidden"
              ],
              "P28": [
                1.7,
                8,
                "hidden"
              ],
              "P29": [
                14.3,
                8,
                "hidden"
              ],
              "P30": [
                7.575,
                7.15,
                "hidden"
              ],
              "P31": [
                8.225,
                5.85,
                "hidden"
              ],
              "P32": [
                11.076,
                7.329,
                "hidden"
              ],
              "P33": [
                7.025,
                1.45,
                "hidden"
              ],
              "P34": [
                9.25,
                1.55,
                "hidden"
              ],
              "P35": [
                12.45,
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
                  "P3"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P4",
                  "P5",
                  "P6",
                  "P7",
                  "P8"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P9",
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "P0",
                  "P1"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P15"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P16"
                ]
              },
              {
                "circle": [
                  "P14",
                  "P17"
                ]
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P22",
                  "P23"
                ]
              },
              {
                "arrow": [
                  "P24",
                  "P25"
                ]
              },
              {
                "note": [
                  "P14"
                ],
                "label": "✱",
                "hl": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ],
                "hl": true
              },
              {
                "note": [
                  "P28"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P29"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P30"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P31"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "5",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "6",
                "hl": true
              },
              {
                "note": [
                  "P35"
                ],
                "label": "7",
                "hl": true
              }
            ],
            "legend": [
              {
                "symbol": "✱",
                "label": "foyer"
              },
              {
                "line": "hl",
                "label": "faille"
              },
              {
                "arrow": "plain",
                "label": "forces sur les roches"
              }
            ],
            "alt": "Coupe d'un séisme numérotée de 1 à 7 : 1 les flèches des forces de chaque côté ; 2 la faille sous le foyer ; 3 le foyer ; 4 les cercles des ondes ; 5 l'épicentre ; 6 la maison la plus proche ; 7 une flèche le long de la surface, qui part de l'épicentre vers le loin.",
            "caption": "L'origine d'un séisme, étape par étape",
            "sketch": true
          },
          "options": [
            "L'intensité qui diminue en s'éloignant de l'épicentre",
            "Une onde qui remonte vers le foyer",
            "Le déplacement d'une plaque",
            "La rupture de la faille"
          ],
          "answer": 0,
          "explanation": "✅ Étape 7 : plus on s'éloigne de l'épicentre, plus les secousses sont **faibles**."
        },
        {
          "id": "4b6c4f3f-dbcf-454d-8cb5-cd9e19624b60",
          "type": "match",
          "prompt": "Légende le bloc-diagramme : relie chaque numéro à son nom.",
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
                8.4,
                "hidden"
              ],
              "P5": [
                14.6,
                10.4,
                "hidden"
              ],
              "P6": [
                0.3,
                10.4,
                "hidden"
              ],
              "P7": [
                10.4,
                1.95,
                "hidden"
              ],
              "P8": [
                10.4,
                1.5,
                "hidden"
              ],
              "P9": [
                10.7,
                1.25,
                "hidden"
              ],
              "P10": [
                11,
                1.5,
                "hidden"
              ],
              "P11": [
                11,
                1.95,
                "hidden"
              ],
              "P12": [
                12.2,
                1.95,
                "hidden"
              ],
              "P13": [
                12.2,
                1.5,
                "hidden"
              ],
              "P14": [
                12.5,
                1.25,
                "hidden"
              ],
              "P15": [
                12.8,
                1.5,
                "hidden"
              ],
              "P16": [
                12.8,
                1.95,
                "hidden"
              ],
              "P17": [
                6,
                2.6,
                "hidden"
              ],
              "P18": [
                10.503,
                10.4,
                "hidden"
              ],
              "P19": [
                8.6,
                0.6,
                "hidden"
              ],
              "P20": [
                8.771,
                7.4,
                "hidden"
              ],
              "P21": [
                9.771,
                7.4,
                "hidden"
              ],
              "P22": [
                10.771,
                7.4,
                "hidden"
              ],
              "P23": [
                11.671,
                7.4,
                "hidden"
              ],
              "P24": [
                8.771,
                7.05,
                "hidden"
              ],
              "P25": [
                8.771,
                2.6,
                "hidden"
              ],
              "P26": [
                0.9,
                6,
                "hidden"
              ],
              "P27": [
                3.4,
                6,
                "hidden"
              ],
              "P28": [
                14.1,
                8.9,
                "hidden"
              ],
              "P29": [
                12,
                8.9,
                "hidden"
              ],
              "P30": [
                7.871,
                7.9,
                "hidden"
              ],
              "P31": [
                8.821,
                2.15,
                "hidden"
              ],
              "P32": [
                6.55,
                1.25,
                "hidden"
              ],
              "P33": [
                5.696,
                8.542,
                "hidden"
              ],
              "P34": [
                2.15,
                5.45,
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
                "fill": "green"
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
                  "P0",
                  "P1",
                  "P5",
                  "P6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P7",
                  "P8",
                  "P9",
                  "P10",
                  "P11"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P12",
                  "P13",
                  "P14",
                  "P15",
                  "P16"
                ],
                "fill": "grey"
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
                  "P17",
                  "P18"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P17",
                  "P19"
                ],
                "hl": true
              },
              {
                "circle": [
                  "P20",
                  "P21"
                ]
              },
              {
                "circle": [
                  "P20",
                  "P22"
                ]
              },
              {
                "circle": [
                  "P20",
                  "P23"
                ]
              },
              {
                "segment": [
                  "P24",
                  "P25"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ]
              },
              {
                "arrow": [
                  "P28",
                  "P29"
                ]
              },
              {
                "note": [
                  "P20"
                ],
                "label": "✱",
                "hl": true
              },
              {
                "note": [
                  "P30"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P31"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "green",
                "label": "surface du sol"
              },
              {
                "fill": "brown",
                "label": "roches du sous-sol"
              },
              {
                "fill": "grey",
                "label": "habitations"
              },
              {
                "line": "dashed",
                "label": "verticale du foyer"
              }
            ],
            "alt": "Bloc-diagramme d'un séisme : la face avant est une coupe du sous-sol, le dessus est la surface du sol avec des maisons. 1 : au centre des cercles, sur le trait incliné ; 2 : à la surface, juste au-dessus ; 3 : le trait incliné qui coupe le bloc ; 4 : les cercles ; 5 : les flèches de chaque côté.",
            "caption": "Bloc-diagramme d'un séisme à légender",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "foyer"
            },
            {
              "left": "2",
              "right": "épicentre"
            },
            {
              "left": "3",
              "right": "faille"
            },
            {
              "left": "4",
              "right": "ondes sismiques"
            },
            {
              "left": "5",
              "right": "forces sur les roches"
            }
          ],
          "explanation": "✅ La face avant est une coupe ; on y voit :\n- le foyer (1), sur la faille (3) ;\n- les ondes (4) et les forces (5).\nL'épicentre (2) est sur le dessus, juste au-dessus du foyer."
        },
        {
          "id": "9d35a89c-c03c-4d96-87e8-c50d671b6202",
          "type": "mcq",
          "prompt": "Sur le bloc-diagramme, que montre la face avant ?",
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
                8.4,
                "hidden"
              ],
              "P5": [
                14.6,
                10.4,
                "hidden"
              ],
              "P6": [
                0.3,
                10.4,
                "hidden"
              ],
              "P7": [
                10.4,
                1.95,
                "hidden"
              ],
              "P8": [
                10.4,
                1.5,
                "hidden"
              ],
              "P9": [
                10.7,
                1.25,
                "hidden"
              ],
              "P10": [
                11,
                1.5,
                "hidden"
              ],
              "P11": [
                11,
                1.95,
                "hidden"
              ],
              "P12": [
                12.2,
                1.95,
                "hidden"
              ],
              "P13": [
                12.2,
                1.5,
                "hidden"
              ],
              "P14": [
                12.5,
                1.25,
                "hidden"
              ],
              "P15": [
                12.8,
                1.5,
                "hidden"
              ],
              "P16": [
                12.8,
                1.95,
                "hidden"
              ],
              "P17": [
                6,
                2.6,
                "hidden"
              ],
              "P18": [
                10.503,
                10.4,
                "hidden"
              ],
              "P19": [
                8.6,
                0.6,
                "hidden"
              ],
              "P20": [
                8.771,
                7.4,
                "hidden"
              ],
              "P21": [
                9.771,
                7.4,
                "hidden"
              ],
              "P22": [
                10.771,
                7.4,
                "hidden"
              ],
              "P23": [
                11.671,
                7.4,
                "hidden"
              ],
              "P24": [
                8.771,
                7.05,
                "hidden"
              ],
              "P25": [
                8.771,
                2.6,
                "hidden"
              ],
              "P26": [
                0.9,
                6,
                "hidden"
              ],
              "P27": [
                3.4,
                6,
                "hidden"
              ],
              "P28": [
                14.1,
                8.9,
                "hidden"
              ],
              "P29": [
                12,
                8.9,
                "hidden"
              ],
              "P30": [
                7.871,
                7.9,
                "hidden"
              ],
              "P31": [
                8.821,
                2.15,
                "hidden"
              ],
              "P32": [
                6.55,
                1.25,
                "hidden"
              ],
              "P33": [
                5.696,
                8.542,
                "hidden"
              ],
              "P34": [
                2.15,
                5.45,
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
                "fill": "green"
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
                  "P0",
                  "P1",
                  "P5",
                  "P6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "P7",
                  "P8",
                  "P9",
                  "P10",
                  "P11"
                ],
                "fill": "grey"
              },
              {
                "area": [
                  "P12",
                  "P13",
                  "P14",
                  "P15",
                  "P16"
                ],
                "fill": "grey"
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
                  "P17",
                  "P18"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P17",
                  "P19"
                ],
                "hl": true
              },
              {
                "circle": [
                  "P20",
                  "P21"
                ]
              },
              {
                "circle": [
                  "P20",
                  "P22"
                ]
              },
              {
                "circle": [
                  "P20",
                  "P23"
                ]
              },
              {
                "segment": [
                  "P24",
                  "P25"
                ],
                "dashed": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ]
              },
              {
                "arrow": [
                  "P28",
                  "P29"
                ]
              },
              {
                "note": [
                  "P20"
                ],
                "label": "✱",
                "hl": true
              },
              {
                "note": [
                  "P30"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P31"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P32"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P33"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "green",
                "label": "surface du sol"
              },
              {
                "fill": "brown",
                "label": "roches du sous-sol"
              },
              {
                "fill": "grey",
                "label": "habitations"
              },
              {
                "line": "dashed",
                "label": "verticale du foyer"
              }
            ],
            "alt": "Bloc-diagramme d'un séisme : la face avant est une coupe du sous-sol, le dessus est la surface du sol avec des maisons. 1 : au centre des cercles, sur le trait incliné ; 2 : à la surface, juste au-dessus ; 3 : le trait incliné qui coupe le bloc ; 4 : les cercles ; 5 : les flèches de chaque côté.",
            "caption": "Bloc-diagramme d'un séisme à légender",
            "sketch": true
          },
          "options": [
            "Une coupe du sous-sol, comme le schéma de la leçon",
            "La surface du sol, vue d'avion",
            "Le dessus d'une plaque",
            "Une carte du monde"
          ],
          "answer": 0,
          "explanation": "✅ Un bloc-diagramme est un schéma en 3D : sa **face avant** est une **coupe** (comme le schéma en 2D), son **dessus** montre la surface du sol."
        },
        {
          "id": "084b4050-6249-4bf3-b76f-8875bf629796",
          "type": "sort",
          "prompt": "Ce qui provoque le séisme, ou ce que le séisme provoque ?",
          "categories": [
            {
              "id": "cause",
              "label": "⚙️ Cause"
            },
            {
              "id": "csq",
              "label": "💥 Conséquence"
            }
          ],
          "items": [
            {
              "text": "Forces lentes sur les roches",
              "cat": "cause"
            },
            {
              "text": "Énergie accumulée pendant des siècles",
              "cat": "cause"
            },
            {
              "text": "Rupture d'une faille",
              "cat": "cause"
            },
            {
              "text": "Ondes sismiques",
              "cat": "csq"
            },
            {
              "text": "Secousses du sol",
              "cat": "csq"
            },
            {
              "text": "Bâtiments effondrés",
              "cat": "csq"
            },
            {
              "text": "Répliques",
              "cat": "csq"
            }
          ],
          "explanation": "✅ Les forces et l'énergie accumulée mènent à la rupture ; ensuite viennent les ondes, les secousses, les dégâts et les répliques."
        },
        {
          "id": "d6f7eed9-2d34-46d9-83d5-25338346dfbc",
          "type": "mcq",
          "prompt": "D'après le document, combien de temps les failles d'Haïti accumulent-elles de l'énergie avant un séisme ?",
          "docId": "haiti-histoire",
          "options": [
            "des milliards d'années",
            "quelques jours",
            "quelques secondes",
            "des dizaines ou des centaines d'années"
          ],
          "answer": 3,
          "explanation": "✅ L'énergie s'accumule pendant des **dizaines ou des centaines d'années**, puis elle est libérée brusquement."
        },
        {
          "id": "ab834f71-41ff-4c0d-8ae0-8c82f325f728",
          "type": "mcq",
          "prompt": "D'après le document, pourquoi une longue période sans secousse n'est-elle pas rassurante ?",
          "docId": "haiti-histoire",
          "options": [
            "Les plaques se sont arrêtées",
            "Les failles ont disparu",
            "L'énergie continue de s'accumuler dans les roches",
            "Un séisme ne peut arriver qu'une fois"
          ],
          "answer": 2,
          "explanation": "✅ Pas de secousse ne veut pas dire pas d'activité : l'énergie s'**accumule** lentement, et plus le temps passe, plus un grand séisme devient probable."
        }
      ]
    },
    {
      "id": 3,
      "title": "Deux types de volcans",
      "subtitle": "Effusif ou explosif",
      "icon": "🌋",
      "color": "#DC2626",
      "lesson": {
        "title": "Lave fluide, lave visqueuse",
        "points": [
          "Volcan **effusif** (peu dangereux) :\n- lave **fluide** (liquide) ;\n- les gaz s'échappent facilement : peu d'explosions ;\n- la lave s'écoule en **coulées**, souvent par une **fissure** ;\n- exemple : les volcans d'**Islande**.",
          "Volcan **explosif** (très dangereux) :\n- lave **visqueuse** (pâteuse), qui sort du **cratère** ;\n- elle forme un **dôme** qui, en refroidissant, **bouche** la cheminée ;\n- les **gaz** restent piégés, la pression monte : **explosion** ;\n- exemple : le **mont St Helens** (États-Unis).",
          "Une **nuée ardente** : un mélange de **cendres** et de **gaz** à très haute température, qui dévale les pentes du volcan. C'est elle qui rend les volcans explosifs si dangereux."
        ],
        "examples": [
          "Mont St Helens, 18 mai 1980 : une explosion arrache le sommet du volcan."
        ],
        "tables": [
          {
            "rows": [
              [
                "",
                "Effusif",
                "Explosif"
              ],
              [
                "Lave",
                "fluide",
                "visqueuse"
              ],
              [
                "Explosions",
                "réduites",
                "énormes"
              ],
              [
                "Sortie de la lave",
                "coulées",
                "dôme, nuées ardentes"
              ],
              [
                "Lieu d'émission",
                "fissure",
                "cratère"
              ],
              [
                "Exemple",
                "Islande",
                "mont St Helens"
              ]
            ],
            "head": 1,
            "caption": "Deux types de volcanisme",
            "alt": "Tableau des deux types de volcanisme. Effusif : lave fluide, explosions réduites, coulées, sortie par une fissure, exemple l'Islande. Explosif : lave visqueuse, explosions énormes, dôme et nuées ardentes, sortie par le cratère, exemple le mont St Helens."
          }
        ]
      },
      "exercises": [
        {
          "id": "c4d44833-8619-4875-b4f6-04d7c12add9f",
          "type": "mcq",
          "prompt": "Comment est la lave d'un volcan effusif ?",
          "options": [
            "solide",
            "fluide",
            "visqueuse",
            "pâteuse"
          ],
          "answer": 1,
          "explanation": "✅ Lave **fluide** : les gaz s'échappent facilement et la lave s'écoule en coulées."
        },
        {
          "id": "460ce954-d001-46ca-bb47-b2dd990c07e4",
          "type": "sort",
          "prompt": "Effusif ou explosif ?",
          "categories": [
            {
              "id": "eff",
              "label": "🌊 Effusif"
            },
            {
              "id": "exp",
              "label": "💥 Explosif"
            }
          ],
          "items": [
            {
              "text": "Lave fluide",
              "cat": "eff"
            },
            {
              "text": "Coulées de lave",
              "cat": "eff"
            },
            {
              "text": "Gaz qui s'échappent facilement",
              "cat": "eff"
            },
            {
              "text": "Fissure",
              "cat": "eff"
            },
            {
              "text": "Lave visqueuse",
              "cat": "exp"
            },
            {
              "text": "Dôme",
              "cat": "exp"
            },
            {
              "text": "Gaz piégés",
              "cat": "exp"
            },
            {
              "text": "Nuée ardente",
              "cat": "exp"
            }
          ],
          "explanation": "✅ Lave fluide : les gaz s'échappent, la lave coule (effusif). Lave visqueuse : un dôme piège les gaz, jusqu'à l'explosion (explosif)."
        },
        {
          "id": "75aa6416-0c82-4680-9c49-4fed8bcd720f",
          "type": "mcq",
          "prompt": "Sur le schéma, quel volcan est explosif ?",
          "figure": {
            "w": 16,
            "h": 7,
            "points": {
              "P0": [
                0,
                5.9,
                "hidden"
              ],
              "P1": [
                16,
                5.9,
                "hidden"
              ],
              "P2": [
                16,
                7,
                "hidden"
              ],
              "P3": [
                0,
                7,
                "hidden"
              ],
              "P4": [
                0.4,
                5.9,
                "hidden"
              ],
              "P5": [
                3.5,
                4.3,
                "hidden"
              ],
              "P6": [
                4.5,
                4.3,
                "hidden"
              ],
              "P7": [
                7.6,
                5.9,
                "hidden"
              ],
              "P8": [
                3.55,
                4.35,
                "hidden"
              ],
              "P9": [
                3.85,
                4.35,
                "hidden"
              ],
              "P10": [
                1.6,
                5.9,
                "hidden"
              ],
              "P11": [
                1,
                5.9,
                "hidden"
              ],
              "P12": [
                4.15,
                4.35,
                "hidden"
              ],
              "P13": [
                4.45,
                4.35,
                "hidden"
              ],
              "P14": [
                6.9,
                5.9,
                "hidden"
              ],
              "P15": [
                6.3,
                5.9,
                "hidden"
              ],
              "P16": [
                3.85,
                4.3,
                "hidden"
              ],
              "P17": [
                4,
                3.7,
                "hidden"
              ],
              "P18": [
                4.15,
                4.3,
                "hidden"
              ],
              "P19": [
                8,
                5.9,
                "hidden"
              ],
              "P20": [
                10.8,
                2,
                "hidden"
              ],
              "P21": [
                11.6,
                2,
                "hidden"
              ],
              "P22": [
                14.4,
                5.9,
                "hidden"
              ],
              "P23": [
                10.95,
                1.55,
                "hidden"
              ],
              "P24": [
                11.2,
                1.4,
                "hidden"
              ],
              "P25": [
                11.45,
                1.55,
                "hidden"
              ],
              "P26": [
                11.7,
                2.3,
                "hidden"
              ],
              "P27": [
                12.6,
                2.6,
                "hidden"
              ],
              "P28": [
                13.5,
                3.6,
                "hidden"
              ],
              "P29": [
                14.6,
                4.8,
                "hidden"
              ],
              "P30": [
                14.8,
                5.6,
                "hidden"
              ],
              "P31": [
                13.8,
                5.5,
                "hidden"
              ],
              "P32": [
                12.9,
                4.6,
                "hidden"
              ],
              "P33": [
                12.1,
                3.4,
                "hidden"
              ],
              "P34": [
                12.1,
                2.9,
                "hidden"
              ],
              "P35": [
                14.2,
                5.3,
                "hidden"
              ],
              "P36": [
                4,
                6.75,
                "hidden"
              ],
              "P37": [
                11.2,
                6.75,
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
                  "P4",
                  "P5",
                  "P6",
                  "P7"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P8",
                  "P9",
                  "P10",
                  "P11"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P16",
                  "P17",
                  "P18"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P19",
                  "P20",
                  "P21",
                  "P22"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P20",
                  "P23",
                  "P24",
                  "P25",
                  "P21"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P26",
                  "P27",
                  "P28",
                  "P29",
                  "P30",
                  "P31",
                  "P32",
                  "P33"
                ],
                "fill": "grey"
              },
              {
                "arrow": [
                  "P34",
                  "P35"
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
                "note": [
                  "P36"
                ],
                "label": "A",
                "hl": true
              },
              {
                "note": [
                  "P37"
                ],
                "label": "B",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "sand",
                "label": "édifice volcanique"
              },
              {
                "fill": "red",
                "label": "lave"
              },
              {
                "fill": "grey",
                "label": "cendres et gaz très chauds"
              },
              {
                "arrow": "dashed",
                "label": "descente le long de la pente"
              }
            ],
            "alt": "Deux volcans. A : un volcan large et aplati ; de la lave rouge s'écoule en longues coulées sur ses deux pentes. B : un volcan pentu ; au sommet, une bosse de lave bouche le cratère, et un nuage de cendres et de gaz très chauds dévale la pente.",
            "caption": "Deux volcans, deux types d'éruptions",
            "sketch": true
          },
          "options": [
            "Le volcan A",
            "Le volcan B"
          ],
          "answer": 1,
          "explanation": "✅ Le volcan **B** a un **dôme** au sommet et une **nuée ardente** sur sa pente ; le volcan A laisse couler sa lave fluide en coulées."
        },
        {
          "id": "f297f30b-16bb-4282-a10a-70fe31b270d4",
          "type": "mcq",
          "prompt": "Sur le schéma, comment sort la lave du volcan A ?",
          "figure": {
            "w": 16,
            "h": 7,
            "points": {
              "P0": [
                0,
                5.9,
                "hidden"
              ],
              "P1": [
                16,
                5.9,
                "hidden"
              ],
              "P2": [
                16,
                7,
                "hidden"
              ],
              "P3": [
                0,
                7,
                "hidden"
              ],
              "P4": [
                0.4,
                5.9,
                "hidden"
              ],
              "P5": [
                3.5,
                4.3,
                "hidden"
              ],
              "P6": [
                4.5,
                4.3,
                "hidden"
              ],
              "P7": [
                7.6,
                5.9,
                "hidden"
              ],
              "P8": [
                3.55,
                4.35,
                "hidden"
              ],
              "P9": [
                3.85,
                4.35,
                "hidden"
              ],
              "P10": [
                1.6,
                5.9,
                "hidden"
              ],
              "P11": [
                1,
                5.9,
                "hidden"
              ],
              "P12": [
                4.15,
                4.35,
                "hidden"
              ],
              "P13": [
                4.45,
                4.35,
                "hidden"
              ],
              "P14": [
                6.9,
                5.9,
                "hidden"
              ],
              "P15": [
                6.3,
                5.9,
                "hidden"
              ],
              "P16": [
                3.85,
                4.3,
                "hidden"
              ],
              "P17": [
                4,
                3.7,
                "hidden"
              ],
              "P18": [
                4.15,
                4.3,
                "hidden"
              ],
              "P19": [
                8,
                5.9,
                "hidden"
              ],
              "P20": [
                10.8,
                2,
                "hidden"
              ],
              "P21": [
                11.6,
                2,
                "hidden"
              ],
              "P22": [
                14.4,
                5.9,
                "hidden"
              ],
              "P23": [
                10.95,
                1.55,
                "hidden"
              ],
              "P24": [
                11.2,
                1.4,
                "hidden"
              ],
              "P25": [
                11.45,
                1.55,
                "hidden"
              ],
              "P26": [
                11.7,
                2.3,
                "hidden"
              ],
              "P27": [
                12.6,
                2.6,
                "hidden"
              ],
              "P28": [
                13.5,
                3.6,
                "hidden"
              ],
              "P29": [
                14.6,
                4.8,
                "hidden"
              ],
              "P30": [
                14.8,
                5.6,
                "hidden"
              ],
              "P31": [
                13.8,
                5.5,
                "hidden"
              ],
              "P32": [
                12.9,
                4.6,
                "hidden"
              ],
              "P33": [
                12.1,
                3.4,
                "hidden"
              ],
              "P34": [
                12.1,
                2.9,
                "hidden"
              ],
              "P35": [
                14.2,
                5.3,
                "hidden"
              ],
              "P36": [
                4,
                6.75,
                "hidden"
              ],
              "P37": [
                11.2,
                6.75,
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
                  "P4",
                  "P5",
                  "P6",
                  "P7"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P8",
                  "P9",
                  "P10",
                  "P11"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P12",
                  "P13",
                  "P14",
                  "P15"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P16",
                  "P17",
                  "P18"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P19",
                  "P20",
                  "P21",
                  "P22"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P20",
                  "P23",
                  "P24",
                  "P25",
                  "P21"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P26",
                  "P27",
                  "P28",
                  "P29",
                  "P30",
                  "P31",
                  "P32",
                  "P33"
                ],
                "fill": "grey"
              },
              {
                "arrow": [
                  "P34",
                  "P35"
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
                "note": [
                  "P36"
                ],
                "label": "A",
                "hl": true
              },
              {
                "note": [
                  "P37"
                ],
                "label": "B",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "sand",
                "label": "édifice volcanique"
              },
              {
                "fill": "red",
                "label": "lave"
              },
              {
                "fill": "grey",
                "label": "cendres et gaz très chauds"
              },
              {
                "arrow": "dashed",
                "label": "descente le long de la pente"
              }
            ],
            "alt": "Deux volcans. A : un volcan large et aplati ; de la lave rouge s'écoule en longues coulées sur ses deux pentes. B : un volcan pentu ; au sommet, une bosse de lave bouche le cratère, et un nuage de cendres et de gaz très chauds dévale la pente.",
            "caption": "Deux volcans, deux types d'éruptions",
            "sketch": true
          },
          "options": [
            "En nuée ardente",
            "En un dôme qui bouche le cratère",
            "En longues coulées"
          ],
          "answer": 2,
          "explanation": "✅ Le volcan A est **effusif** : sa lave fluide s'écoule en **coulées**."
        },
        {
          "id": "13f79f52-d55a-412a-a938-705271391801",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "dôme",
              "right": "lave visqueuse qui bouche la cheminée"
            },
            {
              "left": "nuée ardente",
              "right": "cendres et gaz brûlants qui dévalent la pente"
            },
            {
              "left": "coulée",
              "right": "lave fluide qui s'écoule"
            },
            {
              "left": "cratère",
              "right": "ouverture au sommet du volcan"
            },
            {
              "left": "cheminée",
              "right": "conduit où monte le magma"
            }
          ],
          "explanation": "✅ Le **dôme** bouche la **cheminée** ; quand il saute, une **nuée ardente** peut dévaler les pentes."
        },
        {
          "id": "e76a6817-f00c-4464-9f8d-a309d7d7ef0a",
          "type": "order",
          "prompt": "Remets dans l'ordre une éruption explosive.",
          "words": [
            "La lave visqueuse sort du cratère",
            "Elle forme un dôme",
            "Le dôme bouche la cheminée",
            "Les gaz restent piégés",
            "La pression monte : explosion",
            "Une nuée ardente dévale la pente"
          ],
          "explanation": "✅ Le dôme piège les gaz ; la pression monte jusqu'à l'**explosion**, qui libère une **nuée ardente**.",
          "translation": "La lave visqueuse bouche la cheminée, les gaz s'accumulent, et le volcan explose."
        },
        {
          "id": "208d0f5f-a6fa-4bfb-a6df-e7169ff68cd0",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un mélange de cendres et de gaz très chauds qui dévale la pente est une ___ ardente.",
          "answers": [
            "nuée"
          ],
          "explanation": "✅ Une **nuée ardente** : elle dévale les pentes à grande vitesse."
        },
        {
          "id": "4fbb68fc-86ee-473f-a9cc-27f7e39b85ef",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Dans un volcan effusif, la lave est ___.",
          "answers": [
            "fluide",
            "liquide"
          ],
          "explanation": "✅ Lave **fluide** (liquide) dans un volcan effusif ; lave visqueuse dans un volcan explosif."
        },
        {
          "id": "2f3b3128-408b-4378-a838-7d7ba1ad128c",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Dans",
            "un",
            "volcan",
            "explosif",
            ",",
            "la",
            "lave",
            "fluide",
            "forme",
            "un",
            "dôme",
            "."
          ],
          "wrongIndex": 7,
          "correction": "visqueuse",
          "explanation": "✅ C'est la lave **visqueuse** (pâteuse) qui forme un dôme : elle coule mal."
        },
        {
          "id": "79130088-09d5-4f5d-a774-70f0d7c15975",
          "type": "mcq",
          "prompt": "Pourquoi les volcans explosifs sont-ils très dangereux ?",
          "options": [
            "Leur lave fluide coule très loin",
            "Ils n'ont jamais de cratère",
            "Leurs gaz piégés provoquent des explosions et des nuées ardentes",
            "Ils sont toujours sous la mer"
          ],
          "answer": 2,
          "explanation": "✅ Les gaz piégés sous le dôme font **exploser** le volcan, et les **nuées ardentes** détruisent tout sur leur passage."
        },
        {
          "id": "df5239d0-e132-445d-9183-6384939917bb",
          "type": "mcq",
          "prompt": "Le mont St Helens, aux États-Unis, est un volcan…",
          "options": [
            "effusif",
            "explosif"
          ],
          "answer": 1,
          "explanation": "✅ Le mont St Helens est **explosif** : en 1980, une explosion a arraché son sommet. Il se trouve dans la **chaîne des Cascades**, au nord-ouest des États-Unis (et non dans les Rocheuses)."
        },
        {
          "id": "e86bddfa-ce20-404e-ad01-6da455372101",
          "type": "mcq",
          "prompt": "Les volcans d'Islande sont…",
          "options": [
            "effusifs",
            "explosifs"
          ],
          "answer": 0,
          "explanation": "✅ En Islande, la lave est **fluide** et sort souvent par des **fissures** : des volcans **effusifs**."
        }
      ]
    },
    {
      "id": 4,
      "title": "D'où vient la lave ?",
      "subtitle": "Du magma profond au volcan",
      "icon": "🔥",
      "color": "#EA580C",
      "lesson": {
        "title": "Le voyage du magma",
        "points": [
          "Entre **70 et 200 km** de profondeur, une petite partie des roches **fond** : c'est la **fusion partielle**. Il se forme des **gouttes de magma** dans une roche qui reste **solide**.",
          "Le trajet du magma :\n1. des gouttes de roche fondue se forment dans la roche solide ;\n2. elles remontent lentement à travers les **failles** ;\n3. le magma est stocké dans la **chambre magmatique**, entre **5 et 10 km** de profondeur ;\n4. il perd une partie de ses gaz : c'est le **dégazage** ;\n5. il monte par la **cheminée** : c'est l'**éruption** ;\n6. la lave refroidie construit l'**édifice volcanique**.",
          "⚠️ Il n'y a **pas** de couche de roches liquides sous les volcans : les roches profondes sont **solides**, seules quelques gouttes fondent."
        ],
        "examples": [
          "Le magma qui sort à la surface s'appelle la **lave**."
        ],
        "figures": [
          {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                3,
                "hidden"
              ],
              "P1": [
                16,
                3,
                "hidden"
              ],
              "P2": [
                16,
                7.9,
                "hidden"
              ],
              "P3": [
                0,
                7.9,
                "hidden"
              ],
              "P4": [
                16,
                9.6,
                "hidden"
              ],
              "P5": [
                0,
                9.6,
                "hidden"
              ],
              "P6": [
                5,
                3,
                "hidden"
              ],
              "P7": [
                7.5,
                1.15,
                "hidden"
              ],
              "P8": [
                8,
                1.4,
                "hidden"
              ],
              "P9": [
                8.5,
                1.15,
                "hidden"
              ],
              "P10": [
                11,
                3,
                "hidden"
              ],
              "P11": [
                9.65,
                5.15,
                "hidden"
              ],
              "P12": [
                9.487,
                5.389,
                "hidden"
              ],
              "P13": [
                9.029,
                5.58,
                "hidden"
              ],
              "P14": [
                8.367,
                5.686,
                "hidden"
              ],
              "P15": [
                7.633,
                5.686,
                "hidden"
              ],
              "P16": [
                6.971,
                5.58,
                "hidden"
              ],
              "P17": [
                6.513,
                5.389,
                "hidden"
              ],
              "P18": [
                6.35,
                5.15,
                "hidden"
              ],
              "P19": [
                6.513,
                4.911,
                "hidden"
              ],
              "P20": [
                6.971,
                4.72,
                "hidden"
              ],
              "P21": [
                7.633,
                4.614,
                "hidden"
              ],
              "P22": [
                8.367,
                4.614,
                "hidden"
              ],
              "P23": [
                9.029,
                4.72,
                "hidden"
              ],
              "P24": [
                9.487,
                4.911,
                "hidden"
              ],
              "P25": [
                7.82,
                4.7,
                "hidden"
              ],
              "P26": [
                8.18,
                4.7,
                "hidden"
              ],
              "P27": [
                8.14,
                1.38,
                "hidden"
              ],
              "P28": [
                7.86,
                1.38,
                "hidden"
              ],
              "P29": [
                7.1,
                5.55,
                "hidden"
              ],
              "P30": [
                6.2,
                7.9,
                "hidden"
              ],
              "P31": [
                8,
                5.7,
                "hidden"
              ],
              "P32": [
                8.3,
                7.9,
                "hidden"
              ],
              "P33": [
                8.9,
                5.55,
                "hidden"
              ],
              "P34": [
                9.8,
                7.9,
                "hidden"
              ],
              "P35": [
                8.27,
                7.6,
                "hidden"
              ],
              "P36": [
                8.07,
                5.95,
                "hidden"
              ],
              "P37": [
                5.6,
                8.15,
                "hidden"
              ],
              "P38": [
                5.75,
                8.3,
                "hidden"
              ],
              "P39": [
                5.6,
                8.45,
                "hidden"
              ],
              "P40": [
                5.45,
                8.3,
                "hidden"
              ],
              "P41": [
                6.9,
                8.4,
                "hidden"
              ],
              "P42": [
                7.05,
                8.55,
                "hidden"
              ],
              "P43": [
                6.9,
                8.7,
                "hidden"
              ],
              "P44": [
                6.75,
                8.55,
                "hidden"
              ],
              "P45": [
                8,
                8.1,
                "hidden"
              ],
              "P46": [
                8.15,
                8.25,
                "hidden"
              ],
              "P47": [
                8,
                8.4,
                "hidden"
              ],
              "P48": [
                7.85,
                8.25,
                "hidden"
              ],
              "P49": [
                9.2,
                8.4,
                "hidden"
              ],
              "P50": [
                9.35,
                8.55,
                "hidden"
              ],
              "P51": [
                9.2,
                8.7,
                "hidden"
              ],
              "P52": [
                9.05,
                8.55,
                "hidden"
              ],
              "P53": [
                10.4,
                8.15,
                "hidden"
              ],
              "P54": [
                10.55,
                8.3,
                "hidden"
              ],
              "P55": [
                10.4,
                8.45,
                "hidden"
              ],
              "P56": [
                10.25,
                8.3,
                "hidden"
              ],
              "P57": [
                7.4,
                8.45,
                "hidden"
              ],
              "P58": [
                7.55,
                8.6,
                "hidden"
              ],
              "P59": [
                7.4,
                8.75,
                "hidden"
              ],
              "P60": [
                7.25,
                8.6,
                "hidden"
              ],
              "P61": [
                13.2,
                1.75,
                "hidden"
              ],
              "P62": [
                3.3,
                1.75,
                "hidden"
              ],
              "P63": [
                4.75,
                1.85,
                "hidden"
              ],
              "P64": [
                7.75,
                2.6,
                "hidden"
              ],
              "P65": [
                11.75,
                4.95,
                "hidden"
              ],
              "P66": [
                11.75,
                5.6,
                "hidden"
              ],
              "P67": [
                4.4,
                5.2,
                "hidden"
              ],
              "P68": [
                11,
                7,
                "hidden"
              ],
              "P69": [
                9,
                9.15,
                "hidden"
              ],
              "P70": [
                2.2,
                9.15,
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
                  "P6",
                  "P7",
                  "P8",
                  "P9",
                  "P10"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15",
                  "P16",
                  "P17",
                  "P18",
                  "P19",
                  "P20",
                  "P21",
                  "P22",
                  "P23",
                  "P24"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P29",
                  "P30"
                ]
              },
              {
                "segment": [
                  "P31",
                  "P32"
                ]
              },
              {
                "segment": [
                  "P33",
                  "P34"
                ]
              },
              {
                "arrow": [
                  "P35",
                  "P36"
                ],
                "dashed": true
              },
              {
                "area": [
                  "P37",
                  "P38",
                  "P39",
                  "P40"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P41",
                  "P42",
                  "P43",
                  "P44"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P45",
                  "P46",
                  "P47",
                  "P48"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P49",
                  "P50",
                  "P51",
                  "P52"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P53",
                  "P54",
                  "P55",
                  "P56"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P57",
                  "P58",
                  "P59",
                  "P60"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P1"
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
                  "P3",
                  "P2"
                ],
                "dashed": true
              },
              {
                "note": [
                  "P61"
                ],
                "label": "Édifice volcanique"
              },
              {
                "note": [
                  "P62"
                ],
                "label": "Cheminée"
              },
              {
                "segment": [
                  "P63",
                  "P64"
                ]
              },
              {
                "note": [
                  "P65"
                ],
                "label": "Chambre"
              },
              {
                "note": [
                  "P66"
                ],
                "label": "magmatique"
              },
              {
                "note": [
                  "P67"
                ],
                "label": "5 à 10 km"
              },
              {
                "note": [
                  "P68"
                ],
                "label": "Failles"
              },
              {
                "note": [
                  "P69"
                ],
                "label": "Zone de fusion partielle"
              },
              {
                "note": [
                  "P70"
                ],
                "label": "70 à 200 km"
              }
            ],
            "legend": [
              {
                "fill": "red",
                "label": "magma"
              },
              {
                "fill": "brown",
                "label": "roches solides"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              },
              {
                "line": "dashed",
                "label": "limite de la zone de fusion"
              }
            ],
            "alt": "Coupe sous un volcan : en bas, la zone de fusion partielle (70 à 200 km de profondeur), où se forment des gouttes de magma ; des failles les font remonter jusqu'à la chambre magmatique (5 à 10 km) ; de là, le magma monte par la cheminée jusqu'au cratère de l'édifice volcanique.",
            "caption": "D'où vient la lave ? (schéma non à l'échelle)",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "984c75d6-2cee-497e-bfed-1e36a62b89d1",
          "type": "order",
          "prompt": "Remets dans l'ordre le trajet du magma.",
          "words": [
            "Formation de gouttes de magma",
            "Remontée lente par les failles",
            "Stockage dans la chambre magmatique",
            "Dégazage",
            "Éruption",
            "Construction de l'édifice volcanique"
          ],
          "explanation": "✅ Le magma naît en profondeur, monte, s'arrête dans la chambre magmatique, perd ses gaz, puis sort : la lave construit le volcan.",
          "translation": "Le magma va de la zone de fusion partielle jusqu'au cratère, en passant par la chambre magmatique."
        },
        {
          "id": "ed0b5ec0-e205-4a41-94bd-d15afe460080",
          "type": "mcq",
          "prompt": "À quelle profondeur se forment les gouttes de magma ?",
          "options": [
            "entre 70 et 200 km",
            "entre 5 et 10 km",
            "au centre de la Terre",
            "à moins de 1 km"
          ],
          "answer": 0,
          "explanation": "✅ La **fusion partielle** a lieu entre **70 et 200 km** de profondeur."
        },
        {
          "id": "d6ad4315-f46f-4cd9-baae-fd1aeae09949",
          "type": "mcq",
          "prompt": "À quelle profondeur se trouve la chambre magmatique ?",
          "options": [
            "à la surface",
            "entre 5 et 10 km",
            "à 1 000 km",
            "entre 70 et 200 km"
          ],
          "answer": 1,
          "explanation": "✅ La **chambre magmatique** stocke le magma à quelques kilomètres sous le volcan : **5 à 10 km**."
        },
        {
          "id": "23f3d46f-67b3-4a40-861c-588c6557ea43",
          "type": "match",
          "prompt": "Légende la coupe : relie chaque numéro à son nom.",
          "figure": {
            "w": 16,
            "h": 9.6,
            "points": {
              "P0": [
                0,
                3,
                "hidden"
              ],
              "P1": [
                16,
                3,
                "hidden"
              ],
              "P2": [
                16,
                7.9,
                "hidden"
              ],
              "P3": [
                0,
                7.9,
                "hidden"
              ],
              "P4": [
                16,
                9.6,
                "hidden"
              ],
              "P5": [
                0,
                9.6,
                "hidden"
              ],
              "P6": [
                5,
                3,
                "hidden"
              ],
              "P7": [
                7.5,
                1.15,
                "hidden"
              ],
              "P8": [
                8,
                1.4,
                "hidden"
              ],
              "P9": [
                8.5,
                1.15,
                "hidden"
              ],
              "P10": [
                11,
                3,
                "hidden"
              ],
              "P11": [
                9.65,
                5.15,
                "hidden"
              ],
              "P12": [
                9.487,
                5.389,
                "hidden"
              ],
              "P13": [
                9.029,
                5.58,
                "hidden"
              ],
              "P14": [
                8.367,
                5.686,
                "hidden"
              ],
              "P15": [
                7.633,
                5.686,
                "hidden"
              ],
              "P16": [
                6.971,
                5.58,
                "hidden"
              ],
              "P17": [
                6.513,
                5.389,
                "hidden"
              ],
              "P18": [
                6.35,
                5.15,
                "hidden"
              ],
              "P19": [
                6.513,
                4.911,
                "hidden"
              ],
              "P20": [
                6.971,
                4.72,
                "hidden"
              ],
              "P21": [
                7.633,
                4.614,
                "hidden"
              ],
              "P22": [
                8.367,
                4.614,
                "hidden"
              ],
              "P23": [
                9.029,
                4.72,
                "hidden"
              ],
              "P24": [
                9.487,
                4.911,
                "hidden"
              ],
              "P25": [
                7.82,
                4.7,
                "hidden"
              ],
              "P26": [
                8.18,
                4.7,
                "hidden"
              ],
              "P27": [
                8.14,
                1.38,
                "hidden"
              ],
              "P28": [
                7.86,
                1.38,
                "hidden"
              ],
              "P29": [
                7.1,
                5.55,
                "hidden"
              ],
              "P30": [
                6.2,
                7.9,
                "hidden"
              ],
              "P31": [
                8,
                5.7,
                "hidden"
              ],
              "P32": [
                8.3,
                7.9,
                "hidden"
              ],
              "P33": [
                8.9,
                5.55,
                "hidden"
              ],
              "P34": [
                9.8,
                7.9,
                "hidden"
              ],
              "P35": [
                8.27,
                7.6,
                "hidden"
              ],
              "P36": [
                8.07,
                5.95,
                "hidden"
              ],
              "P37": [
                5.6,
                8.15,
                "hidden"
              ],
              "P38": [
                5.75,
                8.3,
                "hidden"
              ],
              "P39": [
                5.6,
                8.45,
                "hidden"
              ],
              "P40": [
                5.45,
                8.3,
                "hidden"
              ],
              "P41": [
                6.9,
                8.4,
                "hidden"
              ],
              "P42": [
                7.05,
                8.55,
                "hidden"
              ],
              "P43": [
                6.9,
                8.7,
                "hidden"
              ],
              "P44": [
                6.75,
                8.55,
                "hidden"
              ],
              "P45": [
                8,
                8.1,
                "hidden"
              ],
              "P46": [
                8.15,
                8.25,
                "hidden"
              ],
              "P47": [
                8,
                8.4,
                "hidden"
              ],
              "P48": [
                7.85,
                8.25,
                "hidden"
              ],
              "P49": [
                9.2,
                8.4,
                "hidden"
              ],
              "P50": [
                9.35,
                8.55,
                "hidden"
              ],
              "P51": [
                9.2,
                8.7,
                "hidden"
              ],
              "P52": [
                9.05,
                8.55,
                "hidden"
              ],
              "P53": [
                10.4,
                8.15,
                "hidden"
              ],
              "P54": [
                10.55,
                8.3,
                "hidden"
              ],
              "P55": [
                10.4,
                8.45,
                "hidden"
              ],
              "P56": [
                10.25,
                8.3,
                "hidden"
              ],
              "P57": [
                7.4,
                8.45,
                "hidden"
              ],
              "P58": [
                7.55,
                8.6,
                "hidden"
              ],
              "P59": [
                7.4,
                8.75,
                "hidden"
              ],
              "P60": [
                7.25,
                8.6,
                "hidden"
              ],
              "P61": [
                10.6,
                1.75,
                "hidden"
              ],
              "P62": [
                8.55,
                2.75,
                "hidden"
              ],
              "P63": [
                10.15,
                5.35,
                "hidden"
              ],
              "P64": [
                10.05,
                7.1,
                "hidden"
              ],
              "P65": [
                12.5,
                8.95,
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
                  "P6",
                  "P7",
                  "P8",
                  "P9",
                  "P10"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P11",
                  "P12",
                  "P13",
                  "P14",
                  "P15",
                  "P16",
                  "P17",
                  "P18",
                  "P19",
                  "P20",
                  "P21",
                  "P22",
                  "P23",
                  "P24"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P29",
                  "P30"
                ]
              },
              {
                "segment": [
                  "P31",
                  "P32"
                ]
              },
              {
                "segment": [
                  "P33",
                  "P34"
                ]
              },
              {
                "arrow": [
                  "P35",
                  "P36"
                ],
                "dashed": true
              },
              {
                "area": [
                  "P37",
                  "P38",
                  "P39",
                  "P40"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P41",
                  "P42",
                  "P43",
                  "P44"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P45",
                  "P46",
                  "P47",
                  "P48"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P49",
                  "P50",
                  "P51",
                  "P52"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P53",
                  "P54",
                  "P55",
                  "P56"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P57",
                  "P58",
                  "P59",
                  "P60"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P6"
                ]
              },
              {
                "segment": [
                  "P10",
                  "P1"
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
                  "P3",
                  "P2"
                ],
                "dashed": true
              },
              {
                "note": [
                  "P61"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P62"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P63"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P64"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P65"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "red",
                "label": "magma"
              },
              {
                "fill": "brown",
                "label": "roches solides"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              }
            ],
            "alt": "Coupe sous un volcan à légender : 1 le relief du volcan ; 2 le conduit étroit qui monte jusqu'au cratère ; 3 la poche de magma ; 4 les cassures sous la poche ; 5 la couche profonde où se forment des gouttes de magma.",
            "caption": "Légende la coupe du volcan (non à l'échelle)",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "édifice volcanique"
            },
            {
              "left": "2",
              "right": "cheminée"
            },
            {
              "left": "3",
              "right": "chambre magmatique"
            },
            {
              "left": "4",
              "right": "failles"
            },
            {
              "left": "5",
              "right": "zone de fusion partielle"
            }
          ],
          "explanation": "✅ Du bas vers le haut :\n- zone de fusion partielle (5) ;\n- failles (4) ;\n- chambre magmatique (3) ;\n- cheminée (2) ;\n- édifice volcanique (1)."
        },
        {
          "id": "b9f7b449-1c21-489c-972c-866bca1ac096",
          "type": "match",
          "prompt": "Légende le bloc-diagramme : relie chaque numéro à son nom.",
          "figure": {
            "w": 17.6,
            "h": 10.6,
            "points": {
              "P0": [
                0.3,
                3.2,
                "hidden"
              ],
              "P1": [
                14.4,
                3.2,
                "hidden"
              ],
              "P2": [
                17.2,
                1,
                "hidden"
              ],
              "P3": [
                3.1,
                1,
                "hidden"
              ],
              "P4": [
                17.2,
                6.6,
                "hidden"
              ],
              "P5": [
                14.4,
                8.8,
                "hidden"
              ],
              "P6": [
                17.2,
                8.2,
                "hidden"
              ],
              "P7": [
                14.4,
                10.4,
                "hidden"
              ],
              "P8": [
                0.3,
                8.8,
                "hidden"
              ],
              "P9": [
                0.3,
                10.4,
                "hidden"
              ],
              "P10": [
                4.6,
                3.2,
                "hidden"
              ],
              "P11": [
                6.6,
                1,
                "hidden"
              ],
              "P12": [
                7,
                1.2,
                "hidden"
              ],
              "P13": [
                7.4,
                1,
                "hidden"
              ],
              "P14": [
                9.4,
                3.2,
                "hidden"
              ],
              "P15": [
                8.6,
                5.7,
                "hidden"
              ],
              "P16": [
                8.442,
                5.939,
                "hidden"
              ],
              "P17": [
                7.998,
                6.13,
                "hidden"
              ],
              "P18": [
                7.356,
                6.236,
                "hidden"
              ],
              "P19": [
                6.644,
                6.236,
                "hidden"
              ],
              "P20": [
                6.002,
                6.13,
                "hidden"
              ],
              "P21": [
                5.558,
                5.939,
                "hidden"
              ],
              "P22": [
                5.4,
                5.7,
                "hidden"
              ],
              "P23": [
                5.558,
                5.461,
                "hidden"
              ],
              "P24": [
                6.002,
                5.27,
                "hidden"
              ],
              "P25": [
                6.644,
                5.164,
                "hidden"
              ],
              "P26": [
                7.356,
                5.164,
                "hidden"
              ],
              "P27": [
                7.998,
                5.27,
                "hidden"
              ],
              "P28": [
                8.442,
                5.461,
                "hidden"
              ],
              "P29": [
                6.83,
                5.25,
                "hidden"
              ],
              "P30": [
                7.17,
                5.25,
                "hidden"
              ],
              "P31": [
                7.14,
                1.18,
                "hidden"
              ],
              "P32": [
                6.86,
                1.18,
                "hidden"
              ],
              "P33": [
                6.1,
                6.1,
                "hidden"
              ],
              "P34": [
                5.3,
                8.8,
                "hidden"
              ],
              "P35": [
                7,
                6.25,
                "hidden"
              ],
              "P36": [
                7.3,
                8.8,
                "hidden"
              ],
              "P37": [
                7.9,
                6.1,
                "hidden"
              ],
              "P38": [
                8.8,
                8.8,
                "hidden"
              ],
              "P39": [
                7.27,
                8.5,
                "hidden"
              ],
              "P40": [
                7.06,
                6.5,
                "hidden"
              ],
              "P41": [
                4.8,
                9.15,
                "hidden"
              ],
              "P42": [
                4.95,
                9.3,
                "hidden"
              ],
              "P43": [
                4.8,
                9.45,
                "hidden"
              ],
              "P44": [
                4.65,
                9.3,
                "hidden"
              ],
              "P45": [
                6.2,
                9.55,
                "hidden"
              ],
              "P46": [
                6.35,
                9.7,
                "hidden"
              ],
              "P47": [
                6.2,
                9.85,
                "hidden"
              ],
              "P48": [
                6.05,
                9.7,
                "hidden"
              ],
              "P49": [
                7.4,
                9.1,
                "hidden"
              ],
              "P50": [
                7.55,
                9.25,
                "hidden"
              ],
              "P51": [
                7.4,
                9.4,
                "hidden"
              ],
              "P52": [
                7.25,
                9.25,
                "hidden"
              ],
              "P53": [
                8.7,
                9.5,
                "hidden"
              ],
              "P54": [
                8.85,
                9.65,
                "hidden"
              ],
              "P55": [
                8.7,
                9.8,
                "hidden"
              ],
              "P56": [
                8.55,
                9.65,
                "hidden"
              ],
              "P57": [
                10,
                9.15,
                "hidden"
              ],
              "P58": [
                10.15,
                9.3,
                "hidden"
              ],
              "P59": [
                10,
                9.45,
                "hidden"
              ],
              "P60": [
                9.85,
                9.3,
                "hidden"
              ],
              "P61": [
                8.8,
                6.05,
                "hidden"
              ],
              "P62": [
                7.55,
                3.9,
                "hidden"
              ],
              "P63": [
                6.1,
                2.6,
                "hidden"
              ],
              "P64": [
                12.2,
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
                "fill": "green"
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
                "area": [
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P15",
                  "P16",
                  "P17",
                  "P18",
                  "P19",
                  "P20",
                  "P21",
                  "P22",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P29",
                  "P30",
                  "P31",
                  "P32"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P33",
                  "P34"
                ]
              },
              {
                "segment": [
                  "P35",
                  "P36"
                ]
              },
              {
                "segment": [
                  "P37",
                  "P38"
                ]
              },
              {
                "arrow": [
                  "P39",
                  "P40"
                ],
                "dashed": true
              },
              {
                "area": [
                  "P41",
                  "P42",
                  "P43",
                  "P44"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P45",
                  "P46",
                  "P47",
                  "P48"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P49",
                  "P50",
                  "P51",
                  "P52"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P53",
                  "P54",
                  "P55",
                  "P56"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P57",
                  "P58",
                  "P59",
                  "P60"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P14",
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
                  "P10",
                  "P11"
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
                  "P8",
                  "P5"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ],
                "dashed": true
              },
              {
                "note": [
                  "P61"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P62"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P63"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P64"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "green",
                "label": "surface du sol"
              },
              {
                "fill": "brown",
                "label": "roches solides"
              },
              {
                "fill": "red",
                "label": "magma"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              }
            ],
            "alt": "Bloc-diagramme d'un volcan, coupé par le milieu : 1 une poche de magma à quelques kilomètres sous le volcan ; 2 le conduit qui monte de la poche jusqu'au cratère ; 3 le relief du volcan, au-dessus du sol ; 4 la couche profonde où se forment des gouttes de magma.",
            "caption": "Bloc-diagramme d'un volcan à légender",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "chambre magmatique"
            },
            {
              "left": "2",
              "right": "cheminée"
            },
            {
              "left": "3",
              "right": "édifice volcanique"
            },
            {
              "left": "4",
              "right": "zone de fusion partielle"
            }
          ],
          "explanation": "✅ Même trajet qu'en coupe : la face avant du bloc montre la zone de fusion partielle (4), la chambre magmatique (1) et la cheminée (2) ; l'édifice volcanique (3) se dresse sur le dessus."
        },
        {
          "id": "5d08e8d4-95bf-46c6-a1e7-f26863cd03b1",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La formation de gouttes de magma dans une roche solide s'appelle la fusion ___.",
          "answers": [
            "partielle"
          ],
          "explanation": "✅ **Fusion partielle** : seule une petite partie de la roche fond."
        },
        {
          "id": "4db391b4-b153-4b8c-9242-af9ee018c147",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Le magma est stocké dans la ___ magmatique.",
          "answers": [
            "chambre"
          ],
          "explanation": "✅ La **chambre magmatique**, entre 5 et 10 km de profondeur."
        },
        {
          "id": "d9ec632f-b855-4f1e-bf4d-ad39187ed123",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "magma",
            "se",
            "forme",
            "dans",
            "des",
            "roches",
            "liquides",
            ",",
            "entre",
            "70",
            "et",
            "200",
            "km",
            "de",
            "profondeur",
            "."
          ],
          "wrongIndex": 7,
          "correction": "solides",
          "explanation": "✅ Les roches profondes sont **solides** : seules quelques gouttes fondent (fusion partielle)."
        },
        {
          "id": "4627ca56-f35d-49e3-888f-e78605b5581b",
          "type": "mcq",
          "prompt": "Que se passe-t-il lors du dégazage ?",
          "options": [
            "Les gaz se séparent du magma",
            "La roche solide fond",
            "Le volcan s'effondre",
            "La lave refroidit et devient une roche"
          ],
          "answer": 0,
          "explanation": "✅ Le **dégazage** : le magma perd une partie de ses gaz avant l'éruption."
        },
        {
          "id": "94a87fb9-0f36-4699-9486-434e8620d80b",
          "type": "mcq",
          "prompt": "Sur ce bloc-diagramme, où voit-on la chambre magmatique et la cheminée ?",
          "figure": {
            "w": 17.6,
            "h": 10.6,
            "points": {
              "P0": [
                0.3,
                3.2,
                "hidden"
              ],
              "P1": [
                14.4,
                3.2,
                "hidden"
              ],
              "P2": [
                17.2,
                1,
                "hidden"
              ],
              "P3": [
                3.1,
                1,
                "hidden"
              ],
              "P4": [
                17.2,
                6.6,
                "hidden"
              ],
              "P5": [
                14.4,
                8.8,
                "hidden"
              ],
              "P6": [
                17.2,
                8.2,
                "hidden"
              ],
              "P7": [
                14.4,
                10.4,
                "hidden"
              ],
              "P8": [
                0.3,
                8.8,
                "hidden"
              ],
              "P9": [
                0.3,
                10.4,
                "hidden"
              ],
              "P10": [
                4.6,
                3.2,
                "hidden"
              ],
              "P11": [
                6.6,
                1,
                "hidden"
              ],
              "P12": [
                7,
                1.2,
                "hidden"
              ],
              "P13": [
                7.4,
                1,
                "hidden"
              ],
              "P14": [
                9.4,
                3.2,
                "hidden"
              ],
              "P15": [
                8.6,
                5.7,
                "hidden"
              ],
              "P16": [
                8.442,
                5.939,
                "hidden"
              ],
              "P17": [
                7.998,
                6.13,
                "hidden"
              ],
              "P18": [
                7.356,
                6.236,
                "hidden"
              ],
              "P19": [
                6.644,
                6.236,
                "hidden"
              ],
              "P20": [
                6.002,
                6.13,
                "hidden"
              ],
              "P21": [
                5.558,
                5.939,
                "hidden"
              ],
              "P22": [
                5.4,
                5.7,
                "hidden"
              ],
              "P23": [
                5.558,
                5.461,
                "hidden"
              ],
              "P24": [
                6.002,
                5.27,
                "hidden"
              ],
              "P25": [
                6.644,
                5.164,
                "hidden"
              ],
              "P26": [
                7.356,
                5.164,
                "hidden"
              ],
              "P27": [
                7.998,
                5.27,
                "hidden"
              ],
              "P28": [
                8.442,
                5.461,
                "hidden"
              ],
              "P29": [
                6.83,
                5.25,
                "hidden"
              ],
              "P30": [
                7.17,
                5.25,
                "hidden"
              ],
              "P31": [
                7.14,
                1.18,
                "hidden"
              ],
              "P32": [
                6.86,
                1.18,
                "hidden"
              ],
              "P33": [
                6.1,
                6.1,
                "hidden"
              ],
              "P34": [
                5.3,
                8.8,
                "hidden"
              ],
              "P35": [
                7,
                6.25,
                "hidden"
              ],
              "P36": [
                7.3,
                8.8,
                "hidden"
              ],
              "P37": [
                7.9,
                6.1,
                "hidden"
              ],
              "P38": [
                8.8,
                8.8,
                "hidden"
              ],
              "P39": [
                7.27,
                8.5,
                "hidden"
              ],
              "P40": [
                7.06,
                6.5,
                "hidden"
              ],
              "P41": [
                4.8,
                9.15,
                "hidden"
              ],
              "P42": [
                4.95,
                9.3,
                "hidden"
              ],
              "P43": [
                4.8,
                9.45,
                "hidden"
              ],
              "P44": [
                4.65,
                9.3,
                "hidden"
              ],
              "P45": [
                6.2,
                9.55,
                "hidden"
              ],
              "P46": [
                6.35,
                9.7,
                "hidden"
              ],
              "P47": [
                6.2,
                9.85,
                "hidden"
              ],
              "P48": [
                6.05,
                9.7,
                "hidden"
              ],
              "P49": [
                7.4,
                9.1,
                "hidden"
              ],
              "P50": [
                7.55,
                9.25,
                "hidden"
              ],
              "P51": [
                7.4,
                9.4,
                "hidden"
              ],
              "P52": [
                7.25,
                9.25,
                "hidden"
              ],
              "P53": [
                8.7,
                9.5,
                "hidden"
              ],
              "P54": [
                8.85,
                9.65,
                "hidden"
              ],
              "P55": [
                8.7,
                9.8,
                "hidden"
              ],
              "P56": [
                8.55,
                9.65,
                "hidden"
              ],
              "P57": [
                10,
                9.15,
                "hidden"
              ],
              "P58": [
                10.15,
                9.3,
                "hidden"
              ],
              "P59": [
                10,
                9.45,
                "hidden"
              ],
              "P60": [
                9.85,
                9.3,
                "hidden"
              ],
              "P61": [
                8.8,
                6.05,
                "hidden"
              ],
              "P62": [
                7.55,
                3.9,
                "hidden"
              ],
              "P63": [
                6.1,
                2.6,
                "hidden"
              ],
              "P64": [
                12.2,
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
                "fill": "green"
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
                "area": [
                  "P10",
                  "P11",
                  "P12",
                  "P13",
                  "P14"
                ],
                "fill": "sand"
              },
              {
                "area": [
                  "P15",
                  "P16",
                  "P17",
                  "P18",
                  "P19",
                  "P20",
                  "P21",
                  "P22",
                  "P23",
                  "P24",
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P29",
                  "P30",
                  "P31",
                  "P32"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P33",
                  "P34"
                ]
              },
              {
                "segment": [
                  "P35",
                  "P36"
                ]
              },
              {
                "segment": [
                  "P37",
                  "P38"
                ]
              },
              {
                "arrow": [
                  "P39",
                  "P40"
                ],
                "dashed": true
              },
              {
                "area": [
                  "P41",
                  "P42",
                  "P43",
                  "P44"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P45",
                  "P46",
                  "P47",
                  "P48"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P49",
                  "P50",
                  "P51",
                  "P52"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P53",
                  "P54",
                  "P55",
                  "P56"
                ],
                "fill": "red"
              },
              {
                "area": [
                  "P57",
                  "P58",
                  "P59",
                  "P60"
                ],
                "fill": "red"
              },
              {
                "segment": [
                  "P0",
                  "P10"
                ]
              },
              {
                "segment": [
                  "P14",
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
                  "P10",
                  "P11"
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
                  "P8",
                  "P5"
                ],
                "dashed": true
              },
              {
                "segment": [
                  "P5",
                  "P4"
                ],
                "dashed": true
              },
              {
                "note": [
                  "P61"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P62"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P63"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P64"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "legend": [
              {
                "fill": "green",
                "label": "surface du sol"
              },
              {
                "fill": "brown",
                "label": "roches solides"
              },
              {
                "fill": "red",
                "label": "magma"
              },
              {
                "arrow": "dashed",
                "label": "remontée du magma"
              }
            ],
            "alt": "Bloc-diagramme d'un volcan, coupé par le milieu : 1 une poche de magma à quelques kilomètres sous le volcan ; 2 le conduit qui monte de la poche jusqu'au cratère ; 3 le relief du volcan, au-dessus du sol ; 4 la couche profonde où se forment des gouttes de magma.",
            "caption": "Bloc-diagramme d'un volcan à légender",
            "sketch": true
          },
          "options": [
            "Nulle part : elles sont cachées",
            "Sur la face avant, qui est une coupe comme le schéma de la leçon",
            "Sur le dessus, qui montre la surface du sol"
          ],
          "answer": 1,
          "explanation": "✅ La **face avant** d'un bloc-diagramme est une **coupe** : on y retrouve tout le trajet du magma, comme sur le schéma en 2D."
        },
        {
          "id": "bdd05f15-275d-4e3e-9b0c-824ec0e21eca",
          "type": "mcq",
          "prompt": "Par où le magma monte-t-il de la chambre magmatique jusqu'au cratère ?",
          "options": [
            "par la cheminée",
            "par l'épicentre",
            "par une fosse océanique",
            "par la zone de fusion partielle"
          ],
          "answer": 0,
          "explanation": "✅ La **cheminée** relie la chambre magmatique au cratère."
        }
      ]
    },
    {
      "id": 5,
      "title": "Où sont séismes et volcans ?",
      "subtitle": "Lire une carte du monde",
      "icon": "🗺️",
      "color": "#0D9488",
      "lesson": {
        "title": "Aux limites des plaques",
        "points": [
          "Les séismes se produisent surtout :\n- le long des **dorsales** (chaînes de montagnes sous-marines) ;\n- dans les **chaînes de montagnes** comme les **Alpes** et l'**Himalaya** ;\n- **autour du Pacifique**, au niveau des **fosses océaniques**.",
          "Ces zones correspondent aux **limites des plaques** : le déplacement des plaques exerce des forces sur les roches, qui finissent par casser le long des failles.",
          "Les volcans :\n- **effusifs** : surtout au niveau des **dorsales** (Islande, Açores) ;\n- **explosifs** : surtout **autour du Pacifique**, la **ceinture de feu** (Japon, Indonésie, Andes), et aussi aux Antilles (montagne Pelée, en Martinique).",
          "**Haïti** est à la limite de la plaque **nord-américaine** et de la plaque des **Caraïbes**. Le long de la faille d'**Enriquillo**, une **faille horizontale**, les deux plaques glissent l'une contre l'autre."
        ],
        "figures": [
          {
            "map": "world",
            "w": 24,
            "points": {
              "P0": [
                176,
                -39,
                "hidden"
              ],
              "P1": [
                -175,
                -20,
                "hidden"
              ],
              "P2": [
                160,
                -9,
                "hidden"
              ],
              "P3": [
                131,
                -5,
                "hidden"
              ],
              "P4": [
                110,
                -8,
                "hidden"
              ],
              "P5": [
                96,
                2,
                "hidden"
              ],
              "P6": [
                125,
                12,
                "hidden"
              ],
              "P7": [
                124,
                25,
                "hidden"
              ],
              "P8": [
                141,
                37,
                "hidden"
              ],
              "P9": [
                158,
                53,
                "hidden"
              ],
              "P10": [
                -170,
                53,
                "hidden"
              ],
              "P11": [
                -150,
                60,
                "hidden"
              ],
              "P12": [
                -123,
                40,
                "hidden"
              ],
              "P13": [
                -102,
                17,
                "hidden"
              ],
              "P14": [
                -86,
                13,
                "hidden"
              ],
              "P15": [
                -78,
                0,
                "hidden"
              ],
              "P16": [
                -77,
                -12,
                "hidden"
              ],
              "P17": [
                -71,
                -27,
                "hidden"
              ],
              "P18": [
                -74,
                -42,
                "hidden"
              ],
              "P19": [
                -70,
                18,
                "hidden"
              ],
              "P20": [
                -61,
                15,
                "hidden"
              ],
              "P21": [
                -18,
                65,
                "hidden"
              ],
              "P22": [
                -30,
                56,
                "hidden"
              ],
              "P23": [
                -29,
                45,
                "hidden"
              ],
              "P24": [
                -37,
                35,
                "hidden"
              ],
              "P25": [
                -44,
                26,
                "hidden"
              ],
              "P26": [
                -44,
                15,
                "hidden"
              ],
              "P27": [
                -30,
                3,
                "hidden"
              ],
              "P28": [
                -16,
                -4,
                "hidden"
              ],
              "P29": [
                -13,
                -17,
                "hidden"
              ],
              "P30": [
                -14,
                -29,
                "hidden"
              ],
              "P31": [
                -15,
                -40,
                "hidden"
              ],
              "P32": [
                -5,
                -52,
                "hidden"
              ],
              "P33": [
                52,
                13,
                "hidden"
              ],
              "P34": [
                64,
                4,
                "hidden"
              ],
              "P35": [
                67,
                -10,
                "hidden"
              ],
              "P36": [
                69,
                -24,
                "hidden"
              ],
              "P37": [
                54,
                -34,
                "hidden"
              ],
              "P38": [
                38,
                -44,
                "hidden"
              ],
              "P39": [
                82,
                -37,
                "hidden"
              ],
              "P40": [
                100,
                -46,
                "hidden"
              ],
              "P41": [
                120,
                -50,
                "hidden"
              ],
              "P42": [
                -105,
                4,
                "hidden"
              ],
              "P43": [
                -109,
                -14,
                "hidden"
              ],
              "P44": [
                -113,
                -27,
                "hidden"
              ],
              "P45": [
                -115,
                -40,
                "hidden"
              ],
              "P46": [
                -127,
                -53,
                "hidden"
              ],
              "P47": [
                12,
                44,
                "hidden"
              ],
              "P48": [
                29,
                38,
                "hidden"
              ],
              "P49": [
                53,
                31,
                "hidden"
              ],
              "P50": [
                85,
                29,
                "hidden"
              ],
              "P51": [
                158,
                31,
                "hidden"
              ],
              "P52": [
                -52,
                -18,
                "hidden"
              ],
              "P53": [
                2,
                52.5,
                "hidden"
              ],
              "P54": [
                85,
                38,
                "hidden"
              ],
              "P55": [
                -140,
                8,
                "hidden"
              ],
              "P56": [
                -58,
                40,
                "hidden"
              ]
            },
            "draw": [
              {
                "note": [
                  "P0"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P1"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P2"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P3"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P4"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P6"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P7"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P8"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P9"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P10"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P11"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P12"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P13"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P14"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P15"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P16"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P17"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P18"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P19"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P20"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P21"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P22"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P23"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P25"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P26"
                ],
                "label": "✱"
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
                "label": "✱"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "✱"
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
                "label": "✱"
              },
              {
                "note": [
                  "P41"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P42"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P46"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P47"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P48"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P49"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P50"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P51"
                ],
                "label": "Japon",
                "hl": true
              },
              {
                "note": [
                  "P52"
                ],
                "label": "Andes",
                "hl": true
              },
              {
                "note": [
                  "P53"
                ],
                "label": "Alpes",
                "hl": true
              },
              {
                "note": [
                  "P54"
                ],
                "label": "Himalaya",
                "hl": true
              },
              {
                "note": [
                  "P55"
                ],
                "label": "Pacifique",
                "hl": true
              },
              {
                "note": [
                  "P56"
                ],
                "label": "Atlantique",
                "hl": true
              }
            ],
            "legend": [
              {
                "symbol": "✱",
                "label": "zone de nombreux séismes"
              }
            ],
            "alt": "Carte du monde des séismes. Les ✱ forment des alignements : tout autour de l'océan Pacifique (Japon, Indonésie, Andes, Amérique centrale, Alaska), au milieu de l'océan Atlantique, dans l'océan Indien, et des Alpes à l'Himalaya. Presque aucun au centre de l'Afrique, de l'Australie, du Brésil ou de la Russie.",
            "caption": "Où se produisent les séismes ?"
          },
          {
            "map": "world",
            "w": 24,
            "points": {
              "P0": [
                -16,
                70,
                "hidden"
              ],
              "P1": [
                -19,
                64.5,
                "hidden"
              ],
              "P2": [
                -30,
                56,
                "hidden"
              ],
              "P3": [
                -29,
                45,
                "hidden"
              ],
              "P4": [
                -33,
                37,
                "hidden"
              ],
              "P5": [
                -44,
                27,
                "hidden"
              ],
              "P6": [
                -45,
                15,
                "hidden"
              ],
              "P7": [
                -32,
                3,
                "hidden"
              ],
              "P8": [
                -15,
                -2,
                "hidden"
              ],
              "P9": [
                -13,
                -20,
                "hidden"
              ],
              "P10": [
                -15,
                -42,
                "hidden"
              ],
              "P11": [
                -2,
                -54,
                "hidden"
              ],
              "P12": [
                -109,
                23,
                "hidden"
              ],
              "P13": [
                -104,
                10,
                "hidden"
              ],
              "P14": [
                -106,
                -5,
                "hidden"
              ],
              "P15": [
                -113,
                -25,
                "hidden"
              ],
              "P16": [
                -114,
                -40,
                "hidden"
              ],
              "P17": [
                -125,
                -55,
                "hidden"
              ],
              "P18": [
                45,
                12,
                "hidden"
              ],
              "P19": [
                58,
                14,
                "hidden"
              ],
              "P20": [
                66,
                2,
                "hidden"
              ],
              "P21": [
                68,
                -12,
                "hidden"
              ],
              "P22": [
                70,
                -25,
                "hidden"
              ],
              "P23": [
                54,
                -34,
                "hidden"
              ],
              "P24": [
                32,
                -45,
                "hidden"
              ],
              "P25": [
                0,
                -54,
                "hidden"
              ],
              "P26": [
                80,
                -36,
                "hidden"
              ],
              "P27": [
                100,
                -46,
                "hidden"
              ],
              "P28": [
                138,
                -52,
                "hidden"
              ],
              "P29": [
                -122.2,
                46.2,
                "hidden"
              ],
              "P30": [
                -153,
                59.4,
                "hidden"
              ],
              "P31": [
                -98.6,
                19,
                "hidden"
              ],
              "P32": [
                -61.2,
                14.8,
                "hidden"
              ],
              "P33": [
                -78.4,
                -0.7,
                "hidden"
              ],
              "P34": [
                -71.4,
                -16.3,
                "hidden"
              ],
              "P35": [
                -72,
                -39.4,
                "hidden"
              ],
              "P36": [
                160.6,
                56.1,
                "hidden"
              ],
              "P37": [
                138.7,
                35.4,
                "hidden"
              ],
              "P38": [
                120.4,
                15.1,
                "hidden"
              ],
              "P39": [
                105.4,
                -6.1,
                "hidden"
              ],
              "P40": [
                151,
                -5,
                "hidden"
              ],
              "P41": [
                175.6,
                -39.3,
                "hidden"
              ],
              "P42": [
                -175.4,
                -20.5,
                "hidden"
              ],
              "P43": [
                -18.5,
                64.8,
                "hidden"
              ],
              "P44": [
                -28,
                38.6,
                "hidden"
              ],
              "P45": [
                -155.5,
                19.6,
                "hidden"
              ],
              "P46": [
                55.7,
                -21.2,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "P0",
                  "P1"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ],
                "hl": true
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
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P14",
                  "P15"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P15",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P16",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P19",
                  "P20"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P21",
                  "P22"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P28"
                ],
                "hl": true
              },
              {
                "note": [
                  "P29"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P40"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P41"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P42"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P46"
                ],
                "label": "●"
              }
            ],
            "legend": [
              {
                "symbol": "▲",
                "label": "volcan explosif"
              },
              {
                "symbol": "●",
                "label": "volcan effusif"
              },
              {
                "line": "hl",
                "label": "dorsale océanique"
              }
            ],
            "alt": "Carte du monde des volcans. Les volcans explosifs (▲) entourent l'océan Pacifique : Alaska, mont St Helens, Mexique, Andes, Japon (mont Fuji), Philippines (Pinatubo), Indonésie (Krakatoa), Nouvelle-Zélande ; un aux Antilles (montagne Pelée). Les volcans effusifs (●) : l'Islande et les Açores, sur la dorsale médio-atlantique ; Hawaï et La Réunion, au milieu d'une plaque.",
            "caption": "Où sont les volcans ?"
          }
        ]
      },
      "exercises": [
        {
          "id": "8220df05-fd64-475f-8807-4d27ee2ea119",
          "type": "mcq",
          "prompt": "D'après la carte, où les séismes sont-ils nombreux ?",
          "figure": {
            "map": "world",
            "w": 24,
            "points": {
              "P0": [
                176,
                -39,
                "hidden"
              ],
              "P1": [
                -175,
                -20,
                "hidden"
              ],
              "P2": [
                160,
                -9,
                "hidden"
              ],
              "P3": [
                131,
                -5,
                "hidden"
              ],
              "P4": [
                110,
                -8,
                "hidden"
              ],
              "P5": [
                96,
                2,
                "hidden"
              ],
              "P6": [
                125,
                12,
                "hidden"
              ],
              "P7": [
                124,
                25,
                "hidden"
              ],
              "P8": [
                141,
                37,
                "hidden"
              ],
              "P9": [
                158,
                53,
                "hidden"
              ],
              "P10": [
                -170,
                53,
                "hidden"
              ],
              "P11": [
                -150,
                60,
                "hidden"
              ],
              "P12": [
                -123,
                40,
                "hidden"
              ],
              "P13": [
                -102,
                17,
                "hidden"
              ],
              "P14": [
                -86,
                13,
                "hidden"
              ],
              "P15": [
                -78,
                0,
                "hidden"
              ],
              "P16": [
                -77,
                -12,
                "hidden"
              ],
              "P17": [
                -71,
                -27,
                "hidden"
              ],
              "P18": [
                -74,
                -42,
                "hidden"
              ],
              "P19": [
                -70,
                18,
                "hidden"
              ],
              "P20": [
                -61,
                15,
                "hidden"
              ],
              "P21": [
                -18,
                65,
                "hidden"
              ],
              "P22": [
                -30,
                56,
                "hidden"
              ],
              "P23": [
                -29,
                45,
                "hidden"
              ],
              "P24": [
                -37,
                35,
                "hidden"
              ],
              "P25": [
                -44,
                26,
                "hidden"
              ],
              "P26": [
                -44,
                15,
                "hidden"
              ],
              "P27": [
                -30,
                3,
                "hidden"
              ],
              "P28": [
                -16,
                -4,
                "hidden"
              ],
              "P29": [
                -13,
                -17,
                "hidden"
              ],
              "P30": [
                -14,
                -29,
                "hidden"
              ],
              "P31": [
                -15,
                -40,
                "hidden"
              ],
              "P32": [
                -5,
                -52,
                "hidden"
              ],
              "P33": [
                52,
                13,
                "hidden"
              ],
              "P34": [
                64,
                4,
                "hidden"
              ],
              "P35": [
                67,
                -10,
                "hidden"
              ],
              "P36": [
                69,
                -24,
                "hidden"
              ],
              "P37": [
                54,
                -34,
                "hidden"
              ],
              "P38": [
                38,
                -44,
                "hidden"
              ],
              "P39": [
                82,
                -37,
                "hidden"
              ],
              "P40": [
                100,
                -46,
                "hidden"
              ],
              "P41": [
                120,
                -50,
                "hidden"
              ],
              "P42": [
                -105,
                4,
                "hidden"
              ],
              "P43": [
                -109,
                -14,
                "hidden"
              ],
              "P44": [
                -113,
                -27,
                "hidden"
              ],
              "P45": [
                -115,
                -40,
                "hidden"
              ],
              "P46": [
                -127,
                -53,
                "hidden"
              ],
              "P47": [
                12,
                44,
                "hidden"
              ],
              "P48": [
                29,
                38,
                "hidden"
              ],
              "P49": [
                53,
                31,
                "hidden"
              ],
              "P50": [
                85,
                29,
                "hidden"
              ]
            },
            "draw": [
              {
                "note": [
                  "P0"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P1"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P2"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P3"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P4"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P6"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P7"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P8"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P9"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P10"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P11"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P12"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P13"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P14"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P15"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P16"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P17"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P18"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P19"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P20"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P21"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P22"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P23"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P25"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P26"
                ],
                "label": "✱"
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
                "label": "✱"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "✱"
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
                "label": "✱"
              },
              {
                "note": [
                  "P41"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P42"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P46"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P47"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P48"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P49"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P50"
                ],
                "label": "✱"
              }
            ],
            "legend": [
              {
                "symbol": "✱",
                "label": "zone de nombreux séismes"
              }
            ],
            "alt": "Carte du monde des séismes. Les ✱ forment des alignements : tout autour de l'océan Pacifique (Japon, Indonésie, Andes, Amérique centrale, Alaska), au milieu de l'océan Atlantique, dans l'océan Indien, et des Alpes à l'Himalaya. Presque aucun au centre de l'Afrique, de l'Australie, du Brésil ou de la Russie.",
            "caption": "Carte des séismes"
          },
          "options": [
            "Au Brésil",
            "Au centre de l'Australie",
            "Tout autour de l'océan Pacifique",
            "Au centre de l'Afrique"
          ],
          "answer": 2,
          "explanation": "✅ Les ✱ entourent le **Pacifique** : c'est là que se produisent le plus de séismes."
        },
        {
          "id": "a0b06d2d-02f5-4b0c-a681-d3c38847a6d9",
          "type": "mcq",
          "prompt": "Sur la carte, que dessinent les alignements de ✱ ?",
          "figure": {
            "map": "world",
            "w": 24,
            "points": {
              "P0": [
                176,
                -39,
                "hidden"
              ],
              "P1": [
                -175,
                -20,
                "hidden"
              ],
              "P2": [
                160,
                -9,
                "hidden"
              ],
              "P3": [
                131,
                -5,
                "hidden"
              ],
              "P4": [
                110,
                -8,
                "hidden"
              ],
              "P5": [
                96,
                2,
                "hidden"
              ],
              "P6": [
                125,
                12,
                "hidden"
              ],
              "P7": [
                124,
                25,
                "hidden"
              ],
              "P8": [
                141,
                37,
                "hidden"
              ],
              "P9": [
                158,
                53,
                "hidden"
              ],
              "P10": [
                -170,
                53,
                "hidden"
              ],
              "P11": [
                -150,
                60,
                "hidden"
              ],
              "P12": [
                -123,
                40,
                "hidden"
              ],
              "P13": [
                -102,
                17,
                "hidden"
              ],
              "P14": [
                -86,
                13,
                "hidden"
              ],
              "P15": [
                -78,
                0,
                "hidden"
              ],
              "P16": [
                -77,
                -12,
                "hidden"
              ],
              "P17": [
                -71,
                -27,
                "hidden"
              ],
              "P18": [
                -74,
                -42,
                "hidden"
              ],
              "P19": [
                -70,
                18,
                "hidden"
              ],
              "P20": [
                -61,
                15,
                "hidden"
              ],
              "P21": [
                -18,
                65,
                "hidden"
              ],
              "P22": [
                -30,
                56,
                "hidden"
              ],
              "P23": [
                -29,
                45,
                "hidden"
              ],
              "P24": [
                -37,
                35,
                "hidden"
              ],
              "P25": [
                -44,
                26,
                "hidden"
              ],
              "P26": [
                -44,
                15,
                "hidden"
              ],
              "P27": [
                -30,
                3,
                "hidden"
              ],
              "P28": [
                -16,
                -4,
                "hidden"
              ],
              "P29": [
                -13,
                -17,
                "hidden"
              ],
              "P30": [
                -14,
                -29,
                "hidden"
              ],
              "P31": [
                -15,
                -40,
                "hidden"
              ],
              "P32": [
                -5,
                -52,
                "hidden"
              ],
              "P33": [
                52,
                13,
                "hidden"
              ],
              "P34": [
                64,
                4,
                "hidden"
              ],
              "P35": [
                67,
                -10,
                "hidden"
              ],
              "P36": [
                69,
                -24,
                "hidden"
              ],
              "P37": [
                54,
                -34,
                "hidden"
              ],
              "P38": [
                38,
                -44,
                "hidden"
              ],
              "P39": [
                82,
                -37,
                "hidden"
              ],
              "P40": [
                100,
                -46,
                "hidden"
              ],
              "P41": [
                120,
                -50,
                "hidden"
              ],
              "P42": [
                -105,
                4,
                "hidden"
              ],
              "P43": [
                -109,
                -14,
                "hidden"
              ],
              "P44": [
                -113,
                -27,
                "hidden"
              ],
              "P45": [
                -115,
                -40,
                "hidden"
              ],
              "P46": [
                -127,
                -53,
                "hidden"
              ],
              "P47": [
                12,
                44,
                "hidden"
              ],
              "P48": [
                29,
                38,
                "hidden"
              ],
              "P49": [
                53,
                31,
                "hidden"
              ],
              "P50": [
                85,
                29,
                "hidden"
              ]
            },
            "draw": [
              {
                "note": [
                  "P0"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P1"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P2"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P3"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P4"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P6"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P7"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P8"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P9"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P10"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P11"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P12"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P13"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P14"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P15"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P16"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P17"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P18"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P19"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P20"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P21"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P22"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P23"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P25"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P26"
                ],
                "label": "✱"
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
                "label": "✱"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "✱"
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
                "label": "✱"
              },
              {
                "note": [
                  "P41"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P42"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P46"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P47"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P48"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P49"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P50"
                ],
                "label": "✱"
              }
            ],
            "legend": [
              {
                "symbol": "✱",
                "label": "zone de nombreux séismes"
              }
            ],
            "alt": "Carte du monde des séismes. Les ✱ forment des alignements : tout autour de l'océan Pacifique (Japon, Indonésie, Andes, Amérique centrale, Alaska), au milieu de l'océan Atlantique, dans l'océan Indien, et des Alpes à l'Himalaya. Presque aucun au centre de l'Afrique, de l'Australie, du Brésil ou de la Russie.",
            "caption": "Carte des séismes"
          },
          "options": [
            "Les limites des plaques",
            "Les grands fleuves",
            "Les côtes de tous les continents",
            "L'équateur"
          ],
          "answer": 0,
          "explanation": "✅ Les séismes dessinent les **limites des plaques** :\n- les dorsales ;\n- les fosses océaniques ;\n- les chaînes de montagnes."
        },
        {
          "id": "e9643ce4-2bec-43e8-855b-aed0e9902f8e",
          "type": "match",
          "prompt": "Relie chaque numéro de la carte à sa région.",
          "figure": {
            "map": "world",
            "w": 24,
            "points": {
              "P0": [
                141,
                39,
                "hidden"
              ],
              "P1": [
                -19,
                65,
                "hidden"
              ],
              "P2": [
                86,
                30,
                "hidden"
              ],
              "P3": [
                -70,
                -22,
                "hidden"
              ],
              "P4": [
                10,
                46.5,
                "hidden"
              ]
            },
            "draw": [
              {
                "note": [
                  "P0"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P1"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P2"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P3"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P4"
                ],
                "label": "5",
                "hl": true
              }
            ],
            "alt": "Carte du monde avec cinq numéros : 1 sur un archipel à l'est de l'Asie ; 2 sur une île au nord de l'océan Atlantique ; 3 au nord de l'Inde ; 4 le long de la côte ouest de l'Amérique du Sud ; 5 au centre de l'Europe.",
            "caption": "Cinq régions du monde"
          },
          "pairs": [
            {
              "left": "1",
              "right": "Japon"
            },
            {
              "left": "2",
              "right": "Islande"
            },
            {
              "left": "3",
              "right": "Himalaya"
            },
            {
              "left": "4",
              "right": "Andes"
            },
            {
              "left": "5",
              "right": "Alpes"
            }
          ],
          "explanation": "✅ Trois sortes de régions :\n- autour du Pacifique : Japon (1) et Andes (4) ;\n- sur la dorsale atlantique : Islande (2) ;\n- des chaînes de montagnes : Himalaya (3) et Alpes (5)."
        },
        {
          "id": "1e224bff-c12f-47f8-bc00-c1e8d5b9c851",
          "type": "sort",
          "prompt": "Beaucoup ou peu de séismes ?",
          "categories": [
            {
              "id": "beaucoup",
              "label": "📈 Beaucoup"
            },
            {
              "id": "peu",
              "label": "📉 Peu"
            }
          ],
          "items": [
            {
              "text": "Japon",
              "cat": "beaucoup"
            },
            {
              "text": "Chili",
              "cat": "beaucoup"
            },
            {
              "text": "Indonésie",
              "cat": "beaucoup"
            },
            {
              "text": "Himalaya",
              "cat": "beaucoup"
            },
            {
              "text": "Brésil",
              "cat": "peu"
            },
            {
              "text": "Centre de l'Australie",
              "cat": "peu"
            },
            {
              "text": "Sahara",
              "cat": "peu"
            },
            {
              "text": "Centre du Canada",
              "cat": "peu"
            }
          ],
          "explanation": "✅ Beaucoup de séismes aux **limites des plaques** ; peu au milieu des plaques, loin de ces limites."
        },
        {
          "id": "e8eb354e-948b-48d2-8bda-474f125eaca8",
          "type": "mcq",
          "prompt": "D'après la carte, où se trouvent la plupart des volcans explosifs ?",
          "figure": {
            "map": "world",
            "w": 24,
            "points": {
              "P0": [
                -16,
                70,
                "hidden"
              ],
              "P1": [
                -19,
                64.5,
                "hidden"
              ],
              "P2": [
                -30,
                56,
                "hidden"
              ],
              "P3": [
                -29,
                45,
                "hidden"
              ],
              "P4": [
                -33,
                37,
                "hidden"
              ],
              "P5": [
                -44,
                27,
                "hidden"
              ],
              "P6": [
                -45,
                15,
                "hidden"
              ],
              "P7": [
                -32,
                3,
                "hidden"
              ],
              "P8": [
                -15,
                -2,
                "hidden"
              ],
              "P9": [
                -13,
                -20,
                "hidden"
              ],
              "P10": [
                -15,
                -42,
                "hidden"
              ],
              "P11": [
                -2,
                -54,
                "hidden"
              ],
              "P12": [
                -109,
                23,
                "hidden"
              ],
              "P13": [
                -104,
                10,
                "hidden"
              ],
              "P14": [
                -106,
                -5,
                "hidden"
              ],
              "P15": [
                -113,
                -25,
                "hidden"
              ],
              "P16": [
                -114,
                -40,
                "hidden"
              ],
              "P17": [
                -125,
                -55,
                "hidden"
              ],
              "P18": [
                45,
                12,
                "hidden"
              ],
              "P19": [
                58,
                14,
                "hidden"
              ],
              "P20": [
                66,
                2,
                "hidden"
              ],
              "P21": [
                68,
                -12,
                "hidden"
              ],
              "P22": [
                70,
                -25,
                "hidden"
              ],
              "P23": [
                54,
                -34,
                "hidden"
              ],
              "P24": [
                32,
                -45,
                "hidden"
              ],
              "P25": [
                0,
                -54,
                "hidden"
              ],
              "P26": [
                80,
                -36,
                "hidden"
              ],
              "P27": [
                100,
                -46,
                "hidden"
              ],
              "P28": [
                138,
                -52,
                "hidden"
              ],
              "P29": [
                -122.2,
                46.2,
                "hidden"
              ],
              "P30": [
                -153,
                59.4,
                "hidden"
              ],
              "P31": [
                -98.6,
                19,
                "hidden"
              ],
              "P32": [
                -61.2,
                14.8,
                "hidden"
              ],
              "P33": [
                -78.4,
                -0.7,
                "hidden"
              ],
              "P34": [
                -71.4,
                -16.3,
                "hidden"
              ],
              "P35": [
                -72,
                -39.4,
                "hidden"
              ],
              "P36": [
                160.6,
                56.1,
                "hidden"
              ],
              "P37": [
                138.7,
                35.4,
                "hidden"
              ],
              "P38": [
                120.4,
                15.1,
                "hidden"
              ],
              "P39": [
                105.4,
                -6.1,
                "hidden"
              ],
              "P40": [
                151,
                -5,
                "hidden"
              ],
              "P41": [
                175.6,
                -39.3,
                "hidden"
              ],
              "P42": [
                -175.4,
                -20.5,
                "hidden"
              ],
              "P43": [
                -18.5,
                64.8,
                "hidden"
              ],
              "P44": [
                -28,
                38.6,
                "hidden"
              ],
              "P45": [
                -155.5,
                19.6,
                "hidden"
              ],
              "P46": [
                55.7,
                -21.2,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "P0",
                  "P1"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ],
                "hl": true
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
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P14",
                  "P15"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P15",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P16",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P19",
                  "P20"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P21",
                  "P22"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P28"
                ],
                "hl": true
              },
              {
                "note": [
                  "P29"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P40"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P41"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P42"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P46"
                ],
                "label": "●"
              }
            ],
            "legend": [
              {
                "symbol": "▲",
                "label": "volcan explosif"
              },
              {
                "symbol": "●",
                "label": "volcan effusif"
              },
              {
                "line": "hl",
                "label": "dorsale océanique"
              }
            ],
            "alt": "Carte du monde des volcans. Les volcans explosifs (▲) entourent l'océan Pacifique : Alaska, mont St Helens, Mexique, Andes, Japon (mont Fuji), Philippines (Pinatubo), Indonésie (Krakatoa), Nouvelle-Zélande ; un aux Antilles (montagne Pelée). Les volcans effusifs (●) : l'Islande et les Açores, sur la dorsale médio-atlantique ; Hawaï et La Réunion, au milieu d'une plaque.",
            "caption": "Où sont les volcans ?"
          },
          "options": [
            "Autour de l'océan Pacifique",
            "En Australie",
            "Le long de la dorsale médio-atlantique",
            "Au centre de l'Afrique"
          ],
          "answer": 0,
          "explanation": "✅ Les ▲ entourent le Pacifique : c'est la **ceinture de feu**."
        },
        {
          "id": "fc8d6d07-6d1d-4939-917d-1693fe574e3e",
          "type": "mcq",
          "prompt": "D'après la carte, où se trouvent l'Islande et les Açores, deux régions de volcans effusifs ?",
          "figure": {
            "map": "world",
            "w": 24,
            "points": {
              "P0": [
                -16,
                70,
                "hidden"
              ],
              "P1": [
                -19,
                64.5,
                "hidden"
              ],
              "P2": [
                -30,
                56,
                "hidden"
              ],
              "P3": [
                -29,
                45,
                "hidden"
              ],
              "P4": [
                -33,
                37,
                "hidden"
              ],
              "P5": [
                -44,
                27,
                "hidden"
              ],
              "P6": [
                -45,
                15,
                "hidden"
              ],
              "P7": [
                -32,
                3,
                "hidden"
              ],
              "P8": [
                -15,
                -2,
                "hidden"
              ],
              "P9": [
                -13,
                -20,
                "hidden"
              ],
              "P10": [
                -15,
                -42,
                "hidden"
              ],
              "P11": [
                -2,
                -54,
                "hidden"
              ],
              "P12": [
                -109,
                23,
                "hidden"
              ],
              "P13": [
                -104,
                10,
                "hidden"
              ],
              "P14": [
                -106,
                -5,
                "hidden"
              ],
              "P15": [
                -113,
                -25,
                "hidden"
              ],
              "P16": [
                -114,
                -40,
                "hidden"
              ],
              "P17": [
                -125,
                -55,
                "hidden"
              ],
              "P18": [
                45,
                12,
                "hidden"
              ],
              "P19": [
                58,
                14,
                "hidden"
              ],
              "P20": [
                66,
                2,
                "hidden"
              ],
              "P21": [
                68,
                -12,
                "hidden"
              ],
              "P22": [
                70,
                -25,
                "hidden"
              ],
              "P23": [
                54,
                -34,
                "hidden"
              ],
              "P24": [
                32,
                -45,
                "hidden"
              ],
              "P25": [
                0,
                -54,
                "hidden"
              ],
              "P26": [
                80,
                -36,
                "hidden"
              ],
              "P27": [
                100,
                -46,
                "hidden"
              ],
              "P28": [
                138,
                -52,
                "hidden"
              ],
              "P29": [
                -122.2,
                46.2,
                "hidden"
              ],
              "P30": [
                -153,
                59.4,
                "hidden"
              ],
              "P31": [
                -98.6,
                19,
                "hidden"
              ],
              "P32": [
                -61.2,
                14.8,
                "hidden"
              ],
              "P33": [
                -78.4,
                -0.7,
                "hidden"
              ],
              "P34": [
                -71.4,
                -16.3,
                "hidden"
              ],
              "P35": [
                -72,
                -39.4,
                "hidden"
              ],
              "P36": [
                160.6,
                56.1,
                "hidden"
              ],
              "P37": [
                138.7,
                35.4,
                "hidden"
              ],
              "P38": [
                120.4,
                15.1,
                "hidden"
              ],
              "P39": [
                105.4,
                -6.1,
                "hidden"
              ],
              "P40": [
                151,
                -5,
                "hidden"
              ],
              "P41": [
                175.6,
                -39.3,
                "hidden"
              ],
              "P42": [
                -175.4,
                -20.5,
                "hidden"
              ],
              "P43": [
                -18.5,
                64.8,
                "hidden"
              ],
              "P44": [
                -28,
                38.6,
                "hidden"
              ],
              "P45": [
                -155.5,
                19.6,
                "hidden"
              ],
              "P46": [
                55.7,
                -21.2,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "P0",
                  "P1"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P1",
                  "P2"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P2",
                  "P3"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P3",
                  "P4"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P4",
                  "P5"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P5",
                  "P6"
                ],
                "hl": true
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
              },
              {
                "segment": [
                  "P8",
                  "P9"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P9",
                  "P10"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P10",
                  "P11"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P12",
                  "P13"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P13",
                  "P14"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P14",
                  "P15"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P15",
                  "P16"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P16",
                  "P17"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P18",
                  "P19"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P19",
                  "P20"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P21",
                  "P22"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P25"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P26"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P26",
                  "P27"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P27",
                  "P28"
                ],
                "hl": true
              },
              {
                "note": [
                  "P29"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P34"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P35"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P39"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P40"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P41"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P42"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "●"
              },
              {
                "note": [
                  "P46"
                ],
                "label": "●"
              }
            ],
            "legend": [
              {
                "symbol": "▲",
                "label": "volcan explosif"
              },
              {
                "symbol": "●",
                "label": "volcan effusif"
              },
              {
                "line": "hl",
                "label": "dorsale océanique"
              }
            ],
            "alt": "Carte du monde des volcans. Les volcans explosifs (▲) entourent l'océan Pacifique : Alaska, mont St Helens, Mexique, Andes, Japon (mont Fuji), Philippines (Pinatubo), Indonésie (Krakatoa), Nouvelle-Zélande ; un aux Antilles (montagne Pelée). Les volcans effusifs (●) : l'Islande et les Açores, sur la dorsale médio-atlantique ; Hawaï et La Réunion, au milieu d'une plaque.",
            "caption": "Où sont les volcans ?"
          },
          "options": [
            "Autour de l'océan Pacifique",
            "Dans l'Himalaya",
            "Sur la dorsale médio-atlantique",
            "Au centre de l'Afrique"
          ],
          "answer": 2,
          "explanation": "✅ Les volcans **effusifs** sont surtout au niveau des **dorsales**, comme l'Islande et les Açores."
        },
        {
          "id": "30f8cf37-fd06-4ba3-8bd9-c44ca8bf7932",
          "type": "sort",
          "prompt": "Effusif ou explosif ?",
          "categories": [
            {
              "id": "eff",
              "label": "🌊 Effusif"
            },
            {
              "id": "exp",
              "label": "💥 Explosif"
            }
          ],
          "items": [
            {
              "text": "Islande",
              "cat": "eff"
            },
            {
              "text": "Açores",
              "cat": "eff"
            },
            {
              "text": "Mont Fuji (Japon)",
              "cat": "exp"
            },
            {
              "text": "Pinatubo (Philippines)",
              "cat": "exp"
            },
            {
              "text": "Krakatoa (Indonésie)",
              "cat": "exp"
            },
            {
              "text": "Mont St Helens (États-Unis)",
              "cat": "exp"
            },
            {
              "text": "Montagne Pelée (Martinique)",
              "cat": "exp"
            }
          ],
          "explanation": "✅ Islande et Açores : volcans effusifs, sur la dorsale. Les autres : volcans explosifs, autour du Pacifique ou aux Antilles."
        },
        {
          "id": "f5d1e07a-61cb-46f0-86d4-e9cd92df452c",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Les volcans explosifs qui entourent l'océan Pacifique forment la ceinture de ___.",
          "answers": [
            "feu"
          ],
          "explanation": "✅ La **ceinture de feu** du Pacifique."
        },
        {
          "id": "dc6a3561-c4a8-4ec1-be5e-7c8a0bdff714",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "volcans",
            "explosifs",
            "se",
            "trouvent",
            "surtout",
            "au",
            "niveau",
            "des",
            "dorsales",
            "."
          ],
          "wrongIndex": 2,
          "correction": "effusifs",
          "explanation": "✅ Aux dorsales, ce sont surtout des volcans **effusifs** ; les explosifs entourent le Pacifique."
        },
        {
          "id": "0c976091-7a16-40e5-ab01-df915fbb171d",
          "type": "mcq",
          "prompt": "D'après la carte, entre quelles plaques se trouve Haïti ?",
          "figure": {
            "map": "world",
            "view": [
              -90,
              8,
              -58,
              28
            ],
            "w": 15,
            "points": {
              "P0": [
                -89.9,
                15.3,
                "hidden"
              ],
              "P1": [
                -87.5,
                16.1,
                "hidden"
              ],
              "P2": [
                -81.5,
                18.5,
                "hidden"
              ],
              "P3": [
                -77,
                19.8,
                "hidden"
              ],
              "P4": [
                -74,
                20.3,
                "hidden"
              ],
              "P5": [
                -72.5,
                20.25,
                "hidden"
              ],
              "P6": [
                -69.5,
                20,
                "hidden"
              ],
              "P7": [
                -66.5,
                19.9,
                "hidden"
              ],
              "P8": [
                -63.5,
                19.1,
                "hidden"
              ],
              "P9": [
                -61,
                17.3,
                "hidden"
              ],
              "P10": [
                -59.8,
                14.8,
                "hidden"
              ],
              "P11": [
                -60.1,
                12.2,
                "hidden"
              ],
              "P12": [
                -61.6,
                10.8,
                "hidden"
              ],
              "P13": [
                -64.5,
                10.6,
                "hidden"
              ],
              "P14": [
                -67,
                10.65,
                "hidden"
              ],
              "P15": [
                -68.4,
                10.45,
                "hidden"
              ],
              "P16": [
                -70,
                9.5,
                "hidden"
              ],
              "P17": [
                -71.6,
                8.4,
                "hidden"
              ],
              "P18": [
                -89.9,
                13.3,
                "hidden"
              ],
              "P19": [
                -87,
                11.6,
                "hidden"
              ],
              "P20": [
                -85.5,
                10,
                "hidden"
              ],
              "P21": [
                -83.5,
                8.3,
                "hidden"
              ],
              "P22": [
                -76.4,
                17.95,
                "hidden"
              ],
              "P23": [
                -74.4,
                18.3,
                "hidden"
              ],
              "P24": [
                -72.4,
                18.45,
                "hidden"
              ],
              "P25": [
                -71,
                18.35,
                "hidden"
              ],
              "P26": [
                -80,
                15.8,
                "hidden"
              ],
              "P27": [
                -75.5,
                15.8,
                "hidden"
              ],
              "P28": [
                -67.5,
                21.8,
                "hidden"
              ],
              "P29": [
                -72,
                21.8,
                "hidden"
              ],
              "P30": [
                -72.53,
                18.46,
                "hidden"
              ],
              "P31": [
                -68.5,
                10.45,
                "hidden"
              ],
              "P32": [
                -61.17,
                14.81,
                "hidden"
              ],
              "P33": [
                -72.6,
                19.4,
                "hidden"
              ],
              "P34": [
                -74.5,
                25.9,
                "hidden"
              ],
              "P35": [
                -74.5,
                24.9,
                "hidden"
              ],
              "P36": [
                -76.5,
                13.6,
                "hidden"
              ],
              "P37": [
                -65.7,
                9.5,
                "hidden"
              ],
              "P38": [
                -65.7,
                8.5,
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
                  "P7",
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
                  "P14",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P15",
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
                  "P18",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P22"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P25"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ]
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
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "Haïti",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "Plaque",
                "hl": true
              },
              {
                "note": [
                  "P35"
                ],
                "label": "nord-américaine",
                "hl": true
              },
              {
                "note": [
                  "P36"
                ],
                "label": "Plaque des Caraïbes",
                "hl": true
              },
              {
                "note": [
                  "P37"
                ],
                "label": "Plaque",
                "hl": true
              },
              {
                "note": [
                  "P38"
                ],
                "label": "sud-américaine",
                "hl": true
              }
            ],
            "legend": [
              {
                "symbol": "✱",
                "label": "épicentre : Haïti 2010, Venezuela 2026"
              },
              {
                "line": "hl",
                "label": "faille d'Enriquillo-Plantain Garden"
              },
              {
                "line": "plain",
                "label": "limite de plaques"
              },
              {
                "arrow": "plain",
                "label": "sens du mouvement des plaques"
              },
              {
                "symbol": "▲",
                "label": "volcan explosif (montagne Pelée)"
              }
            ],
            "alt": "Carte des Caraïbes. Haïti est sur la limite entre la plaque nord-américaine, au nord, et la plaque des Caraïbes, au sud. La faille d'Enriquillo-Plantain Garden traverse le sud d'Haïti, d'ouest en est ; la plaque des Caraïbes glisse vers l'est, la plaque nord-américaine vers l'ouest. Épicentres : près de Port-au-Prince (2010) et au nord du Venezuela (2026), à la limite avec la plaque sud-américaine.",
            "caption": "Zoom sur les Caraïbes"
          },
          "options": [
            "La plaque pacifique et la plaque nord-américaine",
            "La plaque sud-américaine et la plaque des Caraïbes",
            "La plaque nord-américaine et la plaque des Caraïbes",
            "La plaque africaine et la plaque sud-américaine"
          ],
          "answer": 2,
          "explanation": "✅ Haïti est à la limite de la plaque **nord-américaine** et de la plaque des **Caraïbes**."
        },
        {
          "id": "a13e142b-ae3a-4659-bea8-68076eda266e",
          "type": "mcq",
          "prompt": "D'après la carte, comment les plaques bougent-elles le long de la faille d'Enriquillo ?",
          "figure": {
            "map": "world",
            "view": [
              -90,
              8,
              -58,
              28
            ],
            "w": 15,
            "points": {
              "P0": [
                -89.9,
                15.3,
                "hidden"
              ],
              "P1": [
                -87.5,
                16.1,
                "hidden"
              ],
              "P2": [
                -81.5,
                18.5,
                "hidden"
              ],
              "P3": [
                -77,
                19.8,
                "hidden"
              ],
              "P4": [
                -74,
                20.3,
                "hidden"
              ],
              "P5": [
                -72.5,
                20.25,
                "hidden"
              ],
              "P6": [
                -69.5,
                20,
                "hidden"
              ],
              "P7": [
                -66.5,
                19.9,
                "hidden"
              ],
              "P8": [
                -63.5,
                19.1,
                "hidden"
              ],
              "P9": [
                -61,
                17.3,
                "hidden"
              ],
              "P10": [
                -59.8,
                14.8,
                "hidden"
              ],
              "P11": [
                -60.1,
                12.2,
                "hidden"
              ],
              "P12": [
                -61.6,
                10.8,
                "hidden"
              ],
              "P13": [
                -64.5,
                10.6,
                "hidden"
              ],
              "P14": [
                -67,
                10.65,
                "hidden"
              ],
              "P15": [
                -68.4,
                10.45,
                "hidden"
              ],
              "P16": [
                -70,
                9.5,
                "hidden"
              ],
              "P17": [
                -71.6,
                8.4,
                "hidden"
              ],
              "P18": [
                -89.9,
                13.3,
                "hidden"
              ],
              "P19": [
                -87,
                11.6,
                "hidden"
              ],
              "P20": [
                -85.5,
                10,
                "hidden"
              ],
              "P21": [
                -83.5,
                8.3,
                "hidden"
              ],
              "P22": [
                -76.4,
                17.95,
                "hidden"
              ],
              "P23": [
                -74.4,
                18.3,
                "hidden"
              ],
              "P24": [
                -72.4,
                18.45,
                "hidden"
              ],
              "P25": [
                -71,
                18.35,
                "hidden"
              ],
              "P26": [
                -80,
                15.8,
                "hidden"
              ],
              "P27": [
                -75.5,
                15.8,
                "hidden"
              ],
              "P28": [
                -67.5,
                21.8,
                "hidden"
              ],
              "P29": [
                -72,
                21.8,
                "hidden"
              ],
              "P30": [
                -72.53,
                18.46,
                "hidden"
              ],
              "P31": [
                -68.5,
                10.45,
                "hidden"
              ],
              "P32": [
                -61.17,
                14.81,
                "hidden"
              ],
              "P33": [
                -72.6,
                19.4,
                "hidden"
              ],
              "P34": [
                -74.5,
                25.9,
                "hidden"
              ],
              "P35": [
                -74.5,
                24.9,
                "hidden"
              ],
              "P36": [
                -76.5,
                13.6,
                "hidden"
              ],
              "P37": [
                -65.7,
                9.5,
                "hidden"
              ],
              "P38": [
                -65.7,
                8.5,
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
                  "P7",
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
                  "P14",
                  "P15"
                ]
              },
              {
                "segment": [
                  "P15",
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
                  "P18",
                  "P19"
                ]
              },
              {
                "segment": [
                  "P19",
                  "P20"
                ]
              },
              {
                "segment": [
                  "P20",
                  "P21"
                ]
              },
              {
                "segment": [
                  "P2",
                  "P22"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P22",
                  "P23"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P23",
                  "P24"
                ],
                "hl": true
              },
              {
                "segment": [
                  "P24",
                  "P25"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "P26",
                  "P27"
                ]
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
                "label": "✱"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "✱"
              },
              {
                "note": [
                  "P32"
                ],
                "label": "▲"
              },
              {
                "note": [
                  "P33"
                ],
                "label": "Haïti",
                "hl": true
              },
              {
                "note": [
                  "P34"
                ],
                "label": "Plaque",
                "hl": true
              },
              {
                "note": [
                  "P35"
                ],
                "label": "nord-américaine",
                "hl": true
              },
              {
                "note": [
                  "P36"
                ],
                "label": "Plaque des Caraïbes",
                "hl": true
              },
              {
                "note": [
                  "P37"
                ],
                "label": "Plaque",
                "hl": true
              },
              {
                "note": [
                  "P38"
                ],
                "label": "sud-américaine",
                "hl": true
              }
            ],
            "legend": [
              {
                "symbol": "✱",
                "label": "épicentre : Haïti 2010, Venezuela 2026"
              },
              {
                "line": "hl",
                "label": "faille d'Enriquillo-Plantain Garden"
              },
              {
                "line": "plain",
                "label": "limite de plaques"
              },
              {
                "arrow": "plain",
                "label": "sens du mouvement des plaques"
              },
              {
                "symbol": "▲",
                "label": "volcan explosif (montagne Pelée)"
              }
            ],
            "alt": "Carte des Caraïbes. Haïti est sur la limite entre la plaque nord-américaine, au nord, et la plaque des Caraïbes, au sud. La faille d'Enriquillo-Plantain Garden traverse le sud d'Haïti, d'ouest en est ; la plaque des Caraïbes glisse vers l'est, la plaque nord-américaine vers l'ouest. Épicentres : près de Port-au-Prince (2010) et au nord du Venezuela (2026), à la limite avec la plaque sud-américaine.",
            "caption": "Zoom sur les Caraïbes"
          },
          "options": [
            "Elles s'écartent l'une de l'autre",
            "Elles ne bougent pas",
            "L'une plonge sous l'autre",
            "Elles glissent l'une contre l'autre, à l'horizontale"
          ],
          "answer": 3,
          "explanation": "✅ Les flèches vont en sens contraire, de part et d'autre de la faille : c'est une **faille horizontale**. En frottant, les roches accumulent de l'énergie, puis cassent."
        },
        {
          "id": "f0680603-7298-4f7f-8c8a-75a852e1d4ff",
          "type": "mcq",
          "prompt": "Pourquoi les séismes se produisent-ils surtout aux limites des plaques ?",
          "options": [
            "Il y fait plus chaud qu'ailleurs",
            "Le déplacement des plaques exerce des forces sur les roches, qui cassent",
            "Les roches y sont liquides",
            "Les océans y sont plus profonds"
          ],
          "answer": 1,
          "explanation": "✅ Les plaques bougent : les **forces** s'exercent sur les roches de leurs limites, qui finissent par **casser** le long des failles."
        }
      ]
    },
    {
      "id": 6,
      "title": "Le risque : aléa et enjeux",
      "subtitle": "Évaluer un risque",
      "icon": "⚖️",
      "color": "#B45309",
      "calculator": true,
      "lesson": {
        "title": "Risque = aléa × enjeux",
        "points": [
          "Le **risque** : la possibilité qu'un séisme ou une éruption fasse des **victimes** et des **destructions**. Il combine deux choses :\n- l'**aléa** : la probabilité que l'événement se produise dans une région, pendant une période donnée ;\n- les **enjeux** : les personnes et les biens exposés, et leur **vulnérabilité** (leur fragilité face à l'aléa).",
          "Sans enjeux, pas de risque : un fort séisme dans un désert vide fait peu de dégâts. Un aléa fort sous une grande ville : le risque est **majeur**.",
          "Pour un volcan :\n- aléa : coulées de lave, cendres, gaz, explosions, bombes volcaniques, séismes ;\n- enjeux : population, cultures, forêts, trafic aérien.",
          "Pour analyser un document :\n- **Je vois que…** : je relève les chiffres ;\n- **J'en déduis que…** : j'explique ce qu'ils veulent dire."
        ],
        "examples": [
          "Je vois que des villes entourent le volcan. J'en déduis que les enjeux, donc le risque, sont élevés."
        ],
        "figures": [
          {
            "w": 16,
            "h": 8.4,
            "points": {
              "P0": [
                1.3,
                0.95,
                "hidden"
              ],
              "P1": [
                4.7,
                0.95,
                "hidden"
              ],
              "P2": [
                4.7,
                1.85,
                "hidden"
              ],
              "P3": [
                1.3,
                1.85,
                "hidden"
              ],
              "P4": [
                3,
                1.4,
                "hidden"
              ],
              "P5": [
                3,
                2.55,
                "hidden"
              ],
              "P6": [
                3,
                3.25,
                "hidden"
              ],
              "P7": [
                1.3,
                5.55,
                "hidden"
              ],
              "P8": [
                4.7,
                5.55,
                "hidden"
              ],
              "P9": [
                4.7,
                6.45,
                "hidden"
              ],
              "P10": [
                1.3,
                6.45,
                "hidden"
              ],
              "P11": [
                3,
                6,
                "hidden"
              ],
              "P12": [
                3,
                7.15,
                "hidden"
              ],
              "P13": [
                3,
                7.85,
                "hidden"
              ],
              "P14": [
                8.2,
                3.25,
                "hidden"
              ],
              "P15": [
                11.8,
                3.25,
                "hidden"
              ],
              "P16": [
                11.8,
                4.15,
                "hidden"
              ],
              "P17": [
                8.2,
                4.15,
                "hidden"
              ],
              "P18": [
                10,
                3.7,
                "hidden"
              ],
              "P19": [
                4.9,
                1.75,
                "hidden"
              ],
              "P20": [
                8.1,
                3.25,
                "hidden"
              ],
              "P21": [
                4.9,
                5.65,
                "hidden"
              ],
              "P22": [
                8.1,
                4.15,
                "hidden"
              ],
              "P23": [
                11.8,
                6,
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
                "fill": "sand"
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Aléa"
              },
              {
                "note": [
                  "P5"
                ],
                "label": "séismes, éruptions,"
              },
              {
                "note": [
                  "P6"
                ],
                "label": "cendres, coulées…"
              },
              {
                "area": [
                  "P7",
                  "P8",
                  "P9",
                  "P10"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P11"
                ],
                "label": "Enjeux"
              },
              {
                "note": [
                  "P12"
                ],
                "label": "population, cultures,"
              },
              {
                "note": [
                  "P13"
                ],
                "label": "bâtiments, avions…"
              },
              {
                "area": [
                  "P14",
                  "P15",
                  "P16",
                  "P17"
                ],
                "fill": "red"
              },
              {
                "note": [
                  "P18"
                ],
                "label": "RISQUE"
              },
              {
                "arrow": [
                  "P19",
                  "P20"
                ],
                "label": "+"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "label": "+"
              },
              {
                "note": [
                  "P23"
                ],
                "label": "risque = aléa × enjeux"
              }
            ],
            "legend": [
              {
                "arrow": "plain",
                "label": "+ : augmente"
              }
            ],
            "alt": "Carte mentale du risque : l'aléa (séismes, éruptions, cendres, coulées) et les enjeux (population, cultures, bâtiments, avions) augmentent tous deux le risque. Risque = aléa × enjeux : sans enjeux, pas de risque.",
            "caption": "Carte mentale du risque",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "3f70f006-4f8a-46cc-953c-26b760a2dcad",
          "type": "sort",
          "prompt": "Aléa ou enjeux ?",
          "categories": [
            {
              "id": "alea",
              "label": "🌋 Aléa"
            },
            {
              "id": "enjeux",
              "label": "🏘️ Enjeux"
            }
          ],
          "items": [
            {
              "text": "Coulées de lave",
              "cat": "alea"
            },
            {
              "text": "Cendres",
              "cat": "alea"
            },
            {
              "text": "Secousses du sol",
              "cat": "alea"
            },
            {
              "text": "Explosions",
              "cat": "alea"
            },
            {
              "text": "Population",
              "cat": "enjeux"
            },
            {
              "text": "Trafic aérien",
              "cat": "enjeux"
            },
            {
              "text": "Cultures et forêts",
              "cat": "enjeux"
            },
            {
              "text": "Bâtiments",
              "cat": "enjeux"
            }
          ],
          "explanation": "✅ L'**aléa**, c'est ce que fait la nature ; les **enjeux**, ce qui est exposé : les personnes et leurs biens."
        },
        {
          "id": "98d68ffb-a6b7-4f74-a46e-b7f70d337077",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "risque",
              "right": "possibilité de victimes et de destructions"
            },
            {
              "left": "aléa",
              "right": "probabilité que l'événement se produise"
            },
            {
              "left": "enjeux",
              "right": "personnes et biens exposés"
            },
            {
              "left": "vulnérabilité",
              "right": "fragilité face à l'aléa"
            }
          ],
          "explanation": "✅ Risque = aléa × enjeux (et leur vulnérabilité)."
        },
        {
          "id": "e2273c8d-d536-4308-8d2a-ec2be8fbc41a",
          "type": "match",
          "prompt": "Complète la carte mentale : relie chaque numéro à son mot.",
          "figure": {
            "w": 16,
            "h": 8.4,
            "points": {
              "P0": [
                1.3,
                0.95,
                "hidden"
              ],
              "P1": [
                4.7,
                0.95,
                "hidden"
              ],
              "P2": [
                4.7,
                1.85,
                "hidden"
              ],
              "P3": [
                1.3,
                1.85,
                "hidden"
              ],
              "P4": [
                3,
                1.4,
                "hidden"
              ],
              "P5": [
                3,
                2.55,
                "hidden"
              ],
              "P6": [
                3,
                3.25,
                "hidden"
              ],
              "P7": [
                1.3,
                5.55,
                "hidden"
              ],
              "P8": [
                4.7,
                5.55,
                "hidden"
              ],
              "P9": [
                4.7,
                6.45,
                "hidden"
              ],
              "P10": [
                1.3,
                6.45,
                "hidden"
              ],
              "P11": [
                3,
                6,
                "hidden"
              ],
              "P12": [
                3,
                7.15,
                "hidden"
              ],
              "P13": [
                3,
                7.85,
                "hidden"
              ],
              "P14": [
                8.2,
                3.25,
                "hidden"
              ],
              "P15": [
                11.8,
                3.25,
                "hidden"
              ],
              "P16": [
                11.8,
                4.15,
                "hidden"
              ],
              "P17": [
                8.2,
                4.15,
                "hidden"
              ],
              "P18": [
                10,
                3.7,
                "hidden"
              ],
              "P19": [
                4.9,
                1.75,
                "hidden"
              ],
              "P20": [
                8.1,
                3.25,
                "hidden"
              ],
              "P21": [
                4.9,
                5.65,
                "hidden"
              ],
              "P22": [
                8.1,
                4.15,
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
                "fill": "sand"
              },
              {
                "note": [
                  "P4"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "P5"
                ],
                "label": "séismes, éruptions,"
              },
              {
                "note": [
                  "P6"
                ],
                "label": "cendres, coulées…"
              },
              {
                "area": [
                  "P7",
                  "P8",
                  "P9",
                  "P10"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P11"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "P12"
                ],
                "label": "population, cultures,"
              },
              {
                "note": [
                  "P13"
                ],
                "label": "bâtiments, avions…"
              },
              {
                "area": [
                  "P14",
                  "P15",
                  "P16",
                  "P17"
                ],
                "fill": "red"
              },
              {
                "note": [
                  "P18"
                ],
                "label": "3",
                "hl": true
              },
              {
                "arrow": [
                  "P19",
                  "P20"
                ],
                "label": "+"
              },
              {
                "arrow": [
                  "P21",
                  "P22"
                ],
                "label": "+"
              }
            ],
            "legend": [
              {
                "arrow": "plain",
                "label": "+ : augmente"
              }
            ],
            "alt": "Carte mentale du risque : 1 (séismes, éruptions, cendres, coulées) et 2 (population, cultures, bâtiments, avions) mènent tous deux, avec un signe +, à 3.",
            "caption": "Carte mentale du risque",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "aléa"
            },
            {
              "left": "2",
              "right": "enjeux"
            },
            {
              "left": "3",
              "right": "risque"
            }
          ],
          "explanation": "✅ Les manifestations du séisme ou du volcan forment l'**aléa** (1) ; ce qui est exposé, les **enjeux** (2) ; ensemble, ils font le **risque** (3)."
        },
        {
          "id": "20e491b4-ad68-4a55-b1f8-7bf7e7b1539f",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Les personnes et les biens exposés à un aléa sont les ___.",
          "answers": [
            "enjeux"
          ],
          "explanation": "✅ Les **enjeux**, par exemple :\n- la population ;\n- les bâtiments ;\n- les cultures ;\n- le trafic aérien."
        },
        {
          "id": "98e70242-6b32-4eeb-8597-93acf3f48816",
          "type": "mcq",
          "prompt": "Un très fort séisme frappe un désert où personne n'habite. Le risque était…",
          "options": [
            "très grand, car l'aléa est fort",
            "très grand, car la magnitude est forte",
            "faible, car il n'y a presque pas d'enjeux"
          ],
          "answer": 2,
          "explanation": "✅ Sans **enjeux**, pas de victimes ni de destructions : le risque est faible, même si l'aléa est fort."
        },
        {
          "id": "c5326619-4691-45d1-9862-2b945da01a2e",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "aléa",
            "fort",
            "sous",
            "une",
            "grande",
            "ville",
            ":",
            "le",
            "risque",
            "est",
            "faible",
            "."
          ],
          "wrongIndex": 11,
          "correction": "majeur",
          "explanation": "✅ Aléa fort et enjeux nombreux : le risque est **majeur**."
        },
        {
          "id": "c4edb143-8762-47ce-9cab-b7f1dafed58d",
          "type": "mcq",
          "prompt": "Quel calcul permet de savoir par combien la population a été multipliée entre 1950 et 2015 ?",
          "table": {
            "rows": [
              [
                "Année",
                "Habitants"
              ],
              [
                "1950",
                "144 000"
              ],
              [
                "1970",
                "345 000"
              ],
              [
                "1990",
                "881 000"
              ],
              [
                "2000",
                "1 427 000"
              ],
              [
                "2015",
                "2 864 000"
              ]
            ],
            "head": 1,
            "caption": "Population de Port-au-Prince (Haïti)",
            "alt": "Population de Port-au-Prince : 144 000 habitants en 1950, 345 000 en 1970, 881 000 en 1990, 1 427 000 en 2000 et 2 864 000 en 2015."
          },
          "options": [
            "144 000 ÷ 2 864 000",
            "2 864 000 ÷ 144 000",
            "2 864 000 × 144 000",
            "2 864 000 − 144 000"
          ],
          "answer": 1,
          "explanation": "✅ Pour savoir « combien de fois plus », on **divise** la population de 2015 par celle de 1950."
        },
        {
          "id": "5579a863-50d4-4682-b2cc-5516fb951331",
          "type": "mcq",
          "prompt": "Calcule : par combien la population de Port-au-Prince a-t-elle été multipliée entre 1950 et 2015 ?",
          "table": {
            "rows": [
              [
                "Année",
                "Habitants"
              ],
              [
                "1950",
                "144 000"
              ],
              [
                "1970",
                "345 000"
              ],
              [
                "1990",
                "881 000"
              ],
              [
                "2000",
                "1 427 000"
              ],
              [
                "2015",
                "2 864 000"
              ]
            ],
            "head": 1,
            "caption": "Population de Port-au-Prince (Haïti)",
            "alt": "Population de Port-au-Prince : 144 000 habitants en 1950, 345 000 en 1970, 881 000 en 1990, 1 427 000 en 2000 et 2 864 000 en 2015."
          },
          "options": [
            "environ 2",
            "environ 2 000",
            "environ 20",
            "environ 200"
          ],
          "answer": 2,
          "explanation": "✅ 2 864 000 ÷ 144 000 ≈ 19,9 : la population a été multipliée par environ **20**."
        },
        {
          "id": "0a4ed312-0611-4bb2-ae70-b8ce355a6890",
          "type": "mcq",
          "prompt": "Je vois que la population de Port-au-Prince a été multipliée par 20 entre 1950 et 2015. J'en déduis que…",
          "table": {
            "rows": [
              [
                "Année",
                "Habitants"
              ],
              [
                "1950",
                "144 000"
              ],
              [
                "1970",
                "345 000"
              ],
              [
                "1990",
                "881 000"
              ],
              [
                "2000",
                "1 427 000"
              ],
              [
                "2015",
                "2 864 000"
              ]
            ],
            "head": 1,
            "caption": "Population de Port-au-Prince (Haïti)",
            "alt": "Population de Port-au-Prince : 144 000 habitants en 1950, 345 000 en 1970, 881 000 en 1990, 1 427 000 en 2000 et 2 864 000 en 2015."
          },
          "options": [
            "les séismes sont devenus plus forts",
            "le risque sismique a diminué",
            "l'aléa sismique a augmenté",
            "les enjeux, donc le risque sismique, ont beaucoup augmenté"
          ],
          "answer": 3,
          "explanation": "✅ Plus d'habitants, ce sont plus d'**enjeux** : le risque augmente, même si l'aléa ne change pas."
        },
        {
          "id": "4bceb60e-66c3-46dd-8d0a-a441eb909042",
          "type": "mcq",
          "prompt": "Je vois qu'Haïti est traversée par une faille active, à la limite de deux plaques. J'en déduis que…",
          "docId": "haiti-faille",
          "options": [
            "l'aléa sismique y est fort",
            "les enjeux y sont faibles",
            "l'aléa sismique y est nul",
            "il n'y aura plus de séisme"
          ],
          "answer": 0,
          "explanation": "✅ Une faille active à une limite de plaques : des séismes sont probables, l'**aléa** est fort."
        },
        {
          "id": "c9705115-54cf-498b-befa-55355d7bad24",
          "type": "mcq",
          "prompt": "D'après le document, à quelle profondeur était le foyer du séisme de 2010 ?",
          "docId": "haiti-faille",
          "options": [
            "à 7 km",
            "à la surface",
            "à 70 km",
            "à 700 km"
          ],
          "answer": 0,
          "explanation": "✅ Le document indique un foyer à **7 km** : un séisme peu profond, donc des secousses très fortes en surface. (L'institut américain USGS l'estime aujourd'hui à environ 13 km : un foyer toujours peu profond.)"
        },
        {
          "id": "43dbfea6-a5e0-493e-a451-ef51c964438d",
          "type": "mcq",
          "prompt": "D'après le document, pourquoi le séisme de 2010 a-t-il fait tant de victimes ?",
          "docId": "haiti-faille",
          "options": [
            "Le foyer était très profond",
            "Un aléa fort a frappé une capitale très peuplée",
            "Haïti est loin de toute limite de plaques",
            "La magnitude était faible"
          ],
          "answer": 1,
          "explanation": "✅ Aléa fort (faille active, foyer peu profond) et enjeux énormes (la capitale) : un risque majeur. Le bilan dépasse 200 000 morts (il varie selon les sources)."
        }
      ]
    },
    {
      "id": 7,
      "title": "Prévoir et prévenir",
      "subtitle": "Réduire le risque",
      "icon": "🛡️",
      "color": "#15803D",
      "lesson": {
        "title": "Prévision et prévention",
        "points": [
          "La **prévision** : estimer où, quand et avec quelle force un phénomène peut se produire. Elle repose sur la **surveillance** :\n- le **sismomètre** enregistre les vibrations du sol ;\n- le GPS et l'inclinomètre montrent si le volcan gonfle ;\n- on observe aussi le volcan (caméra) et on étudie ses gaz et sa lave.",
          "Pour un **séisme**, on sait prévoir **où** (près des failles actives, aux limites des plaques), mais **pas quand**.",
          "La **prévention** : les mesures prises pour limiter le risque.\n- la **protection** réduit l'exposition à l'aléa : évacuation, accès interdit pendant l'éruption ;\n- l'**atténuation** réduit la vulnérabilité : construction **parasismique**, port du casque, guides ;\n- l'**information des populations** sert aux deux."
        ],
        "examples": [
          "Japon : bâtiments **parasismiques** et exercices d'alerte dès l'école."
        ],
        "figures": [
          {
            "w": 18,
            "h": 10.6,
            "points": {
              "P0": [
                1.1,
                0.75,
                "hidden"
              ],
              "P1": [
                3.7,
                0.75,
                "hidden"
              ],
              "P2": [
                3.7,
                1.65,
                "hidden"
              ],
              "P3": [
                1.1,
                1.65,
                "hidden"
              ],
              "P4": [
                2.4,
                1.2,
                "hidden"
              ],
              "P5": [
                1.1,
                7.95,
                "hidden"
              ],
              "P6": [
                3.7,
                7.95,
                "hidden"
              ],
              "P7": [
                3.7,
                8.85,
                "hidden"
              ],
              "P8": [
                1.1,
                8.85,
                "hidden"
              ],
              "P9": [
                2.4,
                8.4,
                "hidden"
              ],
              "P10": [
                4.8,
                4.65,
                "hidden"
              ],
              "P11": [
                8,
                4.65,
                "hidden"
              ],
              "P12": [
                8,
                5.55,
                "hidden"
              ],
              "P13": [
                4.8,
                5.55,
                "hidden"
              ],
              "P14": [
                6.4,
                5.1,
                "hidden"
              ],
              "P15": [
                10.2,
                4.65,
                "hidden"
              ],
              "P16": [
                13.8,
                4.65,
                "hidden"
              ],
              "P17": [
                13.8,
                5.55,
                "hidden"
              ],
              "P18": [
                10.2,
                5.55,
                "hidden"
              ],
              "P19": [
                12,
                5.1,
                "hidden"
              ],
              "P20": [
                8.9,
                0.75,
                "hidden"
              ],
              "P21": [
                12.3,
                0.75,
                "hidden"
              ],
              "P22": [
                12.3,
                1.65,
                "hidden"
              ],
              "P23": [
                8.9,
                1.65,
                "hidden"
              ],
              "P24": [
                10.6,
                1.2,
                "hidden"
              ],
              "P25": [
                13.6,
                0.75,
                "hidden"
              ],
              "P26": [
                17.6,
                0.75,
                "hidden"
              ],
              "P27": [
                17.6,
                1.65,
                "hidden"
              ],
              "P28": [
                13.6,
                1.65,
                "hidden"
              ],
              "P29": [
                15.6,
                1.2,
                "hidden"
              ],
              "P30": [
                15.6,
                2.35,
                "hidden"
              ],
              "P31": [
                15.6,
                3,
                "hidden"
              ],
              "P32": [
                7.4,
                7.95,
                "hidden"
              ],
              "P33": [
                11,
                7.95,
                "hidden"
              ],
              "P34": [
                11,
                8.85,
                "hidden"
              ],
              "P35": [
                7.4,
                8.85,
                "hidden"
              ],
              "P36": [
                9.2,
                8.4,
                "hidden"
              ],
              "P37": [
                9.2,
                9.45,
                "hidden"
              ],
              "P38": [
                9.2,
                10.15,
                "hidden"
              ],
              "P39": [
                12.5,
                7.95,
                "hidden"
              ],
              "P40": [
                16.3,
                7.95,
                "hidden"
              ],
              "P41": [
                16.3,
                8.85,
                "hidden"
              ],
              "P42": [
                12.5,
                8.85,
                "hidden"
              ],
              "P43": [
                14.4,
                8.4,
                "hidden"
              ],
              "P44": [
                14.4,
                9.45,
                "hidden"
              ],
              "P45": [
                14.4,
                10.15,
                "hidden"
              ],
              "P46": [
                3.3,
                1.75,
                "hidden"
              ],
              "P47": [
                5.6,
                4.5,
                "hidden"
              ],
              "P48": [
                3.3,
                7.85,
                "hidden"
              ],
              "P49": [
                5.6,
                5.7,
                "hidden"
              ],
              "P50": [
                10.1,
                5.1,
                "hidden"
              ],
              "P51": [
                8.1,
                5.1,
                "hidden"
              ],
              "P52": [
                13.55,
                1.2,
                "hidden"
              ],
              "P53": [
                12.4,
                1.2,
                "hidden"
              ],
              "P54": [
                11,
                1.75,
                "hidden"
              ],
              "P55": [
                11.6,
                4.55,
                "hidden"
              ],
              "P56": [
                9.9,
                7.85,
                "hidden"
              ],
              "P57": [
                11.3,
                5.65,
                "hidden"
              ],
              "P58": [
                13.9,
                7.85,
                "hidden"
              ],
              "P59": [
                12.7,
                5.65,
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
                "fill": "sand"
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Aléa"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P9"
                ],
                "label": "Enjeux"
              },
              {
                "area": [
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "red"
              },
              {
                "note": [
                  "P14"
                ],
                "label": "RISQUE"
              },
              {
                "area": [
                  "P15",
                  "P16",
                  "P17",
                  "P18"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P19"
                ],
                "label": "Prévention"
              },
              {
                "area": [
                  "P20",
                  "P21",
                  "P22",
                  "P23"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "Prévision"
              },
              {
                "area": [
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "grey"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "Surveillance"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "sismomètre, GPS,"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "caméra, gaz, lave"
              },
              {
                "area": [
                  "P32",
                  "P33",
                  "P34",
                  "P35"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "Protection"
              },
              {
                "note": [
                  "P37"
                ],
                "label": "évacuation,"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "accès interdit"
              },
              {
                "area": [
                  "P39",
                  "P40",
                  "P41",
                  "P42"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "Atténuation"
              },
              {
                "note": [
                  "P44"
                ],
                "label": "parasismique,"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "casque, guides"
              },
              {
                "arrow": [
                  "P46",
                  "P47"
                ],
                "label": "+"
              },
              {
                "arrow": [
                  "P48",
                  "P49"
                ],
                "label": "+"
              },
              {
                "arrow": [
                  "P50",
                  "P51"
                ],
                "label": "−"
              },
              {
                "arrow": [
                  "P52",
                  "P53"
                ]
              },
              {
                "arrow": [
                  "P54",
                  "P55"
                ]
              },
              {
                "arrow": [
                  "P56",
                  "P57"
                ]
              },
              {
                "arrow": [
                  "P58",
                  "P59"
                ]
              }
            ],
            "legend": [
              {
                "arrow": "plain",
                "label": "+ : augmente ; − : diminue"
              }
            ],
            "alt": "Carte mentale : l'aléa et les enjeux augmentent le risque (+) ; la prévention le diminue (−). La surveillance (sismomètre, GPS, caméra, gaz, lave) permet la prévision, qui aide la prévention. La prévention regroupe la protection (évacuation, accès interdit) et l'atténuation (parasismique, casque).",
            "caption": "Réduire le risque",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "a5e0f5a4-31db-44f2-907a-7a63af3636ea",
          "type": "sort",
          "prompt": "Prévision ou prévention ?",
          "categories": [
            {
              "id": "prevision",
              "label": "🔭 Prévision"
            },
            {
              "id": "prevention",
              "label": "🛡️ Prévention"
            }
          ],
          "items": [
            {
              "text": "Sismomètre",
              "cat": "prevision"
            },
            {
              "text": "GPS posé sur le volcan",
              "cat": "prevision"
            },
            {
              "text": "Caméra qui filme le cratère",
              "cat": "prevision"
            },
            {
              "text": "Étude des gaz du volcan",
              "cat": "prevision"
            },
            {
              "text": "Évacuation des habitants",
              "cat": "prevention"
            },
            {
              "text": "Construction parasismique",
              "cat": "prevention"
            },
            {
              "text": "Port du casque",
              "cat": "prevention"
            },
            {
              "text": "Accès interdit pendant l'éruption",
              "cat": "prevention"
            }
          ],
          "explanation": "✅ La **prévision** surveille pour savoir ce qui va arriver ; la **prévention** agit pour limiter les dégâts."
        },
        {
          "id": "b30f4213-ec66-4941-8a25-43f127abcdc9",
          "type": "sort",
          "prompt": "Protection ou atténuation ?",
          "categories": [
            {
              "id": "protection",
              "label": "🚧 Protection"
            },
            {
              "id": "attenuation",
              "label": "🧱 Atténuation"
            }
          ],
          "items": [
            {
              "text": "Évacuation des habitants",
              "cat": "protection"
            },
            {
              "text": "Accès au volcan interdit",
              "cat": "protection"
            },
            {
              "text": "Construction parasismique",
              "cat": "attenuation"
            },
            {
              "text": "Port du casque",
              "cat": "attenuation"
            },
            {
              "text": "Amortisseurs dans les bâtiments",
              "cat": "attenuation"
            },
            {
              "text": "Guides pour les visiteurs",
              "cat": "attenuation"
            }
          ],
          "explanation": "✅ **Protection** : on éloigne les personnes de l'aléa. **Atténuation** : on les rend moins fragiles face à lui."
        },
        {
          "id": "4734df4e-c478-42d9-af9f-b441e9cfe372",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "prévision",
              "right": "estimer où, quand et avec quelle force"
            },
            {
              "left": "prévention",
              "right": "mesures pour limiter le risque"
            },
            {
              "left": "protection",
              "right": "réduire l'exposition à l'aléa"
            },
            {
              "left": "atténuation",
              "right": "réduire la vulnérabilité"
            }
          ],
          "explanation": "✅ La prévision aide la prévention, qui regroupe la protection et l'atténuation."
        },
        {
          "id": "f947cb6c-6c67-4dc3-8f2b-25d217ff108f",
          "type": "match",
          "prompt": "Complète la carte mentale : relie chaque numéro à son mot.",
          "figure": {
            "w": 18,
            "h": 10.6,
            "points": {
              "P0": [
                1.1,
                0.75,
                "hidden"
              ],
              "P1": [
                3.7,
                0.75,
                "hidden"
              ],
              "P2": [
                3.7,
                1.65,
                "hidden"
              ],
              "P3": [
                1.1,
                1.65,
                "hidden"
              ],
              "P4": [
                2.4,
                1.2,
                "hidden"
              ],
              "P5": [
                1.1,
                7.95,
                "hidden"
              ],
              "P6": [
                3.7,
                7.95,
                "hidden"
              ],
              "P7": [
                3.7,
                8.85,
                "hidden"
              ],
              "P8": [
                1.1,
                8.85,
                "hidden"
              ],
              "P9": [
                2.4,
                8.4,
                "hidden"
              ],
              "P10": [
                4.8,
                4.65,
                "hidden"
              ],
              "P11": [
                8,
                4.65,
                "hidden"
              ],
              "P12": [
                8,
                5.55,
                "hidden"
              ],
              "P13": [
                4.8,
                5.55,
                "hidden"
              ],
              "P14": [
                6.4,
                5.1,
                "hidden"
              ],
              "P15": [
                10.2,
                4.65,
                "hidden"
              ],
              "P16": [
                13.8,
                4.65,
                "hidden"
              ],
              "P17": [
                13.8,
                5.55,
                "hidden"
              ],
              "P18": [
                10.2,
                5.55,
                "hidden"
              ],
              "P19": [
                12,
                5.1,
                "hidden"
              ],
              "P20": [
                8.9,
                0.75,
                "hidden"
              ],
              "P21": [
                12.3,
                0.75,
                "hidden"
              ],
              "P22": [
                12.3,
                1.65,
                "hidden"
              ],
              "P23": [
                8.9,
                1.65,
                "hidden"
              ],
              "P24": [
                10.6,
                1.2,
                "hidden"
              ],
              "P25": [
                13.6,
                0.75,
                "hidden"
              ],
              "P26": [
                17.6,
                0.75,
                "hidden"
              ],
              "P27": [
                17.6,
                1.65,
                "hidden"
              ],
              "P28": [
                13.6,
                1.65,
                "hidden"
              ],
              "P29": [
                15.6,
                1.2,
                "hidden"
              ],
              "P30": [
                15.6,
                2.35,
                "hidden"
              ],
              "P31": [
                15.6,
                3,
                "hidden"
              ],
              "P32": [
                7.4,
                7.95,
                "hidden"
              ],
              "P33": [
                11,
                7.95,
                "hidden"
              ],
              "P34": [
                11,
                8.85,
                "hidden"
              ],
              "P35": [
                7.4,
                8.85,
                "hidden"
              ],
              "P36": [
                9.2,
                8.4,
                "hidden"
              ],
              "P37": [
                9.2,
                9.45,
                "hidden"
              ],
              "P38": [
                9.2,
                10.15,
                "hidden"
              ],
              "P39": [
                12.5,
                7.95,
                "hidden"
              ],
              "P40": [
                16.3,
                7.95,
                "hidden"
              ],
              "P41": [
                16.3,
                8.85,
                "hidden"
              ],
              "P42": [
                12.5,
                8.85,
                "hidden"
              ],
              "P43": [
                14.4,
                8.4,
                "hidden"
              ],
              "P44": [
                14.4,
                9.45,
                "hidden"
              ],
              "P45": [
                14.4,
                10.15,
                "hidden"
              ],
              "P46": [
                3.3,
                1.75,
                "hidden"
              ],
              "P47": [
                5.6,
                4.5,
                "hidden"
              ],
              "P48": [
                3.3,
                7.85,
                "hidden"
              ],
              "P49": [
                5.6,
                5.7,
                "hidden"
              ],
              "P50": [
                10.1,
                5.1,
                "hidden"
              ],
              "P51": [
                8.1,
                5.1,
                "hidden"
              ],
              "P52": [
                13.55,
                1.2,
                "hidden"
              ],
              "P53": [
                12.4,
                1.2,
                "hidden"
              ],
              "P54": [
                11,
                1.75,
                "hidden"
              ],
              "P55": [
                11.6,
                4.55,
                "hidden"
              ],
              "P56": [
                9.9,
                7.85,
                "hidden"
              ],
              "P57": [
                11.3,
                5.65,
                "hidden"
              ],
              "P58": [
                13.9,
                7.85,
                "hidden"
              ],
              "P59": [
                12.7,
                5.65,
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
                "fill": "sand"
              },
              {
                "note": [
                  "P4"
                ],
                "label": "Aléa"
              },
              {
                "area": [
                  "P5",
                  "P6",
                  "P7",
                  "P8"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P9"
                ],
                "label": "Enjeux"
              },
              {
                "area": [
                  "P10",
                  "P11",
                  "P12",
                  "P13"
                ],
                "fill": "red"
              },
              {
                "note": [
                  "P14"
                ],
                "label": "RISQUE"
              },
              {
                "area": [
                  "P15",
                  "P16",
                  "P17",
                  "P18"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P19"
                ],
                "label": "2",
                "hl": true
              },
              {
                "area": [
                  "P20",
                  "P21",
                  "P22",
                  "P23"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P24"
                ],
                "label": "1",
                "hl": true
              },
              {
                "area": [
                  "P25",
                  "P26",
                  "P27",
                  "P28"
                ],
                "fill": "grey"
              },
              {
                "note": [
                  "P29"
                ],
                "label": "Surveillance"
              },
              {
                "note": [
                  "P30"
                ],
                "label": "sismomètre, GPS,"
              },
              {
                "note": [
                  "P31"
                ],
                "label": "caméra, gaz, lave"
              },
              {
                "area": [
                  "P32",
                  "P33",
                  "P34",
                  "P35"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P36"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "P37"
                ],
                "label": "évacuation,"
              },
              {
                "note": [
                  "P38"
                ],
                "label": "accès interdit"
              },
              {
                "area": [
                  "P39",
                  "P40",
                  "P41",
                  "P42"
                ],
                "fill": "sand"
              },
              {
                "note": [
                  "P43"
                ],
                "label": "4",
                "hl": true
              },
              {
                "note": [
                  "P44"
                ],
                "label": "parasismique,"
              },
              {
                "note": [
                  "P45"
                ],
                "label": "casque, guides"
              },
              {
                "arrow": [
                  "P46",
                  "P47"
                ],
                "label": "+"
              },
              {
                "arrow": [
                  "P48",
                  "P49"
                ],
                "label": "+"
              },
              {
                "arrow": [
                  "P50",
                  "P51"
                ],
                "label": "−"
              },
              {
                "arrow": [
                  "P52",
                  "P53"
                ]
              },
              {
                "arrow": [
                  "P54",
                  "P55"
                ]
              },
              {
                "arrow": [
                  "P56",
                  "P57"
                ]
              },
              {
                "arrow": [
                  "P58",
                  "P59"
                ]
              }
            ],
            "legend": [
              {
                "arrow": "plain",
                "label": "+ : augmente ; − : diminue"
              }
            ],
            "alt": "Carte mentale à compléter : l'aléa et les enjeux augmentent le risque (+) ; 2 le diminue (−). La surveillance (sismomètre, GPS, caméra, gaz, lave) mène à 1, qui mène à 2. 3 (évacuation, accès interdit) et 4 (parasismique, casque) mènent aussi à 2.",
            "caption": "Complète la carte mentale",
            "sketch": true
          },
          "pairs": [
            {
              "left": "1",
              "right": "prévision"
            },
            {
              "left": "2",
              "right": "prévention"
            },
            {
              "left": "3",
              "right": "protection"
            },
            {
              "left": "4",
              "right": "atténuation"
            }
          ],
          "explanation": "✅ La surveillance permet la **prévision** (1), qui aide la **prévention** (2) ; celle-ci regroupe la **protection** (3) et l'**atténuation** (4)."
        },
        {
          "id": "601fbdb7-0114-4a7b-83c6-197f75d5b5c4",
          "type": "mcq",
          "prompt": "Peut-on prévoir un séisme ?",
          "options": [
            "Oui, au jour près",
            "Non, ni où ni quand",
            "On sait prévoir où, mais pas quand",
            "Oui, grâce à sa magnitude"
          ],
          "answer": 2,
          "explanation": "✅ On connaît les zones à risque (failles actives, limites des plaques), mais on ne sait **pas** prévoir le **moment** d'un séisme."
        },
        {
          "id": "496ade81-4839-4c40-918c-0997c10a62ad",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un bâtiment construit pour résister aux secousses est un bâtiment ___.",
          "answers": [
            "parasismique"
          ],
          "explanation": "✅ La construction **parasismique** limite la vulnérabilité des bâtiments : c'est de l'atténuation."
        },
        {
          "id": "58919e98-e594-425d-874f-c0025afbdec8",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Pour surveiller un volcan, le ___ enregistre les vibrations du sol.",
          "answers": [
            "sismomètre"
          ],
          "explanation": "✅ Le **sismomètre** enregistre les vibrations du sol : quand le magma monte, il fait trembler le sol.",
          "hint": "Il mesure les séismes : sismo…"
        },
        {
          "id": "5577d255-dc89-4d24-bb28-7183fc5a579b",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "La",
            "prévision",
            "rassemble",
            "les",
            "mesures",
            "prises",
            "pour",
            "limiter",
            "le",
            "risque",
            "."
          ],
          "wrongIndex": 1,
          "correction": "prévention",
          "explanation": "✅ Les mesures pour limiter le risque, c'est la **prévention** ; la prévision cherche à savoir où, quand et avec quelle force."
        },
        {
          "id": "84fb8c51-57cb-4ba7-b0c4-5754781cd8e7",
          "type": "mcq",
          "prompt": "L'évacuation des habitants avant une éruption est une mesure de…",
          "options": [
            "protection",
            "prévision",
            "atténuation"
          ],
          "answer": 0,
          "explanation": "✅ Évacuer éloigne les personnes de l'aléa : c'est de la **protection**."
        },
        {
          "id": "8e02d187-ffd0-4130-8534-bdb14ecb4b1d",
          "type": "mcq",
          "prompt": "D'après le document, combien de morts le séisme de 1923 a-t-il fait ?",
          "docId": "japon",
          "options": [
            "environ 1 400",
            "plus de 14 millions",
            "aucun",
            "plus de 140 000"
          ],
          "answer": 3,
          "explanation": "✅ Le document parle de **plus de 140 000 morts**. (Les historiens estiment aujourd'hui ce bilan à environ 105 000 morts : l'un des pires séismes du XXe siècle.)"
        },
        {
          "id": "db0c6ed4-957b-47a8-bc93-99702d66cd01",
          "type": "mcq",
          "prompt": "D'après le document, pourquoi les séismes font-ils aujourd'hui moins de victimes au Japon qu'en Haïti ?",
          "docId": "japon",
          "options": [
            "Le Japon a très peu de séismes",
            "Le Japon n'est pas sur une limite de plaques",
            "Les séismes du Japon sont toujours faibles",
            "Le Japon investit dans la construction parasismique et la prévention"
          ],
          "answer": 3,
          "explanation": "✅ Le Japon subit beaucoup de séismes forts, mais il réduit la **vulnérabilité** : bâtiments **parasismiques** et population préparée."
        },
        {
          "id": "39268e76-28b6-4dfa-9393-2044cb708326",
          "type": "mcq",
          "prompt": "D'après le texte, pourquoi beaucoup de bâtiments se sont-ils effondrés au Venezuela ?",
          "docId": "venezuela",
          "options": [
            "La région n'a aucune faille",
            "Le foyer était à 1 000 km de profondeur",
            "Les secousses ont duré plusieurs jours",
            "Ils étaient anciens ou ne respectaient pas les règles parasismiques"
          ],
          "answer": 3,
          "explanation": "✅ Des bâtiments **non parasismiques** sont très **vulnérables** : faire respecter ces règles est une mesure d'atténuation."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Le contrôle",
      "subtitle": "Séismes, volcans et risques",
      "icon": "🏆",
      "color": "#BE123C",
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
          "id": "ddc705d6-4604-42df-810b-1fe7ad862110",
          "type": "question",
          "prompt": "Lors d'un séisme, comment s'appelle le lieu de la rupture des roches, en profondeur ?",
          "answers": [
            "foyer",
            "le foyer",
            "foyer du séisme",
            "le foyer du séisme"
          ],
          "explanation": "✅ Le **foyer** (monde 1)."
        },
        {
          "id": "169cc116-c7b0-44cc-b3f3-04f874c56eed",
          "type": "question",
          "prompt": "Comment s'appelle le point de la surface situé juste au-dessus du foyer ?",
          "answers": [
            "épicentre",
            "l'épicentre"
          ],
          "explanation": "✅ L'**épicentre** (monde 1)."
        },
        {
          "id": "6690511e-d27c-4df4-8269-7d024c02c005",
          "type": "question",
          "prompt": "Comment s'appelle la cassure des roches où se produit un séisme ?",
          "answers": [
            "faille",
            "une faille",
            "la faille"
          ],
          "explanation": "✅ Une **faille** (mondes 1 et 2)."
        },
        {
          "id": "935f4675-113c-4021-87ed-c1f9dfb7edf8",
          "type": "question",
          "prompt": "Comment s'appellent les déformations des roches qui se propagent depuis le foyer dans toutes les directions ?",
          "answers": [
            "ondes sismiques",
            "les ondes sismiques",
            "des ondes sismiques",
            "ondes",
            "les ondes"
          ],
          "explanation": "✅ Les **ondes sismiques** (monde 1)."
        },
        {
          "id": "ac340bc9-14ae-43da-ad2b-31e02b4e7f2f",
          "type": "question",
          "prompt": "Comment s'appellent les secousses plus faibles qui suivent la secousse principale ?",
          "answers": [
            "répliques",
            "les répliques",
            "des répliques",
            "réplique"
          ],
          "explanation": "✅ Les **répliques** (monde 1)."
        },
        {
          "id": "5a0a1e6c-5757-41ea-b40a-01a943404328",
          "type": "question",
          "prompt": "Comment s'appelle la quantité d'énergie libérée par un séisme ?",
          "answers": [
            "magnitude",
            "la magnitude",
            "sa magnitude"
          ],
          "explanation": "✅ La **magnitude** (monde 1)."
        },
        {
          "id": "8b84561b-1b12-4fa7-9bb2-bb517552eb71",
          "type": "question",
          "prompt": "Sur quelle échelle mesure-t-on la magnitude, d'après le cours ?",
          "answers": [
            "échelle de Richter",
            "l'échelle de Richter",
            "Richter",
            "de Richter",
            "la Richter"
          ],
          "explanation": "✅ L'**échelle de Richter** (monde 1)."
        },
        {
          "id": "6950add2-493a-4124-8c06-091d399de6f3",
          "type": "question",
          "prompt": "Comment s'appelle la mesure des effets d'un séisme à la surface (victimes, dégâts) ?",
          "answers": [
            "intensité",
            "l'intensité",
            "son intensité"
          ],
          "explanation": "✅ L'**intensité** (monde 1)."
        },
        {
          "id": "7cabeb84-1a79-4c35-a6a6-74f6c5a23d7c",
          "type": "question",
          "prompt": "Où les secousses d'un séisme sont-elles en général les plus fortes ?",
          "answers": [
            "épicentre",
            "à l'épicentre",
            "l'épicentre",
            "près de l'épicentre",
            "au niveau de l'épicentre"
          ],
          "explanation": "✅ À l'**épicentre** (monde 2)."
        },
        {
          "id": "693bd398-9a82-40ae-8c56-8687f0bcdda4",
          "type": "question",
          "prompt": "Quand on s'éloigne de l'épicentre, l'intensité augmente-t-elle ou diminue-t-elle ?",
          "answers": [
            "diminue",
            "elle diminue"
          ],
          "explanation": "✅ Elle **diminue** (monde 2)."
        },
        {
          "id": "a9925363-72f3-4f89-bff7-055b7f257b08",
          "type": "question",
          "prompt": "Comment est la lave d'un volcan effusif ?",
          "answers": [
            "fluide",
            "liquide",
            "elle est fluide",
            "elle est liquide"
          ],
          "explanation": "✅ **Fluide** (monde 3)."
        },
        {
          "id": "be9abdff-000f-4061-9f49-477304f68c98",
          "type": "question",
          "prompt": "Comment est la lave d'un volcan explosif ?",
          "answers": [
            "visqueuse",
            "pâteuse",
            "elle est visqueuse",
            "elle est pâteuse"
          ],
          "explanation": "✅ **Visqueuse** (monde 3)."
        },
        {
          "id": "8ddc9a8f-2971-451e-84cf-504ec173503b",
          "type": "question",
          "prompt": "Les volcans d'Islande sont-ils effusifs ou explosifs ?",
          "answers": [
            "effusifs",
            "effusif",
            "ils sont effusifs"
          ],
          "explanation": "✅ **Effusifs** (mondes 3 et 5)."
        },
        {
          "id": "22832092-0765-4cac-bc07-aed6b5533e4a",
          "type": "question",
          "prompt": "Le mont St Helens est-il un volcan effusif ou explosif ?",
          "answers": [
            "explosif",
            "un volcan explosif",
            "il est explosif"
          ],
          "explanation": "✅ **Explosif** (mondes 3 et 5)."
        },
        {
          "id": "2d2c4419-9c21-4a43-8989-e257480413c6",
          "type": "question",
          "prompt": "Comment s'appelle le mélange de cendres et de gaz très chauds qui dévale les pentes d'un volcan explosif ?",
          "answers": [
            "nuée ardente",
            "une nuée ardente",
            "la nuée ardente",
            "nuées ardentes",
            "des nuées ardentes"
          ],
          "explanation": "✅ Une **nuée ardente** (monde 3)."
        },
        {
          "id": "958a8a4e-a9f8-4f4a-ae6d-dd50bbd558e0",
          "type": "question",
          "prompt": "Comment s'appelle le bouchon de lave visqueuse qui ferme la cheminée d'un volcan explosif ?",
          "answers": [
            "dôme",
            "un dôme",
            "le dôme"
          ],
          "explanation": "✅ Un **dôme** (monde 3)."
        },
        {
          "id": "4027c7ed-463e-43b5-a062-01eae66aeb89",
          "type": "question",
          "prompt": "Où le magma est-il stocké, entre 5 et 10 km de profondeur ?",
          "answers": [
            "chambre magmatique",
            "la chambre magmatique",
            "dans la chambre magmatique",
            "une chambre magmatique",
            "dans une chambre magmatique"
          ],
          "explanation": "✅ Dans la **chambre magmatique** (monde 4)."
        },
        {
          "id": "e7e3bb75-44e4-4ce4-bea8-078b22a268d4",
          "type": "question",
          "prompt": "Comment s'appelle la formation de gouttes de magma dans une roche solide ?",
          "answers": [
            "fusion partielle",
            "la fusion partielle"
          ],
          "explanation": "✅ La **fusion partielle** (monde 4)."
        },
        {
          "id": "b1ee3c22-c8e7-4d73-8271-c11df0f4ccd0",
          "type": "question",
          "prompt": "Comment appelle-t-on l'ensemble des volcans explosifs qui entourent l'océan Pacifique ?",
          "answers": [
            "ceinture de feu",
            "la ceinture de feu",
            "ceinture de feu du Pacifique",
            "la ceinture de feu du Pacifique"
          ],
          "explanation": "✅ La **ceinture de feu** (monde 5)."
        },
        {
          "id": "e0e63aa1-af57-4d32-8b8b-09745372d750",
          "type": "question",
          "prompt": "Où se trouvent surtout les volcans effusifs ?",
          "answers": [
            "dorsales",
            "aux dorsales",
            "au niveau des dorsales",
            "sur les dorsales",
            "les dorsales",
            "dorsales océaniques",
            "aux dorsales océaniques",
            "au niveau des dorsales océaniques",
            "sur les dorsales océaniques",
            "les dorsales océaniques",
            "sur une dorsale",
            "une dorsale"
          ],
          "explanation": "✅ Au niveau des **dorsales** (monde 5)."
        },
        {
          "id": "c86d1ae8-9215-4f74-8a5c-9f93d135aff0",
          "type": "question",
          "prompt": "À quoi correspondent les zones où se produisent la plupart des séismes ?",
          "answers": [
            "limites des plaques",
            "aux limites des plaques",
            "limites de plaques",
            "aux limites de plaques",
            "les limites des plaques",
            "frontières des plaques",
            "aux frontières des plaques",
            "les frontières des plaques"
          ],
          "explanation": "✅ Aux **limites des plaques** (monde 5)."
        },
        {
          "id": "5e8dd2c8-fc13-4b43-999d-0db5bddc03f7",
          "type": "question",
          "prompt": "Comment s'appelle la probabilité qu'un séisme ou une éruption se produise dans une région ?",
          "answers": [
            "aléa",
            "l'aléa",
            "un aléa"
          ],
          "explanation": "✅ L'**aléa** (monde 6)."
        },
        {
          "id": "8ce30d90-10ee-4961-911c-34de00de070f",
          "type": "question",
          "prompt": "Comment s'appellent les personnes et les biens exposés à un aléa ?",
          "answers": [
            "enjeux",
            "les enjeux",
            "des enjeux"
          ],
          "explanation": "✅ Les **enjeux** (monde 6)."
        },
        {
          "id": "596f782f-2cd4-4d3d-8f2f-85e383574d5c",
          "type": "question",
          "prompt": "Comment s'appelle la possibilité qu'un événement fasse des victimes et des destructions ?",
          "answers": [
            "risque",
            "le risque",
            "un risque"
          ],
          "explanation": "✅ Le **risque** (monde 6)."
        },
        {
          "id": "22df853c-966b-41d6-87a7-f716124190c2",
          "type": "question",
          "prompt": "Comment s'appelle l'estimation du lieu, du moment et de la force d'un phénomène géologique ?",
          "answers": [
            "prévision",
            "la prévision"
          ],
          "explanation": "✅ La **prévision** (monde 7)."
        },
        {
          "id": "8d9edf1b-7f57-4294-9278-e012700dbbaa",
          "type": "question",
          "prompt": "Comment s'appelle l'ensemble des mesures prises pour limiter un risque ?",
          "answers": [
            "prévention",
            "la prévention"
          ],
          "explanation": "✅ La **prévention** (monde 7)."
        },
        {
          "id": "535d7e18-adca-4be1-914b-5489337e5f90",
          "type": "question",
          "prompt": "Comment appelle-t-on une construction faite pour résister aux séismes ?",
          "answers": [
            "parasismique",
            "construction parasismique",
            "une construction parasismique",
            "bâtiment parasismique",
            "un bâtiment parasismique"
          ],
          "explanation": "✅ Une construction **parasismique** (monde 7)."
        },
        {
          "id": "9fb17a29-379b-469a-8cde-2249dc35f30c",
          "type": "question",
          "prompt": "Quel appareil enregistre les vibrations du sol pour surveiller un volcan ?",
          "answers": [
            "sismomètre",
            "un sismomètre",
            "le sismomètre"
          ],
          "explanation": "✅ Le **sismomètre** (monde 7)."
        },
        {
          "id": "a0d4f569-207c-48db-bf6a-ebab7715aecf",
          "type": "question",
          "prompt": "L'évacuation des habitants est-elle une mesure de protection ou d'atténuation ?",
          "answers": [
            "protection",
            "de protection",
            "une mesure de protection",
            "mesure de protection"
          ],
          "explanation": "✅ De **protection** (monde 7)."
        },
        {
          "id": "4d656e8a-3662-4740-b4a0-5fa18e4df63f",
          "type": "question",
          "prompt": "Pour un séisme, que sait-on prévoir : le lieu ou le moment ?",
          "answers": [
            "le lieu",
            "lieu",
            "où",
            "on sait prévoir le lieu",
            "on sait prévoir où"
          ],
          "explanation": "✅ Le **lieu** : on sait prévoir où, pas quand (monde 7)."
        }
      ]
    }
  ]
});
