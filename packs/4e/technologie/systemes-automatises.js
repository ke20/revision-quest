/* Pack « Les systèmes automatisés » — technologie 4e (path: 4e/technologie/systemes-automatises).
   Format : voir packs/README.md.
   Source : séquence de technologie 4e « Qu'est-ce qu'un système automatisé ? De quoi est-il composé ? » (activité 1 :
   système mécanique ou automatique, pourquoi automatiser, embouteillage ; composition : partie commande, partie
   opérative, capteurs, actionneurs et conversion d'énergie ; échanges d'informations, schéma de principe, exemple de
   l'ascenseur ; modes de commande : cycle ouvert, cycle fermé ; bilan ; exercice d'analyse d'une sonnerie et d'un
   robot aspirateur) et fiche de synthèse « Les différentes parties d'un système automatisé » (interface
   programmable). Textes reformulés. Gardé juste ici : la production (et non « productivité ») d'un phénomène physique ;
   la partie commande est un ordinateur, une carte programmable, un microcontrôleur ou un automate (un disque dur ne
   fait que stocker des données) ; la carte électronique du robot aspirateur (et non « carte mère ») ; cycle ouvert et
   cycle fermé définis par la prise en compte de l'environnement (comptes rendus des capteurs). */
window.registerPack({
  "path": "4e/technologie/systemes-automatises",
  "lang": "fr",
  "meta": {
    "title": "Les systèmes automatisés",
    "description": "Mécanique ou automatique, partie commande et partie opérative, capteurs, actionneurs et énergies, échanges d'informations, cycle ouvert ou fermé.",
    "icon": "🤖",
    "color": "#0E7490"
  },
  "worlds": [
    {
      "id": "mecanique-automatique",
      "title": "Mécanique ou automatique ?",
      "subtitle": "Qui commande, et pourquoi automatiser",
      "icon": "🤖",
      "color": "#0E7490",
      "lesson": {
        "title": "Deux grandes familles",
        "points": [
          "Deux familles de systèmes :\n- **système mécanique** : l'utilisateur **commande** et **contrôle** chaque opération (un vélo)\n- **système automatique** : les opérations programmées **s'enchaînent seules**, sans que l'utilisateur intervienne (un ascenseur)",
          "Un système est **automatique** s'il exécute toujours le **même cycle** de travail après avoir reçu les **consignes** d'un opérateur. L'[[opérateur|la personne qui surveille le système]] le programme, le démarre et l'arrête en cas de problème.",
          "On automatise pour remplacer l'humain dans les travaux :\n- **pénibles** (convoyeur qui transporte les charges)\n- **répétitifs** (ligne de montage)\n- **dangereux** (atelier de peinture)\n- dans les endroits **inaccessibles** (réacteur nucléaire)",
          "Un **embouteillage automatisé** remplit les bouteilles, pose la capsule puis colle l'étiquette. La cadence est **sûre**, **rapide** et **régulière**."
        ],
        "examples": [
          "Un système automatisé fonctionne **sans l'intervention permanente** de l'être humain."
        ]
      },
      "exercises": [
        {
          "id": "c6fe97ee-75c4-4397-b46a-e1426a26f4c7",
          "type": "mcq",
          "prompt": "Dans un système mécanique, qui commande chaque opération ?",
          "options": [
            "Personne : tout s'enchaîne seul",
            "L'utilisateur",
            "Un programme",
            "Un capteur"
          ],
          "answer": 1,
          "explanation": "Dans un système **mécanique**, l'**utilisateur** commande et contrôle chaque opération, comme sur un vélo."
        },
        {
          "id": "bb19a65d-adaa-4235-b9bd-28c6766997af",
          "type": "mcq",
          "prompt": "Quand dit-on qu'un système est automatique ?",
          "options": [
            "Il exécute toujours le même cycle de travail après avoir reçu les consignes d'un opérateur",
            "Il fonctionne avec de l'électricité",
            "Il ne s'arrête jamais, même en cas de problème",
            "L'utilisateur commande lui-même chaque opération"
          ],
          "answer": 0,
          "explanation": "Un système **automatique** répète le **même cycle** de travail une fois qu'il a reçu les **consignes** de l'opérateur. Fonctionner à l'électricité ne suffit pas."
        },
        {
          "id": "2d573573-52f1-4dcf-ba29-cf021865e66d",
          "type": "sort",
          "prompt": "Range chaque objet : système mécanique ou automatique ?",
          "categories": [
            {
              "id": "meca",
              "label": "🚲 Mécanique"
            },
            {
              "id": "auto",
              "label": "🤖 Automatique"
            }
          ],
          "items": [
            {
              "text": "un vélo",
              "cat": "meca"
            },
            {
              "text": "une essoreuse à salade à manivelle",
              "cat": "meca"
            },
            {
              "text": "un tire-bouchon",
              "cat": "meca"
            },
            {
              "text": "un store qu'on remonte à la manivelle",
              "cat": "meca"
            },
            {
              "text": "un ascenseur",
              "cat": "auto"
            },
            {
              "text": "une porte automatique de magasin",
              "cat": "auto"
            },
            {
              "text": "un robot aspirateur",
              "cat": "auto"
            },
            {
              "text": "une barrière de passage à niveau",
              "cat": "auto"
            }
          ],
          "explanation": "**Mécanique** : l'utilisateur fait lui-même chaque opération. **Automatique** : les opérations s'enchaînent seules, après une consigne."
        },
        {
          "id": "2eee8b52-cb6b-4553-bf23-2fc0dedc7368",
          "type": "sort",
          "prompt": "Dans un système automatique, qui fait quoi ?",
          "categories": [
            {
              "id": "op",
              "label": "🧑 L'opérateur"
            },
            {
              "id": "sys",
              "label": "🤖 Le système"
            }
          ],
          "items": [
            {
              "text": "Il programme le système",
              "cat": "op"
            },
            {
              "text": "Il démarre le système",
              "cat": "op"
            },
            {
              "text": "Il arrête le système en cas de problème",
              "cat": "op"
            },
            {
              "text": "Il enchaîne les opérations du cycle",
              "cat": "sys"
            },
            {
              "text": "Il répète toujours le même cycle",
              "cat": "sys"
            },
            {
              "text": "Il remplit et capsule les bouteilles",
              "cat": "sys"
            }
          ],
          "explanation": "L'**opérateur** programme, démarre, surveille et arrête. Le **système** enchaîne seul les opérations de son cycle."
        },
        {
          "id": "ad21f62c-01b6-4320-9835-b9a2de669e78",
          "type": "match",
          "prompt": "Relie chaque exemple à la raison d'automatiser.",
          "pairs": [
            {
              "left": "convoyeur qui transporte les charges",
              "right": "travail pénible"
            },
            {
              "left": "ligne de montage",
              "right": "travail répétitif"
            },
            {
              "left": "atelier de peinture",
              "right": "travail dangereux"
            },
            {
              "left": "réacteur nucléaire",
              "right": "endroit inaccessible"
            }
          ],
          "explanation": "On automatise les travaux :\n- **pénibles** (convoyeur)\n- **répétitifs** (ligne de montage)\n- **dangereux** (peinture)\n- dans les endroits **inaccessibles** (réacteur nucléaire)"
        },
        {
          "id": "fcf5a4bf-ffff-43e8-81d6-46dff6b6ae62",
          "type": "order",
          "prompt": "Embouteillage automatisé : remets les étapes dans l'ordre.",
          "words": [
            "Arrivée de la bouteille vide",
            "Remplissage",
            "Capsulage",
            "Étiquetage"
          ],
          "translation": "La bouteille arrive vide, on la remplit, on pose la capsule, puis on colle l'étiquette.",
          "explanation": "On **remplit** d'abord, on ferme avec la **capsule**, puis on colle l'**étiquette**."
        },
        {
          "id": "16900a24-4388-40e8-86f0-993476a9bcdc",
          "type": "mcq",
          "prompt": "Pourquoi automatise-t-on l'embouteillage ?",
          "options": [
            "Pour remplir les bouteilles à la main",
            "Pour utiliser moins de bouteilles",
            "Pour que l'utilisateur commande chaque bouteille",
            "Pour une cadence sûre, rapide et régulière"
          ],
          "answer": 3,
          "explanation": "Un embouteillage automatisé travaille à une cadence **sûre**, **rapide** et **régulière**."
        },
        {
          "id": "7953243d-27b1-4bbd-8861-4a744e269a3a",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un système automatique exécute toujours le même ___ de travail.",
          "answers": [
            "cycle"
          ],
          "explanation": "Le système répète toujours le même **cycle** de travail, après les consignes de l'opérateur.",
          "hint": "Une suite d'opérations qui recommence."
        },
        {
          "id": "aacc0fef-9f41-4dfa-a4f8-ef97ffb6af26",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Dans",
            "un",
            "système",
            "automatique",
            ",",
            "l'utilisateur",
            "commande",
            "lui-même",
            "chaque",
            "opération",
            "."
          ],
          "wrongIndex": 3,
          "correction": "mécanique",
          "explanation": "C'est dans un système **mécanique** que l'utilisateur commande chaque opération. Dans un système automatique, elles s'enchaînent seules."
        }
      ]
    },
    {
      "id": "commande-operative",
      "title": "Partie commande, partie opérative",
      "subtitle": "Le cerveau, les muscles et le traducteur",
      "icon": "🧠",
      "color": "#4F46E5",
      "lesson": {
        "title": "De quoi est fait un système automatisé ?",
        "points": [
          "La **partie commande** (PC) est le **cerveau** : elle contient le **programme** et donne les **ordres**. Elle peut être :\n- un ordinateur\n- une carte programmable (type Arduino)\n- un microcontrôleur ou un automate",
          "Elle décide à partir :\n- de son **programme**\n- des informations des **capteurs**\n- des **consignes** de l'opérateur",
          "La **partie opérative** (PO) **réalise les actions** (bouger, chauffer, éclairer, sonner) avec ses **actionneurs** et ses **capteurs**. Elle consomme de l'énergie :\n- électrique\n- pneumatique (air comprimé)\n- hydraulique (huile)",
          "L'**interface programmable** est un « **traducteur** » : elle relie la PC et la PO, qui ne parlent pas la même langue.",
          "⚠️ Ne pas confondre avec l'**interface humain-machine** (clavier, télécommande, boîtier de commande) : elle permet à l'humain de dialoguer avec le système."
        ],
        "figures": [
          {
            "w": 12,
            "h": 8,
            "points": {
              "p1": [
                0.5,
                0.2,
                "hidden"
              ],
              "p2": [
                10.3,
                0.2,
                "hidden"
              ],
              "p3": [
                10.3,
                2,
                "hidden"
              ],
              "p4": [
                0.5,
                2,
                "hidden"
              ],
              "p5": [
                0.5,
                3.1,
                "hidden"
              ],
              "p6": [
                10.3,
                3.1,
                "hidden"
              ],
              "p7": [
                10.3,
                4.9,
                "hidden"
              ],
              "p8": [
                0.5,
                4.9,
                "hidden"
              ],
              "p9": [
                0.5,
                6,
                "hidden"
              ],
              "p10": [
                10.3,
                6,
                "hidden"
              ],
              "p11": [
                10.3,
                7.8,
                "hidden"
              ],
              "p12": [
                0.5,
                7.8,
                "hidden"
              ],
              "p13": [
                3.9,
                2,
                "hidden"
              ],
              "p14": [
                3.9,
                3.1,
                "hidden"
              ],
              "p15": [
                6.9,
                3.1,
                "hidden"
              ],
              "p16": [
                6.9,
                2,
                "hidden"
              ],
              "p17": [
                3.9,
                4.9,
                "hidden"
              ],
              "p18": [
                3.9,
                6,
                "hidden"
              ],
              "p19": [
                6.9,
                6,
                "hidden"
              ],
              "p20": [
                6.9,
                4.9,
                "hidden"
              ],
              "p21": [
                5.4,
                0.75,
                "hidden"
              ],
              "p22": [
                5.4,
                1.45,
                "hidden"
              ],
              "p23": [
                5.4,
                3.65,
                "hidden"
              ],
              "p24": [
                5.4,
                4.35,
                "hidden"
              ],
              "p25": [
                5.4,
                6.55,
                "hidden"
              ],
              "p26": [
                5.4,
                7.25,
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
                "segment": [
                  "p1",
                  "p2"
                ]
              },
              {
                "segment": [
                  "p2",
                  "p3"
                ]
              },
              {
                "segment": [
                  "p3",
                  "p4"
                ]
              },
              {
                "segment": [
                  "p4",
                  "p1"
                ]
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "area": [
                  "p9",
                  "p10",
                  "p11",
                  "p12"
                ],
                "fill": "green"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ]
              },
              {
                "segment": [
                  "p10",
                  "p11"
                ]
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ]
              },
              {
                "segment": [
                  "p12",
                  "p9"
                ]
              },
              {
                "arrow": [
                  "p13",
                  "p14"
                ]
              },
              {
                "arrow": [
                  "p15",
                  "p16"
                ]
              },
              {
                "arrow": [
                  "p17",
                  "p18"
                ]
              },
              {
                "arrow": [
                  "p19",
                  "p20"
                ]
              },
              {
                "note": [
                  "p21"
                ],
                "label": "Partie commande",
                "hl": true
              },
              {
                "note": [
                  "p22"
                ],
                "label": "le cerveau : programme"
              },
              {
                "note": [
                  "p23"
                ],
                "label": "Interface programmable",
                "hl": true
              },
              {
                "note": [
                  "p24"
                ],
                "label": "le « traducteur »"
              },
              {
                "note": [
                  "p25"
                ],
                "label": "Partie opérative",
                "hl": true
              },
              {
                "note": [
                  "p26"
                ],
                "label": "capteurs et actionneurs"
              }
            ],
            "alt": "Trois blocs reliés par des flèches dans les deux sens : la partie commande (le cerveau, avec le programme), l'interface programmable (le traducteur), la partie opérative (capteurs et actionneurs)."
          }
        ]
      },
      "exercises": [
        {
          "id": "c8448bfa-e87d-42d0-8b3c-08fa50724148",
          "type": "mcq",
          "prompt": "Quel est le rôle de la partie commande ?",
          "options": [
            "Fournir l'air comprimé aux vérins",
            "Détecter la présence d'un objet",
            "Gérer le fonctionnement et donner les ordres, grâce à son programme",
            "Réaliser les mouvements"
          ],
          "answer": 2,
          "explanation": "La **partie commande** est le **cerveau** : elle contient le **programme** et donne les **ordres**."
        },
        {
          "id": "c7e17324-d590-4a13-b992-cec98dbd211d",
          "type": "sort",
          "prompt": "Partie commande ou partie opérative ?",
          "categories": [
            {
              "id": "pc",
              "label": "🧠 Partie commande"
            },
            {
              "id": "po",
              "label": "💪 Partie opérative"
            }
          ],
          "items": [
            {
              "text": "le programme",
              "cat": "pc"
            },
            {
              "text": "une carte programmable (type Arduino)",
              "cat": "pc"
            },
            {
              "text": "un microcontrôleur",
              "cat": "pc"
            },
            {
              "text": "un moteur",
              "cat": "po"
            },
            {
              "text": "une lampe",
              "cat": "po"
            },
            {
              "text": "un vérin",
              "cat": "po"
            },
            {
              "text": "un capteur de présence",
              "cat": "po"
            }
          ],
          "explanation": "La **PC** décide (programme, carte, microcontrôleur). La **PO** agit et observe : actionneurs (moteur, lampe, vérin) et capteurs."
        },
        {
          "id": "34064473-dbe2-4249-81b2-6e10e8d5d6a0",
          "type": "mcq",
          "prompt": "Qu'est-ce qui peut servir de partie commande ?",
          "options": [
            "un ordinateur",
            "une carte programmable (type Arduino)",
            "un disque dur",
            "un microcontrôleur"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "Un ordinateur, une carte programmable ou un microcontrôleur exécutent un **programme**. Un **disque dur** ne fait que **stocker** des données : il ne décide rien."
        },
        {
          "id": "71704a9a-4bdd-4168-bd46-50fb946f9cf5",
          "type": "mcq",
          "prompt": "Sur le schéma, que représente le bloc 2 ?",
          "figure": {
            "w": 12,
            "h": 8,
            "points": {
              "p1": [
                0.5,
                0.2,
                "hidden"
              ],
              "p2": [
                10.3,
                0.2,
                "hidden"
              ],
              "p3": [
                10.3,
                2,
                "hidden"
              ],
              "p4": [
                0.5,
                2,
                "hidden"
              ],
              "p5": [
                0.5,
                3.1,
                "hidden"
              ],
              "p6": [
                10.3,
                3.1,
                "hidden"
              ],
              "p7": [
                10.3,
                4.9,
                "hidden"
              ],
              "p8": [
                0.5,
                4.9,
                "hidden"
              ],
              "p9": [
                0.5,
                6,
                "hidden"
              ],
              "p10": [
                10.3,
                6,
                "hidden"
              ],
              "p11": [
                10.3,
                7.8,
                "hidden"
              ],
              "p12": [
                0.5,
                7.8,
                "hidden"
              ],
              "p13": [
                3.9,
                2,
                "hidden"
              ],
              "p14": [
                3.9,
                3.1,
                "hidden"
              ],
              "p15": [
                6.9,
                3.1,
                "hidden"
              ],
              "p16": [
                6.9,
                2,
                "hidden"
              ],
              "p17": [
                3.9,
                4.9,
                "hidden"
              ],
              "p18": [
                3.9,
                6,
                "hidden"
              ],
              "p19": [
                6.9,
                6,
                "hidden"
              ],
              "p20": [
                6.9,
                4.9,
                "hidden"
              ],
              "p21": [
                5.4,
                0.75,
                "hidden"
              ],
              "p22": [
                5.4,
                1.45,
                "hidden"
              ],
              "p23": [
                5.4,
                4,
                "hidden"
              ],
              "p24": [
                5.4,
                6.55,
                "hidden"
              ],
              "p25": [
                5.4,
                7.25,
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
                "segment": [
                  "p1",
                  "p2"
                ]
              },
              {
                "segment": [
                  "p2",
                  "p3"
                ]
              },
              {
                "segment": [
                  "p3",
                  "p4"
                ]
              },
              {
                "segment": [
                  "p4",
                  "p1"
                ]
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "area": [
                  "p9",
                  "p10",
                  "p11",
                  "p12"
                ],
                "fill": "green"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ]
              },
              {
                "segment": [
                  "p10",
                  "p11"
                ]
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ]
              },
              {
                "segment": [
                  "p12",
                  "p9"
                ]
              },
              {
                "arrow": [
                  "p13",
                  "p14"
                ]
              },
              {
                "arrow": [
                  "p15",
                  "p16"
                ]
              },
              {
                "arrow": [
                  "p17",
                  "p18"
                ]
              },
              {
                "arrow": [
                  "p19",
                  "p20"
                ]
              },
              {
                "note": [
                  "p21"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "p22"
                ],
                "label": "programme"
              },
              {
                "note": [
                  "p23"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "p24"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "p25"
                ],
                "label": "capteurs et actionneurs"
              }
            ],
            "alt": "Trois blocs l'un sous l'autre, reliés par des flèches dans les deux sens : le bloc 1 contient le programme, le bloc 3 les capteurs et les actionneurs, le bloc 2 est entre les deux."
          },
          "options": [
            "La partie opérative",
            "L'interface programmable",
            "L'interface humain-machine",
            "Un capteur"
          ],
          "answer": 1,
          "explanation": "Entre la partie commande (1) et la partie opérative (3), l'**interface programmable** traduit les informations."
        },
        {
          "id": "43629237-d56a-48e1-96a4-b54981d013a5",
          "type": "match",
          "prompt": "Relie chaque partie à son rôle.",
          "pairs": [
            {
              "left": "partie commande",
              "right": "le cerveau : elle décide"
            },
            {
              "left": "partie opérative",
              "right": "réalise les actions"
            },
            {
              "left": "interface programmable",
              "right": "traduit entre la PC et la PO"
            },
            {
              "left": "interface humain-machine",
              "right": "fait dialoguer l'humain et le système"
            }
          ],
          "explanation": "Deux interfaces différentes :\n- l'**interface programmable** relie la PC et la PO\n- l'**interface humain-machine** relie l'humain au système"
        },
        {
          "id": "0e45ee67-73ff-45d8-8430-9c9c86979a8a",
          "type": "sort",
          "prompt": "Quelle interface est-ce ?",
          "categories": [
            {
              "id": "ihm",
              "label": "🧑 Humain-machine"
            },
            {
              "id": "prog",
              "label": "🔌 Programmable"
            }
          ],
          "items": [
            {
              "text": "la télécommande du portail",
              "cat": "ihm"
            },
            {
              "text": "le clavier de l'ordinateur",
              "cat": "ihm"
            },
            {
              "text": "le boîtier de commande de l'alarme",
              "cat": "ihm"
            },
            {
              "text": "la carte qui relie l'ordinateur aux moteurs",
              "cat": "prog"
            },
            {
              "text": "le « traducteur » entre la PC et la PO",
              "cat": "prog"
            }
          ],
          "explanation": "L'**interface humain-machine** sert à l'humain (télécommande, clavier, boîtier). L'**interface programmable** relie la partie commande à la partie opérative."
        },
        {
          "id": "a02de696-0a56-40c1-93d2-b9cfc4800097",
          "type": "mcq",
          "prompt": "Une sonnerie de collège sonne chaque jour à 11 h 30. Elle est commandée par un ordinateur. Cet ordinateur est…",
          "options": [
            "la partie opérative",
            "la partie commande",
            "un capteur",
            "un actionneur"
          ],
          "answer": 1,
          "explanation": "L'ordinateur contient le **programme** (l'heure de la sonnerie) : c'est la **partie commande**. La sonnerie fait partie de la partie opérative."
        },
        {
          "id": "450c816d-bc5f-4aa2-9deb-9c15d73d1c69",
          "type": "mcq",
          "prompt": "Dans un robot aspirateur, quelle est la partie commande ?",
          "options": [
            "Les moteurs des roues",
            "Le moteur des brosses",
            "Le capteur de chocs",
            "La carte électronique et son programme"
          ],
          "answer": 3,
          "explanation": "La **carte électronique** contient le programme : c'est le cerveau du robot. Les moteurs agissent, le capteur informe."
        },
        {
          "id": "34bd5bc9-f7a6-4a06-b5b6-f278ca9d3cfe",
          "type": "mcq",
          "prompt": "Quels éléments du robot aspirateur font partie de sa partie opérative ?",
          "options": [
            "le capteur de vide, qui repère les marches",
            "le moteur des brosses",
            "la carte électronique",
            "les moteurs des roues"
          ],
          "answer": [
            0,
            1,
            3
          ],
          "explanation": "La **partie opérative** contient :\n- les **actionneurs** (moteurs des roues et des brosses)\n- les **capteurs** (chocs, vide)\nLa carte électronique est la partie commande."
        },
        {
          "id": "66bea7ad-a00a-48f5-928e-7232c6de5ba7",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "L'interface programmable est une sorte de ___ entre la partie commande et la partie opérative.",
          "answers": [
            "traducteur",
            "traductrice"
          ],
          "explanation": "La PC et la PO sont de nature différente : l'interface programmable joue le **traducteur**.",
          "hint": "Comme quelqu'un qui passe d'une langue à une autre."
        },
        {
          "id": "b1ce4b14-e053-41f8-b7c4-a002e71c6ed7",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "La",
            "télécommande",
            "permet",
            "à",
            "l'humain",
            "de",
            "dialoguer",
            "avec",
            "le",
            "système",
            ":",
            "c'est",
            "une",
            "interface",
            "programmable",
            "."
          ],
          "wrongIndex": 14,
          "correction": "humain-machine",
          "explanation": "La télécommande sert à l'**humain** : c'est une interface **humain-machine**. L'interface programmable relie la PC et la PO."
        }
      ]
    },
    {
      "id": "capteurs",
      "title": "Les capteurs",
      "subtitle": "Détecter ce qui se passe",
      "icon": "📡",
      "color": "#C2410C",
      "lesson": {
        "title": "Le capteur détecte",
        "points": [
          "Un **capteur** est un élément de la partie opérative qui **détecte un phénomène physique** autour de lui. Il le transforme en **signal électrique** pour la partie commande.",
          "Il réagit à une **grandeur physique**, par exemple :\n- présence, distance, niveau\n- vitesse, pression, masse\n- température, luminosité, humidité",
          "Exemples :\n- un **anémomètre** mesure la **vitesse du vent**\n- une **cellule photoélectrique** détecte la **présence** ou l'**absence** d'un objet",
          "La cellule photoélectrique : l'**émetteur** envoie un **faisceau de lumière** vers le **récepteur**. Si un objet coupe le faisceau, le récepteur ne reçoit plus la lumière : l'objet est détecté."
        ],
        "figures": [
          {
            "w": 14,
            "h": 5.6,
            "points": {
              "p1": [
                0.5,
                1.5,
                "hidden"
              ],
              "p2": [
                3.5,
                1.5,
                "hidden"
              ],
              "p3": [
                3.5,
                4.2,
                "hidden"
              ],
              "p4": [
                0.5,
                4.2,
                "hidden"
              ],
              "p5": [
                10.5,
                1.5,
                "hidden"
              ],
              "p6": [
                13.5,
                1.5,
                "hidden"
              ],
              "p7": [
                13.5,
                4.2,
                "hidden"
              ],
              "p8": [
                10.5,
                4.2,
                "hidden"
              ],
              "p9": [
                3.5,
                2.3,
                "hidden"
              ],
              "p10": [
                10.5,
                2.3,
                "hidden"
              ],
              "p11": [
                2,
                0.8,
                "hidden"
              ],
              "p12": [
                12,
                0.8,
                "hidden"
              ],
              "p13": [
                7,
                1.65,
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
                "fill": "grey"
              },
              {
                "segment": [
                  "p1",
                  "p2"
                ]
              },
              {
                "segment": [
                  "p2",
                  "p3"
                ]
              },
              {
                "segment": [
                  "p3",
                  "p4"
                ]
              },
              {
                "segment": [
                  "p4",
                  "p1"
                ]
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "arrow": [
                  "p9",
                  "p10"
                ],
                "dashed": true,
                "hl": true
              },
              {
                "note": [
                  "p11"
                ],
                "label": "Émetteur"
              },
              {
                "note": [
                  "p12"
                ],
                "label": "Récepteur"
              },
              {
                "note": [
                  "p13"
                ],
                "label": "faisceau de lumière"
              }
            ],
            "alt": "Cellule photoélectrique : l'émetteur, à gauche, envoie un faisceau de lumière qui arrive au récepteur, à droite.",
            "caption": "Rien ne coupe le faisceau : pas d'objet."
          },
          {
            "w": 14,
            "h": 5.6,
            "points": {
              "p1": [
                0.5,
                1.5,
                "hidden"
              ],
              "p2": [
                3.5,
                1.5,
                "hidden"
              ],
              "p3": [
                3.5,
                4.2,
                "hidden"
              ],
              "p4": [
                0.5,
                4.2,
                "hidden"
              ],
              "p5": [
                10.5,
                1.5,
                "hidden"
              ],
              "p6": [
                13.5,
                1.5,
                "hidden"
              ],
              "p7": [
                13.5,
                4.2,
                "hidden"
              ],
              "p8": [
                10.5,
                4.2,
                "hidden"
              ],
              "p9": [
                6.6,
                1.5,
                "hidden"
              ],
              "p10": [
                7.8,
                1.5,
                "hidden"
              ],
              "p11": [
                7.8,
                4.6,
                "hidden"
              ],
              "p12": [
                6.6,
                4.6,
                "hidden"
              ],
              "p13": [
                3.5,
                2.3,
                "hidden"
              ],
              "p14": [
                6.6,
                2.3,
                "hidden"
              ],
              "p15": [
                2,
                0.8,
                "hidden"
              ],
              "p16": [
                12,
                0.8,
                "hidden"
              ],
              "p17": [
                5.05,
                1.65,
                "hidden"
              ],
              "p18": [
                7.2,
                5.15,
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
                "fill": "grey"
              },
              {
                "segment": [
                  "p1",
                  "p2"
                ]
              },
              {
                "segment": [
                  "p2",
                  "p3"
                ]
              },
              {
                "segment": [
                  "p3",
                  "p4"
                ]
              },
              {
                "segment": [
                  "p4",
                  "p1"
                ]
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "area": [
                  "p9",
                  "p10",
                  "p11",
                  "p12"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ]
              },
              {
                "segment": [
                  "p10",
                  "p11"
                ]
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ]
              },
              {
                "segment": [
                  "p12",
                  "p9"
                ]
              },
              {
                "arrow": [
                  "p13",
                  "p14"
                ],
                "dashed": true,
                "hl": true
              },
              {
                "note": [
                  "p15"
                ],
                "label": "Émetteur"
              },
              {
                "note": [
                  "p16"
                ],
                "label": "Récepteur"
              },
              {
                "note": [
                  "p17"
                ],
                "label": "faisceau"
              },
              {
                "note": [
                  "p18"
                ],
                "label": "Objet"
              }
            ],
            "alt": "Cellule photoélectrique : l'émetteur, à gauche, envoie un faisceau de lumière ; un objet coupe le faisceau, qui n'arrive plus au récepteur, à droite.",
            "caption": "Un objet coupe le faisceau : il est détecté."
          }
        ]
      },
      "exercises": [
        {
          "id": "7a708111-429a-45e9-91f8-b90427ed6fb1",
          "type": "mcq",
          "prompt": "Que fait un capteur ?",
          "options": [
            "Il relie la partie commande à la partie opérative",
            "Il transforme l'énergie électrique en mouvement",
            "Il contient le programme",
            "Il détecte un phénomène physique et le transforme en signal électrique"
          ],
          "answer": 3,
          "explanation": "Le **capteur** **détecte** (présence, vitesse, température…) et envoie un **signal électrique** à la partie commande."
        },
        {
          "id": "65d3ae9a-5ed1-4a51-8e81-c0056be78554",
          "type": "match",
          "prompt": "Relie chaque capteur à ce qu'il détecte.",
          "pairs": [
            {
              "left": "anémomètre",
              "right": "la vitesse du vent"
            },
            {
              "left": "cellule photoélectrique",
              "right": "la présence d'un objet"
            },
            {
              "left": "capteur de luminosité",
              "right": "la lumière du jour"
            },
            {
              "left": "capteur de niveau",
              "right": "la hauteur d'eau dans une cuve"
            },
            {
              "left": "capteur de température",
              "right": "la chaleur d'une pièce"
            }
          ],
          "explanation": "Chaque capteur réagit à une **grandeur physique** :\n- vitesse\n- présence\n- luminosité\n- niveau\n- température"
        },
        {
          "id": "e40dd698-ab80-4626-a68b-774140d198bf",
          "type": "match",
          "prompt": "Relie chaque numéro du schéma à son nom.",
          "figure": {
            "w": 14,
            "h": 5.6,
            "points": {
              "p1": [
                0.5,
                1.5,
                "hidden"
              ],
              "p2": [
                3.5,
                1.5,
                "hidden"
              ],
              "p3": [
                3.5,
                4.2,
                "hidden"
              ],
              "p4": [
                0.5,
                4.2,
                "hidden"
              ],
              "p5": [
                10.5,
                1.5,
                "hidden"
              ],
              "p6": [
                13.5,
                1.5,
                "hidden"
              ],
              "p7": [
                13.5,
                4.2,
                "hidden"
              ],
              "p8": [
                10.5,
                4.2,
                "hidden"
              ],
              "p9": [
                6.6,
                1.5,
                "hidden"
              ],
              "p10": [
                7.8,
                1.5,
                "hidden"
              ],
              "p11": [
                7.8,
                4.6,
                "hidden"
              ],
              "p12": [
                6.6,
                4.6,
                "hidden"
              ],
              "p13": [
                3.5,
                2.3,
                "hidden"
              ],
              "p14": [
                6.6,
                2.3,
                "hidden"
              ],
              "p15": [
                2,
                2.9,
                "hidden"
              ],
              "p16": [
                5.05,
                1.7,
                "hidden"
              ],
              "p17": [
                7.2,
                3.3,
                "hidden"
              ],
              "p18": [
                12,
                2.9,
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
                "fill": "grey"
              },
              {
                "segment": [
                  "p1",
                  "p2"
                ]
              },
              {
                "segment": [
                  "p2",
                  "p3"
                ]
              },
              {
                "segment": [
                  "p3",
                  "p4"
                ]
              },
              {
                "segment": [
                  "p4",
                  "p1"
                ]
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "area": [
                  "p9",
                  "p10",
                  "p11",
                  "p12"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ]
              },
              {
                "segment": [
                  "p10",
                  "p11"
                ]
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ]
              },
              {
                "segment": [
                  "p12",
                  "p9"
                ]
              },
              {
                "arrow": [
                  "p13",
                  "p14"
                ],
                "dashed": true,
                "hl": true
              },
              {
                "note": [
                  "p15"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "p16"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "p17"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "p18"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Cellule photoélectrique : à gauche le repère 1, un boîtier ; une flèche en pointillés, repère 2, part vers la droite et s'arrête sur un objet, repère 3 ; à droite le repère 4, un autre boîtier."
          },
          "pairs": [
            {
              "left": "1",
              "right": "émetteur"
            },
            {
              "left": "2",
              "right": "faisceau de lumière"
            },
            {
              "left": "3",
              "right": "objet"
            },
            {
              "left": "4",
              "right": "récepteur"
            }
          ],
          "explanation": "L'**émetteur** (1) envoie le **faisceau** (2) vers le **récepteur** (4). Ici, l'**objet** (3) coupe le faisceau."
        },
        {
          "id": "ff090722-074e-4c64-bcec-47474606068f",
          "type": "mcq",
          "prompt": "Un objet coupe le faisceau. Que se passe-t-il ?",
          "figure": {
            "w": 14,
            "h": 5.6,
            "points": {
              "p1": [
                0.5,
                1.5,
                "hidden"
              ],
              "p2": [
                3.5,
                1.5,
                "hidden"
              ],
              "p3": [
                3.5,
                4.2,
                "hidden"
              ],
              "p4": [
                0.5,
                4.2,
                "hidden"
              ],
              "p5": [
                10.5,
                1.5,
                "hidden"
              ],
              "p6": [
                13.5,
                1.5,
                "hidden"
              ],
              "p7": [
                13.5,
                4.2,
                "hidden"
              ],
              "p8": [
                10.5,
                4.2,
                "hidden"
              ],
              "p9": [
                6.6,
                1.5,
                "hidden"
              ],
              "p10": [
                7.8,
                1.5,
                "hidden"
              ],
              "p11": [
                7.8,
                4.6,
                "hidden"
              ],
              "p12": [
                6.6,
                4.6,
                "hidden"
              ],
              "p13": [
                3.5,
                2.3,
                "hidden"
              ],
              "p14": [
                6.6,
                2.3,
                "hidden"
              ],
              "p15": [
                2,
                0.8,
                "hidden"
              ],
              "p16": [
                12,
                0.8,
                "hidden"
              ],
              "p17": [
                5.05,
                1.65,
                "hidden"
              ],
              "p18": [
                7.2,
                5.15,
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
                "fill": "grey"
              },
              {
                "segment": [
                  "p1",
                  "p2"
                ]
              },
              {
                "segment": [
                  "p2",
                  "p3"
                ]
              },
              {
                "segment": [
                  "p3",
                  "p4"
                ]
              },
              {
                "segment": [
                  "p4",
                  "p1"
                ]
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "grey"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "area": [
                  "p9",
                  "p10",
                  "p11",
                  "p12"
                ],
                "fill": "brown"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ]
              },
              {
                "segment": [
                  "p10",
                  "p11"
                ]
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ]
              },
              {
                "segment": [
                  "p12",
                  "p9"
                ]
              },
              {
                "arrow": [
                  "p13",
                  "p14"
                ],
                "dashed": true,
                "hl": true
              },
              {
                "note": [
                  "p15"
                ],
                "label": "Émetteur"
              },
              {
                "note": [
                  "p16"
                ],
                "label": "Récepteur"
              },
              {
                "note": [
                  "p17"
                ],
                "label": "faisceau"
              },
              {
                "note": [
                  "p18"
                ],
                "label": "Objet"
              }
            ],
            "alt": "Cellule photoélectrique : l'émetteur, à gauche, envoie un faisceau de lumière ; un objet coupe le faisceau, qui n'arrive plus au récepteur, à droite."
          },
          "options": [
            "Le récepteur envoie de la lumière à l'émetteur",
            "Le récepteur ne reçoit plus la lumière : l'objet est détecté",
            "Le faisceau traverse l'objet",
            "L'émetteur s'éteint"
          ],
          "answer": 1,
          "explanation": "Le faisceau n'arrive plus au **récepteur** : la cellule signale la **présence** de l'objet."
        },
        {
          "id": "6246958a-3bb8-412f-9e72-736b83d905c5",
          "type": "mcq",
          "prompt": "En quoi un capteur transforme-t-il la grandeur physique qu'il détecte ?",
          "options": [
            "En lumière",
            "En chaleur",
            "En mouvement",
            "En signal électrique"
          ],
          "answer": 3,
          "explanation": "Le capteur envoie un **signal électrique** à la partie commande. Ce sont les actionneurs qui produisent mouvement, lumière ou chaleur."
        },
        {
          "id": "d4a2e480-6ef9-4969-bbd0-7621637d0bab",
          "type": "mcq",
          "prompt": "Lesquels sont des capteurs ?",
          "options": [
            "un moteur électrique",
            "une cellule photoélectrique",
            "un capteur de température",
            "un anémomètre"
          ],
          "answer": [
            1,
            2,
            3
          ],
          "explanation": "Les **capteurs** détectent. Le **moteur** agit : c'est un actionneur."
        },
        {
          "id": "e21bc90b-7df2-4754-ad34-e7a942d471d4",
          "type": "mcq",
          "prompt": "Une porte automatique s'ouvre quand quelqu'un arrive. Quel élément repère la personne ?",
          "options": [
            "La carte programmable",
            "Un capteur de présence",
            "Le moteur de la porte",
            "Le vérin"
          ],
          "answer": 1,
          "explanation": "C'est un **capteur** de présence qui détecte la personne. La carte décide, le moteur ouvre."
        },
        {
          "id": "6cbe75fe-4d1b-4d54-860a-d925a09b0325",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un capteur transforme une grandeur physique en signal ___.",
          "answers": [
            "électrique"
          ],
          "explanation": "Le capteur envoie un **signal électrique** à la partie commande."
        },
        {
          "id": "8d910773-2f60-463d-b8d1-13204f4c1125",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "anémomètre",
            "mesure",
            "la",
            "température",
            "du",
            "vent",
            "."
          ],
          "wrongIndex": 4,
          "correction": "vitesse",
          "explanation": "Un **anémomètre** mesure la **vitesse** du vent."
        }
      ]
    },
    {
      "id": "actionneurs",
      "title": "Les actionneurs et l'énergie",
      "subtitle": "Transformer une énergie en une autre",
      "icon": "⚙️",
      "color": "#15803D",
      "lesson": {
        "title": "L'actionneur agit",
        "points": [
          "Un **actionneur** est un élément de la partie opérative qui **produit un phénomène physique** à partir de l'énergie qu'il reçoit :\n- déplacer un objet\n- chauffer\n- éclairer\n- faire du bruit",
          "Il **transforme un type d'énergie en un autre** (voir le tableau).",
          "Deux mouvements :\n- **rotation** : l'objet **tourne** autour d'un axe (moteur)\n- **translation** : l'objet avance en **ligne droite** (la tige d'un vérin sort ou rentre)",
          "Un vérin **pneumatique** marche à l'**air comprimé** ; un vérin **hydraulique** marche à l'**huile** sous pression."
        ],
        "tables": [
          {
            "rows": [
              [
                "Actionneur",
                "Énergie reçue",
                "Énergie produite"
              ],
              [
                "Lampe",
                "électrique",
                "rayonnante (lumière)"
              ],
              [
                "Moteur électrique",
                "électrique",
                "mécanique"
              ],
              [
                "Vérin pneumatique",
                "pneumatique (air)",
                "mécanique"
              ],
              [
                "Vérin hydraulique",
                "hydraulique (huile)",
                "mécanique"
              ]
            ],
            "head": 1,
            "caption": "Moteur : rotation (il tourne). Vérin : translation (il pousse ou tire).",
            "alt": "Tableau des actionneurs : la lampe reçoit de l'énergie électrique et produit de l'énergie rayonnante ; le moteur électrique reçoit de l'énergie électrique et produit de l'énergie mécanique ; les vérins reçoivent de l'énergie pneumatique ou hydraulique et produisent de l'énergie mécanique."
          }
        ]
      },
      "exercises": [
        {
          "id": "843931da-ecb2-496b-8428-5637a6aaea62",
          "type": "mcq",
          "prompt": "Que fait un actionneur ?",
          "options": [
            "Il donne les consignes",
            "Il détecte un phénomène physique",
            "Il contient le programme",
            "Il transforme l'énergie qu'il reçoit pour produire une action"
          ],
          "answer": 3,
          "explanation": "L'**actionneur** transforme une énergie en une autre : il déplace, chauffe, éclaire ou fait du bruit."
        },
        {
          "id": "78836269-3489-4fc9-81c3-f0919c802627",
          "type": "match",
          "prompt": "Relie chaque actionneur à ce qu'il produit.",
          "pairs": [
            {
              "left": "lampe",
              "right": "de la lumière"
            },
            {
              "left": "moteur électrique",
              "right": "une rotation"
            },
            {
              "left": "vérin",
              "right": "une translation"
            },
            {
              "left": "sirène",
              "right": "un son"
            },
            {
              "left": "résistance chauffante",
              "right": "de la chaleur"
            }
          ],
          "explanation": "Chaque actionneur produit un phénomène physique :\n- lumière\n- mouvement (rotation ou translation)\n- son\n- chaleur"
        },
        {
          "id": "8f9045f9-209c-4d46-84db-dcbcd3f9bb5c",
          "type": "match",
          "prompt": "Relie chaque énergie à ce qui la transporte.",
          "pairs": [
            {
              "left": "énergie électrique",
              "right": "le courant électrique"
            },
            {
              "left": "énergie pneumatique",
              "right": "l'air comprimé"
            },
            {
              "left": "énergie hydraulique",
              "right": "l'huile sous pression"
            }
          ],
          "explanation": "**Pneumatique** : de l'**air** comprimé. **Hydraulique** : de l'**huile** sous pression."
        },
        {
          "id": "8efd8871-cd39-4b47-abc9-bf0c45c37d2b",
          "type": "mcq",
          "prompt": "Le moteur électrique transforme l'énergie électrique en…",
          "options": [
            "énergie mécanique de translation",
            "énergie mécanique de rotation",
            "énergie hydraulique",
            "énergie rayonnante"
          ],
          "answer": 1,
          "explanation": "Le moteur **tourne** : il produit de l'énergie **mécanique** de **rotation**. Le vérin, lui, produit une translation."
        },
        {
          "id": "4c88c135-bf97-4987-81be-89ae8b933708",
          "type": "sort",
          "prompt": "Rotation ou translation ?",
          "categories": [
            {
              "id": "rot",
              "label": "🔄 Rotation"
            },
            {
              "id": "tra",
              "label": "↔️ Translation"
            }
          ],
          "items": [
            {
              "text": "les roues du robot aspirateur tournent",
              "cat": "rot"
            },
            {
              "text": "le tambour du lave-linge tourne",
              "cat": "rot"
            },
            {
              "text": "les pales du ventilateur tournent",
              "cat": "rot"
            },
            {
              "text": "la tige du vérin sort en ligne droite",
              "cat": "tra"
            },
            {
              "text": "la porte du magasin glisse sur le côté",
              "cat": "tra"
            },
            {
              "text": "la cabine de l'ascenseur monte",
              "cat": "tra"
            }
          ],
          "explanation": "**Rotation** : l'objet tourne autour d'un axe. **Translation** : il avance en ligne droite."
        },
        {
          "id": "e18d62d0-fff8-4107-97af-373b356270e4",
          "type": "fill",
          "prompt": "Complète la case « ? » du tableau.",
          "table": {
            "rows": [
              [
                "Actionneur",
                "Énergie reçue",
                "Énergie produite"
              ],
              [
                "Lampe",
                "électrique",
                {
                  "text": "?",
                  "hl": true
                }
              ],
              [
                "Moteur électrique",
                "électrique",
                "mécanique"
              ],
              [
                "Vérin pneumatique",
                "pneumatique (air)",
                "mécanique"
              ]
            ],
            "head": 1,
            "alt": "Tableau des actionneurs, avec une case à trouver (?) : l'énergie produite par la lampe."
          },
          "sentence": "Une lampe transforme l'énergie électrique en énergie ___.",
          "answers": [
            "rayonnante",
            "lumineuse"
          ],
          "explanation": "La lampe produit de la lumière : de l'énergie **rayonnante** (on dit aussi lumineuse).",
          "hint": "Elle produit de la lumière."
        },
        {
          "id": "c0e15e73-a974-492c-8dec-dd7d3de1c395",
          "type": "sort",
          "prompt": "Capteur ou actionneur ?",
          "categories": [
            {
              "id": "cap",
              "label": "📡 Capteur"
            },
            {
              "id": "act",
              "label": "⚙️ Actionneur"
            }
          ],
          "items": [
            {
              "text": "cellule photoélectrique",
              "cat": "cap"
            },
            {
              "text": "anémomètre",
              "cat": "cap"
            },
            {
              "text": "capteur de température",
              "cat": "cap"
            },
            {
              "text": "moteur électrique",
              "cat": "act"
            },
            {
              "text": "vérin pneumatique",
              "cat": "act"
            },
            {
              "text": "lampe",
              "cat": "act"
            },
            {
              "text": "sirène",
              "cat": "act"
            }
          ],
          "explanation": "Le **capteur** détecte (il informe). L'**actionneur** agit : il bouge, éclaire ou sonne."
        },
        {
          "id": "08a2151e-6742-49bc-912a-2d171b1861dd",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Un",
            "vérin",
            "transforme",
            "l'énergie",
            "pneumatique",
            "en",
            "énergie",
            "mécanique",
            "de",
            "rotation",
            "."
          ],
          "wrongIndex": 9,
          "correction": "translation",
          "explanation": "La tige du vérin sort en ligne droite : c'est une **translation**. La rotation, c'est le moteur."
        },
        {
          "id": "9a71ffb4-a13b-473d-ad5e-c1f47f734291",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Un actionneur transforme un type d'___ en un autre.",
          "answers": [
            "énergie"
          ],
          "explanation": "L'actionneur transforme un type d'**énergie** en un autre : électrique en mécanique, par exemple."
        }
      ]
    },
    {
      "id": "echanges",
      "title": "Les échanges d'informations",
      "subtitle": "Consigne, ordre, compte rendu, signal",
      "icon": "🔁",
      "color": "#7C3AED",
      "lesson": {
        "title": "Qui parle à qui ?",
        "points": [
          "Le programme de la partie commande contrôle tous les échanges :\n- l'opérateur donne des **consignes** à la PC\n- la PC envoie des **ordres** à la PO\n- les actionneurs **produisent** un phénomène physique\n- les capteurs le **détectent**\n- la PO envoie des **comptes rendus** à la PC\n- la PC envoie des **signaux** à l'opérateur",
          "Deux dialogues :\n- **dialogue d'exploitation** : entre l'opérateur et la partie commande\n- **dialogue de fonctionnement** : entre la partie commande et la partie opérative",
          "Exemple, l'**ascenseur** :\n- consigne : on appuie sur le bouton d'appel\n- ordre : le moteur doit démarrer\n- production : la cabine monte ou descend\n- compte rendu : un capteur détecte la position de la cabine\n- signal : un voyant indique le déplacement"
        ],
        "figures": [
          {
            "w": 16,
            "h": 9.4,
            "points": {
              "p1": [
                3,
                5,
                "hidden"
              ],
              "p2": [
                13,
                5,
                "hidden"
              ],
              "p3": [
                13,
                6.8,
                "hidden"
              ],
              "p4": [
                3,
                6.8,
                "hidden"
              ],
              "p5": [
                4.5,
                0.1,
                "hidden"
              ],
              "p6": [
                11.5,
                0.1,
                "hidden"
              ],
              "p7": [
                11.5,
                1.3,
                "hidden"
              ],
              "p8": [
                4.5,
                1.3,
                "hidden"
              ],
              "p9": [
                3.5,
                2.7,
                "hidden"
              ],
              "p10": [
                12.5,
                2.7,
                "hidden"
              ],
              "p11": [
                12.5,
                3.9,
                "hidden"
              ],
              "p12": [
                3.5,
                3.9,
                "hidden"
              ],
              "p13": [
                3.5,
                5.3,
                "hidden"
              ],
              "p14": [
                7.5,
                5.3,
                "hidden"
              ],
              "p15": [
                7.5,
                6.5,
                "hidden"
              ],
              "p16": [
                3.5,
                6.5,
                "hidden"
              ],
              "p17": [
                8.5,
                5.3,
                "hidden"
              ],
              "p18": [
                12.5,
                5.3,
                "hidden"
              ],
              "p19": [
                12.5,
                6.5,
                "hidden"
              ],
              "p20": [
                8.5,
                6.5,
                "hidden"
              ],
              "p21": [
                3.5,
                8,
                "hidden"
              ],
              "p22": [
                12.5,
                8,
                "hidden"
              ],
              "p23": [
                12.5,
                9.2,
                "hidden"
              ],
              "p24": [
                3.5,
                9.2,
                "hidden"
              ],
              "p25": [
                8,
                0.7,
                "hidden"
              ],
              "p26": [
                8,
                3.3,
                "hidden"
              ],
              "p27": [
                5.5,
                5.9,
                "hidden"
              ],
              "p28": [
                10.5,
                5.9,
                "hidden"
              ],
              "p29": [
                8,
                8.6,
                "hidden"
              ],
              "p30": [
                5.5,
                1.3,
                "hidden"
              ],
              "p31": [
                5.5,
                2.7,
                "hidden"
              ],
              "p32": [
                5.5,
                3.9,
                "hidden"
              ],
              "p33": [
                5.5,
                5.3,
                "hidden"
              ],
              "p34": [
                5.5,
                6.5,
                "hidden"
              ],
              "p35": [
                5.5,
                8,
                "hidden"
              ],
              "p36": [
                10.5,
                8,
                "hidden"
              ],
              "p37": [
                10.5,
                6.5,
                "hidden"
              ],
              "p38": [
                10.5,
                5.3,
                "hidden"
              ],
              "p39": [
                10.5,
                3.9,
                "hidden"
              ],
              "p40": [
                10.5,
                2.7,
                "hidden"
              ],
              "p41": [
                10.5,
                1.3,
                "hidden"
              ],
              "p42": [
                3.79,
                2,
                "hidden"
              ],
              "p43": [
                4.3,
                4.6,
                "hidden"
              ],
              "p44": [
                3.45,
                7.25,
                "hidden"
              ],
              "p45": [
                11.87,
                2,
                "hidden"
              ],
              "p46": [
                12.89,
                4.6,
                "hidden"
              ],
              "p47": [
                12.38,
                7.25,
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
                "fill": "green"
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "area": [
                  "p9",
                  "p10",
                  "p11",
                  "p12"
                ],
                "fill": "blue"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ]
              },
              {
                "segment": [
                  "p10",
                  "p11"
                ]
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ]
              },
              {
                "segment": [
                  "p12",
                  "p9"
                ]
              },
              {
                "area": [
                  "p13",
                  "p14",
                  "p15",
                  "p16"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p13",
                  "p14"
                ]
              },
              {
                "segment": [
                  "p14",
                  "p15"
                ]
              },
              {
                "segment": [
                  "p15",
                  "p16"
                ]
              },
              {
                "segment": [
                  "p16",
                  "p13"
                ]
              },
              {
                "area": [
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p17",
                  "p18"
                ]
              },
              {
                "segment": [
                  "p18",
                  "p19"
                ]
              },
              {
                "segment": [
                  "p19",
                  "p20"
                ]
              },
              {
                "segment": [
                  "p20",
                  "p17"
                ]
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "p21",
                  "p22"
                ]
              },
              {
                "segment": [
                  "p22",
                  "p23"
                ]
              },
              {
                "segment": [
                  "p23",
                  "p24"
                ]
              },
              {
                "segment": [
                  "p24",
                  "p21"
                ]
              },
              {
                "note": [
                  "p25"
                ],
                "label": "Opérateur"
              },
              {
                "note": [
                  "p26"
                ],
                "label": "Partie commande"
              },
              {
                "note": [
                  "p27"
                ],
                "label": "Actionneur"
              },
              {
                "note": [
                  "p28"
                ],
                "label": "Capteur"
              },
              {
                "note": [
                  "p29"
                ],
                "label": "Phénomène physique"
              },
              {
                "arrow": [
                  "p30",
                  "p31"
                ]
              },
              {
                "arrow": [
                  "p32",
                  "p33"
                ]
              },
              {
                "arrow": [
                  "p34",
                  "p35"
                ]
              },
              {
                "arrow": [
                  "p36",
                  "p37"
                ]
              },
              {
                "arrow": [
                  "p38",
                  "p39"
                ]
              },
              {
                "arrow": [
                  "p40",
                  "p41"
                ]
              },
              {
                "note": [
                  "p42"
                ],
                "label": "consigne",
                "hl": true
              },
              {
                "note": [
                  "p43"
                ],
                "label": "ordre",
                "hl": true
              },
              {
                "note": [
                  "p44"
                ],
                "label": "production",
                "hl": true
              },
              {
                "note": [
                  "p45"
                ],
                "label": "signal",
                "hl": true
              },
              {
                "note": [
                  "p46"
                ],
                "label": "compte rendu",
                "hl": true
              },
              {
                "note": [
                  "p47"
                ],
                "label": "détection",
                "hl": true
              }
            ],
            "alt": "Schéma de principe : l'opérateur donne une consigne à la partie commande, qui envoie un ordre à l'actionneur ; l'actionneur produit un phénomène physique ; le capteur le détecte et envoie un compte rendu à la partie commande, qui envoie un signal à l'opérateur.",
            "legend": [
              {
                "fill": "green",
                "label": "partie opérative"
              }
            ]
          }
        ]
      },
      "exercises": [
        {
          "id": "e4ea913f-f5d5-45d8-bea0-bbc555605cba",
          "type": "match",
          "prompt": "Relie chaque numéro du schéma à son nom.",
          "figure": {
            "w": 16,
            "h": 9.4,
            "points": {
              "p1": [
                3,
                5,
                "hidden"
              ],
              "p2": [
                13,
                5,
                "hidden"
              ],
              "p3": [
                13,
                6.8,
                "hidden"
              ],
              "p4": [
                3,
                6.8,
                "hidden"
              ],
              "p5": [
                4.5,
                0.1,
                "hidden"
              ],
              "p6": [
                11.5,
                0.1,
                "hidden"
              ],
              "p7": [
                11.5,
                1.3,
                "hidden"
              ],
              "p8": [
                4.5,
                1.3,
                "hidden"
              ],
              "p9": [
                3.5,
                2.7,
                "hidden"
              ],
              "p10": [
                12.5,
                2.7,
                "hidden"
              ],
              "p11": [
                12.5,
                3.9,
                "hidden"
              ],
              "p12": [
                3.5,
                3.9,
                "hidden"
              ],
              "p13": [
                3.5,
                5.3,
                "hidden"
              ],
              "p14": [
                7.5,
                5.3,
                "hidden"
              ],
              "p15": [
                7.5,
                6.5,
                "hidden"
              ],
              "p16": [
                3.5,
                6.5,
                "hidden"
              ],
              "p17": [
                8.5,
                5.3,
                "hidden"
              ],
              "p18": [
                12.5,
                5.3,
                "hidden"
              ],
              "p19": [
                12.5,
                6.5,
                "hidden"
              ],
              "p20": [
                8.5,
                6.5,
                "hidden"
              ],
              "p21": [
                3.5,
                8,
                "hidden"
              ],
              "p22": [
                12.5,
                8,
                "hidden"
              ],
              "p23": [
                12.5,
                9.2,
                "hidden"
              ],
              "p24": [
                3.5,
                9.2,
                "hidden"
              ],
              "p25": [
                8,
                0.7,
                "hidden"
              ],
              "p26": [
                8,
                3.3,
                "hidden"
              ],
              "p27": [
                5.5,
                5.9,
                "hidden"
              ],
              "p28": [
                10.5,
                5.9,
                "hidden"
              ],
              "p29": [
                8,
                8.6,
                "hidden"
              ],
              "p30": [
                5.5,
                1.3,
                "hidden"
              ],
              "p31": [
                5.5,
                2.7,
                "hidden"
              ],
              "p32": [
                5.5,
                3.9,
                "hidden"
              ],
              "p33": [
                5.5,
                5.3,
                "hidden"
              ],
              "p34": [
                5.5,
                6.5,
                "hidden"
              ],
              "p35": [
                5.5,
                8,
                "hidden"
              ],
              "p36": [
                10.5,
                8,
                "hidden"
              ],
              "p37": [
                10.5,
                6.5,
                "hidden"
              ],
              "p38": [
                10.5,
                5.3,
                "hidden"
              ],
              "p39": [
                10.5,
                3.9,
                "hidden"
              ],
              "p40": [
                10.5,
                2.7,
                "hidden"
              ],
              "p41": [
                10.5,
                1.3,
                "hidden"
              ],
              "p42": [
                4.9,
                2,
                "hidden"
              ],
              "p43": [
                4.9,
                4.6,
                "hidden"
              ],
              "p44": [
                4.9,
                7.25,
                "hidden"
              ],
              "p45": [
                11.1,
                2,
                "hidden"
              ],
              "p46": [
                11.1,
                4.6,
                "hidden"
              ],
              "p47": [
                11.1,
                7.25,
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
                "fill": "green"
              },
              {
                "area": [
                  "p5",
                  "p6",
                  "p7",
                  "p8"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p5",
                  "p6"
                ]
              },
              {
                "segment": [
                  "p6",
                  "p7"
                ]
              },
              {
                "segment": [
                  "p7",
                  "p8"
                ]
              },
              {
                "segment": [
                  "p8",
                  "p5"
                ]
              },
              {
                "area": [
                  "p9",
                  "p10",
                  "p11",
                  "p12"
                ],
                "fill": "blue"
              },
              {
                "segment": [
                  "p9",
                  "p10"
                ]
              },
              {
                "segment": [
                  "p10",
                  "p11"
                ]
              },
              {
                "segment": [
                  "p11",
                  "p12"
                ]
              },
              {
                "segment": [
                  "p12",
                  "p9"
                ]
              },
              {
                "area": [
                  "p13",
                  "p14",
                  "p15",
                  "p16"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p13",
                  "p14"
                ]
              },
              {
                "segment": [
                  "p14",
                  "p15"
                ]
              },
              {
                "segment": [
                  "p15",
                  "p16"
                ]
              },
              {
                "segment": [
                  "p16",
                  "p13"
                ]
              },
              {
                "area": [
                  "p17",
                  "p18",
                  "p19",
                  "p20"
                ],
                "fill": "sand"
              },
              {
                "segment": [
                  "p17",
                  "p18"
                ]
              },
              {
                "segment": [
                  "p18",
                  "p19"
                ]
              },
              {
                "segment": [
                  "p19",
                  "p20"
                ]
              },
              {
                "segment": [
                  "p20",
                  "p17"
                ]
              },
              {
                "area": [
                  "p21",
                  "p22",
                  "p23",
                  "p24"
                ],
                "fill": "orange"
              },
              {
                "segment": [
                  "p21",
                  "p22"
                ]
              },
              {
                "segment": [
                  "p22",
                  "p23"
                ]
              },
              {
                "segment": [
                  "p23",
                  "p24"
                ]
              },
              {
                "segment": [
                  "p24",
                  "p21"
                ]
              },
              {
                "note": [
                  "p25"
                ],
                "label": "Opérateur"
              },
              {
                "note": [
                  "p26"
                ],
                "label": "Partie commande"
              },
              {
                "note": [
                  "p27"
                ],
                "label": "Actionneur"
              },
              {
                "note": [
                  "p28"
                ],
                "label": "Capteur"
              },
              {
                "note": [
                  "p29"
                ],
                "label": "Phénomène physique"
              },
              {
                "arrow": [
                  "p30",
                  "p31"
                ]
              },
              {
                "arrow": [
                  "p32",
                  "p33"
                ]
              },
              {
                "arrow": [
                  "p34",
                  "p35"
                ]
              },
              {
                "arrow": [
                  "p36",
                  "p37"
                ]
              },
              {
                "arrow": [
                  "p38",
                  "p39"
                ]
              },
              {
                "arrow": [
                  "p40",
                  "p41"
                ]
              },
              {
                "note": [
                  "p42"
                ],
                "label": "1",
                "hl": true
              },
              {
                "note": [
                  "p43"
                ],
                "label": "2",
                "hl": true
              },
              {
                "note": [
                  "p44"
                ],
                "label": "3",
                "hl": true
              },
              {
                "note": [
                  "p45"
                ],
                "label": "6",
                "hl": true
              },
              {
                "note": [
                  "p46"
                ],
                "label": "5",
                "hl": true
              },
              {
                "note": [
                  "p47"
                ],
                "label": "4",
                "hl": true
              }
            ],
            "alt": "Schéma de principe, de haut en bas : opérateur, partie commande, partie opérative (actionneur à gauche, capteur à droite), phénomène physique. Six flèches numérotées : 1, 2, 3 descendent à gauche ; 4, 5, 6 remontent à droite.",
            "legend": [
              {
                "fill": "green",
                "label": "partie opérative"
              }
            ]
          },
          "pairs": [
            {
              "left": "1",
              "right": "consigne"
            },
            {
              "left": "2",
              "right": "ordre"
            },
            {
              "left": "3",
              "right": "production"
            },
            {
              "left": "4",
              "right": "détection"
            },
            {
              "left": "5",
              "right": "compte rendu"
            },
            {
              "left": "6",
              "right": "signal"
            }
          ],
          "explanation": "À gauche, on descend :\n- 1 **consigne**\n- 2 **ordre**\n- 3 **production**\nÀ droite, on remonte :\n- 4 **détection**\n- 5 **compte rendu**\n- 6 **signal**"
        },
        {
          "id": "32713709-966b-4707-9201-b64432ad4fd0",
          "type": "mcq",
          "prompt": "Qui donne les consignes à la partie commande ?",
          "options": [
            "Le phénomène physique",
            "L'actionneur",
            "Le capteur",
            "L'opérateur"
          ],
          "answer": 3,
          "explanation": "L'**opérateur** (l'utilisateur) donne les **consignes**, par exemple en appuyant sur un bouton."
        },
        {
          "id": "3202be90-10a2-428c-be88-7e0bec94526b",
          "type": "match",
          "prompt": "Ascenseur : relie chaque échange à ce qui se passe.",
          "pairs": [
            {
              "left": "consigne",
              "right": "on appuie sur le bouton d'appel"
            },
            {
              "left": "ordre",
              "right": "le moteur doit démarrer"
            },
            {
              "left": "production",
              "right": "la cabine monte ou descend"
            },
            {
              "left": "compte rendu",
              "right": "un capteur repère la cabine"
            },
            {
              "left": "signal",
              "right": "un voyant montre le déplacement"
            }
          ],
          "explanation": "Dans l'ascenseur, la **consigne** vient de l'humain, l'**ordre** va au moteur, le **compte rendu** vient du capteur, le **signal** revient à l'humain."
        },
        {
          "id": "1d6b89d8-dea2-4487-ab19-2c7f638d4389",
          "type": "order",
          "prompt": "Ascenseur : remets les échanges dans l'ordre.",
          "words": [
            "Appui sur le bouton d'appel",
            "Ordre au moteur",
            "La cabine se déplace",
            "Le capteur repère la cabine",
            "Le voyant indique le déplacement"
          ],
          "translation": "Consigne, ordre, production, détection et compte rendu, signal.",
          "explanation": "L'information fait une boucle : **consigne** → **ordre** → **production** → **détection** et **compte rendu** → **signal**."
        },
        {
          "id": "815c70f6-70f1-4247-beee-f9d709032fbf",
          "type": "sort",
          "prompt": "Dialogue d'exploitation ou dialogue de fonctionnement ?",
          "categories": [
            {
              "id": "exp",
              "label": "🧑 Exploitation (opérateur ↔ PC)"
            },
            {
              "id": "fon",
              "label": "⚙️ Fonctionnement (PC ↔ PO)"
            }
          ],
          "items": [
            {
              "text": "une consigne",
              "cat": "exp"
            },
            {
              "text": "un signal",
              "cat": "exp"
            },
            {
              "text": "l'appui sur le bouton d'appel",
              "cat": "exp"
            },
            {
              "text": "un ordre",
              "cat": "fon"
            },
            {
              "text": "un compte rendu",
              "cat": "fon"
            },
            {
              "text": "le capteur informe la partie commande",
              "cat": "fon"
            }
          ],
          "explanation": "**Exploitation** : entre l'opérateur et la PC (consignes, signaux). **Fonctionnement** : entre la PC et la PO (ordres, comptes rendus)."
        },
        {
          "id": "ba24b2c8-5c21-4f65-b1f2-e21ed307d071",
          "type": "mcq",
          "prompt": "Entre qui s'établit le dialogue de fonctionnement ?",
          "options": [
            "Entre la partie commande et la partie opérative",
            "Entre l'opérateur et la partie commande",
            "Entre l'opérateur et la partie opérative",
            "Entre le capteur et le phénomène physique"
          ],
          "answer": 0,
          "explanation": "Le dialogue de **fonctionnement** relie la **PC** et la **PO**. Le dialogue d'exploitation relie l'opérateur et la PC."
        },
        {
          "id": "043caa76-7356-4397-b3a6-c794047a9aa5",
          "type": "mcq",
          "prompt": "Tu appuies sur la télécommande du portail. Qu'envoies-tu au système ?",
          "options": [
            "Un compte rendu",
            "Une consigne",
            "Un ordre",
            "Un signal"
          ],
          "answer": 1,
          "explanation": "L'opérateur donne une **consigne** à la partie commande, grâce à l'interface humain-machine (la télécommande)."
        },
        {
          "id": "b76336b6-dd14-4d74-a742-b4be30154f79",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "La partie commande envoie des ___ à la partie opérative.",
          "answers": [
            "ordres"
          ],
          "explanation": "La PC envoie des **ordres** à la PO. La PO lui répond par des comptes rendus."
        },
        {
          "id": "0291cd56-ac3c-4013-9b0b-a2b04be680bd",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "capteur",
            "envoie",
            "un",
            "ordre",
            "à",
            "la",
            "partie",
            "commande",
            "."
          ],
          "wrongIndex": 4,
          "correction": "compte rendu",
          "explanation": "Le capteur envoie un **compte rendu** à la partie commande. Les ordres vont dans l'autre sens."
        }
      ]
    },
    {
      "id": "cycles",
      "title": "Cycle ouvert ou cycle fermé",
      "subtitle": "Tenir compte de ce qui se passe autour",
      "icon": "🔄",
      "color": "#0369A1",
      "lesson": {
        "title": "Deux modes de commande",
        "points": [
          "**Cycle ouvert** : les opérations s'exécutent **sans tenir compte de l'environnement**. Exemple : des feux de carrefour qui changent de la même façon jour et nuit, même sans voiture ni piéton.",
          "**Cycle fermé** : les opérations **tiennent compte de l'environnement**, grâce aux **comptes rendus des capteurs**. Exemple : la barrière d'un passage à niveau ne se lève que si le train est bien passé.",
          "Pour reconnaître un cycle fermé, cherche le **capteur** qui observe ce qui se passe autour."
        ]
      },
      "exercises": [
        {
          "id": "c48e0c2f-8a53-4d38-8208-65cfab66f02a",
          "type": "mcq",
          "prompt": "En cycle ouvert, le système…",
          "options": [
            "ne s'arrête jamais",
            "tient compte des comptes rendus des capteurs",
            "attend toujours une consigne avant chaque opération",
            "fait ses opérations sans tenir compte de ce qui se passe autour"
          ],
          "answer": 3,
          "explanation": "En **cycle ouvert**, le système suit son programme **sans tenir compte** de l'environnement."
        },
        {
          "id": "21043d02-0756-474a-a5a0-3d59e4539ce0",
          "type": "sort",
          "prompt": "Cycle ouvert ou cycle fermé ?",
          "categories": [
            {
              "id": "ouv",
              "label": "⭕ Cycle ouvert"
            },
            {
              "id": "fer",
              "label": "🔁 Cycle fermé"
            }
          ],
          "items": [
            {
              "text": "des feux qui changent toutes les 30 s, même sans voiture",
              "cat": "ouv"
            },
            {
              "text": "une sonnerie qui sonne chaque jour à 11 h 30",
              "cat": "ouv"
            },
            {
              "text": "un arrosage qui démarre à 20 h, même s'il pleut",
              "cat": "ouv"
            },
            {
              "text": "une barrière qui attend que le train soit passé",
              "cat": "fer"
            },
            {
              "text": "une porte qui s'ouvre quand quelqu'un arrive",
              "cat": "fer"
            },
            {
              "text": "une lumière qui s'allume quand un détecteur sent un mouvement",
              "cat": "fer"
            },
            {
              "text": "un robot aspirateur qui recule quand il touche un obstacle",
              "cat": "fer"
            }
          ],
          "explanation": "**Cycle fermé** : un **capteur** observe l'environnement (train, personne, mouvement, obstacle). **Cycle ouvert** : seulement l'heure ou une durée fixe."
        },
        {
          "id": "55065e9c-7d7a-4f85-b84b-5b1a7c4fe746",
          "type": "mcq",
          "prompt": "Pourquoi la barrière d'un passage à niveau fonctionne-t-elle en cycle fermé ?",
          "options": [
            "Elle ne se lève que si un capteur indique que le train est passé",
            "Elle est levée à la main par un opérateur",
            "Elle se lève toutes les 10 minutes",
            "Elle reste toujours baissée"
          ],
          "answer": 0,
          "explanation": "Le système **tient compte** de l'environnement grâce au **compte rendu** d'un capteur : c'est un **cycle fermé**."
        },
        {
          "id": "c964c2ca-b6a8-48b2-b7e5-80fcfb62543b",
          "type": "mcq",
          "prompt": "Des feux de carrefour changent toutes les 30 s, jour et nuit. Que faut-il ajouter pour qu'ils marchent en cycle fermé ?",
          "options": [
            "Des capteurs qui détectent les voitures et les piétons",
            "Un feu de plus",
            "Un bouton pour les éteindre la nuit",
            "Une minuterie plus rapide"
          ],
          "answer": 0,
          "explanation": "Avec des **capteurs**, les feux tiennent compte du trafic : le système passe en **cycle fermé**."
        },
        {
          "id": "f3184331-1706-4745-8d53-c26ec4e41d7c",
          "type": "mcq",
          "prompt": "En cycle fermé, comment le système sait-il ce qui se passe autour de lui ?",
          "options": [
            "Grâce aux ordres envoyés aux actionneurs",
            "Grâce à une horloge",
            "Grâce aux comptes rendus des capteurs",
            "Grâce à l'énergie pneumatique"
          ],
          "answer": 2,
          "explanation": "Les **capteurs** observent l'environnement et envoient leurs **comptes rendus** à la partie commande."
        },
        {
          "id": "7756c402-aa58-4dfa-a5dd-081ed209acb6",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Une porte qui s'ouvre seulement quand un capteur détecte quelqu'un fonctionne en cycle ___.",
          "answers": [
            "fermé"
          ],
          "explanation": "Le capteur informe la partie commande de ce qui se passe : c'est un cycle **fermé**."
        },
        {
          "id": "1314c976-ffcd-49fd-9062-78cd036aa014",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "En",
            "cycle",
            "ouvert",
            ",",
            "le",
            "système",
            "tient",
            "compte",
            "des",
            "comptes",
            "rendus",
            "des",
            "capteurs",
            "."
          ],
          "wrongIndex": 2,
          "correction": "fermé",
          "explanation": "C'est en cycle **fermé** que le système tient compte des capteurs. En cycle ouvert, il ne regarde pas autour de lui."
        }
      ]
    },
    {
      "id": "controle",
      "title": "Le contrôle",
      "subtitle": "Tous les systèmes automatisés, sans indice",
      "icon": "🏆",
      "color": "#B45309",
      "draw": 12,
      "lesson": {
        "title": "Prêt pour le contrôle ?",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "À revoir :\n- système mécanique ou automatique, pourquoi automatiser\n- partie commande, partie opérative, interfaces\n- capteurs, actionneurs et énergies\n- consigne, ordre, compte rendu, signal\n- cycle ouvert, cycle fermé"
        ]
      },
      "exercises": [
        {
          "id": "49f85c5b-02d4-4f26-ad36-1a2aa8313dd4",
          "type": "question",
          "prompt": "Dans quel type de système l'utilisateur commande-t-il lui-même chaque opération ?",
          "answers": [
            "mécanique",
            "système mécanique",
            "un système mécanique"
          ],
          "explanation": "Dans un système **mécanique**, l'utilisateur commande chaque opération."
        },
        {
          "id": "418ab530-157c-4773-91e2-937d54b47f2d",
          "type": "question",
          "prompt": "Comment appelle-t-on un système qui exécute toujours le même cycle de travail après avoir reçu les consignes d'un opérateur ?",
          "answers": [
            "automatique",
            "système automatique",
            "un système automatique",
            "automatisé",
            "système automatisé",
            "un système automatisé"
          ],
          "explanation": "C'est un système **automatique**."
        },
        {
          "id": "3f7e4489-e802-4d6b-be4d-783ce958821d",
          "type": "question",
          "prompt": "Dans un embouteillage automatisé, quelle opération vient entre le remplissage et l'étiquetage ?",
          "answers": [
            "capsulage",
            "le capsulage",
            "capsuler",
            "poser la capsule",
            "la pose de la capsule"
          ],
          "explanation": "Remplissage, **capsulage**, puis étiquetage."
        },
        {
          "id": "345a83da-4961-4040-9f56-1f343880ba0a",
          "type": "question",
          "prompt": "On automatise les travaux pénibles, répétitifs, dangereux, et ceux des endroits… (exemple : un réacteur nucléaire) ?",
          "answers": [
            "inaccessibles",
            "inaccessible"
          ],
          "explanation": "On automatise aussi le travail dans les endroits **inaccessibles**."
        },
        {
          "id": "ff919b10-0d6d-454a-93ea-ddd1e218071c",
          "type": "question",
          "prompt": "Quelle partie d'un système automatisé est son « cerveau » ?",
          "answers": [
            "partie commande",
            "la partie commande",
            "PC",
            "la PC"
          ],
          "explanation": "La **partie commande** contient le programme et donne les ordres."
        },
        {
          "id": "72ea5512-c584-4877-a2b9-f95949bb5649",
          "type": "question",
          "prompt": "Quelle partie d'un système automatisé réalise les actions (bouger, éclairer, chauffer) ?",
          "answers": [
            "partie opérative",
            "la partie opérative",
            "PO",
            "la PO"
          ],
          "explanation": "La **partie opérative** réalise les actions."
        },
        {
          "id": "6d25c121-27a9-4b06-aea9-eeafd989adbb",
          "type": "question",
          "prompt": "Dans un robot aspirateur, la partie commande est une carte… ?",
          "answers": [
            "électronique",
            "carte électronique",
            "une carte électronique",
            "la carte électronique"
          ],
          "explanation": "Une **carte électronique** et son programme."
        },
        {
          "id": "725b9a85-b426-4ce0-9693-3ccf86af3788",
          "type": "question",
          "prompt": "Quel objet sert de « traducteur » entre la partie commande et la partie opérative ?",
          "answers": [
            "interface programmable",
            "l'interface programmable",
            "une interface programmable"
          ],
          "explanation": "L'**interface programmable** relie la PC et la PO."
        },
        {
          "id": "074db974-027f-4f06-9b82-aff1bf9cb198",
          "type": "question",
          "prompt": "La télécommande permet à l'humain de dialoguer avec le système. C'est une interface… ?",
          "answers": [
            "humain-machine",
            "interface humain-machine",
            "une interface humain-machine",
            "homme-machine",
            "IHM"
          ],
          "explanation": "Une interface **humain-machine** (IHM)."
        },
        {
          "id": "53f4d014-f2dc-464b-a39b-5fb79e61149a",
          "type": "question",
          "prompt": "Avec quoi fonctionne un vérin pneumatique ?",
          "answers": [
            "air",
            "l'air",
            "de l'air",
            "air comprimé",
            "l'air comprimé",
            "de l'air comprimé"
          ],
          "explanation": "Un vérin **pneumatique** fonctionne à l'**air** comprimé."
        },
        {
          "id": "a5570ba3-a7d5-4110-860c-22288e598097",
          "type": "question",
          "prompt": "Avec quoi fonctionne un vérin hydraulique ?",
          "answers": [
            "huile",
            "l'huile",
            "de l'huile",
            "huile sous pression",
            "de l'huile sous pression"
          ],
          "explanation": "Un vérin **hydraulique** fonctionne à l'**huile** sous pression."
        },
        {
          "id": "773cb825-707c-4efd-9a4c-a79faefd995c",
          "type": "question",
          "prompt": "Comment appelle-t-on l'élément qui détecte un phénomène physique ?",
          "answers": [
            "capteur",
            "un capteur",
            "le capteur"
          ],
          "explanation": "Le **capteur** détecte un phénomène physique."
        },
        {
          "id": "95af8288-2f23-4c55-b083-0b99b4cedea6",
          "type": "question",
          "prompt": "Un capteur transforme une grandeur physique en signal… ?",
          "answers": [
            "électrique",
            "signal électrique",
            "un signal électrique"
          ],
          "explanation": "En **signal électrique**, pour la partie commande."
        },
        {
          "id": "8684dea1-7815-4c38-a5a4-0886bd17701d",
          "type": "question",
          "prompt": "Que mesure un anémomètre ?",
          "answers": [
            "la vitesse du vent",
            "vitesse du vent",
            "la vitesse",
            "vitesse"
          ],
          "explanation": "L'anémomètre mesure la **vitesse du vent**."
        },
        {
          "id": "b5acefb5-1c07-431d-8993-8cef4e4c495c",
          "type": "question",
          "prompt": "Quel capteur utilise un émetteur, un faisceau de lumière et un récepteur ?",
          "answers": [
            "cellule photoélectrique",
            "une cellule photoélectrique",
            "la cellule photoélectrique"
          ],
          "explanation": "La **cellule photoélectrique**."
        },
        {
          "id": "6c448ba0-02bb-4947-abb4-40cfa742d687",
          "type": "question",
          "prompt": "Un objet coupe le faisceau d'une cellule photoélectrique. Quelle partie ne reçoit plus la lumière ?",
          "answers": [
            "récepteur",
            "le récepteur"
          ],
          "explanation": "Le **récepteur** ne reçoit plus la lumière : l'objet est détecté."
        },
        {
          "id": "f2687636-fa4e-493c-922e-796c49801874",
          "type": "question",
          "prompt": "Comment appelle-t-on l'élément qui transforme l'énergie qu'il reçoit pour produire une action ?",
          "answers": [
            "actionneur",
            "un actionneur",
            "l'actionneur"
          ],
          "explanation": "L'**actionneur** (moteur, vérin, lampe…)."
        },
        {
          "id": "191fe78d-4160-4b56-b710-7ac4cbc1ad2a",
          "type": "question",
          "prompt": "Une lampe transforme l'énergie électrique en énergie… ?",
          "answers": [
            "rayonnante",
            "énergie rayonnante",
            "lumineuse",
            "énergie lumineuse"
          ],
          "explanation": "En énergie **rayonnante** (la lumière)."
        },
        {
          "id": "4084d039-47f7-4746-90cf-6f07f1738e09",
          "type": "question",
          "prompt": "Le moteur électrique produit-il une rotation ou une translation ?",
          "answers": [
            "rotation",
            "une rotation"
          ],
          "explanation": "Le moteur tourne : **rotation**."
        },
        {
          "id": "d5078c60-0724-4466-8644-e0a6574f796c",
          "type": "question",
          "prompt": "La tige d'un vérin produit-elle une rotation ou une translation ?",
          "answers": [
            "translation",
            "une translation"
          ],
          "explanation": "La tige du vérin sort en ligne droite : **translation**."
        },
        {
          "id": "ddf0b876-a5ed-4792-9ef8-9a4f741db991",
          "type": "question",
          "prompt": "Comment appelle-t-on l'information que l'opérateur donne à la partie commande ?",
          "answers": [
            "consigne",
            "une consigne",
            "la consigne",
            "des consignes",
            "les consignes"
          ],
          "explanation": "L'opérateur donne une **consigne**."
        },
        {
          "id": "41cf0608-dcbb-4349-9d47-364faa0da1f2",
          "type": "question",
          "prompt": "Comment appelle-t-on ce que la partie commande envoie à la partie opérative ?",
          "answers": [
            "ordre",
            "un ordre",
            "l'ordre",
            "des ordres",
            "les ordres"
          ],
          "explanation": "La partie commande envoie des **ordres**."
        },
        {
          "id": "d050928c-1ceb-4714-be09-544b77697ba0",
          "type": "question",
          "prompt": "Comment appelle-t-on l'information que la partie opérative (les capteurs) renvoie à la partie commande ?",
          "answers": [
            "compte rendu",
            "compte-rendu",
            "un compte rendu",
            "un compte-rendu",
            "le compte rendu",
            "le compte-rendu",
            "comptes rendus",
            "comptes-rendus",
            "des comptes rendus",
            "des comptes-rendus"
          ],
          "explanation": "Un **compte rendu**."
        },
        {
          "id": "83c7eff4-3a9d-45fb-b64e-858b2a1e4ea4",
          "type": "question",
          "prompt": "Dans un ascenseur, un voyant indique le déplacement de la cabine. Est-ce une consigne ou un signal ?",
          "answers": [
            "signal",
            "un signal"
          ],
          "explanation": "Le voyant informe l'humain : c'est un **signal**."
        },
        {
          "id": "ae69e617-1dd1-4916-baa8-2c9a2c4158d1",
          "type": "question",
          "prompt": "Comment appelle-t-on le dialogue entre l'opérateur et la partie commande ?",
          "answers": [
            "dialogue d'exploitation",
            "le dialogue d'exploitation",
            "exploitation",
            "d'exploitation"
          ],
          "explanation": "Le dialogue d'**exploitation**."
        },
        {
          "id": "ab2101f1-7646-45ce-940d-766b58b38861",
          "type": "question",
          "prompt": "Comment appelle-t-on le dialogue entre la partie commande et la partie opérative ?",
          "answers": [
            "dialogue de fonctionnement",
            "le dialogue de fonctionnement",
            "fonctionnement",
            "de fonctionnement"
          ],
          "explanation": "Le dialogue de **fonctionnement**."
        },
        {
          "id": "89cfb26c-a92f-4162-92a6-ed331cb5a092",
          "type": "question",
          "prompt": "Des feux de carrefour marchent de la même façon jour et nuit, sans tenir compte du trafic. Cycle ouvert ou fermé ?",
          "answers": [
            "ouvert",
            "cycle ouvert",
            "un cycle ouvert",
            "en cycle ouvert"
          ],
          "explanation": "Ils ne tiennent pas compte de l'environnement : cycle **ouvert**."
        },
        {
          "id": "39d217c5-92bc-439f-82ca-56c5a65bf6a6",
          "type": "question",
          "prompt": "La barrière d'un passage à niveau ne se lève que si le train est bien passé. Cycle ouvert ou fermé ?",
          "answers": [
            "fermé",
            "cycle fermé",
            "un cycle fermé",
            "en cycle fermé"
          ],
          "explanation": "Un capteur informe la partie commande : cycle **fermé**."
        }
      ]
    }
  ]
});
