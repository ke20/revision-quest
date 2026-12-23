/* Pack « L'écluse, un système automatisé » — technologie 4e (path: 4e/technologie/ecluse-systeme-automatise).
   Format : voir packs/README.md.
   Source : fiches d'activités de technologie 4e « Programmation et système automatisé — Comment fonctionne une
   écluse ? » (activités 1 à 3 : fonction d'usage, schéma portes, vannes, amont, aval, phases de passage), complétées
   avec le programme de technologie du cycle 4 (BO n° 9 du 29 février 2024, repères de 4e : constituants des chaînes
   d'information et d'énergie, capteurs, IHM, algorithme en langage naturel, événement, condition, boucle, variable)
   et la séquence « Écluse » des ressources éduscol STI ; conversion d'énergie des actionneurs (moteur électrique :
   énergie mécanique de rotation ; vérin hydraulique ou pneumatique : énergie mécanique de translation) et monde
   « L'algorigramme » d'après le cours de technologie 4e « Initiation aux algorigrammes » (ovale, losange, rectangle ;
   algorigrammes des crêpes et d'une porte automatique, redessinés avec les bonnes formes : actions dans des
   rectangles, test dans un losange à deux sorties oui / non, « Début »). Textes reformulés. */
window.registerPack({
  "path": "4e/technologie/ecluse-systeme-automatise",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "L'écluse, un système automatisé",
    "description": "Comment fonctionne une écluse : amont, aval, portes, vannes, étapes de passage, capteurs, actionneurs, algorithme et algorigramme de l'automate.",
    "icon": "🚢",
    "color": "#0369A1"
  },
  "worlds": [
    {
      "id": "role",
      "title": "À quoi sert une écluse ?",
      "subtitle": "Amont, aval et niveau de l'eau",
      "icon": "🚢",
      "color": "#0369A1",
      "lesson": {
        "title": "Faire monter ou descendre les bateaux",
        "points": [
          "**Fonction d'usage** d'une écluse : faire passer les bateaux d'un niveau d'eau à un autre, sur un canal ou une rivière qui n'est pas plat.",
          "Les deux côtés de l'écluse :\n- l'**amont** : le côté d'où vient l'eau, le plus **haut**\n- l'**aval** : le côté où va l'eau, le plus **bas**",
          "Le bateau monte ou descend dans le **sas**, le bassin fermé par deux portes. On fait monter ou descendre l'eau du sas, et le bateau flotte avec elle.",
          "L'eau coule toute seule du haut vers le bas, jusqu'à ce que les niveaux soient **égaux** : c'est le principe des [[vases communicants|deux bassins reliés : l'eau s'y met au même niveau]]. Pas besoin de pompe."
        ],
        "figures": [
          {
            "w": 16,
            "h": 9,
            "points": {
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "h1": [
                0.6,
                1.55,
                "hidden"
              ],
              "h2": [
                3.2,
                1.55,
                "hidden"
              ],
              "h3": [
                2.85,
                2.35,
                "hidden"
              ],
              "h4": [
                0.95,
                2.35,
                "hidden"
              ],
              "c1": [
                1.2,
                0.9,
                "hidden"
              ],
              "c2": [
                2.2,
                0.9,
                "hidden"
              ],
              "c3": [
                2.2,
                1.55,
                "hidden"
              ],
              "c4": [
                1.2,
                1.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "f1a": [
                4,
                4.3,
                "hidden"
              ],
              "f1b": [
                6.3,
                5.5,
                "hidden"
              ],
              "f2a": [
                10,
                7.3,
                "hidden"
              ],
              "f2b": [
                12.2,
                7.3,
                "hidden"
              ],
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "arrow": [
                  "f1a",
                  "f1b"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "f2a",
                  "f2b"
                ],
                "hl": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "frames": [
              {
                "caption": "Le bateau arrive en amont, le côté haut. Le sas est au niveau de l'aval, le côté bas.",
                "points": {
                  "ws1": [
                    5,
                    6
                  ],
                  "ws2": [
                    11,
                    6
                  ],
                  "h1": [
                    0.6,
                    1.55
                  ],
                  "h2": [
                    3.2,
                    1.55
                  ],
                  "h3": [
                    2.85,
                    2.35
                  ],
                  "h4": [
                    0.95,
                    2.35
                  ],
                  "c1": [
                    1.2,
                    0.9
                  ],
                  "c2": [
                    2.2,
                    0.9
                  ],
                  "c3": [
                    2.2,
                    1.55
                  ],
                  "c4": [
                    1.2,
                    1.55
                  ],
                  "pa1": [
                    4.8,
                    1
                  ],
                  "pa2": [
                    5.2,
                    1
                  ],
                  "pa3": [
                    5.2,
                    5
                  ],
                  "pa4": [
                    4.8,
                    5
                  ],
                  "pv1": [
                    10.8,
                    1
                  ],
                  "pv2": [
                    11.2,
                    1
                  ],
                  "pv3": [
                    11.2,
                    8
                  ],
                  "pv4": [
                    10.8,
                    8
                  ],
                  "f1a": [
                    5,
                    4.3
                  ],
                  "f1b": [
                    5,
                    4.3
                  ],
                  "f2a": [
                    11,
                    7.3
                  ],
                  "f2b": [
                    11,
                    7.3
                  ]
                }
              },
              {
                "caption": "L'eau de l'amont coule toute seule dans le sas, jusqu'au même niveau.",
                "points": {
                  "ws1": [
                    5,
                    2
                  ],
                  "ws2": [
                    11,
                    2
                  ],
                  "f1a": [
                    4,
                    4.3
                  ],
                  "f1b": [
                    6.3,
                    5.5
                  ]
                }
              },
              {
                "caption": "Même niveau des deux côtés : la porte amont peut s'ouvrir.",
                "points": {
                  "pa1": [
                    4.8,
                    0.1
                  ],
                  "pa2": [
                    5.2,
                    0.1
                  ],
                  "pa3": [
                    5.2,
                    0.1
                  ],
                  "pa4": [
                    4.8,
                    0.1
                  ],
                  "f1a": [
                    5,
                    4.3
                  ],
                  "f1b": [
                    5,
                    4.3
                  ]
                }
              },
              {
                "caption": "Le bateau entre dans le sas.",
                "points": {
                  "h1": [
                    6.7,
                    1.55
                  ],
                  "h2": [
                    9.3,
                    1.55
                  ],
                  "h3": [
                    8.95,
                    2.35
                  ],
                  "h4": [
                    7.05,
                    2.35
                  ],
                  "c1": [
                    7.3,
                    0.9
                  ],
                  "c2": [
                    8.3,
                    0.9
                  ],
                  "c3": [
                    8.3,
                    1.55
                  ],
                  "c4": [
                    7.3,
                    1.55
                  ]
                }
              },
              {
                "caption": "La porte amont se ferme derrière lui.",
                "points": {
                  "pa1": [
                    4.8,
                    1
                  ],
                  "pa2": [
                    5.2,
                    1
                  ],
                  "pa3": [
                    5.2,
                    5
                  ],
                  "pa4": [
                    4.8,
                    5
                  ]
                }
              },
              {
                "caption": "L'eau du sas coule toute seule vers l'aval : le bateau descend avec elle.",
                "points": {
                  "ws1": [
                    5,
                    6
                  ],
                  "ws2": [
                    11,
                    6
                  ],
                  "h1": [
                    6.7,
                    5.55
                  ],
                  "h2": [
                    9.3,
                    5.55
                  ],
                  "h3": [
                    8.95,
                    6.35
                  ],
                  "h4": [
                    7.05,
                    6.35
                  ],
                  "c1": [
                    7.3,
                    4.9
                  ],
                  "c2": [
                    8.3,
                    4.9
                  ],
                  "c3": [
                    8.3,
                    5.55
                  ],
                  "c4": [
                    7.3,
                    5.55
                  ],
                  "f2a": [
                    10,
                    7.3
                  ],
                  "f2b": [
                    12.2,
                    7.3
                  ]
                }
              },
              {
                "caption": "Même niveau des deux côtés : la porte aval peut s'ouvrir.",
                "points": {
                  "pv1": [
                    10.8,
                    0.1
                  ],
                  "pv2": [
                    11.2,
                    0.1
                  ],
                  "pv3": [
                    11.2,
                    0.1
                  ],
                  "pv4": [
                    10.8,
                    0.1
                  ],
                  "f2a": [
                    11,
                    7.3
                  ],
                  "f2b": [
                    11,
                    7.3
                  ]
                }
              },
              {
                "caption": "Le bateau sort vers l'aval : l'eau l'a fait descendre, sans pompe.",
                "points": {
                  "h1": [
                    12.3,
                    5.55
                  ],
                  "h2": [
                    14.9,
                    5.55
                  ],
                  "h3": [
                    14.55,
                    6.35
                  ],
                  "h4": [
                    12.65,
                    6.35
                  ],
                  "c1": [
                    12.9,
                    4.9
                  ],
                  "c2": [
                    13.9,
                    4.9
                  ],
                  "c3": [
                    13.9,
                    5.55
                  ],
                  "c4": [
                    12.9,
                    5.55
                  ]
                }
              },
              {
                "caption": "La porte aval se ferme, le bateau continue sa route.",
                "points": {
                  "h1": [
                    16,
                    6
                  ],
                  "h2": [
                    16,
                    6
                  ],
                  "h3": [
                    16,
                    6
                  ],
                  "h4": [
                    16,
                    6
                  ],
                  "c1": [
                    16,
                    6
                  ],
                  "c2": [
                    16,
                    6
                  ],
                  "c3": [
                    16,
                    6
                  ],
                  "c4": [
                    16,
                    6
                  ],
                  "pv1": [
                    10.8,
                    1
                  ],
                  "pv2": [
                    11.2,
                    1
                  ],
                  "pv3": [
                    11.2,
                    8
                  ],
                  "pv4": [
                    10.8,
                    8
                  ]
                }
              },
              {
                "caption": "L'écluse est prête pour le bateau suivant.",
                "points": {
                  "h1": [
                    0,
                    2
                  ],
                  "h2": [
                    0,
                    2
                  ],
                  "h3": [
                    0,
                    2
                  ],
                  "h4": [
                    0,
                    2
                  ],
                  "c1": [
                    0,
                    2
                  ],
                  "c2": [
                    0,
                    2
                  ],
                  "c3": [
                    0,
                    2
                  ],
                  "c4": [
                    0,
                    2
                  ]
                }
              }
            ],
            "alt": "Animation d'une écluse vue en coupe : un bateau arrive en amont, le côté haut. L'eau de l'amont coule toute seule dans le sas jusqu'au même niveau, la porte amont s'ouvre et le bateau entre. La porte se ferme, l'eau du sas coule vers l'aval et le bateau descend avec elle ; la porte aval s'ouvre et il sort.",
            "caption": "Le bateau change de niveau avec l'eau du sas",
            "sketch": true
          }
        ],
        "examples": [
          "🧠 Astuce : on **descend** une rivière vers l'**aval**, comme on descend une pente."
        ]
      },
      "exercises": [
        {
          "id": "c972218f-6699-4269-9cd6-71f7fcd86d81",
          "type": "mcq",
          "prompt": "Quelle est la fonction d'usage d'une écluse ?",
          "options": [
            "Produire de l'électricité avec le courant",
            "Stocker l'eau pour l'été",
            "Faire passer les bateaux d'un niveau d'eau à un autre",
            "Ralentir le courant de la rivière"
          ],
          "answer": 2,
          "explanation": "Une écluse sert à faire **monter** ou **descendre** les bateaux là où le niveau de l'eau change."
        },
        {
          "id": "54156b7d-b43e-4f6f-87cc-b333a367291a",
          "type": "mcq",
          "prompt": "L'amont d'une écluse, c'est…",
          "options": [
            "le côté d'où vient l'eau, le plus haut",
            "le bassin entre les deux portes",
            "le côté où va l'eau, le plus bas",
            "le fond du canal"
          ],
          "answer": 0,
          "explanation": "L'**amont** est en haut : l'eau vient de là. L'**aval** est en bas.",
          "hint": "L'eau coule toujours du haut vers le bas."
        },
        {
          "id": "437d3e3b-cf14-42f2-9be7-595987b7ffc1",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "amont",
              "right": "le côté le plus haut"
            },
            {
              "left": "aval",
              "right": "le côté le plus bas"
            },
            {
              "left": "sas",
              "right": "le bassin entre les portes"
            },
            {
              "left": "écluse",
              "right": "fait passer les bateaux"
            }
          ],
          "explanation": "Le vocabulaire de l'écluse :\n- **amont** : en haut\n- **aval** : en bas\n- **sas** : le bassin où le bateau monte ou descend"
        },
        {
          "id": "a5df03d7-9a92-4b5c-9243-2ce9f81cd6c0",
          "type": "mcq",
          "prompt": "Sur le schéma, où se trouve l'amont ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "h1": [
                0.5999999999999999,
                1.55,
                "hidden"
              ],
              "h2": [
                3.2,
                1.55,
                "hidden"
              ],
              "h3": [
                2.8499999999999996,
                2.35,
                "hidden"
              ],
              "h4": [
                0.95,
                2.35,
                "hidden"
              ],
              "c1": [
                1.2,
                0.8999999999999999,
                "hidden"
              ],
              "c2": [
                2.1999999999999997,
                0.8999999999999999,
                "hidden"
              ],
              "c3": [
                2.1999999999999997,
                1.55,
                "hidden"
              ],
              "c4": [
                1.2,
                1.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "alt": "Écluse vue en coupe : un bateau attend en amont, à gauche ; le sas est au niveau aval.",
            "sketch": true
          },
          "options": [
            "Au fond du canal",
            "À droite, où l'eau est la plus basse",
            "À gauche, où l'eau est la plus haute",
            "Au milieu, dans le sas"
          ],
          "answer": 2,
          "explanation": "L'**amont** est le côté le plus **haut** : ici, à gauche, là où attend le bateau."
        },
        {
          "id": "c1c6fae6-5241-446a-8eff-c3998cf924f4",
          "type": "sort",
          "prompt": "Range chaque phrase : amont ou aval ?",
          "categories": [
            {
              "id": "amont",
              "label": "⬆️ Amont"
            },
            {
              "id": "aval",
              "label": "⬇️ Aval"
            }
          ],
          "items": [
            {
              "text": "Le côté le plus haut",
              "cat": "amont"
            },
            {
              "text": "L'eau vient de ce côté",
              "cat": "amont"
            },
            {
              "text": "Un bateau qui descend part de ce côté",
              "cat": "amont"
            },
            {
              "text": "Le côté le plus bas",
              "cat": "aval"
            },
            {
              "text": "L'eau va de ce côté",
              "cat": "aval"
            },
            {
              "text": "Un bateau qui monte part de ce côté",
              "cat": "aval"
            }
          ],
          "explanation": "L'**amont** est en haut, l'**aval** en bas. Un bateau qui descend va de l'amont vers l'aval."
        },
        {
          "id": "0558457a-0eb1-40c6-a117-7df4278c86e9",
          "type": "mcq",
          "prompt": "Deux bassins sont reliés par une vanne ouverte. Que fait l'eau ?",
          "options": [
            "Elle monte vers le bassin le plus haut",
            "Le bassin le plus haut se vide entièrement",
            "Elle reste où elle est",
            "Elle coule jusqu'à ce que les deux niveaux soient égaux"
          ],
          "answer": 3,
          "explanation": "Ce sont des **vases communicants** : l'eau coule du haut vers le bas jusqu'à ce que les niveaux soient **égaux**."
        },
        {
          "id": "1d1ed2c2-f5c2-43ad-bf05-2974cc0a15e2",
          "type": "mcq",
          "prompt": "Pourquoi n'a-t-on pas besoin de pompe pour remplir le sas ?",
          "options": [
            "L'eau de l'amont coule seule vers le sas, plus bas",
            "Les portes aspirent l'eau",
            "La pluie remplit le sas",
            "Le bateau pousse l'eau dans le sas"
          ],
          "answer": 0,
          "explanation": "L'eau coule seule du **haut** (amont) vers le **bas** (sas), jusqu'au même niveau."
        },
        {
          "id": "44cbeeb6-cc0c-4124-9554-b2976791b824",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "L'aval",
            "est",
            "le",
            "côté",
            "le",
            "plus",
            "haut",
            "de",
            "l'écluse",
            "."
          ],
          "wrongIndex": 0,
          "correction": "L'amont",
          "explanation": "Le côté le plus **haut**, c'est l'**amont**. L'aval est le côté le plus bas."
        },
        {
          "id": "1f0037da-27d7-4084-9a52-91592213e3f5",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un bateau qui va de l'amont vers l'aval ___.",
          "answers": [
            "descend",
            "descend dans l'écluse"
          ],
          "explanation": "L'aval est plus bas que l'amont : le bateau **descend**.",
          "hint": "L'aval est plus bas."
        }
      ]
    },
    {
      "id": "elements",
      "title": "Les éléments de l'écluse",
      "subtitle": "Portes, vannes, sas et feux",
      "icon": "🧱",
      "color": "#0F766E",
      "lesson": {
        "title": "De quoi est faite une écluse ?",
        "points": [
          "Les **portes** ferment le sas et laissent passer le bateau :\n- les portes **amont**\n- les portes **aval**",
          "Les **vannes** laissent passer l'eau :\n- la vanne **amont** **remplit** le sas\n- la vanne **aval** **vide** le sas",
          "Les **feux** disent au marinier ce qu'il doit faire :\n- 🔴 rouge : il attend\n- 🟢 vert : il avance",
          "On ouvre une porte seulement quand l'eau est au **même niveau** des deux côtés. Sinon, l'eau appuie trop fort sur la porte."
        ],
        "figures": [
          {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "v1": [
                5,
                4.3,
                "hidden"
              ],
              "v1r": [
                5.28,
                4.3,
                "hidden"
              ],
              "v2": [
                11,
                7.3,
                "hidden"
              ],
              "v2r": [
                11.28,
                7.3,
                "hidden"
              ],
              "tP1": [
                5,
                0.45,
                "hidden"
              ],
              "tP2": [
                11,
                0.45,
                "hidden"
              ],
              "tV1": [
                6.1,
                4.3,
                "hidden"
              ],
              "tV2": [
                12.1,
                7.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "circle": [
                  "v1",
                  "v1r"
                ],
                "fill": "orange"
              },
              {
                "circle": [
                  "v2",
                  "v2r"
                ],
                "fill": "orange"
              },
              {
                "note": [
                  "tP1"
                ],
                "label": "P1",
                "pill": true
              },
              {
                "note": [
                  "tP2"
                ],
                "label": "P2",
                "pill": true
              },
              {
                "note": [
                  "tV1"
                ],
                "label": "V1",
                "pill": true
              },
              {
                "note": [
                  "tV2"
                ],
                "label": "V2",
                "pill": true
              }
            ],
            "alt": "Écluse vue en coupe : à gauche l'amont, plus haut ; au milieu le sas ; à droite l'aval, plus bas. P1 et P2 sont les portes, V1 et V2 les vannes.",
            "caption": "P1 : portes amont · P2 : portes aval · V1 : vanne amont · V2 : vanne aval",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "f67cac67-61a8-4dfb-91e7-b1e159f38ff2",
          "type": "match",
          "prompt": "Relie chaque élément à son rôle.",
          "pairs": [
            {
              "left": "portes",
              "right": "laissent passer le bateau"
            },
            {
              "left": "vannes",
              "right": "laissent passer l'eau"
            },
            {
              "left": "feux",
              "right": "disent d'attendre ou d'avancer"
            },
            {
              "left": "sas",
              "right": "bassin où le bateau monte"
            }
          ],
          "explanation": "Chaque élément a son rôle :\n- les **portes** pour le bateau\n- les **vannes** pour l'eau\n- les **feux** pour informer le marinier"
        },
        {
          "id": "39ebef64-842c-481e-99d7-834da3ab671a",
          "type": "mcq",
          "prompt": "Sur le schéma, que représente V1 ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "v1": [
                5,
                4.3,
                "hidden"
              ],
              "v1r": [
                5.28,
                4.3,
                "hidden"
              ],
              "v2": [
                11,
                7.3,
                "hidden"
              ],
              "v2r": [
                11.28,
                7.3,
                "hidden"
              ],
              "tP1": [
                5,
                0.45,
                "hidden"
              ],
              "tP2": [
                11,
                0.45,
                "hidden"
              ],
              "tV1": [
                6.1,
                4.3,
                "hidden"
              ],
              "tV2": [
                12.1,
                7.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "circle": [
                  "v1",
                  "v1r"
                ],
                "fill": "orange"
              },
              {
                "circle": [
                  "v2",
                  "v2r"
                ],
                "fill": "orange"
              },
              {
                "note": [
                  "tP1"
                ],
                "label": "P1",
                "pill": true
              },
              {
                "note": [
                  "tP2"
                ],
                "label": "P2",
                "pill": true
              },
              {
                "note": [
                  "tV1"
                ],
                "label": "V1",
                "pill": true
              },
              {
                "note": [
                  "tV2"
                ],
                "label": "V2",
                "pill": true
              }
            ],
            "alt": "Écluse vue en coupe avec les repères P1, P2 (portes) et V1, V2 (vannes).",
            "sketch": true
          },
          "options": [
            "La vanne aval",
            "Les portes amont",
            "Le feu amont",
            "La vanne amont"
          ],
          "answer": 3,
          "explanation": "**V1** est dans la porte du côté amont, en bas : c'est la **vanne amont**. Elle remplit le sas."
        },
        {
          "id": "47d504c9-9351-4df7-b139-4d5273e88731",
          "type": "mcq",
          "prompt": "Sur le schéma, que représente P2 ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "v1": [
                5,
                4.3,
                "hidden"
              ],
              "v1r": [
                5.28,
                4.3,
                "hidden"
              ],
              "v2": [
                11,
                7.3,
                "hidden"
              ],
              "v2r": [
                11.28,
                7.3,
                "hidden"
              ],
              "tP1": [
                5,
                0.45,
                "hidden"
              ],
              "tP2": [
                11,
                0.45,
                "hidden"
              ],
              "tV1": [
                6.1,
                4.3,
                "hidden"
              ],
              "tV2": [
                12.1,
                7.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "circle": [
                  "v1",
                  "v1r"
                ],
                "fill": "orange"
              },
              {
                "circle": [
                  "v2",
                  "v2r"
                ],
                "fill": "orange"
              },
              {
                "note": [
                  "tP1"
                ],
                "label": "P1",
                "pill": true
              },
              {
                "note": [
                  "tP2"
                ],
                "label": "P2",
                "pill": true
              },
              {
                "note": [
                  "tV1"
                ],
                "label": "V1",
                "pill": true
              },
              {
                "note": [
                  "tV2"
                ],
                "label": "V2",
                "pill": true
              }
            ],
            "alt": "Écluse vue en coupe avec les repères P1, P2 (portes) et V1, V2 (vannes).",
            "sketch": true
          },
          "options": [
            "La vanne aval",
            "Le fond du sas",
            "Les portes aval",
            "Les portes amont"
          ],
          "answer": 2,
          "explanation": "**P2** ferme le sas du côté de l'aval, le plus bas : ce sont les **portes aval**."
        },
        {
          "id": "a945fc8c-166e-45f2-aa99-afb4606fe420",
          "type": "mcq",
          "prompt": "Quelle vanne faut-il ouvrir pour remplir le sas ?",
          "options": [
            "La vanne aval",
            "Les deux vannes",
            "Aucune, il faut une pompe",
            "La vanne amont"
          ],
          "answer": 3,
          "explanation": "L'eau vient de l'**amont**, plus haut : on ouvre la **vanne amont** et le sas se remplit.",
          "hint": "D'où vient l'eau ?"
        },
        {
          "id": "61e7a529-4422-410e-8ffa-21e63e2584e0",
          "type": "mcq",
          "prompt": "Quelle vanne faut-il ouvrir pour vider le sas ?",
          "options": [
            "Les deux vannes",
            "La vanne aval",
            "Aucune, il faut ouvrir les portes",
            "La vanne amont"
          ],
          "answer": 1,
          "explanation": "L'eau du sas part vers l'**aval**, plus bas : on ouvre la **vanne aval**."
        },
        {
          "id": "11d1e8e7-c9eb-40d2-af81-f0ef5ec2e8c6",
          "type": "mcq",
          "prompt": "Le feu est rouge. Que fait le marinier ?",
          "options": [
            "Il ouvre une vanne",
            "Il attend",
            "Il entre dans le sas",
            "Il ouvre les portes"
          ],
          "answer": 1,
          "explanation": "🔴 **Rouge** : le marinier attend. Il avance seulement au feu 🟢 **vert**."
        },
        {
          "id": "aa40e71b-8a45-45e6-8448-04313e009ba9",
          "type": "mcq",
          "prompt": "Le sas est au niveau aval. Pourquoi ne peut-on pas ouvrir les portes amont ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "h1": [
                0.5999999999999999,
                1.55,
                "hidden"
              ],
              "h2": [
                3.2,
                1.55,
                "hidden"
              ],
              "h3": [
                2.8499999999999996,
                2.35,
                "hidden"
              ],
              "h4": [
                0.95,
                2.35,
                "hidden"
              ],
              "c1": [
                1.2,
                0.8999999999999999,
                "hidden"
              ],
              "c2": [
                2.1999999999999997,
                0.8999999999999999,
                "hidden"
              ],
              "c3": [
                2.1999999999999997,
                1.55,
                "hidden"
              ],
              "c4": [
                1.2,
                1.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "alt": "Écluse vue en coupe : un bateau attend en amont, à gauche ; le sas est au niveau aval.",
            "sketch": true
          },
          "options": [
            "Le bateau est trop lourd",
            "Les portes amont sont fermées à clé",
            "L'eau de l'amont appuie trop fort sur les portes",
            "Le feu est vert"
          ],
          "answer": 2,
          "explanation": "Les niveaux ne sont pas **égaux** : l'eau de l'amont pousse les portes. Il faut d'abord remplir le sas."
        },
        {
          "id": "68ed252c-3221-47a0-8194-0cbc05c2ba31",
          "type": "sort",
          "prompt": "Range chaque élément selon son rôle.",
          "categories": [
            {
              "id": "eau",
              "label": "💧 Fait passer l'eau"
            },
            {
              "id": "bateau",
              "label": "🚢 Fait passer le bateau"
            },
            {
              "id": "info",
              "label": "🚦 Informe le marinier"
            }
          ],
          "items": [
            {
              "text": "vanne amont",
              "cat": "eau"
            },
            {
              "text": "vanne aval",
              "cat": "eau"
            },
            {
              "text": "portes amont",
              "cat": "bateau"
            },
            {
              "text": "portes aval",
              "cat": "bateau"
            },
            {
              "text": "feu rouge",
              "cat": "info"
            },
            {
              "text": "feu vert",
              "cat": "info"
            }
          ],
          "explanation": "Trois rôles :\n- les **vannes** font passer l'eau\n- les **portes** font passer le bateau\n- les **feux** informent le marinier"
        },
        {
          "id": "434f9fce-6c45-4d1f-b087-c6e138034017",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Le bassin entre les portes amont et les portes aval s'appelle le ___.",
          "answers": [
            "sas"
          ],
          "explanation": "Le **sas** est le bassin fermé par les deux portes. Son niveau monte ou descend."
        },
        {
          "id": "0ee8b0a1-8e79-4232-939e-1fc43301e907",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Pour",
            "vider",
            "le",
            "sas",
            ",",
            "on",
            "ouvre",
            "la",
            "vanne",
            "amont",
            "."
          ],
          "wrongIndex": 9,
          "correction": "aval",
          "explanation": "Pour **vider** le sas, l'eau doit partir vers le bas : on ouvre la vanne **aval**."
        }
      ]
    },
    {
      "id": "phases",
      "title": "Faire passer un bateau",
      "subtitle": "Les étapes, dans le bon ordre",
      "icon": "🔁",
      "color": "#7C3AED",
      "lesson": {
        "title": "Les phases de fonctionnement",
        "points": [
          "Règle d'or : avant d'ouvrir des portes, on met le sas **au même niveau** que le côté du bateau.",
          "Pour **descendre** (de l'amont vers l'aval) :\n1. Ouvrir la vanne amont : le sas se remplit\n2. Ouvrir les portes amont, feu vert : le bateau entre\n3. Fermer les portes amont et la vanne amont\n4. Ouvrir la vanne aval : le sas se vide\n5. Ouvrir les portes aval, feu vert : le bateau sort",
          "Pour **monter** (de l'aval vers l'amont), c'est l'inverse :\n1. Ouvrir la vanne aval : le sas se vide\n2. Ouvrir les portes aval, feu vert : le bateau entre\n3. Fermer les portes aval et la vanne aval\n4. Ouvrir la vanne amont : le sas se remplit\n5. Ouvrir les portes amont, feu vert : le bateau sort",
          "Sécurité : jamais les deux vannes ouvertes en même temps, jamais les portes amont et aval ouvertes ensemble."
        ],
        "figures": [
          {
            "w": 16,
            "h": 9,
            "points": {
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "h1": [
                0.5999999999999999,
                1.55,
                "hidden"
              ],
              "h2": [
                3.2,
                1.55,
                "hidden"
              ],
              "h3": [
                2.8499999999999996,
                2.35,
                "hidden"
              ],
              "h4": [
                0.95,
                2.35,
                "hidden"
              ],
              "c1": [
                1.2,
                0.8999999999999999,
                "hidden"
              ],
              "c2": [
                2.1999999999999997,
                0.8999999999999999,
                "hidden"
              ],
              "c3": [
                2.1999999999999997,
                1.55,
                "hidden"
              ],
              "c4": [
                1.2,
                1.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "v1r": [
                5.28,
                4.3,
                "hidden"
              ],
              "f1a": [
                4,
                4.3,
                "hidden"
              ],
              "f1b": [
                6.3,
                5.5,
                "hidden"
              ],
              "v2r": [
                11.28,
                7.3,
                "hidden"
              ],
              "f2a": [
                10,
                7.3,
                "hidden"
              ],
              "f2b": [
                12.2,
                7.3,
                "hidden"
              ],
              "far2": [
                4.1,
                0.4,
                "hidden"
              ],
              "fag2": [
                4.1,
                0.4,
                "hidden"
              ],
              "fvr2": [
                12.299999999999999,
                0.4,
                "hidden"
              ],
              "fvg2": [
                12.299999999999999,
                0.4,
                "hidden"
              ],
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "ha1": [
                3.66,
                0.05,
                "hidden"
              ],
              "ha2": [
                4.14,
                0.05,
                "hidden"
              ],
              "ha3": [
                4.14,
                0.75,
                "hidden"
              ],
              "ha4": [
                3.66,
                0.75,
                "hidden"
              ],
              "hv1": [
                11.86,
                0.05,
                "hidden"
              ],
              "hv2": [
                12.34,
                0.05,
                "hidden"
              ],
              "hv3": [
                12.34,
                0.75,
                "hidden"
              ],
              "hv4": [
                11.86,
                0.75,
                "hidden"
              ],
              "v1": [
                5,
                4.3,
                "hidden"
              ],
              "v2": [
                11,
                7.3,
                "hidden"
              ],
              "fa": [
                3.9,
                0.4,
                "hidden"
              ],
              "fac": [
                3.9,
                0.4,
                "hidden"
              ],
              "fv": [
                12.1,
                0.4,
                "hidden"
              ],
              "fvc": [
                12.1,
                0.4,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "ha1",
                  "ha2",
                  "ha3",
                  "ha4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "hv1",
                  "hv2",
                  "hv3",
                  "hv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "circle": [
                  "v1",
                  "v1r"
                ],
                "fill": "orange"
              },
              {
                "circle": [
                  "v2",
                  "v2r"
                ],
                "fill": "orange"
              },
              {
                "arrow": [
                  "f1a",
                  "f1b"
                ],
                "hl": true
              },
              {
                "arrow": [
                  "f2a",
                  "f2b"
                ],
                "hl": true
              },
              {
                "circle": [
                  "fa",
                  "far2"
                ],
                "fill": "red",
                "light": true
              },
              {
                "circle": [
                  "fac",
                  "fag2"
                ],
                "fill": "green",
                "light": true
              },
              {
                "circle": [
                  "fv",
                  "fvr2"
                ],
                "fill": "red",
                "light": true
              },
              {
                "circle": [
                  "fvc",
                  "fvg2"
                ],
                "fill": "green",
                "light": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "frames": [
              {
                "caption": "Descente : le bateau arrive en amont. Le sas est au niveau aval, feu rouge.",
                "points": {
                  "ws1": [
                    5,
                    6
                  ],
                  "ws2": [
                    11,
                    6
                  ],
                  "h1": [
                    0.6,
                    1.55
                  ],
                  "h2": [
                    3.2,
                    1.55
                  ],
                  "h3": [
                    2.85,
                    2.35
                  ],
                  "h4": [
                    0.95,
                    2.35
                  ],
                  "c1": [
                    1.2,
                    0.9
                  ],
                  "c2": [
                    2.2,
                    0.9
                  ],
                  "c3": [
                    2.2,
                    1.55
                  ],
                  "c4": [
                    1.2,
                    1.55
                  ],
                  "pa1": [
                    4.8,
                    1
                  ],
                  "pa2": [
                    5.2,
                    1
                  ],
                  "pa3": [
                    5.2,
                    5
                  ],
                  "pa4": [
                    4.8,
                    5
                  ],
                  "pv1": [
                    10.8,
                    1
                  ],
                  "pv2": [
                    11.2,
                    1
                  ],
                  "pv3": [
                    11.2,
                    8
                  ],
                  "pv4": [
                    10.8,
                    8
                  ],
                  "v1r": [
                    5.28,
                    4.3
                  ],
                  "f1a": [
                    5,
                    4.3
                  ],
                  "f1b": [
                    5,
                    4.3
                  ],
                  "v2r": [
                    11.28,
                    7.3
                  ],
                  "f2a": [
                    11,
                    7.3
                  ],
                  "f2b": [
                    11,
                    7.3
                  ],
                  "far2": [
                    4.1,
                    0.4
                  ],
                  "fag2": [
                    3.9,
                    0.4
                  ],
                  "fvr2": [
                    12.3,
                    0.4
                  ],
                  "fvg2": [
                    12.1,
                    0.4
                  ]
                }
              },
              {
                "caption": "On ouvre la vanne amont : le sas se remplit.",
                "points": {
                  "ws1": [
                    5,
                    2
                  ],
                  "ws2": [
                    11,
                    2
                  ],
                  "f1a": [
                    4,
                    4.3
                  ],
                  "f1b": [
                    6.3,
                    5.5
                  ]
                }
              },
              {
                "caption": "Même niveau des deux côtés : on ouvre les portes amont, feu vert.",
                "points": {
                  "pa1": [
                    4.8,
                    0.1
                  ],
                  "pa2": [
                    5.2,
                    0.1
                  ],
                  "pa3": [
                    5.2,
                    0.1
                  ],
                  "pa4": [
                    4.8,
                    0.1
                  ],
                  "v1r": [
                    5,
                    4.3
                  ],
                  "far2": [
                    3.9,
                    0.4
                  ],
                  "fag2": [
                    4.1,
                    0.4
                  ]
                }
              },
              {
                "caption": "Le bateau entre dans le sas.",
                "points": {
                  "h1": [
                    6.7,
                    1.55
                  ],
                  "h2": [
                    9.3,
                    1.55
                  ],
                  "h3": [
                    8.95,
                    2.35
                  ],
                  "h4": [
                    7.05,
                    2.35
                  ],
                  "c1": [
                    7.3,
                    0.9
                  ],
                  "c2": [
                    8.3,
                    0.9
                  ],
                  "c3": [
                    8.3,
                    1.55
                  ],
                  "c4": [
                    7.3,
                    1.55
                  ]
                }
              },
              {
                "caption": "On ferme les portes amont et la vanne amont.",
                "points": {
                  "pa1": [
                    4.8,
                    1
                  ],
                  "pa2": [
                    5.2,
                    1
                  ],
                  "pa3": [
                    5.2,
                    5
                  ],
                  "pa4": [
                    4.8,
                    5
                  ],
                  "v1r": [
                    5.28,
                    4.3
                  ],
                  "f1a": [
                    5,
                    4.3
                  ],
                  "f1b": [
                    5,
                    4.3
                  ],
                  "far2": [
                    4.1,
                    0.4
                  ],
                  "fag2": [
                    3.9,
                    0.4
                  ]
                }
              },
              {
                "caption": "On ouvre la vanne aval : le sas se vide, le bateau descend.",
                "points": {
                  "ws1": [
                    5,
                    6
                  ],
                  "ws2": [
                    11,
                    6
                  ],
                  "h1": [
                    6.7,
                    5.55
                  ],
                  "h2": [
                    9.3,
                    5.55
                  ],
                  "h3": [
                    8.95,
                    6.35
                  ],
                  "h4": [
                    7.05,
                    6.35
                  ],
                  "c1": [
                    7.3,
                    4.9
                  ],
                  "c2": [
                    8.3,
                    4.9
                  ],
                  "c3": [
                    8.3,
                    5.55
                  ],
                  "c4": [
                    7.3,
                    5.55
                  ],
                  "f2a": [
                    10,
                    7.3
                  ],
                  "f2b": [
                    12.2,
                    7.3
                  ]
                }
              },
              {
                "caption": "Même niveau : on ouvre les portes aval, feu vert.",
                "points": {
                  "pv1": [
                    10.8,
                    0.1
                  ],
                  "pv2": [
                    11.2,
                    0.1
                  ],
                  "pv3": [
                    11.2,
                    0.1
                  ],
                  "pv4": [
                    10.8,
                    0.1
                  ],
                  "v2r": [
                    11,
                    7.3
                  ],
                  "fvr2": [
                    12.1,
                    0.4
                  ],
                  "fvg2": [
                    12.3,
                    0.4
                  ]
                }
              },
              {
                "caption": "Le bateau sort vers l'aval.",
                "points": {
                  "h1": [
                    12.3,
                    5.55
                  ],
                  "h2": [
                    14.9,
                    5.55
                  ],
                  "h3": [
                    14.55,
                    6.35
                  ],
                  "h4": [
                    12.65,
                    6.35
                  ],
                  "c1": [
                    12.9,
                    4.9
                  ],
                  "c2": [
                    13.9,
                    4.9
                  ],
                  "c3": [
                    13.9,
                    5.55
                  ],
                  "c4": [
                    12.9,
                    5.55
                  ]
                }
              },
              {
                "caption": "Remontée : le sas est au niveau aval, portes ouvertes : le bateau entre.",
                "points": {
                  "h1": [
                    6.7,
                    5.55
                  ],
                  "h2": [
                    9.3,
                    5.55
                  ],
                  "h3": [
                    8.95,
                    6.35
                  ],
                  "h4": [
                    7.05,
                    6.35
                  ],
                  "c1": [
                    7.3,
                    4.9
                  ],
                  "c2": [
                    8.3,
                    4.9
                  ],
                  "c3": [
                    8.3,
                    5.55
                  ],
                  "c4": [
                    7.3,
                    5.55
                  ]
                }
              },
              {
                "caption": "On ferme les portes aval et la vanne aval.",
                "points": {
                  "pv1": [
                    10.8,
                    1
                  ],
                  "pv2": [
                    11.2,
                    1
                  ],
                  "pv3": [
                    11.2,
                    8
                  ],
                  "pv4": [
                    10.8,
                    8
                  ],
                  "v2r": [
                    11.28,
                    7.3
                  ],
                  "f2a": [
                    11,
                    7.3
                  ],
                  "f2b": [
                    11,
                    7.3
                  ],
                  "fvr2": [
                    12.3,
                    0.4
                  ],
                  "fvg2": [
                    12.1,
                    0.4
                  ]
                }
              },
              {
                "caption": "On ouvre la vanne amont : le sas se remplit, le bateau monte.",
                "points": {
                  "ws1": [
                    5,
                    2
                  ],
                  "ws2": [
                    11,
                    2
                  ],
                  "h1": [
                    6.7,
                    1.55
                  ],
                  "h2": [
                    9.3,
                    1.55
                  ],
                  "h3": [
                    8.95,
                    2.35
                  ],
                  "h4": [
                    7.05,
                    2.35
                  ],
                  "c1": [
                    7.3,
                    0.9
                  ],
                  "c2": [
                    8.3,
                    0.9
                  ],
                  "c3": [
                    8.3,
                    1.55
                  ],
                  "c4": [
                    7.3,
                    1.55
                  ],
                  "f1a": [
                    4,
                    4.3
                  ],
                  "f1b": [
                    6.3,
                    5.5
                  ]
                }
              },
              {
                "caption": "Même niveau : on ouvre les portes amont, feu vert.",
                "points": {
                  "pa1": [
                    4.8,
                    0.1
                  ],
                  "pa2": [
                    5.2,
                    0.1
                  ],
                  "pa3": [
                    5.2,
                    0.1
                  ],
                  "pa4": [
                    4.8,
                    0.1
                  ],
                  "v1r": [
                    5,
                    4.3
                  ],
                  "far2": [
                    3.9,
                    0.4
                  ],
                  "fag2": [
                    4.1,
                    0.4
                  ]
                }
              },
              {
                "caption": "Le bateau sort vers l'amont.",
                "points": {
                  "h1": [
                    0.6,
                    1.55
                  ],
                  "h2": [
                    3.2,
                    1.55
                  ],
                  "h3": [
                    2.85,
                    2.35
                  ],
                  "h4": [
                    0.95,
                    2.35
                  ],
                  "c1": [
                    1.2,
                    0.9
                  ],
                  "c2": [
                    2.2,
                    0.9
                  ],
                  "c3": [
                    2.2,
                    1.55
                  ],
                  "c4": [
                    1.2,
                    1.55
                  ]
                }
              },
              {
                "caption": "On ferme les portes amont et la vanne amont.",
                "points": {
                  "pa1": [
                    4.8,
                    1
                  ],
                  "pa2": [
                    5.2,
                    1
                  ],
                  "pa3": [
                    5.2,
                    5
                  ],
                  "pa4": [
                    4.8,
                    5
                  ],
                  "v1r": [
                    5.28,
                    4.3
                  ],
                  "f1a": [
                    5,
                    4.3
                  ],
                  "f1b": [
                    5,
                    4.3
                  ],
                  "far2": [
                    4.1,
                    0.4
                  ],
                  "fag2": [
                    3.9,
                    0.4
                  ]
                }
              },
              {
                "caption": "La vanne aval vide le sas : l'écluse est prête pour le bateau suivant.",
                "points": {
                  "ws1": [
                    5,
                    6
                  ],
                  "ws2": [
                    11,
                    6
                  ],
                  "f2a": [
                    10,
                    7.3
                  ],
                  "f2b": [
                    12.2,
                    7.3
                  ]
                }
              }
            ],
            "alt": "Animation d'une écluse vue en coupe : un bateau descend de l'amont vers l'aval, puis remonte. Le sas se remplit par la vanne amont et se vide par la vanne aval ; les portes s'ouvrent seulement quand le niveau est le même des deux côtés, et le feu passe alors au vert.",
            "caption": "Le passage d'un bateau, dans les deux sens",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "5f9eda06-2f52-47bb-8991-4793ecabb8b4",
          "type": "order",
          "prompt": "Le bateau descend : remets les étapes dans l'ordre.",
          "words": [
            "Ouvrir la vanne amont",
            "Ouvrir les portes amont",
            "Fermer les portes amont",
            "Ouvrir la vanne aval",
            "Ouvrir les portes aval"
          ],
          "translation": "Remplir le sas, faire entrer le bateau, fermer, vider le sas, faire sortir le bateau.",
          "explanation": "On remplit le sas, le bateau entre, on ferme, on vide le sas, puis le bateau sort par l'**aval**."
        },
        {
          "id": "a44ddd2d-85b9-4064-8af8-4d3e0880857a",
          "type": "order",
          "prompt": "Le bateau monte : remets les étapes dans l'ordre.",
          "words": [
            "Ouvrir la vanne aval",
            "Ouvrir les portes aval",
            "Fermer les portes aval",
            "Ouvrir la vanne amont",
            "Ouvrir les portes amont"
          ],
          "translation": "Vider le sas, faire entrer le bateau, fermer, remplir le sas, faire sortir le bateau.",
          "explanation": "On vide le sas, le bateau entre par l'aval, on ferme, on remplit le sas, puis le bateau sort par l'**amont**."
        },
        {
          "id": "69ccb011-70cf-440e-8f96-6b0f9ec0e6de",
          "type": "mcq",
          "prompt": "Un bateau arrive par l'amont. Le sas est au niveau aval. Que fait-on d'abord ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "h1": [
                0.5999999999999999,
                1.55,
                "hidden"
              ],
              "h2": [
                3.2,
                1.55,
                "hidden"
              ],
              "h3": [
                2.8499999999999996,
                2.35,
                "hidden"
              ],
              "h4": [
                0.95,
                2.35,
                "hidden"
              ],
              "c1": [
                1.2,
                0.8999999999999999,
                "hidden"
              ],
              "c2": [
                2.1999999999999997,
                0.8999999999999999,
                "hidden"
              ],
              "c3": [
                2.1999999999999997,
                1.55,
                "hidden"
              ],
              "c4": [
                1.2,
                1.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "alt": "Écluse vue en coupe : un bateau attend en amont, à gauche ; le sas est au niveau aval.",
            "sketch": true
          },
          "options": [
            "On ouvre la vanne amont pour remplir le sas",
            "On ouvre les portes amont",
            "On allume le feu vert amont",
            "On ouvre la vanne aval pour vider le sas"
          ],
          "answer": 0,
          "explanation": "Le sas doit être au niveau **amont** avant d'ouvrir les portes amont : on le remplit d'abord."
        },
        {
          "id": "454cef11-7cf5-4633-9ddc-eb9f7824bb0b",
          "type": "mcq",
          "prompt": "Un bateau arrive par l'aval. Le sas est plein. Que fait-on d'abord ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                2,
                "hidden"
              ],
              "ws2": [
                11,
                2,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "h1": [
                12.299999999999999,
                5.55,
                "hidden"
              ],
              "h2": [
                14.9,
                5.55,
                "hidden"
              ],
              "h3": [
                14.549999999999999,
                6.35,
                "hidden"
              ],
              "h4": [
                12.65,
                6.35,
                "hidden"
              ],
              "c1": [
                12.9,
                4.9,
                "hidden"
              ],
              "c2": [
                13.9,
                4.9,
                "hidden"
              ],
              "c3": [
                13.9,
                5.55,
                "hidden"
              ],
              "c4": [
                12.9,
                5.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "alt": "Écluse vue en coupe : un bateau attend en aval, à droite ; le sas est plein, au niveau amont.",
            "sketch": true
          },
          "options": [
            "On ouvre la vanne aval pour vider le sas",
            "On ouvre les portes aval",
            "On ouvre la vanne amont pour remplir le sas",
            "On allume le feu vert aval"
          ],
          "answer": 0,
          "explanation": "Le sas est au niveau amont : il faut le **vider** jusqu'au niveau aval avant d'ouvrir les portes aval."
        },
        {
          "id": "42d9be65-940f-4c95-81f8-cfa96d449341",
          "type": "mcq",
          "prompt": "Le bateau est dans le sas plein, portes fermées. Il va vers l'aval. Que fait-on ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                2,
                "hidden"
              ],
              "ws2": [
                11,
                2,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "h1": [
                6.7,
                1.55,
                "hidden"
              ],
              "h2": [
                9.3,
                1.55,
                "hidden"
              ],
              "h3": [
                8.95,
                2.35,
                "hidden"
              ],
              "h4": [
                7.05,
                2.35,
                "hidden"
              ],
              "c1": [
                7.3,
                0.8999999999999999,
                "hidden"
              ],
              "c2": [
                8.3,
                0.8999999999999999,
                "hidden"
              ],
              "c3": [
                8.3,
                1.55,
                "hidden"
              ],
              "c4": [
                7.3,
                1.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "alt": "Écluse vue en coupe : le bateau est dans le sas, qui est plein, au niveau amont. Portes fermées.",
            "sketch": true
          },
          "options": [
            "On ouvre la vanne aval",
            "On ouvre la vanne amont",
            "On ouvre les portes amont",
            "On ouvre les portes aval"
          ],
          "answer": 0,
          "explanation": "Le bateau doit **descendre** : on vide le sas par la **vanne aval**, puis on ouvre les portes aval."
        },
        {
          "id": "97e432db-bb3e-40ef-ab7c-baae0f0cd40b",
          "type": "mcq",
          "prompt": "Le bateau est dans le sas, au niveau aval, portes fermées. Il va vers l'amont. Que fait-on ?",
          "figure": {
            "w": 16,
            "h": 9,
            "points": {
              "g1": [
                0,
                5,
                "hidden"
              ],
              "g2": [
                5,
                5,
                "hidden"
              ],
              "g3": [
                5,
                8,
                "hidden"
              ],
              "g4": [
                16,
                8,
                "hidden"
              ],
              "g5": [
                16,
                9,
                "hidden"
              ],
              "g6": [
                0,
                9,
                "hidden"
              ],
              "wa1": [
                0,
                2,
                "hidden"
              ],
              "wa2": [
                5,
                2,
                "hidden"
              ],
              "wa3": [
                5,
                5,
                "hidden"
              ],
              "wa4": [
                0,
                5,
                "hidden"
              ],
              "ws1": [
                5,
                6,
                "hidden"
              ],
              "ws2": [
                11,
                6,
                "hidden"
              ],
              "ws3": [
                11,
                8,
                "hidden"
              ],
              "ws4": [
                5,
                8,
                "hidden"
              ],
              "wv1": [
                11,
                6,
                "hidden"
              ],
              "wv2": [
                16,
                6,
                "hidden"
              ],
              "wv3": [
                16,
                8,
                "hidden"
              ],
              "wv4": [
                11,
                8,
                "hidden"
              ],
              "h1": [
                6.7,
                5.55,
                "hidden"
              ],
              "h2": [
                9.3,
                5.55,
                "hidden"
              ],
              "h3": [
                8.95,
                6.35,
                "hidden"
              ],
              "h4": [
                7.05,
                6.35,
                "hidden"
              ],
              "c1": [
                7.3,
                4.9,
                "hidden"
              ],
              "c2": [
                8.3,
                4.9,
                "hidden"
              ],
              "c3": [
                8.3,
                5.55,
                "hidden"
              ],
              "c4": [
                7.3,
                5.55,
                "hidden"
              ],
              "pa1": [
                4.8,
                1,
                "hidden"
              ],
              "pa2": [
                5.2,
                1,
                "hidden"
              ],
              "pa3": [
                5.2,
                5,
                "hidden"
              ],
              "pa4": [
                4.8,
                5,
                "hidden"
              ],
              "pv1": [
                10.8,
                1,
                "hidden"
              ],
              "pv2": [
                11.2,
                1,
                "hidden"
              ],
              "pv3": [
                11.2,
                8,
                "hidden"
              ],
              "pv4": [
                10.8,
                8,
                "hidden"
              ],
              "na": [
                2.5,
                4.1,
                "hidden"
              ],
              "ns": [
                8,
                7.35,
                "hidden"
              ],
              "nv": [
                13.5,
                7.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "g1",
                  "g2",
                  "g3",
                  "g4",
                  "g5",
                  "g6"
                ],
                "fill": "brown"
              },
              {
                "area": [
                  "wa1",
                  "wa2",
                  "wa3",
                  "wa4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "ws1",
                  "ws2",
                  "ws3",
                  "ws4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "wv1",
                  "wv2",
                  "wv3",
                  "wv4"
                ],
                "fill": "blue"
              },
              {
                "area": [
                  "h1",
                  "h2",
                  "h3",
                  "h4"
                ],
                "fill": "red",
                "round": true
              },
              {
                "area": [
                  "c1",
                  "c2",
                  "c3",
                  "c4"
                ],
                "fill": "yellow",
                "round": true
              },
              {
                "area": [
                  "pa1",
                  "pa2",
                  "pa3",
                  "pa4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "area": [
                  "pv1",
                  "pv2",
                  "pv3",
                  "pv4"
                ],
                "fill": "dark",
                "round": true
              },
              {
                "note": [
                  "na"
                ],
                "label": "amont"
              },
              {
                "note": [
                  "ns"
                ],
                "label": "sas"
              },
              {
                "note": [
                  "nv"
                ],
                "label": "aval"
              }
            ],
            "alt": "Écluse vue en coupe : le bateau est dans le sas, au niveau aval. Portes fermées.",
            "sketch": true
          },
          "options": [
            "On allume le feu vert amont",
            "On ouvre la vanne amont",
            "On ouvre les portes amont",
            "On ouvre la vanne aval"
          ],
          "answer": 1,
          "explanation": "Le bateau doit **monter** : on remplit le sas par la **vanne amont**, puis on ouvre les portes amont."
        },
        {
          "id": "61352128-4f2a-4f89-9461-09e6371a3eda",
          "type": "sort",
          "prompt": "Le bateau descend ou monte ?",
          "categories": [
            {
              "id": "desc",
              "label": "⬇️ Il descend"
            },
            {
              "id": "monte",
              "label": "⬆️ Il monte"
            }
          ],
          "items": [
            {
              "text": "Il entre par les portes amont",
              "cat": "desc"
            },
            {
              "text": "Le sas se vide avec lui dedans",
              "cat": "desc"
            },
            {
              "text": "Il sort par les portes aval",
              "cat": "desc"
            },
            {
              "text": "Il entre par les portes aval",
              "cat": "monte"
            },
            {
              "text": "Le sas se remplit avec lui dedans",
              "cat": "monte"
            },
            {
              "text": "Il sort par les portes amont",
              "cat": "monte"
            }
          ],
          "explanation": "Il **descend** quand il va de l'amont vers l'aval : il entre en haut et le sas se vide."
        },
        {
          "id": "72d457ac-e196-493d-811a-3119c44c79cb",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "bateau",
            "est",
            "entré",
            "par",
            "l'aval",
            ":",
            "on",
            "ouvre",
            "la",
            "vanne",
            "aval",
            "pour",
            "le",
            "faire",
            "monter",
            "."
          ],
          "wrongIndex": 11,
          "correction": "amont",
          "explanation": "Pour faire **monter** le bateau, on remplit le sas avec l'eau de l'amont : vanne **amont**."
        },
        {
          "id": "7ff07117-1cd5-42fe-9bc4-34642cd41cf7",
          "type": "mcq",
          "prompt": "Quelle situation est dangereuse ?",
          "options": [
            "Le feu rouge pendant que le sas se remplit",
            "Les deux vannes ouvertes en même temps",
            "La vanne aval ouverte, portes fermées",
            "Les portes amont ouvertes quand le sas est plein"
          ],
          "answer": 1,
          "explanation": "Avec les deux vannes ouvertes, l'eau coulerait sans arrêt de l'amont vers l'aval : le sas n'atteint jamais le bon niveau."
        },
        {
          "id": "0d18ec35-f35a-457b-a034-0fb0874cb13d",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Avant d'ouvrir une porte, l'eau doit être au même ___ des deux côtés.",
          "answers": [
            "niveau"
          ],
          "explanation": "Même **niveau** des deux côtés : la porte peut alors s'ouvrir sans danger."
        }
      ]
    },
    {
      "id": "capteurs",
      "title": "Capteurs et actionneurs",
      "subtitle": "Ce que l'automate sait et fait",
      "icon": "📡",
      "color": "#C2410C",
      "lesson": {
        "title": "Une écluse automatisée",
        "points": [
          "Un **système automatisé** fait ses actions tout seul. Son **automate** (un [[microcontrôleur|petit ordinateur qui exécute un programme]]) suit un **programme**.",
          "Les **capteurs** donnent des informations à l'automate :\n- détecteur de **présence** du bateau\n- capteur de **niveau** d'eau\n- capteur de **fin de course** : porte ouverte ou fermée",
          "Les **actionneurs** ouvrent et ferment les portes et les vannes. Ils transforment une énergie en une autre :\n- **moteur électrique** : énergie électrique → énergie **mécanique** de **rotation** (il tourne)\n- **vérin hydraulique** (ou pneumatique) : énergie hydraulique (huile) → énergie **mécanique** de **translation** (sa tige pousse en ligne droite)",
          "L'**interface** humain-machine (IHM) permet de dialoguer avec le système :\n- bouton d'appel\n- bouton d'arrêt d'urgence\n- feux et écran"
        ],
        "examples": [
          "La **chaîne d'information** : capteurs → automate → ordres.",
          "La **chaîne d'énergie** : énergie électrique ou hydraulique → moteur ou vérin → la porte bouge."
        ]
      },
      "exercises": [
        {
          "id": "db9d8c16-3e24-4f52-a3ae-33a36cccac73",
          "type": "sort",
          "prompt": "Capteur ou actionneur ?",
          "categories": [
            {
              "id": "capteur",
              "label": "📡 Capteur"
            },
            {
              "id": "actionneur",
              "label": "⚙️ Actionneur"
            }
          ],
          "items": [
            {
              "text": "détecteur de présence",
              "cat": "capteur"
            },
            {
              "text": "capteur de niveau d'eau",
              "cat": "capteur"
            },
            {
              "text": "capteur de fin de course",
              "cat": "capteur"
            },
            {
              "text": "vérin de porte",
              "cat": "actionneur"
            },
            {
              "text": "moteur de porte",
              "cat": "actionneur"
            },
            {
              "text": "moteur de vanne",
              "cat": "actionneur"
            }
          ],
          "explanation": "Le **capteur** donne une information. L'**actionneur** fait un mouvement."
        },
        {
          "id": "0d74565c-0a4f-4ef3-9447-03d29affd603",
          "type": "mcq",
          "prompt": "Quels éléments peuvent ouvrir les portes de l'écluse ?",
          "options": [
            "Un vérin ou un moteur électrique",
            "Un détecteur de présence",
            "Un bouton d'appel",
            "Un capteur de fin de course"
          ],
          "answer": 0,
          "explanation": "Pour faire bouger une porte, il faut un **actionneur** : un **vérin** ou un **moteur électrique**."
        },
        {
          "id": "c50dcd3a-3b45-417e-a38d-35eaeb57fbde",
          "type": "mcq",
          "prompt": "Quelles informations l'automate doit-il acquérir ?",
          "options": [
            "Le niveau de l'eau dans le sas",
            "La couleur du bateau",
            "La présence d'un bateau",
            "La position des portes"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "L'automate doit savoir :\n- s'il y a un **bateau**\n- le **niveau** de l'eau\n- si les **portes** sont ouvertes ou fermées"
        },
        {
          "id": "358f7f1e-bad0-4419-b435-255ab12272af",
          "type": "mcq",
          "prompt": "À quoi sert un capteur de fin de course sur une porte ?",
          "options": [
            "À savoir si la porte est complètement ouverte ou fermée",
            "À mesurer la hauteur de l'eau",
            "À faire bouger la porte",
            "À allumer le feu vert"
          ],
          "answer": 0,
          "explanation": "Le capteur de **fin de course** est touché quand la porte arrive au bout : ouverte ou fermée."
        },
        {
          "id": "c76a5593-0701-4862-8a52-45a8bd5bb6cb",
          "type": "mcq",
          "prompt": "Quelle information faut-il avant d'ouvrir les portes amont ?",
          "options": [
            "La vanne aval est ouverte",
            "Le feu aval est rouge",
            "Le niveau du sas est égal au niveau amont",
            "Le bateau est dans le sas"
          ],
          "answer": 2,
          "explanation": "On ouvre une porte seulement si les **niveaux** sont égaux : c'est le **capteur de niveau** qui le dit."
        },
        {
          "id": "900df0ad-7173-40cc-bd00-d21dd0efae24",
          "type": "match",
          "prompt": "Relie chaque mot à son rôle.",
          "pairs": [
            {
              "left": "capteur",
              "right": "donne une information"
            },
            {
              "left": "actionneur",
              "right": "fait un mouvement"
            },
            {
              "left": "automate",
              "right": "décide avec un programme"
            },
            {
              "left": "interface",
              "right": "dialogue avec l'humain"
            }
          ],
          "explanation": "Dans un système automatisé :\n- le **capteur** informe\n- l'**automate** décide\n- l'**actionneur** agit"
        },
        {
          "id": "206f70b5-454d-4a7b-bd38-7fefaea792f4",
          "type": "mcq",
          "prompt": "Le bouton d'arrêt d'urgence est…",
          "options": [
            "un capteur de niveau",
            "une vanne",
            "un élément de l'interface humain-machine",
            "un actionneur"
          ],
          "answer": 2,
          "explanation": "Avec ce bouton, l'humain donne un ordre au système : il fait partie de l'**interface** (IHM)."
        },
        {
          "id": "4af7c576-5b0f-46a9-91c7-3c95488ebc7d",
          "type": "mcq",
          "prompt": "Que transforme le moteur électrique qui ouvre une porte ?",
          "options": [
            "L'énergie électrique en énergie mécanique de rotation",
            "L'énergie mécanique en énergie électrique",
            "L'énergie électrique en énergie mécanique de translation",
            "L'énergie hydraulique en énergie électrique"
          ],
          "answer": 0,
          "explanation": "Le moteur électrique **convertit** l'énergie électrique en énergie **mécanique** : il tourne, c'est une **rotation**. Le vérin, lui, pousse en ligne droite : une translation."
        },
        {
          "id": "2cd98d86-94ef-458f-bb11-65b83b60aae0",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un vérin qui pousse la porte est un ___.",
          "answers": [
            "actionneur",
            "un actionneur"
          ],
          "explanation": "Le vérin fait un mouvement : c'est un **actionneur**.",
          "hint": "Il fait une action."
        },
        {
          "id": "dafb9dca-26a4-4eb9-9f26-52e569790b5b",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "détecteur",
            "de",
            "présence",
            "est",
            "un",
            "actionneur",
            "qui",
            "repère",
            "le",
            "bateau",
            "."
          ],
          "wrongIndex": 6,
          "correction": "capteur",
          "explanation": "Le détecteur de présence **donne une information** : c'est un **capteur**."
        }
      ]
    },
    {
      "id": "algorithme",
      "title": "Programmer l'écluse",
      "subtitle": "Algorithme, événement, condition",
      "icon": "🧩",
      "color": "#BE185D",
      "lesson": {
        "title": "Comment la programmer ?",
        "points": [
          "Un **algorithme** est une suite d'instructions, dans un ordre précis, pour résoudre un problème. Le **programme** est cet algorithme écrit pour la machine (en blocs, par exemple).",
          "Le programme démarre sur un **événement** :\n- un bateau est détecté\n- un bouton est appuyé\nPuis il exécute une **séquence** d'instructions, dans l'ordre.",
          "Pour décider ou répéter :\n- **si** condition **alors** action **sinon** autre action\n- **attendre jusqu'à** ce qu'une condition soit vraie\n- une **boucle** répète des instructions",
          "Une **variable** garde une valeur qui change : le niveau de l'eau, ou « bateau présent » (vrai ou faux).",
          "Les **entrées** du programme :\n- capteurs\n- boutons\nLes **sorties** :\n- moteurs et vérins\n- feux"
        ],
        "examples": [
          "Quand un bateau est détecté en amont :\n1. Ouvrir la vanne amont\n2. Attendre que le niveau du sas soit égal au niveau amont\n3. Fermer la vanne amont\n4. Ouvrir les portes amont\n5. Allumer le feu vert amont"
        ]
      },
      "exercises": [
        {
          "id": "7bcb98f0-ea05-4ab8-baba-88950bf97a2e",
          "type": "mcq",
          "prompt": "Qu'est-ce qu'un algorithme ?",
          "options": [
            "Un moteur commandé par ordinateur",
            "Une liste de toutes les écluses de France",
            "Une suite d'instructions, dans un ordre précis, pour résoudre un problème",
            "Un capteur qui mesure le niveau de l'eau"
          ],
          "answer": 2,
          "explanation": "Un **algorithme**, c'est une suite d'**instructions** dans le bon ordre."
        },
        {
          "id": "91d81a9c-5225-47c6-92f4-72882eaa8245",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "événement",
              "right": "déclenche le programme"
            },
            {
              "left": "condition",
              "right": "test vrai ou faux"
            },
            {
              "left": "boucle",
              "right": "répète des instructions"
            },
            {
              "left": "variable",
              "right": "garde une valeur qui change"
            }
          ],
          "explanation": "Le vocabulaire du programme :\n- un **événement** : bateau détecté\n- une **condition** : le sas est plein ?\n- une **variable** : le niveau de l'eau"
        },
        {
          "id": "3c0c0045-630f-4a50-a886-2cedfdaa5075",
          "type": "order",
          "prompt": "Un bateau arrive en amont : remets l'algorithme dans l'ordre.",
          "words": [
            "Bateau détecté en amont",
            "Ouvrir la vanne amont",
            "Attendre que le sas soit plein",
            "Fermer la vanne amont",
            "Ouvrir les portes amont",
            "Allumer le feu vert"
          ],
          "translation": "Événement, puis remplir le sas, attendre qu'il soit plein, fermer la vanne, ouvrir les portes, feu vert.",
          "explanation": "L'événement (bateau détecté) démarre la séquence : remplir le sas, attendre, puis ouvrir."
        },
        {
          "id": "09906c5a-1f23-46b6-b26b-e5b0d812e113",
          "type": "mcq",
          "prompt": "« Si le niveau du sas est égal au niveau amont, alors ouvrir les portes amont. » Le sas est plus bas. Que fait le programme ?",
          "options": [
            "Il n'ouvre pas les portes amont",
            "Il vide le sas",
            "Il ouvre les portes aval",
            "Il ouvre les portes amont"
          ],
          "answer": 0,
          "explanation": "La **condition** est fausse (niveaux différents) : l'action après « alors » ne se fait pas."
        },
        {
          "id": "1308ad53-b146-4257-aa73-8e7ea05449fc",
          "type": "mcq",
          "prompt": "Quelle instruction permet d'attendre que le sas soit plein ?",
          "options": [
            "Si bateau détecté alors allumer le feu rouge",
            "Fermer la vanne amont",
            "Répéter 10 fois : ouvrir la vanne amont",
            "Attendre jusqu'à niveau du sas = niveau amont"
          ],
          "answer": 3,
          "explanation": "**Attendre jusqu'à** bloque le programme tant que la condition n'est pas vraie."
        },
        {
          "id": "0a600778-263c-4c62-bd22-1ab7676216f9",
          "type": "sort",
          "prompt": "Entrée ou sortie du programme ?",
          "categories": [
            {
              "id": "entree",
              "label": "➡️ Entrée"
            },
            {
              "id": "sortie",
              "label": "⬅️ Sortie"
            }
          ],
          "items": [
            {
              "text": "détecteur de bateau",
              "cat": "entree"
            },
            {
              "text": "capteur de niveau",
              "cat": "entree"
            },
            {
              "text": "bouton d'arrêt d'urgence",
              "cat": "entree"
            },
            {
              "text": "moteur des portes",
              "cat": "sortie"
            },
            {
              "text": "moteur de vanne",
              "cat": "sortie"
            },
            {
              "text": "feu vert",
              "cat": "sortie"
            }
          ],
          "explanation": "Les **entrées** donnent des informations au programme (capteurs, boutons). Les **sorties** reçoivent ses ordres (moteurs, feux)."
        },
        {
          "id": "b0def53b-cedf-4eb5-8c2c-2a03c92bc7e7",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "programme",
            "démarre",
            "quand",
            "un",
            "capteur",
            "détecte",
            "un",
            "bateau",
            ":",
            "c'est",
            "une",
            "boucle",
            "."
          ],
          "wrongIndex": 12,
          "correction": "événement",
          "explanation": "Ce qui **déclenche** le programme est un **événement**. Une boucle sert à répéter."
        },
        {
          "id": "8f155a6c-86f9-4099-9810-cd9d33ed78e1",
          "type": "mcq",
          "prompt": "Pourquoi le programme de l'écluse tourne-t-il dans une boucle « répéter indéfiniment » ?",
          "options": [
            "Pour vider le canal",
            "Pour que le bateau passe deux fois",
            "Pour faire passer bateau après bateau, sans s'arrêter",
            "Pour ouvrir les portes plus vite"
          ],
          "answer": 2,
          "explanation": "La **boucle** relance le programme après chaque bateau : l'écluse fonctionne toute la journée."
        },
        {
          "id": "6ef552b1-94c3-465d-8301-e8b3e68d602f",
          "type": "fill",
          "prompt": "Complète l'instruction.",
          "sentence": "Si le niveau du sas est égal au niveau aval, ___ ouvrir les portes aval.",
          "answers": [
            "alors"
          ],
          "explanation": "La structure est : **si** condition, **alors** action.",
          "hint": "si … … …"
        },
        {
          "id": "e6d8c737-a0aa-4bbc-9295-e9171f31413a",
          "type": "mcq",
          "prompt": "Ce programme a une erreur grave : 1. Ouvrir les portes amont. 2. Ouvrir la vanne amont. 3. Attendre que le sas soit plein. Laquelle ?",
          "options": [
            "Il ouvre la vanne amont au lieu de la vanne aval",
            "Il n'utilise pas de capteur de présence",
            "Il attend que le sas soit plein",
            "Il ouvre les portes avant que le sas soit au niveau amont"
          ],
          "answer": 3,
          "explanation": "Il faut d'abord **remplir** le sas, **attendre** l'égalité des niveaux, puis ouvrir les portes."
        }
      ]
    },
    {
      "id": "algorigramme",
      "title": "L'algorigramme",
      "subtitle": "Ovale, losange, rectangle",
      "icon": "🔷",
      "color": "#4338CA",
      "lesson": {
        "title": "Dessiner le fonctionnement",
        "points": [
          "Un **algorigramme** (on dit aussi organigramme) représente le fonctionnement d'un système automatisé avec des formes reliées par des flèches. On le lit de haut en bas.",
          "Trois formes :\n- **ovale** : le **début** ou la **fin**\n- **losange** : un **test** (une condition), la réponse est **oui** ou **non**\n- **rectangle** : une **action** à réaliser",
          "Dans un rectangle, l'action s'écrit avec un verbe à l'**infinitif** : « Ouvrir la vanne amont », « Attendre 5 s ».",
          "Une flèche qui remonte fait une **boucle** : le programme recommence une partie. Avec « Sas plein ? », la sortie **non** revient au test : le programme attend."
        ],
        "figures": [
          {
            "w": 15,
            "h": 4.6,
            "points": {
              "p1": [
                4.3,
                1.7,
                "hidden"
              ],
              "p2": [
                4.15,
                2.03,
                "hidden"
              ],
              "p3": [
                3.71,
                2.3,
                "hidden"
              ],
              "p4": [
                3.07,
                2.49,
                "hidden"
              ],
              "p5": [
                2.3,
                2.55,
                "hidden"
              ],
              "p6": [
                1.53,
                2.49,
                "hidden"
              ],
              "p7": [
                0.89,
                2.3,
                "hidden"
              ],
              "p8": [
                0.45,
                2.03,
                "hidden"
              ],
              "p9": [
                0.3,
                1.7,
                "hidden"
              ],
              "p10": [
                0.45,
                1.37,
                "hidden"
              ],
              "p11": [
                0.89,
                1.1,
                "hidden"
              ],
              "p12": [
                1.53,
                0.91,
                "hidden"
              ],
              "p13": [
                2.3,
                0.85,
                "hidden"
              ],
              "p14": [
                3.07,
                0.91,
                "hidden"
              ],
              "p15": [
                3.71,
                1.1,
                "hidden"
              ],
              "p16": [
                4.15,
                1.37,
                "hidden"
              ],
              "p17": [
                7.1,
                0.4,
                "hidden"
              ],
              "p18": [
                9,
                1.7,
                "hidden"
              ],
              "p19": [
                7.1,
                3,
                "hidden"
              ],
              "p20": [
                5.2,
                1.7,
                "hidden"
              ],
              "p21": [
                10,
                1,
                "hidden"
              ],
              "p22": [
                13.4,
                1,
                "hidden"
              ],
              "p23": [
                13.4,
                2.4,
                "hidden"
              ],
              "p24": [
                10,
                2.4,
                "hidden"
              ],
              "p25": [
                2.3,
                1.7,
                "hidden"
              ],
              "p26": [
                7.1,
                1.7,
                "hidden"
              ],
              "p27": [
                11.7,
                1.7,
                "hidden"
              ],
              "p28": [
                2.3,
                3.8,
                "hidden"
              ],
              "p29": [
                7.1,
                3.8,
                "hidden"
              ],
              "p30": [
                11.7,
                3.8,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p1",
                  "p2",
                  "p3",
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p25"
                ],
                "label": "Début"
              },
              {
                "note": [
                  "p26"
                ],
                "label": "Test ?"
              },
              {
                "note": [
                  "p27"
                ],
                "label": "Action"
              },
              {
                "note": [
                  "p28"
                ],
                "label": "ovale",
                "hl": true
              },
              {
                "note": [
                  "p29"
                ],
                "label": "losange",
                "hl": true
              },
              {
                "note": [
                  "p30"
                ],
                "label": "rectangle",
                "hl": true
              }
            ],
            "alt": "Les trois formes d'un algorigramme : l'ovale (début ou fin), le losange (un test) et le rectangle (une action).",
            "sketch": true
          },
          {
            "w": 13,
            "h": 7.2,
            "points": {
              "p1": [
                1,
                0.2,
                "hidden"
              ],
              "p2": [
                9.5,
                0.2,
                "hidden"
              ],
              "p3": [
                9.5,
                1.4,
                "hidden"
              ],
              "p4": [
                1,
                1.4,
                "hidden"
              ],
              "p5": [
                5.25,
                0.8,
                "hidden"
              ],
              "p6": [
                5.25,
                1.4,
                "hidden"
              ],
              "p7": [
                5.25,
                2.4,
                "hidden"
              ],
              "p8": [
                5.25,
                2.4,
                "hidden"
              ],
              "p9": [
                7.95,
                3.5,
                "hidden"
              ],
              "p10": [
                5.25,
                4.6,
                "hidden"
              ],
              "p11": [
                2.55,
                3.5,
                "hidden"
              ],
              "p12": [
                5.25,
                3.5,
                "hidden"
              ],
              "p13": [
                5.25,
                4.6,
                "hidden"
              ],
              "p14": [
                5.25,
                5.8,
                "hidden"
              ],
              "p15": [
                6,
                5.2,
                "hidden"
              ],
              "p16": [
                1,
                5.8,
                "hidden"
              ],
              "p17": [
                9.5,
                5.8,
                "hidden"
              ],
              "p18": [
                9.5,
                7,
                "hidden"
              ],
              "p19": [
                1,
                7,
                "hidden"
              ],
              "p20": [
                5.25,
                6.4,
                "hidden"
              ],
              "p21": [
                7.95,
                3.5,
                "hidden"
              ],
              "p22": [
                11.5,
                3.5,
                "hidden"
              ],
              "p23": [
                11.5,
                3.5,
                "hidden"
              ],
              "p24": [
                11.5,
                1.9,
                "hidden"
              ],
              "p25": [
                11.5,
                1.9,
                "hidden"
              ],
              "p26": [
                5.25,
                1.9,
                "hidden"
              ],
              "p27": [
                10,
                3.05,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p1",
                  "p2",
                  "p3",
                  "p4"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p5"
                ],
                "label": "Ouvrir la vanne amont"
              },
              {
                "arrow": [
                  "p6",
                  "p7"
                ]
              },
              {
                "area": [
                  "p8",
                  "p9",
                  "p10",
                  "p11"
                ],
                "fill": "orange"
              },
              {
                "note": [
                  "p12"
                ],
                "label": "Sas plein ?"
              },
              {
                "arrow": [
                  "p13",
                  "p14"
                ]
              },
              {
                "note": [
                  "p15"
                ],
                "label": "oui",
                "hl": true
              },
              {
                "area": [
                  "p16",
                  "p17",
                  "p18",
                  "p19"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p20"
                ],
                "label": "Fermer la vanne amont"
              },
              {
                "segment": [
                  "p21",
                  "p22"
                ]
              },
              {
                "segment": [
                  "p23",
                  "p24"
                ]
              },
              {
                "arrow": [
                  "p25",
                  "p26"
                ]
              },
              {
                "note": [
                  "p27"
                ],
                "label": "non",
                "hl": true
              }
            ],
            "alt": "Morceau d'algorigramme : « Ouvrir la vanne amont », puis le test « Sas plein ? ». Si oui : « Fermer la vanne amont ». Si non : une flèche revient au-dessus du test.",
            "sketch": true
          }
        ]
      },
      "exercises": [
        {
          "id": "8579d15f-a4c1-49d6-be2b-f0a05ce90990",
          "type": "mcq",
          "prompt": "Qu'est-ce qu'un algorigramme ?",
          "options": [
            "Un schéma du fonctionnement d'un système, avec des formes reliées par des flèches",
            "Un capteur qui mesure le niveau de l'eau",
            "La liste des pièces d'une écluse",
            "Un moteur commandé par ordinateur"
          ],
          "answer": 0,
          "explanation": "Un **algorigramme** dessine le fonctionnement : chaque forme a un rôle, les flèches donnent l'ordre."
        },
        {
          "id": "8270424d-dc23-4387-8dd6-dab27a5d2aa0",
          "type": "match",
          "prompt": "Relie chaque forme du schéma à son rôle.",
          "figure": {
            "w": 15,
            "h": 4,
            "points": {
              "p1": [
                4.3,
                1.7,
                "hidden"
              ],
              "p2": [
                4.15,
                2.03,
                "hidden"
              ],
              "p3": [
                3.71,
                2.3,
                "hidden"
              ],
              "p4": [
                3.07,
                2.49,
                "hidden"
              ],
              "p5": [
                2.3,
                2.55,
                "hidden"
              ],
              "p6": [
                1.53,
                2.49,
                "hidden"
              ],
              "p7": [
                0.89,
                2.3,
                "hidden"
              ],
              "p8": [
                0.45,
                2.03,
                "hidden"
              ],
              "p9": [
                0.3,
                1.7,
                "hidden"
              ],
              "p10": [
                0.45,
                1.37,
                "hidden"
              ],
              "p11": [
                0.89,
                1.1,
                "hidden"
              ],
              "p12": [
                1.53,
                0.91,
                "hidden"
              ],
              "p13": [
                2.3,
                0.85,
                "hidden"
              ],
              "p14": [
                3.07,
                0.91,
                "hidden"
              ],
              "p15": [
                3.71,
                1.1,
                "hidden"
              ],
              "p16": [
                4.15,
                1.37,
                "hidden"
              ],
              "p17": [
                7.1,
                0.4,
                "hidden"
              ],
              "p18": [
                9,
                1.7,
                "hidden"
              ],
              "p19": [
                7.1,
                3,
                "hidden"
              ],
              "p20": [
                5.2,
                1.7,
                "hidden"
              ],
              "p21": [
                10,
                1,
                "hidden"
              ],
              "p22": [
                13.4,
                1,
                "hidden"
              ],
              "p23": [
                13.4,
                2.4,
                "hidden"
              ],
              "p24": [
                10,
                2.4,
                "hidden"
              ],
              "p25": [
                2.3,
                1.7,
                "hidden"
              ],
              "p26": [
                7.1,
                1.7,
                "hidden"
              ],
              "p27": [
                11.7,
                1.7,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p1",
                  "p2",
                  "p3",
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16"
                ],
                "fill": "green"
              },
              {
                "area": [
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "orange"
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p25"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "p26"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "p27"
                ],
                "label": "3",
                "hl": true
              }
            ],
            "alt": "Trois formes numérotées : 1, un ovale ; 2, un losange ; 3, un rectangle.",
            "sketch": true
          },
          "pairs": [
            {
              "left": "forme 1 (ovale)",
              "right": "le début ou la fin"
            },
            {
              "left": "forme 2 (losange)",
              "right": "un test : oui ou non"
            },
            {
              "left": "forme 3 (rectangle)",
              "right": "une action à réaliser"
            }
          ],
          "explanation": "Les trois formes :\n- **ovale** : début ou fin\n- **losange** : test (oui ou non)\n- **rectangle** : action"
        },
        {
          "id": "bab5f76c-f0ac-42ee-8ced-9d4b99a808a0",
          "type": "sort",
          "prompt": "Rectangle ou losange ?",
          "categories": [
            {
              "id": "action",
              "label": "▭ Rectangle : action"
            },
            {
              "id": "test",
              "label": "◇ Losange : test"
            }
          ],
          "items": [
            {
              "text": "Ouvrir la vanne amont",
              "cat": "action"
            },
            {
              "text": "Allumer le feu vert",
              "cat": "action"
            },
            {
              "text": "Fermer les portes aval",
              "cat": "action"
            },
            {
              "text": "Attendre 5 s",
              "cat": "action"
            },
            {
              "text": "Sas plein ?",
              "cat": "test"
            },
            {
              "text": "Bateau détecté ?",
              "cat": "test"
            },
            {
              "text": "Niveau du sas égal au niveau aval ?",
              "cat": "test"
            }
          ],
          "explanation": "Un **verbe à l'infinitif** : une action, dans un **rectangle**. Une **question** à laquelle on répond oui ou non : un test, dans un **losange**."
        },
        {
          "id": "e7ac63b6-b20d-4109-bb2d-d3310731fcde",
          "type": "order",
          "prompt": "Algorigramme des crêpes : remets les étapes dans l'ordre, de haut en bas.",
          "words": [
            "Faire fondre le beurre",
            "Ajouter le lait froid",
            "Mélanger le beurre et le lait",
            "Ajouter la farine",
            "Mélange fluide ?",
            "Cuire les crêpes"
          ],
          "translation": "Début, quatre actions, le test « Mélange fluide ? » (si non, on mélange encore et on reteste), puis « Cuire les crêpes » et Fin.",
          "explanation": "Le test « Mélange fluide ? » est un **losange** : si **non**, on mélange encore (boucle) ; si **oui**, on cuit les crêpes."
        },
        {
          "id": "9bf53000-d8cf-45c4-b293-50ea9b7327f5",
          "type": "order",
          "prompt": "Un bateau arrive en amont : remets l'algorigramme dans l'ordre.",
          "words": [
            "Début",
            "Bateau détecté ?",
            "Ouvrir la vanne amont",
            "Sas plein ?",
            "Fermer la vanne amont",
            "Ouvrir les portes amont"
          ],
          "translation": "Début (ovale), test du bateau (losange), remplir le sas (rectangle), test du niveau (losange), fermer la vanne, ouvrir les portes (rectangles).",
          "explanation": "Après **Début**, on teste la présence du bateau, on remplit le sas, on **teste** qu'il est plein, puis on ferme la vanne et on ouvre les portes."
        },
        {
          "id": "f1762489-8bb0-4c36-afe5-4ffd882b700c",
          "type": "mcq",
          "prompt": "Le sas n'est pas encore plein : la réponse au test est « non ». Que fait le programme ?",
          "figure": {
            "w": 13,
            "h": 7.2,
            "points": {
              "p1": [
                1,
                0.2,
                "hidden"
              ],
              "p2": [
                9.5,
                0.2,
                "hidden"
              ],
              "p3": [
                9.5,
                1.4,
                "hidden"
              ],
              "p4": [
                1,
                1.4,
                "hidden"
              ],
              "p5": [
                5.25,
                0.8,
                "hidden"
              ],
              "p6": [
                5.25,
                1.4,
                "hidden"
              ],
              "p7": [
                5.25,
                2.4,
                "hidden"
              ],
              "p8": [
                5.25,
                2.4,
                "hidden"
              ],
              "p9": [
                7.95,
                3.5,
                "hidden"
              ],
              "p10": [
                5.25,
                4.6,
                "hidden"
              ],
              "p11": [
                2.55,
                3.5,
                "hidden"
              ],
              "p12": [
                5.25,
                3.5,
                "hidden"
              ],
              "p13": [
                5.25,
                4.6,
                "hidden"
              ],
              "p14": [
                5.25,
                5.8,
                "hidden"
              ],
              "p15": [
                6,
                5.2,
                "hidden"
              ],
              "p16": [
                1,
                5.8,
                "hidden"
              ],
              "p17": [
                9.5,
                5.8,
                "hidden"
              ],
              "p18": [
                9.5,
                7,
                "hidden"
              ],
              "p19": [
                1,
                7,
                "hidden"
              ],
              "p20": [
                5.25,
                6.4,
                "hidden"
              ],
              "p21": [
                7.95,
                3.5,
                "hidden"
              ],
              "p22": [
                11.5,
                3.5,
                "hidden"
              ],
              "p23": [
                11.5,
                3.5,
                "hidden"
              ],
              "p24": [
                11.5,
                1.9,
                "hidden"
              ],
              "p25": [
                11.5,
                1.9,
                "hidden"
              ],
              "p26": [
                5.25,
                1.9,
                "hidden"
              ],
              "p27": [
                10,
                3.05,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p1",
                  "p2",
                  "p3",
                  "p4"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p5"
                ],
                "label": "Ouvrir la vanne amont"
              },
              {
                "arrow": [
                  "p6",
                  "p7"
                ]
              },
              {
                "area": [
                  "p8",
                  "p9",
                  "p10",
                  "p11"
                ],
                "fill": "orange"
              },
              {
                "note": [
                  "p12"
                ],
                "label": "Sas plein ?"
              },
              {
                "arrow": [
                  "p13",
                  "p14"
                ]
              },
              {
                "note": [
                  "p15"
                ],
                "label": "oui",
                "hl": true
              },
              {
                "area": [
                  "p16",
                  "p17",
                  "p18",
                  "p19"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p20"
                ],
                "label": "Fermer la vanne amont"
              },
              {
                "segment": [
                  "p21",
                  "p22"
                ]
              },
              {
                "segment": [
                  "p23",
                  "p24"
                ]
              },
              {
                "arrow": [
                  "p25",
                  "p26"
                ]
              },
              {
                "note": [
                  "p27"
                ],
                "label": "non",
                "hl": true
              }
            ],
            "alt": "Morceau d'algorigramme : « Ouvrir la vanne amont », puis le test « Sas plein ? ». Si oui : « Fermer la vanne amont ». Si non : une flèche revient au-dessus du test.",
            "sketch": true
          },
          "options": [
            "Il revient au test et attend que le sas soit plein",
            "Il s'arrête : c'est la fin",
            "Il ouvre les portes amont",
            "Il ferme la vanne amont"
          ],
          "answer": 0,
          "explanation": "La sortie **non** remonte au-dessus du losange : c'est une **boucle**. Le programme reteste jusqu'à ce que le sas soit plein."
        },
        {
          "id": "122699b1-4813-4cb5-87a4-8c82096e922d",
          "type": "mcq",
          "prompt": "Quelle action est bien écrite pour un rectangle d'algorigramme ?",
          "options": [
            "Ouverture de la porte",
            "La porte s'ouvre",
            "Ouvrir la porte",
            "Porte ouverte ?"
          ],
          "answer": 2,
          "explanation": "Une action s'écrit avec un **verbe à l'infinitif** : « **Ouvrir** la porte ». « Porte ouverte ? » serait un test."
        },
        {
          "id": "93fce8ab-9ea6-4ebd-9ebc-f09a9ce08e7b",
          "type": "mcq",
          "prompt": "Voici l'algorigramme d'une porte automatique. Après « Fermer la porte », que fait le programme ?",
          "figure": {
            "w": 12,
            "h": 10,
            "points": {
              "p1": [
                7.8,
                0.7,
                "hidden"
              ],
              "p2": [
                7.66,
                0.93,
                "hidden"
              ],
              "p3": [
                7.27,
                1.12,
                "hidden"
              ],
              "p4": [
                6.69,
                1.25,
                "hidden"
              ],
              "p5": [
                6,
                1.3,
                "hidden"
              ],
              "p6": [
                5.31,
                1.25,
                "hidden"
              ],
              "p7": [
                4.73,
                1.12,
                "hidden"
              ],
              "p8": [
                4.34,
                0.93,
                "hidden"
              ],
              "p9": [
                4.2,
                0.7,
                "hidden"
              ],
              "p10": [
                4.34,
                0.47,
                "hidden"
              ],
              "p11": [
                4.73,
                0.28,
                "hidden"
              ],
              "p12": [
                5.31,
                0.15,
                "hidden"
              ],
              "p13": [
                6,
                0.1,
                "hidden"
              ],
              "p14": [
                6.69,
                0.15,
                "hidden"
              ],
              "p15": [
                7.27,
                0.28,
                "hidden"
              ],
              "p16": [
                7.66,
                0.47,
                "hidden"
              ],
              "p17": [
                6,
                0.7,
                "hidden"
              ],
              "p18": [
                6,
                1.3,
                "hidden"
              ],
              "p19": [
                6,
                2.5,
                "hidden"
              ],
              "p20": [
                6,
                2.5,
                "hidden"
              ],
              "p21": [
                8.8,
                3.4,
                "hidden"
              ],
              "p22": [
                6,
                4.3,
                "hidden"
              ],
              "p23": [
                3.2,
                3.4,
                "hidden"
              ],
              "p24": [
                6,
                3.4,
                "hidden"
              ],
              "p25": [
                6,
                4.3,
                "hidden"
              ],
              "p26": [
                6,
                5.1,
                "hidden"
              ],
              "p27": [
                6.75,
                4.75,
                "hidden"
              ],
              "p28": [
                3,
                5.1,
                "hidden"
              ],
              "p29": [
                9,
                5.1,
                "hidden"
              ],
              "p30": [
                9,
                6.1,
                "hidden"
              ],
              "p31": [
                3,
                6.1,
                "hidden"
              ],
              "p32": [
                6,
                5.6,
                "hidden"
              ],
              "p33": [
                6,
                6.1,
                "hidden"
              ],
              "p34": [
                6,
                6.7,
                "hidden"
              ],
              "p35": [
                3,
                6.7,
                "hidden"
              ],
              "p36": [
                9,
                6.7,
                "hidden"
              ],
              "p37": [
                9,
                7.7,
                "hidden"
              ],
              "p38": [
                3,
                7.7,
                "hidden"
              ],
              "p39": [
                6,
                7.2,
                "hidden"
              ],
              "p40": [
                6,
                7.7,
                "hidden"
              ],
              "p41": [
                6,
                8.3,
                "hidden"
              ],
              "p42": [
                3,
                8.3,
                "hidden"
              ],
              "p43": [
                9,
                8.3,
                "hidden"
              ],
              "p44": [
                9,
                9.3,
                "hidden"
              ],
              "p45": [
                3,
                9.3,
                "hidden"
              ],
              "p46": [
                6,
                8.8,
                "hidden"
              ],
              "p47": [
                6,
                9.3,
                "hidden"
              ],
              "p48": [
                6,
                9.7,
                "hidden"
              ],
              "p49": [
                6,
                9.7,
                "hidden"
              ],
              "p50": [
                1,
                9.7,
                "hidden"
              ],
              "p51": [
                1,
                9.7,
                "hidden"
              ],
              "p52": [
                1,
                1.65,
                "hidden"
              ],
              "p53": [
                1,
                1.65,
                "hidden"
              ],
              "p54": [
                6,
                1.65,
                "hidden"
              ],
              "p55": [
                8.8,
                3.4,
                "hidden"
              ],
              "p56": [
                11,
                3.4,
                "hidden"
              ],
              "p57": [
                11,
                3.4,
                "hidden"
              ],
              "p58": [
                11,
                2.15,
                "hidden"
              ],
              "p59": [
                11,
                2.15,
                "hidden"
              ],
              "p60": [
                6,
                2.15,
                "hidden"
              ],
              "p61": [
                9.9,
                3,
                "hidden"
              ]
            },
            "draw": [
              {
                "area": [
                  "p1",
                  "p2",
                  "p3",
                  "p4",
                  "p5",
                  "p6",
                  "p7",
                  "p8",
                  "p9",
                  "p10",
                  "p11",
                  "p12",
                  "p13",
                  "p14",
                  "p15",
                  "p16"
                ],
                "fill": "green"
              },
              {
                "note": [
                  "p17"
                ],
                "label": "Début"
              },
              {
                "arrow": [
                  "p18",
                  "p19"
                ]
              },
              {
                "area": [
                  "p20",
                  "p21",
                  "p22",
                  "p23"
                ],
                "fill": "orange"
              },
              {
                "note": [
                  "p24"
                ],
                "label": "Présence ?"
              },
              {
                "arrow": [
                  "p25",
                  "p26"
                ]
              },
              {
                "note": [
                  "p27"
                ],
                "label": "oui",
                "hl": true
              },
              {
                "area": [
                  "p28",
                  "p29",
                  "p30",
                  "p31"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p32"
                ],
                "label": "Ouvrir la porte"
              },
              {
                "arrow": [
                  "p33",
                  "p34"
                ]
              },
              {
                "area": [
                  "p35",
                  "p36",
                  "p37",
                  "p38"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p39"
                ],
                "label": "Attendre 5 s"
              },
              {
                "arrow": [
                  "p40",
                  "p41"
                ]
              },
              {
                "area": [
                  "p42",
                  "p43",
                  "p44",
                  "p45"
                ],
                "fill": "blue"
              },
              {
                "note": [
                  "p46"
                ],
                "label": "Fermer la porte"
              },
              {
                "segment": [
                  "p47",
                  "p48"
                ]
              },
              {
                "segment": [
                  "p49",
                  "p50"
                ]
              },
              {
                "segment": [
                  "p51",
                  "p52"
                ]
              },
              {
                "arrow": [
                  "p53",
                  "p54"
                ]
              },
              {
                "segment": [
                  "p55",
                  "p56"
                ]
              },
              {
                "segment": [
                  "p57",
                  "p58"
                ]
              },
              {
                "arrow": [
                  "p59",
                  "p60"
                ]
              },
              {
                "note": [
                  "p61"
                ],
                "label": "non",
                "hl": true
              }
            ],
            "alt": "Algorigramme de la porte automatique : Début ; test « Présence ? » (si non, on revient au test) ; si oui : « Ouvrir la porte », « Attendre 5 s », « Fermer la porte », puis une flèche remonte au test.",
            "sketch": true
          },
          "options": [
            "Il rouvre la porte tout de suite",
            "Il revient au test « Présence ? »",
            "Il s'arrête : c'est la fin",
            "Il attend 5 s puis s'éteint"
          ],
          "answer": 1,
          "explanation": "La flèche remonte au test : c'est une **boucle**. La porte attend la personne suivante."
        },
        {
          "id": "04076110-54e8-4f3f-be40-288790d1d6ed",
          "type": "mcq",
          "prompt": "Dans l'algorigramme de la porte automatique, « Attendre 5 s » est…",
          "options": [
            "le début : on l'écrit dans un ovale",
            "un test : on l'écrit dans un losange",
            "une action : on l'écrit dans un rectangle"
          ],
          "answer": 2,
          "explanation": "« **Attendre** » est un verbe à l'infinitif : c'est une **action**, donc un **rectangle**."
        },
        {
          "id": "045dc63f-dda5-4a22-a824-12fcf6d5c4a3",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Dans un rectangle d'algorigramme, l'action s'écrit avec un verbe à l'___.",
          "answers": [
            "infinitif"
          ],
          "explanation": "Un verbe à l'**infinitif**, comme « **Ouvrir** la vanne » ou « **Attendre** 5 s ».",
          "hint": "La forme du verbe qu'on trouve dans le dictionnaire."
        },
        {
          "id": "ad92cc66-1151-4108-a180-be5166bcde7e",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Dans",
            "un",
            "algorigramme",
            ",",
            "le",
            "losange",
            "contient",
            "une",
            "action",
            "à",
            "réaliser",
            "."
          ],
          "wrongIndex": 5,
          "correction": "rectangle",
          "explanation": "L'action est dans un **rectangle**. Le losange contient un **test** (oui ou non)."
        }
      ]
    },
    {
      "id": "controle",
      "title": "Le contrôle",
      "subtitle": "Toute l'écluse, sans indice",
      "icon": "🏆",
      "color": "#B45309",
      "lesson": {
        "title": "Prêt pour le contrôle ?",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "À revoir :\n- amont, aval, sas, portes, vannes, feux\n- les étapes pour monter et pour descendre\n- capteurs, actionneurs, interface\n- algorithme, événement, condition, boucle, variable\n- algorigramme : ovale, losange, rectangle"
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "2399c879-475e-4ec9-93db-42a53adbfab8",
          "type": "question",
          "prompt": "Comment appelle-t-on le côté d'une écluse d'où vient l'eau, le plus haut ?",
          "answers": [
            "amont",
            "l'amont",
            "l amont"
          ],
          "explanation": "L'**amont** est le côté le plus haut."
        },
        {
          "id": "a24c509b-1f36-4cd8-abd0-bd04043adbef",
          "type": "question",
          "prompt": "Comment appelle-t-on le côté d'une écluse le plus bas, où va l'eau ?",
          "answers": [
            "aval",
            "l'aval",
            "l aval"
          ],
          "explanation": "L'**aval** est le côté le plus bas."
        },
        {
          "id": "e2cd1468-97f7-48d0-a42f-c964fb392697",
          "type": "question",
          "prompt": "Comment appelle-t-on le bassin entre les deux portes de l'écluse ?",
          "answers": [
            "sas",
            "le sas",
            "un sas"
          ],
          "explanation": "Le **sas** : le bateau y monte ou y descend."
        },
        {
          "id": "2bdc17c2-1341-4439-8936-f9c787f87e25",
          "type": "question",
          "prompt": "Quelle est la fonction d'usage d'une écluse ? (faire passer les …)",
          "answers": [
            "bateaux",
            "les bateaux",
            "faire passer les bateaux",
            "des bateaux",
            "péniches",
            "les péniches"
          ],
          "explanation": "Une écluse fait passer les **bateaux** d'un niveau d'eau à un autre."
        },
        {
          "id": "aa8f277e-baf3-4386-977a-bec77c9e7822",
          "type": "question",
          "prompt": "Quel élément de l'écluse fait entrer ou sortir l'eau du sas ?",
          "answers": [
            "vanne",
            "une vanne",
            "la vanne",
            "les vannes",
            "vannes",
            "des vannes"
          ],
          "explanation": "Les **vannes** laissent passer l'eau."
        },
        {
          "id": "ce847498-fc96-43c3-b815-0d1c75b8b876",
          "type": "question",
          "prompt": "Quelle vanne ouvre-t-on pour remplir le sas : amont ou aval ?",
          "answers": [
            "amont",
            "la vanne amont",
            "vanne amont"
          ],
          "explanation": "L'eau vient de l'**amont** : vanne amont."
        },
        {
          "id": "2d90d6e4-09ed-4df7-8339-56d064dc88b5",
          "type": "question",
          "prompt": "Quelle vanne ouvre-t-on pour vider le sas : amont ou aval ?",
          "answers": [
            "aval",
            "la vanne aval",
            "vanne aval"
          ],
          "explanation": "L'eau part vers l'**aval** : vanne aval."
        },
        {
          "id": "5e04186b-6dde-4d66-8359-4ac4d1e2c58d",
          "type": "question",
          "prompt": "Avant d'ouvrir une porte, l'eau doit être au même … des deux côtés. Quel mot manque ?",
          "answers": [
            "niveau",
            "le niveau"
          ],
          "explanation": "Même **niveau** des deux côtés, sinon l'eau pousse trop fort sur la porte."
        },
        {
          "id": "d3bb278e-68f9-47c0-a924-d3018bc5ed8c",
          "type": "question",
          "prompt": "Un bateau va de l'aval vers l'amont. Monte-t-il ou descend-il ?",
          "answers": [
            "monte",
            "il monte"
          ],
          "explanation": "L'amont est plus haut : le bateau **monte**."
        },
        {
          "id": "70732e99-892e-4eab-ad6d-3d62cbd48334",
          "type": "question",
          "prompt": "Un bateau arrive par l'aval et le sas est plein. Quelle vanne ouvre-t-on en premier : amont ou aval ?",
          "answers": [
            "aval",
            "la vanne aval",
            "vanne aval"
          ],
          "explanation": "Il faut d'abord **vider** le sas jusqu'au niveau aval : vanne aval."
        },
        {
          "id": "511c7e11-b9c4-4ea7-ace8-85b1acb928c3",
          "type": "question",
          "prompt": "Un bateau arrive par l'amont et le sas est vide. Quelle vanne ouvre-t-on en premier : amont ou aval ?",
          "answers": [
            "amont",
            "la vanne amont",
            "vanne amont"
          ],
          "explanation": "Il faut d'abord **remplir** le sas jusqu'au niveau amont : vanne amont."
        },
        {
          "id": "0111ea04-3da0-4d88-875c-6d99e0f36e54",
          "type": "question",
          "prompt": "Le bateau est dans le sas, portes fermées, et il descend. Quelle vanne ouvre-t-on : amont ou aval ?",
          "answers": [
            "aval",
            "la vanne aval",
            "vanne aval"
          ],
          "explanation": "Pour descendre, on vide le sas : vanne **aval**."
        },
        {
          "id": "c4088620-1901-40fc-a31e-e0836dd0abf1",
          "type": "question",
          "prompt": "De quelle couleur est le feu quand le marinier doit attendre ?",
          "answers": [
            "rouge",
            "le rouge",
            "feu rouge"
          ],
          "explanation": "🔴 **Rouge** : il attend. 🟢 Vert : il avance."
        },
        {
          "id": "4725d9b4-c1d3-4898-ba92-e644f6d37869",
          "type": "question",
          "prompt": "Peut-on ouvrir les deux vannes en même temps ? Réponds par oui ou non.",
          "answers": [
            "non"
          ],
          "explanation": "**Non** : l'eau coulerait sans arrêt et le sas n'atteindrait jamais le bon niveau."
        },
        {
          "id": "fbd74120-c3c1-403e-8af2-47cd7537d21b",
          "type": "question",
          "prompt": "Comment appelle-t-on un système qui fait ses actions tout seul, grâce à un programme ?",
          "answers": [
            "système automatisé",
            "un système automatisé",
            "automatisé",
            "automatique",
            "système automatique",
            "un système automatique"
          ],
          "explanation": "Un **système automatisé** suit un programme."
        },
        {
          "id": "8cc78551-0156-42ac-94c0-319d0485a24d",
          "type": "question",
          "prompt": "Quel composant donne une information à l'automate, comme la présence d'un bateau ?",
          "answers": [
            "capteur",
            "un capteur",
            "le capteur",
            "des capteurs",
            "détecteur",
            "un détecteur"
          ],
          "explanation": "Le **capteur** donne une information."
        },
        {
          "id": "5ac76ffe-5551-4f24-ae61-8252d7362298",
          "type": "question",
          "prompt": "Quel composant fait un mouvement, comme le vérin qui pousse une porte ?",
          "answers": [
            "actionneur",
            "un actionneur",
            "l'actionneur",
            "des actionneurs"
          ],
          "explanation": "L'**actionneur** fait le mouvement."
        },
        {
          "id": "a3ec2720-72ef-4105-867d-9be0b643191d",
          "type": "question",
          "prompt": "Cite un actionneur qui peut ouvrir une porte d'écluse.",
          "answers": [
            "vérin",
            "un vérin",
            "moteur",
            "un moteur",
            "moteur électrique",
            "un moteur électrique",
            "vérin hydraulique",
            "un vérin hydraulique",
            "vérin pneumatique",
            "un vérin pneumatique",
            "servomoteur",
            "un servomoteur"
          ],
          "explanation": "Un **vérin** (hydraulique ou pneumatique) ou un **moteur électrique** peut ouvrir une porte."
        },
        {
          "id": "b538c075-a269-408a-af11-ab0638539fc9",
          "type": "question",
          "prompt": "Quel capteur indique si une porte est complètement ouverte ou fermée ?",
          "answers": [
            "fin de course",
            "capteur de fin de course",
            "un capteur de fin de course",
            "le capteur de fin de course",
            "un fin de course",
            "détecteur de fin de course",
            "un détecteur de fin de course"
          ],
          "explanation": "Le capteur de **fin de course**."
        },
        {
          "id": "d5b68ab5-7340-4873-855b-a18ef1786af9",
          "type": "question",
          "prompt": "Quel capteur dit à l'automate que le sas est plein ?",
          "answers": [
            "capteur de niveau",
            "un capteur de niveau",
            "le capteur de niveau",
            "capteur de niveau d'eau",
            "un capteur de niveau d'eau",
            "détecteur de niveau",
            "un détecteur de niveau",
            "flotteur",
            "un flotteur"
          ],
          "explanation": "Le capteur de **niveau** d'eau."
        },
        {
          "id": "7be49e78-e90c-497e-becb-be5723f035db",
          "type": "question",
          "prompt": "Le moteur électrique d'une porte transforme l'énergie électrique en énergie… ?",
          "answers": [
            "mécanique",
            "énergie mécanique",
            "en énergie mécanique",
            "mécanique de rotation",
            "énergie mécanique de rotation",
            "mouvement",
            "en mouvement",
            "énergie de mouvement",
            "en énergie de mouvement",
            "énergie cinétique",
            "en énergie cinétique"
          ],
          "explanation": "Le moteur transforme l'énergie électrique en énergie **mécanique** (rotation)."
        },
        {
          "id": "db359335-8606-48de-a7c7-5e2041364b0e",
          "type": "question",
          "prompt": "Le bouton d'arrêt d'urgence fait partie de l'interface humain-… ?",
          "answers": [
            "machine",
            "humain-machine"
          ],
          "explanation": "L'**interface humain-machine** (IHM) :\n- boutons\n- feux\n- écran"
        },
        {
          "id": "97b8d1b8-04c1-483e-888b-15177a1a4712",
          "type": "question",
          "prompt": "Comment appelle-t-on une suite d'instructions, dans un ordre précis, pour résoudre un problème ?",
          "answers": [
            "algorithme",
            "un algorithme",
            "l'algorithme"
          ],
          "explanation": "C'est un **algorithme**."
        },
        {
          "id": "e28639ef-14ff-4198-a288-92d7b1f26bff",
          "type": "question",
          "prompt": "Comment appelle-t-on ce qui déclenche le programme, comme un bateau détecté ?",
          "answers": [
            "événement",
            "un événement",
            "évènement",
            "un évènement",
            "l'événement",
            "l'évènement"
          ],
          "explanation": "Un **événement** déclenche le programme."
        },
        {
          "id": "177ef8ba-508a-427a-8b8f-4b823c98a548",
          "type": "question",
          "prompt": "Quel mot manque ? « Si le sas est plein, … ouvrir les portes amont. »",
          "answers": [
            "alors"
          ],
          "explanation": "**Si** condition, **alors** action."
        },
        {
          "id": "6277f805-8054-4072-ac27-bd37f6aee621",
          "type": "question",
          "prompt": "Comment appelle-t-on une structure qui répète des instructions ?",
          "answers": [
            "boucle",
            "une boucle",
            "la boucle",
            "répéter"
          ],
          "explanation": "Une **boucle** répète des instructions."
        },
        {
          "id": "7db8d553-6cb7-435f-bc34-6ffa4797121d",
          "type": "question",
          "prompt": "Comment appelle-t-on ce qui garde une valeur qui change, comme le niveau de l'eau ?",
          "answers": [
            "variable",
            "une variable",
            "la variable"
          ],
          "explanation": "Une **variable** garde une valeur qui change."
        },
        {
          "id": "3c28815a-37af-42cb-a6c2-d8aa9f52f5e0",
          "type": "question",
          "prompt": "Le capteur de niveau est-il une entrée ou une sortie du programme ?",
          "answers": [
            "entrée",
            "une entrée"
          ],
          "explanation": "Les capteurs donnent des informations au programme : ce sont des **entrées**."
        },
        {
          "id": "b91157dc-af22-4b9d-877d-9c962d9f4f77",
          "type": "question",
          "prompt": "Dans un algorigramme, quelle forme contient un test dont la réponse est oui ou non ?",
          "answers": [
            "losange",
            "le losange",
            "un losange"
          ],
          "explanation": "Le **losange** contient un test : oui ou non."
        },
        {
          "id": "f92afdbb-d687-47a9-afe4-f6cf8f4bc634",
          "type": "question",
          "prompt": "Dans un algorigramme, quelle forme indique le début ou la fin ?",
          "answers": [
            "ovale",
            "l'ovale",
            "un ovale"
          ],
          "explanation": "L'**ovale** : Début ou Fin."
        },
        {
          "id": "fdea5a26-6fd3-499e-940c-6a762284ba12",
          "type": "question",
          "prompt": "Dans le rectangle d'un algorigramme, l'action s'écrit avec un verbe à l'… ?",
          "answers": [
            "infinitif",
            "l'infinitif",
            "à l'infinitif"
          ],
          "explanation": "Un verbe à l'**infinitif** : « Ouvrir la vanne »."
        },
        {
          "id": "43284884-81e4-46b6-86e7-aab1d1d776e9",
          "type": "question",
          "prompt": "Le losange « Sas plein ? » a deux sorties. L'une est « oui ». Quelle est l'autre ?",
          "answers": [
            "non"
          ],
          "explanation": "Un test a deux sorties : **oui** et **non**."
        }
      ]
    }
  ]
});
