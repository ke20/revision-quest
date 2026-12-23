/* Pack « La masse volumique » — physique-chimie 4e (path: 4e/physique-chimie/masse-volumique).
   Format : voir packs/README.md
   Source : cahier de 4e, chapitre 1 « la masse volumique » (rappels de chimie, bilan, diagnostic, entraînement,
   sujet type contrôle sur le transport du bois). Données reformulées ; masses volumiques vérifiées (Wikipédia).
   Le boss : questions à réponse courte sur tout le chapitre (dont le transport du bois). Fichier produit par un
   générateur (options de QCM mélangées), boss réécrit à la main. */
window.registerPack({
  "path": "4e/physique-chimie/masse-volumique",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "La masse volumique",
    "description": "Changements d'état, conversions, lecture d'éprouvette, ρ = m ÷ V, trouver m ou V, identifier un matériau, flotter ou couler.",
    "icon": "⚖️",
    "color": "#0D9488"
  },
  "documents": [
    {
      "id": "transport",
      "title": "Le transport du bois",
      "text": "En Europe de l'Ouest, du Moyen Âge au XIXe siècle, on transportait le bois par **flottage** : de grandes quantités de troncs descendaient les fleuves.\nAujourd'hui, le bois voyage surtout en **camion**, grâce à l'essence brûlée dans le moteur.\nDonnées : ρ(eau) = 1 g/cm³ ; ρ(sapin) = 0,45 g/cm³ ; ρ(acajou) = 0,7 g/cm³ ; ρ(ébène) = 1,2 g/cm³."
    }
  ],
  "worlds": [
    {
      "id": 1,
      "title": "Les changements d'état",
      "subtitle": "Fusion, solidification… et la masse ?",
      "icon": "🧊",
      "color": "#0891B2",
      "calculator": true,
      "lesson": {
        "title": "Solide, liquide, gaz",
        "points": [
          "La matière existe sous trois **états** :\n- solide\n- liquide\n- gaz",
          "Les changements d'état :\n- solide → liquide : **fusion**\n- liquide → solide : **solidification**\n- liquide → gaz : **vaporisation**\n- gaz → liquide : **liquéfaction**",
          "Pendant un changement d'état, la **masse se conserve** mais le **volume change** : l'eau qui gèle prend plus de place."
        ],
        "examples": [
          "Un glaçon qui fond : fusion.",
          "La buée sur une vitre froide : liquéfaction de la vapeur d'eau."
        ]
      },
      "exercises": [
        {
          "id": "f151cfe1-5fae-4f13-a311-3823ac9c99cd",
          "type": "mcq",
          "prompt": "Un glaçon fond dans un verre. Comment s'appelle ce changement d'état ?",
          "options": [
            "La liquéfaction",
            "La fusion",
            "La vaporisation",
            "La solidification"
          ],
          "answer": 1,
          "explanation": "Solide → liquide, c'est la **fusion**. La liquéfaction, c'est gaz → liquide."
        },
        {
          "id": "636c45af-ac05-401e-bc99-54e56b4bb500",
          "type": "match",
          "prompt": "Relie chaque changement d'état à ce qui se passe.",
          "pairs": [
            {
              "left": "fusion",
              "right": "solide → liquide"
            },
            {
              "left": "solidification",
              "right": "liquide → solide"
            },
            {
              "left": "vaporisation",
              "right": "liquide → gaz"
            },
            {
              "left": "liquéfaction",
              "right": "gaz → liquide"
            }
          ],
          "explanation": "Sont inverses :\n- **fusion** et **solidification**\n- **vaporisation** et **liquéfaction**"
        },
        {
          "id": "6ee06a56-ae4b-4784-99a6-0afb001e97b8",
          "type": "sort",
          "prompt": "Vrai ou faux ? Range chaque phrase.",
          "categories": [
            {
              "id": "vrai",
              "label": "✅ Vrai"
            },
            {
              "id": "faux",
              "label": "❌ Faux"
            }
          ],
          "items": [
            {
              "text": "La masse se conserve lors d'un changement d'état",
              "cat": "vrai"
            },
            {
              "text": "Le volume peut changer lors d'un changement d'état",
              "cat": "vrai"
            },
            {
              "text": "La glace prend plus de place que l'eau liquide de départ",
              "cat": "vrai"
            },
            {
              "text": "Quand un solide fond, c'est une liquéfaction",
              "cat": "faux"
            },
            {
              "text": "La glace a une masse plus grande que l'eau liquide de départ",
              "cat": "faux"
            },
            {
              "text": "La masse varie au cours d'un changement d'état",
              "cat": "faux"
            }
          ],
          "explanation": "La **masse ne change jamais** pendant un changement d'état ; seul le **volume** change."
        },
        {
          "id": "3d91409a-7d8f-4f9c-9505-f4335a90f256",
          "type": "mcq",
          "prompt": "On met 500 g d'eau liquide au congélateur. Quelle est la masse de la glace obtenue ?",
          "options": [
            "Moins de 500 g",
            "500 g",
            "Plus de 500 g",
            "On ne peut pas savoir"
          ],
          "answer": 1,
          "explanation": "La **masse se conserve** : 500 g d'eau donnent 500 g de glace, même si le volume augmente.",
          "hint": "Ce qui change quand l'eau gèle, c'est la place qu'elle prend."
        },
        {
          "id": "059bf03e-4a73-4353-a0e2-9eb14421ee98",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Quand l'eau liquide devient de la glace, c'est une ___.",
          "answers": [
            "solidification"
          ],
          "explanation": "Liquide → solide : **solidification**."
        },
        {
          "id": "4bd48078-cfc0-4cb3-bef5-a6f7d292a682",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Quand",
            "l'eau",
            "gèle",
            ",",
            "son",
            "volume",
            "diminue",
            "."
          ],
          "wrongIndex": 6,
          "correction": "augmente",
          "explanation": "L'eau qui gèle prend **plus de place** : son volume **augmente** (c'est pour ça qu'une bouteille pleine éclate au congélateur)."
        },
        {
          "id": "c61f6136-31f4-4767-b5c4-72f9b2dfec90",
          "type": "mcq",
          "prompt": "De la buée apparaît sur le miroir de la salle de bain. Quel changement d'état a lieu ?",
          "options": [
            "Une vaporisation",
            "Une solidification",
            "Une fusion",
            "Une liquéfaction"
          ],
          "answer": 3,
          "explanation": "La vapeur d'eau (gaz) devient de petites gouttes (liquide) : c'est une **liquéfaction**."
        },
        {
          "id": "ceeb053e-865d-42eb-a5cb-5f1faed4a6a5",
          "type": "order",
          "prompt": "Remets dans l'ordre ce qui se passe quand on chauffe longtemps un glaçon.",
          "words": [
            "solide",
            "fusion",
            "liquide",
            "vaporisation",
            "gaz"
          ],
          "translation": "Le glaçon (solide) fond (fusion), l'eau liquide se vaporise et devient un gaz.",
          "explanation": "Solide → **fusion** → liquide → **vaporisation** → gaz."
        }
      ]
    },
    {
      "id": 2,
      "title": "Les conversions",
      "subtitle": "L, mL, cm³, kg, g…",
      "icon": "📏",
      "color": "#2563EB",
      "calculator": true,
      "lesson": {
        "title": "Changer d'unité",
        "points": [
          "Volumes :\n- 1 L = 10 dL = 100 cL = **1 000 mL**\nMasses :\n- 1 kg = **1 000 g**\n- 1 t = 1 000 kg",
          "Volumes en cubes : **3 colonnes** par unité :\n- 1 m³ = 1 000 dm³\n- 1 dm³ = 1 000 cm³",
          "Dans le tableau, le L est sous la dernière colonne des dm³ :\n- **1 L = 1 dm³**\n- **1 mL = 1 cm³**",
          "💡 **Astuce** : apprends ces tableaux **par cœur** et redessine-les au brouillon à chaque conversion. Méthode :\n- place le chiffre des unités dans la colonne de départ\n- complète avec des 0\n- puis lis le résultat dans la colonne d'arrivée"
        ],
        "examples": [
          "2,5 L = 2 500 mL",
          "0,3 dm³ = 300 cm³",
          "1 m³ = 1 000 L"
        ],
        "tables": [
          {
            "rows": [
              [
                {
                  "text": "m³",
                  "span": 3
                },
                {
                  "text": "dm³",
                  "span": 3,
                  "hl": true
                },
                {
                  "text": "cm³",
                  "span": 3,
                  "hl": true
                }
              ],
              [
                "",
                "",
                "kL",
                "hL",
                "daL",
                {
                  "text": "L",
                  "hl": true
                },
                "dL",
                "cL",
                {
                  "text": "mL",
                  "hl": true
                }
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "head": 2,
            "groups": 3,
            "caption": "Volumes : 1 dm³ = 1 L et 1 cm³ = 1 mL",
            "alt": "Tableau de conversion des volumes. En haut, m³, dm³ et cm³ couvrent chacun 3 colonnes. Dessous : vide, vide, kL, puis hL, daL, L, puis dL, cL, mL. Le L est dans la dernière colonne des dm³ et le mL dans la dernière colonne des cm³."
          },
          {
            "rows": [
              [
                "kg",
                "hg",
                "dag",
                {
                  "text": "g",
                  "hl": true
                },
                "dg",
                "cg",
                "mg"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "caption": "Masses : 1 kg = 1 000 g",
            "alt": "Tableau de conversion des masses : kg, hg, dag, g, dg, cg, mg."
          }
        ]
      },
      "exercises": [
        {
          "id": "0a8d00fd-2ff9-4ca1-bf11-372e10514914",
          "type": "mcq",
          "prompt": "À quoi est égal 1 L ?",
          "options": [
            "1 dm³",
            "1 cm³",
            "1 m³",
            "10 cm³"
          ],
          "answer": 0,
          "explanation": "**1 L = 1 dm³** (et 1 mL = 1 cm³)."
        },
        {
          "id": "20847f3e-c687-43f3-b3d3-b7d575f87b6f",
          "type": "match",
          "prompt": "Relie les quantités égales.",
          "pairs": [
            {
              "left": "1 mL",
              "right": "1 cm³"
            },
            {
              "left": "1 L",
              "right": "1 dm³"
            },
            {
              "left": "1 m³",
              "right": "1 000 L"
            },
            {
              "left": "1 kg",
              "right": "1 000 g"
            },
            {
              "left": "1 cL",
              "right": "10 mL"
            }
          ],
          "explanation": "Retiens le pont :\n- **1 L = 1 dm³**\n- **1 mL = 1 cm³**"
        },
        {
          "id": "265d6b1f-fa9b-4a21-8957-e5f8d1192a7a",
          "type": "fill",
          "prompt": "Convertis.",
          "sentence": "3 kg = ___ g",
          "answers": [
            "3 000",
            "3 000 g",
            "3 000g",
            "3000",
            "3000 g",
            "3000g"
          ],
          "explanation": "1 kg = 1 000 g, donc 3 kg = **3 000 g**.",
          "table": {
            "rows": [
              [
                "kg",
                "hg",
                "dag",
                {
                  "text": "g",
                  "hl": true
                },
                "dg",
                "cg",
                "mg"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "caption": "Masses : 1 kg = 1 000 g",
            "alt": "Tableau de conversion des masses : kg, hg, dag, g, dg, cg, mg."
          },
          "hint": "Place le nombre dans le tableau : le chiffre des unités dans la colonne de l'unité de départ."
        },
        {
          "id": "c9711354-7b48-4877-ae22-17391ded6299",
          "type": "fill",
          "prompt": "Convertis.",
          "sentence": "45 g = ___ kg",
          "answers": [
            "0,045",
            "0,045 kg",
            "0,045kg",
            "0.045",
            "0.045 kg",
            "0.045kg"
          ],
          "explanation": "On divise par 1 000 : 45 g = **0,045 kg**.",
          "hint": "Pour passer des g aux kg, on divise par 1 000.",
          "table": {
            "rows": [
              [
                "kg",
                "hg",
                "dag",
                {
                  "text": "g",
                  "hl": true
                },
                "dg",
                "cg",
                "mg"
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "caption": "Masses : 1 kg = 1 000 g",
            "alt": "Tableau de conversion des masses : kg, hg, dag, g, dg, cg, mg."
          }
        },
        {
          "id": "267a6860-47bd-47b2-8440-a02614893382",
          "type": "fill",
          "prompt": "Convertis.",
          "sentence": "1,8 L = ___ mL",
          "answers": [
            "1 800",
            "1 800 mL",
            "1 800mL",
            "1800",
            "1800 mL",
            "1800mL"
          ],
          "explanation": "1 L = 1 000 mL, donc 1,8 L = **1 800 mL**.",
          "table": {
            "rows": [
              [
                {
                  "text": "m³",
                  "span": 3
                },
                {
                  "text": "dm³",
                  "span": 3,
                  "hl": true
                },
                {
                  "text": "cm³",
                  "span": 3,
                  "hl": true
                }
              ],
              [
                "",
                "",
                "kL",
                "hL",
                "daL",
                {
                  "text": "L",
                  "hl": true
                },
                "dL",
                "cL",
                {
                  "text": "mL",
                  "hl": true
                }
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "head": 2,
            "groups": 3,
            "caption": "Volumes : 1 dm³ = 1 L et 1 cm³ = 1 mL",
            "alt": "Tableau de conversion des volumes. En haut, m³, dm³ et cm³ couvrent chacun 3 colonnes. Dessous : vide, vide, kL, puis hL, daL, L, puis dL, cL, mL. Le L est dans la dernière colonne des dm³ et le mL dans la dernière colonne des cm³."
          },
          "hint": "Place le nombre dans le tableau : le chiffre des unités dans la colonne de l'unité de départ."
        },
        {
          "id": "61008681-aacc-4937-bc78-c8c806ebaec7",
          "type": "fill",
          "prompt": "Convertis.",
          "sentence": "0,4 cL = ___ cm³",
          "answers": [
            "4",
            "4 cm3",
            "4 cm³",
            "4cm3",
            "4cm³"
          ],
          "explanation": "0,4 cL = 4 mL et 1 mL = 1 cm³, donc **4 cm³**.",
          "hint": "Passe d'abord par les mL.",
          "table": {
            "rows": [
              [
                {
                  "text": "m³",
                  "span": 3
                },
                {
                  "text": "dm³",
                  "span": 3,
                  "hl": true
                },
                {
                  "text": "cm³",
                  "span": 3,
                  "hl": true
                }
              ],
              [
                "",
                "",
                "kL",
                "hL",
                "daL",
                {
                  "text": "L",
                  "hl": true
                },
                "dL",
                "cL",
                {
                  "text": "mL",
                  "hl": true
                }
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "head": 2,
            "groups": 3,
            "caption": "Volumes : 1 dm³ = 1 L et 1 cm³ = 1 mL",
            "alt": "Tableau de conversion des volumes. En haut, m³, dm³ et cm³ couvrent chacun 3 colonnes. Dessous : vide, vide, kL, puis hL, daL, L, puis dL, cL, mL. Le L est dans la dernière colonne des dm³ et le mL dans la dernière colonne des cm³."
          }
        },
        {
          "id": "bb2524d1-dcac-4e1f-911a-28c213b27841",
          "type": "fill",
          "prompt": "Convertis.",
          "sentence": "63 dm³ = ___ cm³",
          "answers": [
            "63 000",
            "63 000 cm3",
            "63 000 cm³",
            "63 000cm3",
            "63 000cm³",
            "63000",
            "63000 cm3",
            "63000 cm³",
            "63000cm3",
            "63000cm³"
          ],
          "explanation": "1 dm³ = 1 000 cm³, donc 63 dm³ = **63 000 cm³**.",
          "table": {
            "rows": [
              [
                {
                  "text": "m³",
                  "span": 3
                },
                {
                  "text": "dm³",
                  "span": 3,
                  "hl": true
                },
                {
                  "text": "cm³",
                  "span": 3,
                  "hl": true
                }
              ],
              [
                "",
                "",
                "kL",
                "hL",
                "daL",
                {
                  "text": "L",
                  "hl": true
                },
                "dL",
                "cL",
                {
                  "text": "mL",
                  "hl": true
                }
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "head": 2,
            "groups": 3,
            "caption": "Volumes : 1 dm³ = 1 L et 1 cm³ = 1 mL",
            "alt": "Tableau de conversion des volumes. En haut, m³, dm³ et cm³ couvrent chacun 3 colonnes. Dessous : vide, vide, kL, puis hL, daL, L, puis dL, cL, mL. Le L est dans la dernière colonne des dm³ et le mL dans la dernière colonne des cm³."
          },
          "hint": "Place le nombre dans le tableau : le chiffre des unités dans la colonne de l'unité de départ."
        },
        {
          "id": "335df965-5728-416f-8cec-0652393f8ef4",
          "type": "fill",
          "prompt": "Convertis.",
          "sentence": "25 dL = ___ L",
          "answers": [
            "2,5",
            "2,5 L",
            "2,5L",
            "2.5",
            "2.5 L",
            "2.5L"
          ],
          "explanation": "1 L = 10 dL, donc 25 dL = **2,5 L**.",
          "table": {
            "rows": [
              [
                {
                  "text": "m³",
                  "span": 3
                },
                {
                  "text": "dm³",
                  "span": 3,
                  "hl": true
                },
                {
                  "text": "cm³",
                  "span": 3,
                  "hl": true
                }
              ],
              [
                "",
                "",
                "kL",
                "hL",
                "daL",
                {
                  "text": "L",
                  "hl": true
                },
                "dL",
                "cL",
                {
                  "text": "mL",
                  "hl": true
                }
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "head": 2,
            "groups": 3,
            "caption": "Volumes : 1 dm³ = 1 L et 1 cm³ = 1 mL",
            "alt": "Tableau de conversion des volumes. En haut, m³, dm³ et cm³ couvrent chacun 3 colonnes. Dessous : vide, vide, kL, puis hL, daL, L, puis dL, cL, mL. Le L est dans la dernière colonne des dm³ et le mL dans la dernière colonne des cm³."
          },
          "hint": "Place le nombre dans le tableau : le chiffre des unités dans la colonne de l'unité de départ."
        },
        {
          "id": "99007779-7646-455f-8fa8-e9889929e791",
          "type": "spot",
          "prompt": "Touche l'erreur.",
          "tokens": [
            "100",
            "dm³",
            "=",
            "1 000",
            "cm³"
          ],
          "wrongIndex": 3,
          "correction": "100 000",
          "explanation": "1 dm³ = 1 000 cm³, donc 100 dm³ = **100 000 cm³** : on multiplie par 1 000, pas par 10.",
          "table": {
            "rows": [
              [
                {
                  "text": "m³",
                  "span": 3
                },
                {
                  "text": "dm³",
                  "span": 3,
                  "hl": true
                },
                {
                  "text": "cm³",
                  "span": 3,
                  "hl": true
                }
              ],
              [
                "",
                "",
                "kL",
                "hL",
                "daL",
                {
                  "text": "L",
                  "hl": true
                },
                "dL",
                "cL",
                {
                  "text": "mL",
                  "hl": true
                }
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "head": 2,
            "groups": 3,
            "caption": "Volumes : 1 dm³ = 1 L et 1 cm³ = 1 mL",
            "alt": "Tableau de conversion des volumes. En haut, m³, dm³ et cm³ couvrent chacun 3 colonnes. Dessous : vide, vide, kL, puis hL, daL, L, puis dL, cL, mL. Le L est dans la dernière colonne des dm³ et le mL dans la dernière colonne des cm³."
          },
          "hint": "Place le nombre dans le tableau : le chiffre des unités dans la colonne de l'unité de départ."
        },
        {
          "id": "519bc277-c2b3-4c84-962c-e86e0706daf9",
          "type": "mcq",
          "prompt": "À quoi est égal 350 cm³ ?",
          "options": [
            "35 L",
            "3,5 L",
            "0,035 L",
            "0,35 L"
          ],
          "answer": 3,
          "explanation": "350 cm³ = 350 mL = **0,35 L** (on divise par 1 000).",
          "table": {
            "rows": [
              [
                {
                  "text": "m³",
                  "span": 3
                },
                {
                  "text": "dm³",
                  "span": 3,
                  "hl": true
                },
                {
                  "text": "cm³",
                  "span": 3,
                  "hl": true
                }
              ],
              [
                "",
                "",
                "kL",
                "hL",
                "daL",
                {
                  "text": "L",
                  "hl": true
                },
                "dL",
                "cL",
                {
                  "text": "mL",
                  "hl": true
                }
              ],
              [
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                "",
                ""
              ]
            ],
            "head": 2,
            "groups": 3,
            "caption": "Volumes : 1 dm³ = 1 L et 1 cm³ = 1 mL",
            "alt": "Tableau de conversion des volumes. En haut, m³, dm³ et cm³ couvrent chacun 3 colonnes. Dessous : vide, vide, kL, puis hL, daL, L, puis dL, cL, mL. Le L est dans la dernière colonne des dm³ et le mL dans la dernière colonne des cm³."
          },
          "hint": "Place le nombre dans le tableau : le chiffre des unités dans la colonne de l'unité de départ."
        }
      ]
    },
    {
      "id": 3,
      "title": "Mesurer un volume",
      "subtitle": "L'éprouvette graduée",
      "icon": "🧪",
      "color": "#7C3AED",
      "calculator": true,
      "lesson": {
        "title": "Lire une éprouvette",
        "points": [
          "On lit le volume d'un liquide dans une **éprouvette graduée**, l'œil à la hauteur du bas du **ménisque** (la surface courbée du liquide).",
          "Valeur d'une petite graduation : écart entre deux nombres ÷ nombre d'intervalles entre eux.",
          "Volume d'un solide : on le plonge dans l'eau. **V(objet) = V(final) − V(initial)**."
        ],
        "examples": [
          "Entre 0 et 10 mL il y a 2 intervalles : une graduation vaut 5 mL.",
          "Eau à 40 mL, puis 46 mL avec un caillou : le caillou fait 6 mL."
        ],
        "figures": [
          {
            "w": 7,
            "h": 10,
            "points": {
              "W1": [
                2.5,
                0.4,
                "hidden"
              ],
              "W2": [
                2.5,
                9,
                "hidden"
              ],
              "W3": [
                4.5,
                0.4,
                "hidden"
              ],
              "W4": [
                4.5,
                9,
                "hidden"
              ],
              "B1": [
                1.5,
                9,
                "hidden"
              ],
              "B2": [
                5.5,
                9,
                "hidden"
              ],
              "L1": [
                2.5,
                5,
                "hidden"
              ],
              "L2": [
                4.5,
                5,
                "hidden"
              ],
              "T1": [
                4.5,
                8.2,
                "hidden"
              ],
              "U1": [
                4,
                8.2,
                "hidden"
              ],
              "T2": [
                4.5,
                7.4,
                "hidden"
              ],
              "U2": [
                3.6,
                7.4,
                "hidden"
              ],
              "V2": [
                4.5,
                7.75,
                "hidden"
              ],
              "T3": [
                4.5,
                6.6,
                "hidden"
              ],
              "U3": [
                4,
                6.6,
                "hidden"
              ],
              "T4": [
                4.5,
                5.8,
                "hidden"
              ],
              "U4": [
                3.6,
                5.8,
                "hidden"
              ],
              "V4": [
                4.5,
                6.15,
                "hidden"
              ],
              "T5": [
                4.5,
                5,
                "hidden"
              ],
              "U5": [
                4,
                5,
                "hidden"
              ],
              "T6": [
                4.5,
                4.2,
                "hidden"
              ],
              "U6": [
                3.6,
                4.2,
                "hidden"
              ],
              "V6": [
                4.5,
                4.55,
                "hidden"
              ],
              "T7": [
                4.5,
                3.4,
                "hidden"
              ],
              "U7": [
                4,
                3.4,
                "hidden"
              ],
              "T8": [
                4.5,
                2.6,
                "hidden"
              ],
              "U8": [
                3.6,
                2.6,
                "hidden"
              ],
              "V8": [
                4.5,
                2.95,
                "hidden"
              ],
              "T9": [
                4.5,
                1.8,
                "hidden"
              ],
              "U9": [
                4,
                1.8,
                "hidden"
              ],
              "T10": [
                4.5,
                1,
                "hidden"
              ],
              "U10": [
                3.6,
                1,
                "hidden"
              ],
              "V10": [
                4.5,
                1.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "W1",
                  "W2"
                ]
              },
              {
                "segment": [
                  "W3",
                  "W4"
                ]
              },
              {
                "segment": [
                  "B1",
                  "B2"
                ]
              },
              {
                "segment": [
                  "T1",
                  "U1"
                ]
              },
              {
                "segment": [
                  "T2",
                  "U2"
                ]
              },
              {
                "segment": [
                  "T2",
                  "V2"
                ],
                "label": "10"
              },
              {
                "segment": [
                  "T3",
                  "U3"
                ]
              },
              {
                "segment": [
                  "T4",
                  "U4"
                ]
              },
              {
                "segment": [
                  "T4",
                  "V4"
                ],
                "label": "20"
              },
              {
                "segment": [
                  "T5",
                  "U5"
                ]
              },
              {
                "segment": [
                  "T6",
                  "U6"
                ]
              },
              {
                "segment": [
                  "T6",
                  "V6"
                ],
                "label": "30"
              },
              {
                "segment": [
                  "T7",
                  "U7"
                ]
              },
              {
                "segment": [
                  "T8",
                  "U8"
                ]
              },
              {
                "segment": [
                  "T8",
                  "V8"
                ],
                "label": "40"
              },
              {
                "segment": [
                  "T9",
                  "U9"
                ]
              },
              {
                "segment": [
                  "T10",
                  "U10"
                ]
              },
              {
                "segment": [
                  "T10",
                  "V10"
                ],
                "label": "50"
              },
              {
                "segment": [
                  "L1",
                  "L2"
                ],
                "hl": true
              }
            ],
            "alt": "Éprouvette graduée de 0 à 50 mL, une graduation tous les 5 mL ; le liquide (trait épais) arrive à une graduation.",
            "caption": "Le liquide arrive à 25 mL"
          }
        ]
      },
      "exercises": [
        {
          "id": "aba8ddbc-1b1b-419e-8928-f8203c9b66ca",
          "type": "fill",
          "prompt": "Lis le volume de liquide dans l'éprouvette.",
          "sentence": "V = ___ mL",
          "answers": [
            "35",
            "35 mL",
            "35mL"
          ],
          "explanation": "Une graduation vaut 5 mL ; le liquide est à mi-chemin entre 30 et 40 : **35 mL**.",
          "figure": {
            "w": 7,
            "h": 10,
            "points": {
              "W1": [
                2.5,
                0.4,
                "hidden"
              ],
              "W2": [
                2.5,
                9,
                "hidden"
              ],
              "W3": [
                4.5,
                0.4,
                "hidden"
              ],
              "W4": [
                4.5,
                9,
                "hidden"
              ],
              "B1": [
                1.5,
                9,
                "hidden"
              ],
              "B2": [
                5.5,
                9,
                "hidden"
              ],
              "L1": [
                2.5,
                3.4,
                "hidden"
              ],
              "L2": [
                4.5,
                3.4,
                "hidden"
              ],
              "T1": [
                4.5,
                8.2,
                "hidden"
              ],
              "U1": [
                4,
                8.2,
                "hidden"
              ],
              "T2": [
                4.5,
                7.4,
                "hidden"
              ],
              "U2": [
                3.6,
                7.4,
                "hidden"
              ],
              "V2": [
                4.5,
                7.75,
                "hidden"
              ],
              "T3": [
                4.5,
                6.6,
                "hidden"
              ],
              "U3": [
                4,
                6.6,
                "hidden"
              ],
              "T4": [
                4.5,
                5.8,
                "hidden"
              ],
              "U4": [
                3.6,
                5.8,
                "hidden"
              ],
              "V4": [
                4.5,
                6.15,
                "hidden"
              ],
              "T5": [
                4.5,
                5,
                "hidden"
              ],
              "U5": [
                4,
                5,
                "hidden"
              ],
              "T6": [
                4.5,
                4.2,
                "hidden"
              ],
              "U6": [
                3.6,
                4.2,
                "hidden"
              ],
              "V6": [
                4.5,
                4.55,
                "hidden"
              ],
              "T7": [
                4.5,
                3.4,
                "hidden"
              ],
              "U7": [
                4,
                3.4,
                "hidden"
              ],
              "T8": [
                4.5,
                2.6,
                "hidden"
              ],
              "U8": [
                3.6,
                2.6,
                "hidden"
              ],
              "V8": [
                4.5,
                2.95,
                "hidden"
              ],
              "T9": [
                4.5,
                1.8,
                "hidden"
              ],
              "U9": [
                4,
                1.8,
                "hidden"
              ],
              "T10": [
                4.5,
                1,
                "hidden"
              ],
              "U10": [
                3.6,
                1,
                "hidden"
              ],
              "V10": [
                4.5,
                1.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "W1",
                  "W2"
                ]
              },
              {
                "segment": [
                  "W3",
                  "W4"
                ]
              },
              {
                "segment": [
                  "B1",
                  "B2"
                ]
              },
              {
                "segment": [
                  "T1",
                  "U1"
                ]
              },
              {
                "segment": [
                  "T2",
                  "U2"
                ]
              },
              {
                "segment": [
                  "T2",
                  "V2"
                ],
                "label": "10"
              },
              {
                "segment": [
                  "T3",
                  "U3"
                ]
              },
              {
                "segment": [
                  "T4",
                  "U4"
                ]
              },
              {
                "segment": [
                  "T4",
                  "V4"
                ],
                "label": "20"
              },
              {
                "segment": [
                  "T5",
                  "U5"
                ]
              },
              {
                "segment": [
                  "T6",
                  "U6"
                ]
              },
              {
                "segment": [
                  "T6",
                  "V6"
                ],
                "label": "30"
              },
              {
                "segment": [
                  "T7",
                  "U7"
                ]
              },
              {
                "segment": [
                  "T8",
                  "U8"
                ]
              },
              {
                "segment": [
                  "T8",
                  "V8"
                ],
                "label": "40"
              },
              {
                "segment": [
                  "T9",
                  "U9"
                ]
              },
              {
                "segment": [
                  "T10",
                  "U10"
                ]
              },
              {
                "segment": [
                  "T10",
                  "V10"
                ],
                "label": "50"
              },
              {
                "segment": [
                  "L1",
                  "L2"
                ],
                "hl": true
              }
            ],
            "alt": "Éprouvette graduée de 0 à 50 mL, une graduation tous les 5 mL ; le liquide (trait épais) arrive à une graduation.",
            "caption": "Graduations en mL"
          }
        },
        {
          "id": "0f533bd2-bf40-4b89-8354-d649b79768d1",
          "type": "mcq",
          "prompt": "Quel volume de liquide contient cette éprouvette ?",
          "options": [
            "12 mL",
            "16 mL",
            "14 mL",
            "7 mL"
          ],
          "answer": 2,
          "explanation": "Entre 0 et 10 il y a 5 intervalles : une graduation vaut **2 mL**. Le liquide est 2 graduations au-dessus de 10 : **14 mL**.",
          "hint": "Compte combien de petits traits il y a entre 0 et 10.",
          "figure": {
            "w": 7,
            "h": 10,
            "points": {
              "W1": [
                2.5,
                0.4,
                "hidden"
              ],
              "W2": [
                2.5,
                9,
                "hidden"
              ],
              "W3": [
                4.5,
                0.4,
                "hidden"
              ],
              "W4": [
                4.5,
                9,
                "hidden"
              ],
              "B1": [
                1.5,
                9,
                "hidden"
              ],
              "B2": [
                5.5,
                9,
                "hidden"
              ],
              "L1": [
                2.5,
                3.4,
                "hidden"
              ],
              "L2": [
                4.5,
                3.4,
                "hidden"
              ],
              "T1": [
                4.5,
                8.2,
                "hidden"
              ],
              "U1": [
                4,
                8.2,
                "hidden"
              ],
              "T2": [
                4.5,
                7.4,
                "hidden"
              ],
              "U2": [
                4,
                7.4,
                "hidden"
              ],
              "T3": [
                4.5,
                6.6,
                "hidden"
              ],
              "U3": [
                4,
                6.6,
                "hidden"
              ],
              "T4": [
                4.5,
                5.8,
                "hidden"
              ],
              "U4": [
                4,
                5.8,
                "hidden"
              ],
              "T5": [
                4.5,
                5,
                "hidden"
              ],
              "U5": [
                3.6,
                5,
                "hidden"
              ],
              "V5": [
                4.5,
                5.35,
                "hidden"
              ],
              "T6": [
                4.5,
                4.2,
                "hidden"
              ],
              "U6": [
                4,
                4.2,
                "hidden"
              ],
              "T7": [
                4.5,
                3.4,
                "hidden"
              ],
              "U7": [
                4,
                3.4,
                "hidden"
              ],
              "T8": [
                4.5,
                2.6,
                "hidden"
              ],
              "U8": [
                4,
                2.6,
                "hidden"
              ],
              "T9": [
                4.5,
                1.8,
                "hidden"
              ],
              "U9": [
                4,
                1.8,
                "hidden"
              ],
              "T10": [
                4.5,
                1,
                "hidden"
              ],
              "U10": [
                3.6,
                1,
                "hidden"
              ],
              "V10": [
                4.5,
                1.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "W1",
                  "W2"
                ]
              },
              {
                "segment": [
                  "W3",
                  "W4"
                ]
              },
              {
                "segment": [
                  "B1",
                  "B2"
                ]
              },
              {
                "segment": [
                  "T1",
                  "U1"
                ]
              },
              {
                "segment": [
                  "T2",
                  "U2"
                ]
              },
              {
                "segment": [
                  "T3",
                  "U3"
                ]
              },
              {
                "segment": [
                  "T4",
                  "U4"
                ]
              },
              {
                "segment": [
                  "T5",
                  "U5"
                ]
              },
              {
                "segment": [
                  "T5",
                  "V5"
                ],
                "label": "10"
              },
              {
                "segment": [
                  "T6",
                  "U6"
                ]
              },
              {
                "segment": [
                  "T7",
                  "U7"
                ]
              },
              {
                "segment": [
                  "T8",
                  "U8"
                ]
              },
              {
                "segment": [
                  "T9",
                  "U9"
                ]
              },
              {
                "segment": [
                  "T10",
                  "U10"
                ]
              },
              {
                "segment": [
                  "T10",
                  "V10"
                ],
                "label": "20"
              },
              {
                "segment": [
                  "L1",
                  "L2"
                ],
                "hl": true
              }
            ],
            "alt": "Éprouvette graduée de 0 à 20 mL, une graduation tous les 2 mL ; le liquide (trait épais) arrive à une graduation.",
            "caption": "Graduations en mL"
          }
        },
        {
          "id": "7f8d1086-862f-4052-b3ca-57e1be020da1",
          "type": "mcq",
          "prompt": "Entre les graduations 0 cL et 10 cL, il y a 5 intervalles. Combien vaut une petite graduation ?",
          "options": [
            "1 cL",
            "0,5 cL",
            "2 cL",
            "5 cL"
          ],
          "answer": 2,
          "explanation": "10 cL ÷ 5 intervalles = **2 cL** par graduation."
        },
        {
          "id": "616956a2-2312-44e7-9320-2e41459dd49e",
          "type": "fill",
          "prompt": "Lis le volume de liquide dans l'éprouvette.",
          "sentence": "V = ___ mL",
          "answers": [
            "70",
            "70 mL",
            "70mL"
          ],
          "explanation": "Une graduation vaut 10 mL ; le liquide est juste entre 60 et 80 : **70 mL**.",
          "figure": {
            "w": 7,
            "h": 10,
            "points": {
              "W1": [
                2.5,
                0.4,
                "hidden"
              ],
              "W2": [
                2.5,
                9,
                "hidden"
              ],
              "W3": [
                4.5,
                0.4,
                "hidden"
              ],
              "W4": [
                4.5,
                9,
                "hidden"
              ],
              "B1": [
                1.5,
                9,
                "hidden"
              ],
              "B2": [
                5.5,
                9,
                "hidden"
              ],
              "L1": [
                2.5,
                3.4,
                "hidden"
              ],
              "L2": [
                4.5,
                3.4,
                "hidden"
              ],
              "T1": [
                4.5,
                8.2,
                "hidden"
              ],
              "U1": [
                4,
                8.2,
                "hidden"
              ],
              "T2": [
                4.5,
                7.4,
                "hidden"
              ],
              "U2": [
                3.6,
                7.4,
                "hidden"
              ],
              "V2": [
                4.5,
                7.75,
                "hidden"
              ],
              "T3": [
                4.5,
                6.6,
                "hidden"
              ],
              "U3": [
                4,
                6.6,
                "hidden"
              ],
              "T4": [
                4.5,
                5.8,
                "hidden"
              ],
              "U4": [
                3.6,
                5.8,
                "hidden"
              ],
              "V4": [
                4.5,
                6.15,
                "hidden"
              ],
              "T5": [
                4.5,
                5,
                "hidden"
              ],
              "U5": [
                4,
                5,
                "hidden"
              ],
              "T6": [
                4.5,
                4.2,
                "hidden"
              ],
              "U6": [
                3.6,
                4.2,
                "hidden"
              ],
              "V6": [
                4.5,
                4.55,
                "hidden"
              ],
              "T7": [
                4.5,
                3.4,
                "hidden"
              ],
              "U7": [
                4,
                3.4,
                "hidden"
              ],
              "T8": [
                4.5,
                2.6,
                "hidden"
              ],
              "U8": [
                3.6,
                2.6,
                "hidden"
              ],
              "V8": [
                4.5,
                2.95,
                "hidden"
              ],
              "T9": [
                4.5,
                1.8,
                "hidden"
              ],
              "U9": [
                4,
                1.8,
                "hidden"
              ],
              "T10": [
                4.5,
                1,
                "hidden"
              ],
              "U10": [
                3.6,
                1,
                "hidden"
              ],
              "V10": [
                4.5,
                1.35,
                "hidden"
              ]
            },
            "draw": [
              {
                "segment": [
                  "W1",
                  "W2"
                ]
              },
              {
                "segment": [
                  "W3",
                  "W4"
                ]
              },
              {
                "segment": [
                  "B1",
                  "B2"
                ]
              },
              {
                "segment": [
                  "T1",
                  "U1"
                ]
              },
              {
                "segment": [
                  "T2",
                  "U2"
                ]
              },
              {
                "segment": [
                  "T2",
                  "V2"
                ],
                "label": "20"
              },
              {
                "segment": [
                  "T3",
                  "U3"
                ]
              },
              {
                "segment": [
                  "T4",
                  "U4"
                ]
              },
              {
                "segment": [
                  "T4",
                  "V4"
                ],
                "label": "40"
              },
              {
                "segment": [
                  "T5",
                  "U5"
                ]
              },
              {
                "segment": [
                  "T6",
                  "U6"
                ]
              },
              {
                "segment": [
                  "T6",
                  "V6"
                ],
                "label": "60"
              },
              {
                "segment": [
                  "T7",
                  "U7"
                ]
              },
              {
                "segment": [
                  "T8",
                  "U8"
                ]
              },
              {
                "segment": [
                  "T8",
                  "V8"
                ],
                "label": "80"
              },
              {
                "segment": [
                  "T9",
                  "U9"
                ]
              },
              {
                "segment": [
                  "T10",
                  "U10"
                ]
              },
              {
                "segment": [
                  "T10",
                  "V10"
                ],
                "label": "100"
              },
              {
                "segment": [
                  "L1",
                  "L2"
                ],
                "hl": true
              }
            ],
            "alt": "Éprouvette graduée de 0 à 100 mL, une graduation tous les 10 mL ; le liquide (trait épais) arrive à une graduation.",
            "caption": "Graduations en mL"
          }
        },
        {
          "id": "2eebfb11-96e1-4757-af0d-a61122f65c4f",
          "type": "mcq",
          "prompt": "Où doit-on placer l'œil pour lire le volume ?",
          "options": [
            "Sous le fond de l'éprouvette",
            "À la hauteur du bas du ménisque",
            "Au-dessus de l'éprouvette",
            "Au niveau du haut de l'éprouvette"
          ],
          "answer": 1,
          "explanation": "L'œil se place **à la hauteur du liquide** et on lit le **bas du ménisque**."
        },
        {
          "id": "366c5898-5d73-4336-ac95-37fe7827b11f",
          "type": "fill",
          "prompt": "Une éprouvette contient 40 mL d'eau. On y plonge une bille : le niveau monte à 47 mL. Quel est le volume de la bille ?",
          "sentence": "V(bille) = ___ mL",
          "answers": [
            "7",
            "7 cm3",
            "7 cm³",
            "7 mL",
            "7cm3",
            "7cm³",
            "7mL"
          ],
          "explanation": "V = 47 − 40 = **7 mL** (soit 7 cm³)."
        },
        {
          "id": "bac713b9-370c-41f6-aed5-dca0709939d6",
          "type": "mcq",
          "prompt": "Une éprouvette contient 60 mL d'eau. On y plonge 5 billes identiques : le niveau monte à 70 mL. Quel est le volume d'une bille ?",
          "options": [
            "2 mL",
            "14 mL",
            "12 mL",
            "10 mL"
          ],
          "answer": 0,
          "explanation": "Les 5 billes font 70 − 60 = 10 mL, donc une bille fait 10 ÷ 5 = **2 mL**.",
          "hint": "Calcule d'abord le volume des 5 billes ensemble."
        },
        {
          "id": "95388d51-1b1a-4322-b612-eed6ae8745d2",
          "type": "order",
          "prompt": "Remets dans l'ordre les étapes pour mesurer le volume d'un caillou.",
          "words": [
            "Verser de l'eau",
            "Lire le volume initial",
            "Plonger le caillou",
            "Lire le volume final",
            "Faire la soustraction"
          ],
          "translation": "On lit le volume avant et après avoir plongé le caillou, puis on soustrait.",
          "explanation": "**V(caillou) = V(final) − V(initial)**."
        },
        {
          "id": "98a82851-0818-4aa7-b111-a6dea8026e32",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "volume",
            "de",
            "l'objet",
            "est",
            "égal",
            "au",
            "volume",
            "final",
            "plus",
            "le",
            "volume",
            "initial",
            "."
          ],
          "wrongIndex": 9,
          "correction": "moins",
          "explanation": "On **soustrait** : V(objet) = V(final) **moins** V(initial)."
        }
      ]
    },
    {
      "id": 4,
      "title": "La masse volumique",
      "subtitle": "ρ = m ÷ V",
      "icon": "⚖️",
      "color": "#0D9488",
      "calculator": true,
      "lesson": {
        "title": "Définition et formule",
        "points": [
          "La **masse volumique** ρ (« rhô ») est la masse d'un matériau (solide, liquide ou gaz) par unité de volume.",
          "On la calcule ainsi : **ρ = m ÷ V**.",
          "Unité officielle : **kg/m³**. On utilise aussi :\n- kg/L\n- g/mL\n- g/cm³",
          "Pour l'eau : ρ = **1 g/mL = 1 g/cm³ = 1 kg/L = 1 000 kg/m³**."
        ],
        "examples": [
          "Le sang : 1 060 g/L, donc 1 L de sang a une masse de 1 060 g.",
          "2,7 g/cm³ = 2 700 kg/m³ (on multiplie par 1 000) ; et des g/mL aux kg/L, le nombre ne change pas."
        ]
      },
      "exercises": [
        {
          "id": "5b6d436b-7d89-49c7-ad52-201d23775cb4",
          "type": "mcq",
          "prompt": "Quelle est la formule de la masse volumique ?",
          "options": [
            "ρ = m + V",
            "ρ = m × V",
            "ρ = m ÷ V",
            "ρ = V ÷ m"
          ],
          "answer": 2,
          "explanation": "La masse volumique, c'est la **masse divisée par le volume** : ρ = m ÷ V."
        },
        {
          "id": "8ecd6695-7b95-486e-92a6-030aa0ba6d27",
          "type": "mcq",
          "prompt": "Quelle est l'unité officielle de la masse volumique ?",
          "options": [
            "g/mL",
            "kg/m³",
            "kg/L",
            "g/cm³"
          ],
          "answer": 1,
          "explanation": "Toutes sont des unités de masse volumique, mais l'unité **officielle** est le **kg/m³**."
        },
        {
          "id": "248ce5eb-009f-44ce-a973-a33e27b69d67",
          "type": "sort",
          "prompt": "Range chaque unité.",
          "categories": [
            {
              "id": "rho",
              "label": "⚖️ Masse volumique"
            },
            {
              "id": "autre",
              "label": "📦 Masse ou volume"
            }
          ],
          "items": [
            {
              "text": "g/cm³",
              "cat": "rho"
            },
            {
              "text": "kg/L",
              "cat": "rho"
            },
            {
              "text": "kg/m³",
              "cat": "rho"
            },
            {
              "text": "g/mL",
              "cat": "rho"
            },
            {
              "text": "mL",
              "cat": "autre"
            },
            {
              "text": "kg",
              "cat": "autre"
            },
            {
              "text": "cm³",
              "cat": "autre"
            },
            {
              "text": "g",
              "cat": "autre"
            }
          ],
          "explanation": "Une unité de masse volumique est une **unité de masse / unité de volume**."
        },
        {
          "id": "4aa18cd4-77eb-458a-8258-dd2236e53f46",
          "type": "fill",
          "prompt": "Un bloc a une masse de 360 g et un volume de 120 cm³. Calcule sa masse volumique.",
          "sentence": "ρ = ___ g/cm³",
          "answers": [
            "3",
            "3 g/cm3",
            "3 g/cm³",
            "3g/cm3",
            "3g/cm³"
          ],
          "explanation": "ρ = m ÷ V = 360 ÷ 120 = **3 g/cm³**."
        },
        {
          "id": "526c4c9f-fc7f-4fc4-93c5-d772bdcfc70f",
          "type": "fill",
          "prompt": "20 mL d'un liquide ont une masse de 56 g. Calcule sa masse volumique.",
          "sentence": "ρ = ___ g/mL",
          "answers": [
            "2,8",
            "2,8 g/mL",
            "2,8g/mL",
            "2.8",
            "2.8 g/mL",
            "2.8g/mL"
          ],
          "explanation": "ρ = 56 ÷ 20 = **2,8 g/mL**."
        },
        {
          "id": "4523ae68-1142-44c3-a814-e48d1eddcca9",
          "type": "mcq",
          "prompt": "Le lait a une masse volumique de 1 030 g/L. Que signifie cette donnée ?",
          "options": [
            "1 030 L de lait ont une masse de 1 g",
            "1 L de lait occupe 1 030 mL",
            "1 L de lait a une masse de 1 030 g",
            "1 g de lait occupe 1 030 L"
          ],
          "answer": 2,
          "explanation": "1 030 g/L : **1 030 g pour 1 L**."
        },
        {
          "id": "4bc3078a-6b0b-4175-aee7-5fce91f5f817",
          "type": "match",
          "prompt": "Relie les masses volumiques égales.",
          "pairs": [
            {
              "left": "1 g/mL",
              "right": "1 kg/L"
            },
            {
              "left": "0,8 g/cm³",
              "right": "800 kg/m³"
            },
            {
              "left": "2,7 g/cm³",
              "right": "2 700 kg/m³"
            },
            {
              "left": "13,6 g/mL",
              "right": "13,6 kg/L"
            }
          ],
          "explanation": "De g/cm³ à kg/m³ : **× 1 000**. Entre g/mL et kg/L, le nombre **ne change pas**."
        },
        {
          "id": "c210b362-3659-4600-8edf-a5944e7b5ceb",
          "type": "fill",
          "prompt": "Une plaque a une masse de 3 kg et un volume de 375 mL. Calcule sa masse volumique en g/mL.",
          "sentence": "ρ = ___ g/mL",
          "answers": [
            "8",
            "8 g/mL",
            "8g/mL"
          ],
          "explanation": "Attention aux unités : 3 kg = 3 000 g, puis ρ = 3 000 ÷ 375 = **8 g/mL**.",
          "hint": "Convertis d'abord la masse en grammes."
        },
        {
          "id": "476fd195-24b8-4abf-91b2-bbac6749f974",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Pour",
            "calculer",
            "la",
            "masse",
            "volumique",
            ",",
            "on",
            "multiplie",
            "la",
            "masse",
            "par",
            "le",
            "volume",
            "."
          ],
          "wrongIndex": 7,
          "correction": "divise",
          "explanation": "ρ = m ÷ V : on **divise** la masse par le volume."
        }
      ]
    },
    {
      "id": 5,
      "title": "Trouver m ou V",
      "subtitle": "Le triangle m / ρ × V",
      "icon": "🔺",
      "color": "#EA580C",
      "calculator": true,
      "lesson": {
        "title": "Retourner la formule",
        "points": [
          "Le **triangle** :\n- m en haut\n- ρ et V en bas\nOn cache ce qu'on cherche.",
          "On retourne la formule :\n- **m = ρ × V**\n- **V = m ÷ ρ**",
          "Mettre d'abord les **unités d'accord** :\n- g/cm³ avec g et cm³\n- kg/L avec kg et L\n- kg/m³ avec kg et m³"
        ],
        "examples": [
          "Huile à 0,9 g/mL : 200 mL ont une masse de 0,9 × 200 = 180 g.",
          "Sable à 1 500 g/L = 1,5 kg/L : 30 kg occupent 30 ÷ 1,5 = 20 L."
        ]
      },
      "exercises": [
        {
          "id": "99338e2a-934a-4580-b8f8-763dfbaa4188",
          "type": "mcq",
          "prompt": "Quelle formule donne la masse ?",
          "options": [
            "m = ρ + V",
            "m = ρ ÷ V",
            "m = ρ × V",
            "m = V ÷ ρ"
          ],
          "answer": 2,
          "explanation": "Dans le triangle, m est en haut : **m = ρ × V**."
        },
        {
          "id": "c6140bed-1b1e-47e5-b2fb-3ec76717b1ce",
          "type": "mcq",
          "prompt": "Quelle formule donne le volume ?",
          "options": [
            "V = m − ρ",
            "V = m × ρ",
            "V = ρ ÷ m",
            "V = m ÷ ρ"
          ],
          "answer": 3,
          "explanation": "On cache V dans le triangle : il reste m au-dessus de ρ, donc **V = m ÷ ρ**."
        },
        {
          "id": "b3f59c32-9f78-4f5f-965f-35994af5f664",
          "type": "fill",
          "prompt": "Un liquide a une masse volumique de 0,8 g/cm³. Quelle est la masse de 300 cm³ de ce liquide ?",
          "sentence": "m = ___ g",
          "answers": [
            "240",
            "240 g",
            "240g"
          ],
          "explanation": "m = ρ × V = 0,8 × 300 = **240 g**."
        },
        {
          "id": "9b2d9455-ffca-4eb9-b951-e07f7f15a093",
          "type": "fill",
          "prompt": "Un morceau de métal a une masse de 560 g et une masse volumique de 7 g/cm³. Calcule son volume.",
          "sentence": "V = ___ cm³",
          "answers": [
            "80",
            "80 cm3",
            "80 cm³",
            "80cm3",
            "80cm³"
          ],
          "explanation": "V = m ÷ ρ = 560 ÷ 7 = **80 cm³**."
        },
        {
          "id": "17f29392-8c81-4568-b1f1-1c9a045b4682",
          "type": "fill",
          "prompt": "Une bille de fer a un volume de 0,1 L. La masse volumique du fer est 7,87 kg/L. Quelle est sa masse ?",
          "sentence": "m = ___ kg",
          "answers": [
            "0,787",
            "0,787 kg",
            "0,787kg",
            "0.787",
            "0.787 kg",
            "0.787kg"
          ],
          "explanation": "m = ρ × V = 7,87 × 0,1 = **0,787 kg** (soit 787 g)."
        },
        {
          "id": "6a4bb6c9-6b64-4c69-a669-6330308e3721",
          "type": "fill",
          "prompt": "Un sac contient 30 kg de sable. La masse volumique du sable est 1 500 g/L. Quel est le volume du sable ?",
          "sentence": "V = ___ L",
          "answers": [
            "20",
            "20 L",
            "20L"
          ],
          "explanation": "Unités d'accord : 1 500 g/L = 1,5 kg/L. V = 30 ÷ 1,5 = **20 L**.",
          "hint": "Les kg et les g/L ne vont pas ensemble : convertis la masse volumique en kg/L."
        },
        {
          "id": "0a755de9-9938-49fa-9558-45728531c034",
          "type": "mcq",
          "prompt": "L'alcool a une masse volumique de 0,79 g/mL. Une carafe contient 316 g d'alcool. Quel volume d'alcool contient-elle ?",
          "options": [
            "400 mL",
            "40 mL",
            "4 000 mL",
            "249,64 mL"
          ],
          "answer": 0,
          "explanation": "On cherche V : V = m ÷ ρ = 316 ÷ 0,79 = **400 mL**. (249,64 vient d'une multiplication : mauvaise formule.)"
        },
        {
          "id": "226d14cc-8ca6-4bda-a3b9-905925cb150e",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Pour",
            "trouver",
            "la",
            "masse",
            ",",
            "on",
            "divise",
            "la",
            "masse",
            "volumique",
            "par",
            "le",
            "volume",
            "."
          ],
          "wrongIndex": 6,
          "correction": "multiplie",
          "explanation": "**m = ρ × V** : on **multiplie** la masse volumique par le volume."
        },
        {
          "id": "8d819c9d-7059-4f21-9099-8ab9bffc6941",
          "type": "fill",
          "prompt": "Un bloc a une masse de 0,9 kg et une masse volumique de 3 000 kg/m³. Calcule son volume en m³.",
          "sentence": "V = ___ m³",
          "answers": [
            "0,0003",
            "0,0003 m3",
            "0,0003 m³",
            "0,0003m3",
            "0,0003m³",
            "0.0003",
            "0.0003 m3",
            "0.0003 m³",
            "0.0003m3",
            "0.0003m³"
          ],
          "explanation": "V = m ÷ ρ = 0,9 ÷ 3 000 = **0,0003 m³** (soit 300 cm³). Attention : on ne divise pas 3 000 par 0,9 !"
        },
        {
          "id": "f9420c97-615c-490b-a935-95fed6bdf012",
          "type": "fill",
          "prompt": "Un liquide a une masse volumique de 1,2 g/cm³. Quelle est la masse de 0,6 L de ce liquide, en kg ?",
          "sentence": "m = ___ kg",
          "answers": [
            "0,72",
            "0,72 kg",
            "0,72kg",
            "0.72",
            "0.72 kg",
            "0.72kg"
          ],
          "explanation": "0,6 L = 600 cm³ ; m = 1,2 × 600 = 720 g = **0,72 kg**.",
          "hint": "Convertis d'abord 0,6 L en cm³."
        }
      ]
    },
    {
      "id": 6,
      "title": "Identifier, flotter, couler",
      "subtitle": "À quoi sert la masse volumique",
      "icon": "🛟",
      "color": "#059669",
      "calculator": true,
      "lesson": {
        "title": "Reconnaître un matériau",
        "points": [
          "Chaque matériau a sa masse volumique : la calculer permet de l'**identifier**.",
          "Un objet **flotte** sur un liquide si sa masse volumique est **plus petite** que celle du liquide ; sinon il **coule**.",
          "Deux liquides qui ne se mélangent pas : le moins dense se place **au-dessus**.",
          "Balance sans tare : masse du liquide = masse affichée − masse du récipient vide."
        ],
        "examples": [
          "L'huile (0,9 g/mL) flotte sur l'eau (1 g/mL).",
          "Le fer (7,87 g/cm³) coule dans l'eau."
        ]
      },
      "exercises": [
        {
          "id": "0c018f6e-12fe-4eb6-8a00-28e2abd1ee7c",
          "type": "mcq",
          "prompt": "Un objet a une masse de 81 g et un volume de 30 cm³. En quel métal est-il fait ? (aluminium 2,7 ; zinc 7,13 ; fer 7,87 ; cuivre 8,96 ; argent 10,5 ; en g/cm³)",
          "options": [
            "Aluminium",
            "Cuivre",
            "Fer",
            "Zinc"
          ],
          "answer": 0,
          "explanation": "ρ = 81 ÷ 30 = **2,7 g/cm³** : c'est l'**aluminium**."
        },
        {
          "id": "72337313-9460-4cc2-a172-4dcb01a5c3ac",
          "type": "mcq",
          "prompt": "Une pépite a une masse de 24 g et un volume de 8 cm³. L'or a une masse volumique de 19,3 g/cm³. La pépite est-elle en or ?",
          "options": [
            "Oui : 3 g/cm³ est proche de 19,3 g/cm³",
            "On ne peut pas savoir avec ces mesures",
            "Non : 3 g/cm³, c'est bien moins que 19,3 g/cm³",
            "Oui : elle brille comme de l'or"
          ],
          "answer": 2,
          "explanation": "ρ = 24 ÷ 8 = **3 g/cm³**, très loin de 19,3 g/cm³ : ce n'est **pas de l'or**."
        },
        {
          "id": "8c80e504-027b-4291-8d6a-ef0d346f5d72",
          "type": "sort",
          "prompt": "Range chaque matériau : flotte-t-il ou coule-t-il dans l'eau (1 g/cm³) ?",
          "categories": [
            {
              "id": "flotte",
              "label": "🛟 Flotte"
            },
            {
              "id": "coule",
              "label": "⚓ Coule"
            }
          ],
          "items": [
            {
              "text": "Sapin (0,45 g/cm³)",
              "cat": "flotte"
            },
            {
              "text": "Liège (0,24 g/cm³)",
              "cat": "flotte"
            },
            {
              "text": "Glace (0,92 g/cm³)",
              "cat": "flotte"
            },
            {
              "text": "Huile (0,9 g/cm³)",
              "cat": "flotte"
            },
            {
              "text": "Fer (7,87 g/cm³)",
              "cat": "coule"
            },
            {
              "text": "Verre (2,5 g/cm³)",
              "cat": "coule"
            },
            {
              "text": "Ébène (1,2 g/cm³)",
              "cat": "coule"
            }
          ],
          "explanation": "Plus petit que **1 g/cm³** : flotte. Plus grand : coule."
        },
        {
          "id": "8e97667a-c45c-4d05-869a-aa62eafcaeb1",
          "type": "mcq",
          "prompt": "Un liquide qui ne se mélange pas à l'eau a une masse volumique de 0,8 g/mL. Où se place-t-il ?",
          "options": [
            "En dessous de l'eau, car 0,8 < 1",
            "Au-dessus de l'eau, car 0,8 > 1",
            "Au-dessus de l'eau, car 0,8 < 1",
            "En dessous de l'eau, car c'est un liquide"
          ],
          "answer": 2,
          "explanation": "0,8 g/mL est **plus petit** que 1 g/mL (eau) : le liquide **flotte** au-dessus."
        },
        {
          "id": "68762b74-5d7e-490b-aebb-4c1330f7212f",
          "type": "fill",
          "prompt": "Sans appuyer sur Tare, on pèse une éprouvette vide : 40 g. Avec 110 mL de liquide dedans, la balance affiche 161 g. Quelle est la masse du liquide ?",
          "sentence": "m = ___ g",
          "answers": [
            "121",
            "121 g",
            "121g"
          ],
          "explanation": "On retire l'éprouvette : 161 − 40 = **121 g**.",
          "hint": "La balance pèse aussi l'éprouvette."
        },
        {
          "id": "57f9e899-790d-4f7e-b8a5-505a6f53ed3f",
          "type": "mcq",
          "prompt": "121 g de ce liquide occupent 110 mL. De quel liquide s'agit-il ? (eau 1 ; eau salée 1,10 ; essence 0,75 ; alcool 0,79 ; en g/mL)",
          "options": [
            "Alcool",
            "Essence",
            "Eau",
            "Eau salée"
          ],
          "answer": 3,
          "explanation": "ρ = 121 ÷ 110 = **1,10 g/mL** : c'est l'**eau salée**."
        },
        {
          "id": "f48e4cb6-6475-4591-a76f-153678142fbb",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "sapin",
            "flotte",
            "sur",
            "l'eau",
            "car",
            "sa",
            "masse",
            "volumique",
            "est",
            "plus",
            "grande",
            "que",
            "celle",
            "de",
            "l'eau",
            "."
          ],
          "wrongIndex": 11,
          "correction": "petite",
          "explanation": "Le sapin (0,45 g/cm³) flotte car sa masse volumique est **plus petite** que celle de l'eau."
        },
        {
          "id": "f11fb957-baeb-4be5-ab63-60c5e6b574a7",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un objet coule dans l'eau si sa masse volumique est plus ___ que 1 g/cm³.",
          "answers": [
            "grande",
            "élevée",
            "elevee",
            "forte",
            "importante"
          ],
          "explanation": "Plus **grande** que celle de l'eau : il coule."
        },
        {
          "id": "f6126d0d-bbca-4b0d-9abf-4e29492f68ed",
          "type": "mcq",
          "prompt": "Lors d'une marée noire, 1 tonne de pétrole occupe environ 1 210 L. Le pétrole flotte-t-il sur l'eau (1 kg/L) ?",
          "options": [
            "Oui : environ 0,83 kg/L, moins que 1 kg/L",
            "Non : environ 1,21 kg/L, plus que 1 kg/L",
            "Non : 1 000 kg, c'est trop lourd pour flotter",
            "Oui : environ 1,21 kg/L, plus que 1 kg/L"
          ],
          "answer": 0,
          "explanation": "1 t = 1 000 kg ; ρ = 1 000 ÷ 1 210 ≈ **0,83 kg/L** < 1 kg/L : le pétrole **flotte**, d'où les nappes à la surface.",
          "hint": "Convertis la tonne en kg, puis divise par le volume."
        }
      ]
    },
    {
      "id": 7,
      "title": "Boss : le contrôle",
      "subtitle": "Tout le chapitre, en questions",
      "icon": "🏆",
      "color": "#B45309",
      "calculator": true,
      "lesson": {
        "title": "Méthode du contrôle",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Fais le calcul au brouillon, puis écris le **résultat** : le nombre seul ou avec son **unité**. Un seul essai par question.",
          "Vérifie que les **unités sont d'accord** avant de calculer."
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "986c34aa-004c-47b9-8322-0786801db138",
          "type": "question",
          "prompt": "Comment s'appelle le passage de l'état solide à l'état liquide ?",
          "answers": [
            "la fusion",
            "fusion",
            "une fusion"
          ],
          "explanation": "Solide → liquide : c'est la **fusion** (un glaçon qui fond)."
        },
        {
          "id": "39230b50-2929-4009-90cd-b740af50731a",
          "type": "question",
          "prompt": "De la buée se forme sur un miroir : la vapeur d'eau devient liquide. Comment s'appelle ce changement d'état ?",
          "answers": [
            "la liquéfaction",
            "liquéfaction",
            "une liquéfaction"
          ],
          "explanation": "Gaz → liquide : c'est la **liquéfaction**."
        },
        {
          "id": "ea8649e8-3991-45e3-b3b5-a99010457fa6",
          "type": "question",
          "prompt": "On met 500 g d'eau au congélateur. Quelle est la masse de la glace obtenue, en g ?",
          "answers": [
            "500",
            "500 g",
            "500g",
            "500 grammes"
          ],
          "explanation": "Pendant un changement d'état, la **masse se conserve** : 500 g. Seul le volume change."
        },
        {
          "id": "0a9940a0-1ee7-42ad-87b7-d940ddfc0335",
          "type": "question",
          "prompt": "Convertis **2,5 L** en mL.",
          "answers": [
            "2 500",
            "2 500 mL",
            "2 500mL"
          ],
          "explanation": "1 L = 1 000 mL, donc 2,5 L = **2 500 mL**."
        },
        {
          "id": "086fd95e-e5e4-4efd-97bc-6d8d4070e538",
          "type": "question",
          "prompt": "Combien de cm³ y a-t-il dans **1 dm³** ?",
          "answers": [
            "1 000",
            "1 000 cm³",
            "1000cm³"
          ],
          "explanation": "1 dm³ = **1 000 cm³** (et 1 L = 1 dm³)."
        },
        {
          "id": "7586c78b-74f8-44e4-b7bc-b2d23811cf05",
          "type": "question",
          "prompt": "Une éprouvette contient 40 mL d'eau. On y plonge une bille : le niveau monte à 47 mL. Quel est le volume de la bille, en mL ?",
          "answers": [
            "7",
            "7 mL",
            "7mL",
            "7 cm³",
            "7cm³"
          ],
          "explanation": "V(bille) = V(final) − V(initial) = 47 − 40 = **7 mL** (soit 7 cm³)."
        },
        {
          "id": "a9536fbf-180a-4300-ad15-deba9f528a0c",
          "type": "question",
          "prompt": "La masse volumique, c'est la masse divisée par… ?",
          "answers": [
            "le volume",
            "volume",
            "V",
            "par le volume",
            "son volume"
          ],
          "explanation": "**ρ = m ÷ V** : la masse divisée par le **volume**."
        },
        {
          "id": "9b06c021-0878-4e1c-ac1a-61961e224386",
          "type": "question",
          "prompt": "Quelle est l'unité officielle de la masse volumique ?",
          "answers": [
            "kg/m³",
            "kilogramme par mètre cube",
            "kilogrammes par mètre cube",
            "kg par m³"
          ],
          "explanation": "L'unité officielle est le **kg/m³**. On utilise aussi :\n- g/cm³\n- g/mL\n- kg/L"
        },
        {
          "id": "72663705-cb9f-42a0-9a6f-ecbae31c4d7e",
          "type": "question",
          "prompt": "Quelle est la masse volumique de l'eau, en g/cm³ ?",
          "answers": [
            "1",
            "1 g/cm³",
            "1g/cm³",
            "un"
          ],
          "explanation": "Pour l'eau : ρ = **1 g/cm³** = 1 kg/L = 1 000 kg/m³."
        },
        {
          "id": "0ce9558c-ca3e-4346-9db4-95e87c1d14db",
          "type": "question",
          "prompt": "Un bloc a une masse de 360 g et un volume de 120 cm³. Calcule sa masse volumique, en g/cm³.",
          "answers": [
            "3",
            "3 g/cm³",
            "3g/cm³"
          ],
          "explanation": "ρ = m ÷ V = 360 ÷ 120 = **3 g/cm³**."
        },
        {
          "id": "1711052f-2807-44ad-b00f-8e7de2974224",
          "type": "question",
          "prompt": "Une huile a une masse volumique de 0,9 g/mL. Quelle est la masse de 200 mL de cette huile, en g ?",
          "answers": [
            "180",
            "180 g",
            "180g"
          ],
          "explanation": "m = ρ × V = 0,9 × 200 = **180 g**."
        },
        {
          "id": "bc83e571-1688-48f5-837a-a935fa3d14b6",
          "type": "question",
          "prompt": "Un morceau de métal de 560 g a une masse volumique de 7 g/cm³. Quel est son volume, en cm³ ?",
          "answers": [
            "80",
            "80 cm³",
            "80cm³"
          ],
          "explanation": "V = m ÷ ρ = 560 ÷ 7 = **80 cm³**."
        },
        {
          "id": "7ba719c4-b281-4d92-a267-7a79a19e9e27",
          "type": "question",
          "prompt": "Un objet de 81 g occupe 30 cm³. En quel métal est-il ? (aluminium 2,7 ; fer 7,87 ; cuivre 8,96 ; en g/cm³)",
          "answers": [
            "aluminium",
            "l'aluminium",
            "en aluminium",
            "de l'aluminium"
          ],
          "explanation": "ρ = 81 ÷ 30 = **2,7 g/cm³** : c'est l'**aluminium**."
        },
        {
          "id": "4ab7a0f7-31c8-4362-8d85-bdc850487e94",
          "type": "question",
          "prompt": "Lis les données. Quel bois ne peut pas être transporté par flottage ?",
          "answers": [
            "l'ébène",
            "ébène",
            "le bois d'ébène",
            "bois d'ébène"
          ],
          "docId": "transport",
          "explanation": "L'**ébène** (1,2 g/cm³) est plus dense que l'eau (1 g/cm³) : il coule. Le sapin et l'acajou flottent."
        },
        {
          "id": "33ecadd7-d1fc-44be-a559-ab56443f7002",
          "type": "question",
          "prompt": "Un liquide qui ne se mélange pas à l'eau a une masse volumique de 0,8 g/mL. Se place-t-il au-dessus ou en dessous de l'eau ?",
          "answers": [
            "au-dessus",
            "dessus",
            "au-dessus de l'eau",
            "il se place au-dessus",
            "il flotte"
          ],
          "explanation": "0,8 g/mL est **plus petit** que 1 g/mL : le liquide se place **au-dessus** de l'eau."
        },
        {
          "id": "9fedb611-4eb8-4a56-b342-cb922a567780",
          "type": "question",
          "prompt": "Un réservoir contient 50 L d'essence. La masse volumique de l'essence est 750 g/L. Quelle est la masse d'essence, en kg ?",
          "answers": [
            "37,5",
            "37,5 kg",
            "37,5kg"
          ],
          "explanation": "m = ρ × V = 750 × 50 = 37 500 g = **37,5 kg**."
        },
        {
          "id": "e4ee4619-78b7-48a4-b2fc-6eab67da1cc6",
          "type": "question",
          "prompt": "Comment s'appelle le passage de l'état liquide à l'état solide ?",
          "answers": [
            "la solidification",
            "solidification",
            "une solidification"
          ],
          "explanation": "Liquide → solide : c'est la **solidification** (l'eau qui gèle)."
        },
        {
          "id": "747a8f7c-7a92-4e77-8274-3812c735acde",
          "type": "question",
          "prompt": "Comment s'appelle le passage de l'état liquide à l'état gazeux ?",
          "answers": [
            "la vaporisation",
            "vaporisation",
            "une vaporisation"
          ],
          "explanation": "Liquide → gaz : c'est la **vaporisation**."
        },
        {
          "id": "e1957add-478f-441b-b16d-690872598b63",
          "type": "question",
          "prompt": "Convertis **0,75 L** en mL.",
          "answers": [
            "750",
            "750 mL",
            "750mL"
          ],
          "explanation": "1 L = 1 000 mL, donc 0,75 L = **750 mL**."
        },
        {
          "id": "48f79fdf-4a28-4bfe-b0dc-5a58e107df54",
          "type": "question",
          "prompt": "Convertis **1 500 g** en kg.",
          "answers": [
            "1,5",
            "1,5 kg",
            "1,5kg"
          ],
          "explanation": "1 kg = 1 000 g, donc 1 500 g = **1,5 kg**."
        },
        {
          "id": "c7efc037-b206-482c-b0a4-192130897084",
          "type": "question",
          "prompt": "Sur une éprouvette, il y a 5 intervalles entre 0 et 10 mL. Combien vaut une petite graduation, en mL ?",
          "answers": [
            "2",
            "2 mL",
            "2mL"
          ],
          "explanation": "Écart ÷ nombre d'intervalles = 10 ÷ 5 = **2 mL**."
        },
        {
          "id": "362ab7fd-5546-4cb9-b64c-dec87f7bb8be",
          "type": "question",
          "prompt": "Convertis **0,8 g/cm³** en kg/m³.",
          "answers": [
            "800",
            "800 kg/m³",
            "800kg/m³"
          ],
          "explanation": "Des g/cm³ aux kg/m³, on multiplie par 1 000 : 0,8 g/cm³ = **800 kg/m³**."
        },
        {
          "id": "9f770fb1-e776-47fa-be18-2675d6a8a05c",
          "type": "question",
          "prompt": "Une huile a une masse volumique de **0,9 g/mL**. Combien cela fait-il en kg/L ?",
          "answers": [
            "0,9",
            "0,9 kg/L",
            "0,9kg/L"
          ],
          "explanation": "Des g/mL aux kg/L, le nombre ne change pas : **0,9 kg/L**."
        },
        {
          "id": "e393bac6-9afc-46e1-aa49-282d3fbce896",
          "type": "question",
          "prompt": "150 g d'un liquide occupent 125 mL. Calcule sa masse volumique, en g/mL.",
          "answers": [
            "1,2",
            "1,2 g/mL",
            "1,2g/mL"
          ],
          "explanation": "ρ = m ÷ V = 150 ÷ 125 = **1,2 g/mL**."
        },
        {
          "id": "ae608f50-d371-4839-bedb-0ae701251d37",
          "type": "question",
          "prompt": "Le fer a une masse volumique de 7,87 g/cm³. Quelle est la masse de 10 cm³ de fer, en g ?",
          "answers": [
            "78,7",
            "78,7 g",
            "78,7g"
          ],
          "explanation": "m = ρ × V = 7,87 × 10 = **78,7 g**."
        },
        {
          "id": "23638166-ae04-4a9f-95fe-a8b6acdb0054",
          "type": "question",
          "prompt": "Du sable a une masse volumique de 1,5 kg/L. Quel volume occupent 45 kg de sable, en L ?",
          "answers": [
            "30",
            "30 L",
            "30L"
          ],
          "explanation": "V = m ÷ ρ = 45 ÷ 1,5 = **30 L**."
        },
        {
          "id": "96a60e40-1bb9-4884-8115-e3a97b211fbd",
          "type": "question",
          "prompt": "Un récipient vide pèse 50 g. Rempli de liquide, la balance affiche 250 g. Quelle est la masse du liquide, en g ?",
          "answers": [
            "200",
            "200 g",
            "200g"
          ],
          "explanation": "Masse du liquide = masse affichée − masse du récipient = 250 − 50 = **200 g**."
        },
        {
          "id": "45eb946a-3c97-43fb-a001-3315bb5e773a",
          "type": "question",
          "prompt": "Lis les données. Quel bois a la plus petite masse volumique ?",
          "answers": [
            "le sapin",
            "sapin",
            "le bois de sapin",
            "bois de sapin"
          ],
          "docId": "transport",
          "explanation": "Le **sapin** (0,45 g/cm³) est le moins dense : il flotte très bien sur l'eau."
        },
        {
          "id": "33687db9-6772-4222-9ac5-5a98193a1b4a",
          "type": "question",
          "prompt": "Lis le texte. Comment s'appelle le transport du bois en faisant descendre les troncs sur les fleuves ?",
          "answers": [
            "le flottage",
            "flottage"
          ],
          "docId": "transport",
          "explanation": "C'est le **flottage**, utilisé du Moyen Âge au XIXe siècle."
        }
      ]
    }
  ]
});
