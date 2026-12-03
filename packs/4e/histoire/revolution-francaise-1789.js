/* Pack « 1789, l'année de la rupture » — histoire 4e (path: 4e/histoire/revolution-francaise-1789).
   Format : voir packs/README.md
   Source : cours de 4e « La fin de la monarchie absolue » et « Séance 1 : 1789, l'année de la rupture » (contexte,
   cahiers de doléances, tableau des députés, serment du Jeu de paume, 14 juillet, Grande Peur, 4 août, 26 août,
   5 et 6 octobre), affiche du texte de la Déclaration avec le tableau de Le Barbier, fiche d'analyse du tableau.
   Faits vérifiés : Wikipédia (États généraux de 1789, serment du Jeu de paume, Grande Peur, Déclaration des droits de
   l'homme et du citoyen), notice du musée Carnavalet (tableau de Le Barbier : génie de la Nation tenant le sceptre),
   texte officiel de la Déclaration (Conseil constitutionnel). Corrigé par rapport au cours : 578 députés du Tiers état
   (1 139 en tout), Necker directeur général des finances, Assemblée nationale le 17 juin puis constituante le 9
   juillet, Déclaration acceptée par le roi le 5 octobre 1789. La crise financière de 1788 est dans le chapitre
   « Les philosophes des Lumières » (monde 7). */
window.registerPack({
  "path": "4e/histoire/revolution-francaise-1789",
  "lang": "fr",
  "meta": {
    "title": "1789, l'année de la rupture",
    "description": "Des États généraux à la Déclaration des droits de l'homme et du citoyen : les dates, les acteurs et les symboles de 1789.",
    "icon": "🇫🇷",
    "color": "#1D4ED8"
  },
  "documents": [
    {
      "id": "serment",
      "title": "Le serment du Jeu de paume (20 juin 1789)",
      "text": "Les députés décident « que tous les membres de cette assemblée prêteront, à l'instant, serment solennel de ne jamais se séparer, et de se rassembler partout où les circonstances l'exigeront, jusqu'à ce que la Constitution du royaume soit établie et affermie sur des fondements solides […] »."
    },
    {
      "id": "ddhc",
      "title": "Déclaration des droits de l'homme et du citoyen (26 août 1789)",
      "screen": true,
      "text": "**Préambule** : « Les représentants du peuple français, constitués en Assemblée nationale, considérant que l'ignorance, l'oubli ou le mépris des droits de l'homme sont les seules causes des malheurs publics et de la corruption des gouvernements, ont résolu d'exposer, dans une déclaration solennelle, les droits naturels, [[inaliénables|qu'on ne peut pas enlever à quelqu'un]] et sacrés de l'homme […]. »\n\n**Article 1** : « Les hommes naissent et demeurent libres et égaux en droits. Les distinctions sociales ne peuvent être fondées que sur l'utilité commune. »\n\n**Article 2** : « Le but de toute association politique est la conservation des droits naturels et [[imprescriptibles|qui ne disparaissent jamais]] de l'homme. Ces droits sont la liberté, la propriété, la sûreté, et la résistance à l'oppression. »\n\n**Article 3** : « Le principe de toute souveraineté réside essentiellement dans la nation. Nul corps, nul individu ne peut exercer d'autorité qui n'en émane expressément. »\n\n**Article 6** : « La loi est l'expression de la volonté générale. Tous les citoyens ont droit de concourir personnellement, ou par leurs représentants, à sa formation. Elle doit être la même pour tous, soit qu'elle protège, soit qu'elle punisse. […] »\n\n**Article 9** : « Tout homme étant présumé innocent jusqu'à ce qu'il ait été déclaré coupable, s'il est jugé indispensable de l'arrêter, toute rigueur qui ne serait pas nécessaire pour s'assurer de sa personne doit être sévèrement réprimée par la loi. »\n\n**Article 10** : « Nul ne doit être [[inquiété|menacé, poursuivi]] pour ses opinions, même religieuses, pourvu que leur manifestation ne trouble pas l'ordre public établi par la loi. »\n\n**Article 11** : « La libre communication des pensées et des opinions est un des droits les plus précieux de l'homme : tout citoyen peut donc parler, écrire, imprimer librement, sauf à répondre de l'abus de cette liberté dans les cas déterminés par la loi. »\n\n**Article 13** : « Pour l'entretien de la force publique, et pour les dépenses d'administration, une [[contribution commune|un impôt payé par tous]] est indispensable : elle doit être également répartie entre tous les citoyens, en raison de leurs [[facultés|moyens, richesses]]. »"
    },
    {
      "id": "tableau",
      "title": "Le tableau de la Déclaration (Le Barbier, vers 1789)",
      "screen": true,
      "text": "Ce tableau de **Jean-Jacques Le Barbier** (musée Carnavalet, Paris) présente le texte de la Déclaration. Ce qu'on y voit :\n- en haut, au centre : un **œil** dans un **triangle**, d'où partent des rayons de lumière\n- à gauche : une femme assise, la **France**, qui tient des **chaînes brisées**\n- à droite : une figure avec des **ailes**, le **génie de la Nation**, qui montre l'œil avec un **sceptre**\n- au centre : deux grandes pierres arrondies en haut, comme les **Tables de la Loi** ; on y lit le préambule et les 17 articles\n- entre les deux pierres : une **pique** entourée d'un **faisceau** de baguettes liées\n- en haut du faisceau : un **bonnet phrygien** rouge et un **serpent qui se mord la queue**\n- autour des pierres : des branches de **laurier**"
    }
  ],
  "worlds": [
    {
      "id": 1,
      "title": "Les États généraux",
      "subtitle": "Le roi consulte ses sujets",
      "icon": "📝",
      "color": "#B45309",
      "lesson": {
        "title": "1789 : le roi convoque les États généraux",
        "points": [
          "En 1788, le royaume n'a plus d'argent (revois le chapitre « Les philosophes des Lumières »). Poussé par **Necker**, [[directeur général des finances|le ministre chargé de l'argent du royaume]], le roi **Louis XVI** convoque les [[États généraux|une assemblée de députés des trois ordres, réunie par le roi]].",
          "Au début de 1789, les Français écrivent plus de **40 000** [[cahiers de doléances|cahiers où l'on écrit ses plaintes et ses souhaits pour le roi]]. Beaucoup ne savent ni lire ni écrire : le **curé**, le **notaire** ou un avocat tient la plume.",
          "Le **5 mai 1789**, à **Versailles**, Louis XVI ouvre les États généraux. Les députés élus viennent des trois ordres :\n- le **clergé**\n- la **noblesse**\n- le **Tiers état**, le plus nombreux"
        ],
        "examples": [
          "🧠 Astuce : une **doléance**, c'est une **plainte**. Beaucoup de cahiers demandent que tout le monde paie l'impôt."
        ]
      },
      "exercises": [
        {
          "id": "1b600194-b02d-4c77-8fe2-376296ece9f6",
          "type": "mcq",
          "prompt": "Quel roi convoque les États généraux ?",
          "options": [
            "Louis XIV",
            "Louis XVI",
            "Henri IV",
            "Louis XV"
          ],
          "answer": 1,
          "explanation": "C'est **Louis XVI**, roi depuis 1774, poussé par son ministre **Necker**."
        },
        {
          "id": "be719e0a-c97a-429a-bded-70b5d13b1e09",
          "type": "mcq",
          "prompt": "Qui est Necker ?",
          "options": [
            "Le frère du roi",
            "Le directeur général des finances de Louis XVI",
            "Un député du Tiers état",
            "Un philosophe des Lumières"
          ],
          "answer": 1,
          "explanation": "**Necker** s'occupe des finances du royaume : il pousse le roi à réunir les États généraux pour trouver de l'argent."
        },
        {
          "id": "0cf5a1dd-91dc-46f8-8bed-cbc01e4673e2",
          "type": "mcq",
          "prompt": "Que sont les cahiers de doléances ?",
          "options": [
            "Des cahiers où les Français écrivent leurs plaintes et leurs souhaits",
            "Des journaux interdits par la censure",
            "Les lois votées par les députés",
            "Les cahiers de comptes du roi"
          ],
          "answer": 0,
          "explanation": "Une **doléance** est une **plainte** : les cahiers rassemblent les plaintes et les souhaits des Français pour le roi."
        },
        {
          "id": "2b1aaead-fded-4265-975c-e27382192486",
          "type": "mcq",
          "prompt": "Pourquoi le curé ou le notaire écrit-il souvent le cahier de doléances ?",
          "options": [
            "Les paysans n'ont rien à demander",
            "Beaucoup de paysans ne savent ni lire ni écrire",
            "Les cahiers sont écrits en latin",
            "Le roi l'interdit aux paysans"
          ],
          "answer": 1,
          "explanation": "Beaucoup de Français ne savent **ni lire ni écrire** : le curé, le notaire ou un avocat tient la plume pour eux."
        },
        {
          "id": "9f2cf42f-a65c-4ebe-9cb8-d8782aca9abf",
          "type": "fill",
          "prompt": "Complète avec le nombre du cours.",
          "sentence": "Les Français écrivent plus de ___ cahiers de doléances.",
          "answers": [
            "40 000"
          ],
          "hint": "Un nombre rond, entre 30 000 et 50 000.",
          "explanation": "Le cours dit **plus de 40 000** cahiers. Les historiens estiment aujourd'hui qu'il y en a eu **environ 60 000**."
        },
        {
          "id": "9c7bd681-9cfc-4b37-a3a2-a0066cc34fee",
          "type": "fill",
          "prompt": "Complète avec le bon lieu.",
          "sentence": "Le 5 mai 1789, les États généraux s'ouvrent à ___.",
          "answers": [
            "Versailles"
          ],
          "explanation": "Les États généraux s'ouvrent à **Versailles**, là où vivent le roi et sa cour."
        },
        {
          "id": "b923a0ec-133c-4827-9e29-c3ac44a54583",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Les États généraux s'ouvrent le ___ mai 1789.",
          "answers": [
            "5",
            "cinq"
          ],
          "explanation": "Ouverture des États généraux : le **5 mai 1789**, à Versailles."
        },
        {
          "id": "80c8b060-bb81-4acf-ae64-3a3fd828ffee",
          "type": "match",
          "prompt": "Relie chaque personne à son rôle.",
          "pairs": [
            {
              "left": "Louis XVI",
              "right": "le roi, qui convoque les États généraux"
            },
            {
              "left": "Necker",
              "right": "le directeur général des finances"
            },
            {
              "left": "les députés",
              "right": "les élus des trois ordres"
            },
            {
              "left": "le curé ou le notaire",
              "right": "écrit le cahier de ceux qui ne savent pas écrire"
            }
          ],
          "explanation": "En 1789 :\n- **Louis XVI** est roi\n- **Necker** s'occupe des finances\n- les **députés** représentent les trois ordres"
        },
        {
          "id": "9e7577bc-1915-4ed5-be81-de1f9daf220e",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "5",
            "mai",
            "1789",
            ",",
            "Louis",
            "XIV",
            "ouvre",
            "les",
            "États",
            "généraux",
            "à",
            "Versailles",
            "."
          ],
          "wrongIndex": 6,
          "correction": "XVI",
          "explanation": "C'est **Louis XVI** qui ouvre les États généraux. Louis XIV est mort en 1715."
        },
        {
          "id": "29462f04-529c-46e8-92c8-4052ef98a1e0",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "Français",
            "écrivent",
            "leurs",
            "plaintes",
            "dans",
            "les",
            "cahiers",
            "de",
            "vacances",
            "."
          ],
          "wrongIndex": 9,
          "correction": "doléances",
          "explanation": "Ce sont les cahiers de **doléances** : une doléance est une plainte."
        }
      ]
    },
    {
      "id": 2,
      "title": "Vote par ordre ou par tête ?",
      "subtitle": "Le Tiers état devient Assemblée nationale",
      "icon": "🗳️",
      "color": "#7C3AED",
      "lesson": {
        "title": "Du Tiers état à l'Assemblée nationale constituante",
        "points": [
          "Le roi accepte le [[doublement du Tiers|le Tiers état a à peu près autant de députés que le clergé et la noblesse réunis]] : **578** députés pour le Tiers état, sur **1 139** en tout.",
          "Comment voter ?\n- **par ordre** : chaque ordre a **1 voix**, le clergé et la noblesse gagnent **2 voix contre 1**\n- **par tête** : chaque député a **1 voix**, le Tiers état et les députés pour les réformes ont la majorité\nLe clergé et la noblesse veulent voter par ordre ; le Tiers état, par tête.",
          "Le **17 juin 1789**, les députés du Tiers état se proclament **Assemblée nationale** : ils disent représenter toute la nation. Le **20 juin**, chassés de leur salle, ils se réunissent dans la salle du **Jeu de paume**, à Versailles, avec quelques députés du clergé. Ils jurent de ne pas se séparer avant d'avoir donné une [[constitution|texte qui fixe les règles du pays]] à la France.",
          "Le roi cède et ordonne aux trois ordres de siéger ensemble. Le **9 juillet 1789**, l'Assemblée se proclame **Assemblée nationale constituante** : elle va écrire une constitution. Louis XVI n'est plus tout à fait [[souverain|celui qui a le pouvoir suprême]]."
        ],
        "examples": [
          "🧠 Astuce : voter par **tête**, c'est **une voix par député** (une tête = une personne)."
        ],
        "tables": [
          {
            "rows": [
              [
                "Ordre",
                "Députés",
                "Vote par ordre",
                "Pour les réformes"
              ],
              [
                "Clergé",
                "291",
                "1 voix",
                "107"
              ],
              [
                "Noblesse",
                "270",
                "1 voix",
                "90"
              ],
              [
                "Tiers état",
                "578",
                "1 voix",
                "578"
              ],
              [
                {
                  "text": "Total",
                  "hl": true
                },
                {
                  "text": "1 139",
                  "hl": true
                },
                {
                  "text": "3 voix",
                  "hl": true
                },
                {
                  "text": "775",
                  "hl": true
                }
              ]
            ],
            "caption": "Les députés des États généraux en 1789",
            "alt": "Tableau des députés : clergé 291 (dont 107 pour les réformes), noblesse 270 (dont 90), Tiers état 578 (tous pour les réformes). Total : 1 139 députés, dont 775 pour les réformes. Avec le vote par ordre, chaque ordre a 1 voix, 3 voix en tout."
          }
        ]
      },
      "exercises": [
        {
          "id": "43290c4d-361a-4125-b646-0dd297f9ff91",
          "type": "mcq",
          "prompt": "Regarde le tableau. Avec le vote par ordre, qui gagne si le clergé et la noblesse votent contre le Tiers état ?",
          "table": {
            "rows": [
              [
                "Ordre",
                "Députés",
                "Vote par ordre",
                "Pour les réformes"
              ],
              [
                "Clergé",
                "291",
                "1 voix",
                "107"
              ],
              [
                "Noblesse",
                "270",
                "1 voix",
                "90"
              ],
              [
                "Tiers état",
                "578",
                "1 voix",
                "578"
              ],
              [
                {
                  "text": "Total",
                  "hl": true
                },
                {
                  "text": "1 139",
                  "hl": true
                },
                {
                  "text": "3 voix",
                  "hl": true
                },
                {
                  "text": "775",
                  "hl": true
                }
              ]
            ],
            "caption": "Les députés des États généraux en 1789",
            "alt": "Tableau des députés : clergé 291 (dont 107 pour les réformes), noblesse 270 (dont 90), Tiers état 578 (tous pour les réformes). Total : 1 139 députés, dont 775 pour les réformes. Avec le vote par ordre, chaque ordre a 1 voix, 3 voix en tout."
          },
          "options": [
            "Le Tiers état : il a le plus de députés",
            "Le roi, qui vote à la place des députés",
            "Personne : il y a égalité",
            "Le clergé et la noblesse : 2 voix contre 1"
          ],
          "answer": 3,
          "explanation": "Avec le **vote par ordre**, chaque ordre a **1 voix** : le clergé et la noblesse gagnent **2 voix contre 1**, même si le Tiers état a plus de députés."
        },
        {
          "id": "4722da08-3af4-4d1a-afdf-14128a1ba925",
          "type": "mcq",
          "prompt": "Regarde le tableau. Avec le vote par tête, les députés pour les réformes ont 775 voix sur 1 139. Ont-ils la majorité ?",
          "table": {
            "rows": [
              [
                "Ordre",
                "Députés",
                "Vote par ordre",
                "Pour les réformes"
              ],
              [
                "Clergé",
                "291",
                "1 voix",
                "107"
              ],
              [
                "Noblesse",
                "270",
                "1 voix",
                "90"
              ],
              [
                "Tiers état",
                "578",
                "1 voix",
                "578"
              ],
              [
                {
                  "text": "Total",
                  "hl": true
                },
                {
                  "text": "1 139",
                  "hl": true
                },
                {
                  "text": "3 voix",
                  "hl": true
                },
                {
                  "text": "775",
                  "hl": true
                }
              ]
            ],
            "caption": "Les députés des États généraux en 1789",
            "alt": "Tableau des députés : clergé 291 (dont 107 pour les réformes), noblesse 270 (dont 90), Tiers état 578 (tous pour les réformes). Total : 1 139 députés, dont 775 pour les réformes. Avec le vote par ordre, chaque ordre a 1 voix, 3 voix en tout."
          },
          "options": [
            "Oui : ils ont plus de la moitié des voix",
            "Non : le clergé décide seul",
            "Non : il leur faudrait 1 139 voix",
            "On ne peut pas le savoir"
          ],
          "answer": 0,
          "explanation": "La moitié de 1 139, c'est environ 570. Avec **775 voix**, les partisans des réformes gagnent : voilà pourquoi le Tiers état veut le **vote par tête**."
        },
        {
          "id": "7fbe88ed-0fa0-46ff-83d3-a54b5e2887f0",
          "type": "fill",
          "prompt": "Regarde le tableau et calcule le nombre total de députés.",
          "table": {
            "rows": [
              [
                "Ordre",
                "Députés",
                "Vote par ordre",
                "Pour les réformes"
              ],
              [
                "Clergé",
                "291",
                "1 voix",
                "107"
              ],
              [
                "Noblesse",
                "270",
                "1 voix",
                "90"
              ],
              [
                "Tiers état",
                "578",
                "1 voix",
                "578"
              ],
              [
                {
                  "text": "Total",
                  "hl": true
                },
                {
                  "text": "?",
                  "hl": true
                },
                {
                  "text": "3 voix",
                  "hl": true
                },
                {
                  "text": "775",
                  "hl": true
                }
              ]
            ],
            "caption": "Les députés des États généraux en 1789",
            "alt": "Tableau des députés : clergé 291 (dont 107 pour les réformes), noblesse 270 (dont 90), Tiers état 578 (tous pour les réformes). Total : à calculer, dont 775 pour les réformes. Avec le vote par ordre, chaque ordre a 1 voix, 3 voix en tout."
          },
          "sentence": "291 + 270 + 578 = ___ députés.",
          "answers": [
            "1 139"
          ],
          "explanation": "291 + 270 + 578 = **1 139** députés. Avec ses **578** députés, le Tiers état a à peu près autant de députés que les deux autres ordres réunis : c'est le **doublement du Tiers**."
        },
        {
          "id": "17173bb6-3d2e-4f28-8dd8-226eea486034",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "vote par ordre",
              "right": "une voix par ordre"
            },
            {
              "left": "vote par tête",
              "right": "une voix par député"
            },
            {
              "left": "doublement du Tiers",
              "right": "autant de députés que les deux autres ordres"
            },
            {
              "left": "constitution",
              "right": "texte qui fixe les règles du pays"
            }
          ],
          "explanation": "Le Tiers état a obtenu le **doublement** de ses députés : il lui faut maintenant le **vote par tête** pour gagner."
        },
        {
          "id": "579c7876-3a75-4a0f-a6f1-154921b0f3ac",
          "type": "fill",
          "prompt": "Complète avec le nombre de députés.",
          "sentence": "Grâce au doublement du Tiers, le Tiers état a ___ députés.",
          "answers": [
            "578"
          ],
          "explanation": "Le Tiers état a **578** députés sur 1 139 : à peu près autant que le clergé (291) et la noblesse (270) réunis."
        },
        {
          "id": "d20a7bac-15ed-4f7f-9f01-51183e7f2ba2",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Les députés du Tiers état se proclament Assemblée nationale le ___ juin 1789.",
          "answers": [
            "17",
            "dix-sept"
          ],
          "explanation": "Le **17 juin 1789**, le Tiers état se proclame **Assemblée nationale** : il dit représenter toute la nation."
        },
        {
          "id": "3a110a79-e545-47d0-9fed-44c0dbccb288",
          "type": "mcq",
          "prompt": "Lis le serment. Que jurent les députés le 20 juin 1789 ?",
          "docId": "serment",
          "options": [
            "D'obéir au roi en toute chose",
            "De supprimer la monarchie",
            "De ne pas se séparer avant d'avoir donné une constitution au royaume",
            "De rentrer chez eux si le roi le demande"
          ],
          "answer": 2,
          "explanation": "Ils jurent de **ne jamais se séparer** jusqu'à ce que la **Constitution** du royaume soit établie."
        },
        {
          "id": "a17da8dd-c457-4c57-9b02-de64a013dd68",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Le 20 juin 1789, les députés prêtent le serment du Jeu de ___.",
          "answers": [
            "paume"
          ],
          "explanation": "Le **serment du Jeu de paume** : le jeu de paume, ancêtre du tennis, se joue dans une grande salle."
        },
        {
          "id": "f3a817d7-0145-41b0-8f94-b658c4e6f2cc",
          "type": "order",
          "prompt": "Remets les événements dans l'ordre.",
          "words": [
            "Ouverture des États généraux",
            "Assemblée nationale",
            "Serment du Jeu de paume",
            "Assemblée constituante"
          ],
          "translation": "5 mai → 17 juin → 20 juin → 9 juillet 1789",
          "explanation": "De mai à juillet 1789, les États généraux deviennent l'**Assemblée nationale constituante**."
        },
        {
          "id": "4cafe234-7e82-4026-8598-0d2ac6cc53de",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Le 9 juillet 1789, l'Assemblée nationale devient Assemblée nationale ___.",
          "answers": [
            "constituante"
          ],
          "explanation": "**Constituante** : elle doit écrire une **constitution**."
        },
        {
          "id": "68e6ba71-900a-4c23-ae7e-a31eb63b6da7",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "clergé",
            "et",
            "la",
            "noblesse",
            "veulent",
            "voter",
            "par",
            "tête",
            "."
          ],
          "wrongIndex": 8,
          "correction": "ordre",
          "explanation": "Le clergé et la noblesse veulent voter **par ordre** (2 voix contre 1). Le Tiers état veut voter **par tête**."
        },
        {
          "id": "8cff74fe-9fcd-49c4-903a-a8b47cf0bfc7",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "20",
            "juin",
            "1789",
            ",",
            "les",
            "députés",
            "jurent",
            "de",
            "donner",
            "une",
            "religion",
            "à",
            "la",
            "France",
            "."
          ],
          "wrongIndex": 11,
          "correction": "constitution",
          "explanation": "Au Jeu de paume, ils jurent de donner une **constitution** à la France."
        }
      ]
    },
    {
      "id": 3,
      "title": "Le peuple entre en scène",
      "subtitle": "Bastille, Grande Peur, 4 août, octobre",
      "icon": "🔥",
      "color": "#DC2626",
      "lesson": {
        "title": "L'été et l'automne 1789",
        "points": [
          "Le roi commet deux maladresses :\n- il fait venir des **troupes** autour de Paris\n- il renvoie **Necker**, le 11 juillet\nLes Parisiens ont peur. Le **14 juillet 1789**, ils prennent la **Bastille**, une prison, symbole du pouvoir [[arbitraire|qui dépend du seul caprice du roi]] du roi.",
          "Fin juillet, c'est la **Grande Peur** dans les campagnes : une [[rumeur|un bruit qui court, souvent faux]] annonce des brigands. Des paysans attaquent des **châteaux** et brûlent les papiers des droits des seigneurs.",
          "Dans la **nuit du 4 août 1789**, pour ramener le calme, l'Assemblée **abolit les privilèges** : c'est la fin de la société d'ordres.",
          "Les **5 et 6 octobre 1789**, des **femmes** de Paris, suivies de la [[garde nationale|milice de citoyens créée à Paris en juillet 1789]], marchent sur **Versailles** pour réclamer du pain. Le roi est ramené à **Paris**, au palais des **Tuileries**."
        ],
        "examples": [
          "🎬 Le film « La Révolution française » de **Robert Enrico** (1989) montre ces journées.",
          "🇫🇷 Le 14 juillet est aujourd'hui la **fête nationale**."
        ],
        "figures": [
          {
            "w": 18,
            "h": 4,
            "points": {
              "A": [
                1,
                2.4,
                "hidden"
              ],
              "B": [
                16,
                2.4,
                "hidden"
              ],
              "M1": [
                2.25,
                3.3,
                "hidden"
              ],
              "M2": [
                4.75,
                3.3,
                "hidden"
              ],
              "M3": [
                7.25,
                3.3,
                "hidden"
              ],
              "M4": [
                9.75,
                3.3,
                "hidden"
              ],
              "M5": [
                12.25,
                3.3,
                "hidden"
              ],
              "M6": [
                14.75,
                3.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "A",
                  "B"
                ],
                "from": 5,
                "to": 11,
                "step": 1,
                "every": 0,
                "marks": [
                  {
                    "at": 5.13,
                    "label": "1"
                  },
                  {
                    "at": 6.63,
                    "label": "2"
                  },
                  {
                    "at": 7.42,
                    "label": "3"
                  },
                  {
                    "at": 8.1,
                    "label": "4"
                  },
                  {
                    "at": 8.81,
                    "label": "5"
                  },
                  {
                    "at": 10.13,
                    "label": "6"
                  }
                ]
              },
              {
                "note": [
                  "M1"
                ],
                "label": "mai"
              },
              {
                "note": [
                  "M2"
                ],
                "label": "juin"
              },
              {
                "note": [
                  "M3"
                ],
                "label": "juil."
              },
              {
                "note": [
                  "M4"
                ],
                "label": "août"
              },
              {
                "note": [
                  "M5"
                ],
                "label": "sept."
              },
              {
                "note": [
                  "M6"
                ],
                "label": "oct."
              }
            ],
            "alt": "Frise de mai à octobre 1789 : 1. 5 mai, ouverture des États généraux ; 2. 20 juin, serment du Jeu de paume ; 3. 14 juillet, prise de la Bastille ; 4. 4 août, abolition des privilèges ; 5. 26 août, Déclaration des droits de l'homme et du citoyen ; 6. 5 et 6 octobre, le roi ramené à Paris.",
            "caption": "1789, de mai à octobre",
            "legend": [
              {
                "symbol": "1",
                "label": "5 mai : ouverture des États généraux"
              },
              {
                "symbol": "2",
                "label": "20 juin : serment du Jeu de paume"
              },
              {
                "symbol": "3",
                "label": "14 juillet : prise de la Bastille"
              },
              {
                "symbol": "4",
                "label": "4 août : abolition des privilèges"
              },
              {
                "symbol": "5",
                "label": "26 août : Déclaration des droits"
              },
              {
                "symbol": "6",
                "label": "5-6 octobre : le roi ramené à Paris"
              }
            ]
          }
        ]
      },
      "exercises": [
        {
          "id": "279baa21-aed1-4d4d-b345-430b12633237",
          "type": "order",
          "prompt": "Remets les événements de 1789 dans l'ordre.",
          "words": [
            "Ouverture des États généraux",
            "Serment du Jeu de paume",
            "Prise de la Bastille",
            "Abolition des privilèges",
            "Le roi ramené à Paris"
          ],
          "translation": "5 mai → 20 juin → 14 juillet → 4 août → 5 et 6 octobre 1789",
          "explanation": "Du printemps à l'automne 1789, le pouvoir passe du roi à l'**Assemblée** et au **peuple**."
        },
        {
          "id": "85557683-ee82-473b-861e-49b6e16c0e27",
          "type": "match",
          "prompt": "Relie chaque date à son événement.",
          "pairs": [
            {
              "left": "20 juin 1789",
              "right": "serment du Jeu de paume"
            },
            {
              "left": "9 juillet 1789",
              "right": "Assemblée nationale constituante"
            },
            {
              "left": "14 juillet 1789",
              "right": "prise de la Bastille"
            },
            {
              "left": "fin juillet 1789",
              "right": "Grande Peur dans les campagnes"
            },
            {
              "left": "4 août 1789",
              "right": "abolition des privilèges"
            },
            {
              "left": "5 et 6 octobre 1789",
              "right": "le roi ramené à Paris"
            }
          ],
          "explanation": "Six dates à connaître : à chaque fois, les **députés** ou le **peuple** font reculer le roi."
        },
        {
          "id": "defa432d-40f9-4306-9866-685a92176a23",
          "type": "mcq",
          "prompt": "Regarde la frise. Quel événement a lieu à la date marquée « ? » ?",
          "figure": {
            "w": 18,
            "h": 4,
            "points": {
              "A": [
                1,
                2.4,
                "hidden"
              ],
              "B": [
                16,
                2.4,
                "hidden"
              ],
              "M1": [
                2.25,
                3.3,
                "hidden"
              ],
              "M2": [
                4.75,
                3.3,
                "hidden"
              ],
              "M3": [
                7.25,
                3.3,
                "hidden"
              ],
              "M4": [
                9.75,
                3.3,
                "hidden"
              ],
              "M5": [
                12.25,
                3.3,
                "hidden"
              ],
              "M6": [
                14.75,
                3.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "A",
                  "B"
                ],
                "from": 5,
                "to": 11,
                "step": 1,
                "every": 0,
                "marks": [
                  {
                    "at": 7.42,
                    "label": "?"
                  }
                ]
              },
              {
                "note": [
                  "M1"
                ],
                "label": "mai"
              },
              {
                "note": [
                  "M2"
                ],
                "label": "juin"
              },
              {
                "note": [
                  "M3"
                ],
                "label": "juil."
              },
              {
                "note": [
                  "M4"
                ],
                "label": "août"
              },
              {
                "note": [
                  "M5"
                ],
                "label": "sept."
              },
              {
                "note": [
                  "M6"
                ],
                "label": "oct."
              }
            ],
            "alt": "Frise de mai à octobre 1789, avec une flèche « ? » au milieu du mois de juillet."
          },
          "options": [
            "La prise de la Bastille",
            "L'ouverture des États généraux",
            "Le roi ramené à Paris",
            "L'abolition des privilèges"
          ],
          "answer": 0,
          "explanation": "La flèche est au milieu de **juillet** : c'est le **14 juillet 1789**, la prise de la Bastille."
        },
        {
          "id": "b8b95814-32bb-4a4c-aa96-b3775897927d",
          "type": "mcq",
          "prompt": "Regarde la frise. Que se passe-t-il à la date marquée « ? » ?",
          "figure": {
            "w": 18,
            "h": 4,
            "points": {
              "A": [
                1,
                2.4,
                "hidden"
              ],
              "B": [
                16,
                2.4,
                "hidden"
              ],
              "M1": [
                2.25,
                3.3,
                "hidden"
              ],
              "M2": [
                4.75,
                3.3,
                "hidden"
              ],
              "M3": [
                7.25,
                3.3,
                "hidden"
              ],
              "M4": [
                9.75,
                3.3,
                "hidden"
              ],
              "M5": [
                12.25,
                3.3,
                "hidden"
              ],
              "M6": [
                14.75,
                3.3,
                "hidden"
              ]
            },
            "draw": [
              {
                "axis": [
                  "A",
                  "B"
                ],
                "from": 5,
                "to": 11,
                "step": 1,
                "every": 0,
                "marks": [
                  {
                    "at": 10.13,
                    "label": "?"
                  }
                ]
              },
              {
                "note": [
                  "M1"
                ],
                "label": "mai"
              },
              {
                "note": [
                  "M2"
                ],
                "label": "juin"
              },
              {
                "note": [
                  "M3"
                ],
                "label": "juil."
              },
              {
                "note": [
                  "M4"
                ],
                "label": "août"
              },
              {
                "note": [
                  "M5"
                ],
                "label": "sept."
              },
              {
                "note": [
                  "M6"
                ],
                "label": "oct."
              }
            ],
            "alt": "Frise de mai à octobre 1789, avec une flèche « ? » au début du mois d'octobre."
          },
          "options": [
            "L'ouverture des États généraux",
            "La prise de la Bastille",
            "Le serment du Jeu de paume",
            "Les femmes de Paris marchent sur Versailles"
          ],
          "answer": 3,
          "explanation": "La flèche est au début d'**octobre** : les **5 et 6 octobre 1789**, les femmes de Paris marchent sur Versailles et ramènent le roi à Paris."
        },
        {
          "id": "15f6b7ae-b1e1-4246-a963-0ed29360cc3e",
          "type": "sort",
          "prompt": "Paris et Versailles, ou les campagnes ?",
          "categories": [
            {
              "id": "ville",
              "label": "🏙️ Paris et Versailles"
            },
            {
              "id": "campagne",
              "label": "🌾 Les campagnes"
            }
          ],
          "items": [
            {
              "text": "La prise de la Bastille",
              "cat": "ville"
            },
            {
              "text": "La Grande Peur",
              "cat": "campagne"
            },
            {
              "text": "Des châteaux attaqués",
              "cat": "campagne"
            },
            {
              "text": "La marche des femmes",
              "cat": "ville"
            },
            {
              "text": "Des papiers des seigneurs brûlés",
              "cat": "campagne"
            },
            {
              "text": "Le roi ramené aux Tuileries",
              "cat": "ville"
            }
          ],
          "explanation": "À **Paris**, le peuple prend la Bastille et ramène le roi. Dans les **campagnes**, les paysans attaquent les châteaux pendant la **Grande Peur**."
        },
        {
          "id": "5faf83cc-7bea-4936-811f-0bdc7ec659e3",
          "type": "mcq",
          "prompt": "Pourquoi la prise de la Bastille est-elle un symbole ?",
          "options": [
            "C'est la plus grande église de Paris",
            "C'est une prison, symbole du pouvoir arbitraire du roi",
            "C'est là que siège l'Assemblée nationale",
            "C'est le palais où vit le roi"
          ],
          "answer": 1,
          "explanation": "Le roi pouvait y faire enfermer quelqu'un sans procès, par **lettre de cachet** : la prendre, c'est attaquer le pouvoir **arbitraire** du roi."
        },
        {
          "id": "c87bad58-8974-4753-a8bf-e0f9c7a17270",
          "type": "mcq",
          "prompt": "Que décide l'Assemblée dans la nuit du 4 août 1789 ?",
          "options": [
            "La convocation des États généraux",
            "L'abolition des privilèges",
            "Le retour du roi à Paris",
            "Le vote par ordre"
          ],
          "answer": 1,
          "explanation": "Dans la **nuit du 4 août**, les **privilèges** sont abolis : c'est la fin de la société d'ordres."
        },
        {
          "id": "f217edec-58dc-4830-ae1a-5752a41e4d0f",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Le 14 juillet 1789, les Parisiens prennent la ___.",
          "answers": [
            "Bastille"
          ],
          "explanation": "La prise de la **Bastille**, le 14 juillet 1789, est le grand symbole de la Révolution."
        },
        {
          "id": "02b6e23e-3b33-4b1c-b74b-4aa23d93a7c4",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Fin juillet 1789, la Grande ___ s'empare des campagnes.",
          "answers": [
            "Peur"
          ],
          "explanation": "La **Grande Peur** : une rumeur annonce des brigands, et les paysans s'arment et attaquent des châteaux."
        },
        {
          "id": "b9a60ba1-f5cf-4aa7-950f-81d41f49dad8",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "5",
            "et",
            "6",
            "octobre",
            "1789",
            ",",
            "le",
            "roi",
            "est",
            "ramené",
            "de",
            "Versailles",
            "à",
            "Lyon",
            "."
          ],
          "wrongIndex": 14,
          "correction": "Paris",
          "explanation": "Le roi est ramené à **Paris**, au palais des Tuileries : il est désormais sous la surveillance du peuple."
        }
      ]
    },
    {
      "id": 4,
      "title": "La DDHC, un texte fondateur",
      "subtitle": "La Déclaration du 26 août 1789",
      "icon": "📜",
      "color": "#0891B2",
      "lesson": {
        "title": "La Déclaration des droits de l'homme et du citoyen",
        "points": [
          "Le **26 août 1789**, à Versailles, l'**Assemblée nationale constituante** adopte la **Déclaration des droits de l'homme et du citoyen** (la **DDHC**) : un [[préambule|introduction qui explique pourquoi le texte est écrit]] et **17 articles**. Le roi l'accepte le **5 octobre 1789** ; elle est [[promulguée|publiée officiellement pour s'appliquer]] le **3 novembre**.",
          "**Égalité** des droits et des devoirs :\n- les hommes naissent libres et **égaux en droits** (article 1)\n- la loi est **la même pour tous** (article 6)\n- l'impôt est réparti entre tous, selon les moyens de chacun (article 13)",
          "**Libertés** fondamentales :\n- la liberté, la propriété, la sûreté, la résistance à l'oppression (article 2)\n- être **présumé innocent** (article 9)\n- la liberté d'opinion, **même religieuse** (article 10)\n- la **liberté d'expression** : parler, écrire, imprimer (article 11)",
          "**Souveraineté** du peuple :\n- le pouvoir vient de la **nation** (article 3), et non plus du roi ni de Dieu\n- la loi est l'expression de la [[volonté générale|ce que veut l'ensemble des citoyens]] (article 6)"
        ],
        "examples": [
          "🧠 Astuce : la DDHC met dans la loi les idées des Lumières :\n- la liberté d'expression (Voltaire, Diderot)\n- la souveraineté du peuple (Rousseau)\n- la séparation des pouvoirs (Montesquieu, article 16)"
        ]
      },
      "exercises": [
        {
          "id": "1ad76c04-98d7-4e38-9966-a021d03cc9d1",
          "type": "mcq",
          "prompt": "Quand la Déclaration des droits de l'homme et du citoyen est-elle adoptée ?",
          "options": [
            "Le 26 août 1789",
            "Le 5 mai 1789",
            "Le 4 août 1789",
            "Le 14 juillet 1789"
          ],
          "answer": 0,
          "explanation": "La DDHC est adoptée le **26 août 1789**, trois semaines après l'abolition des privilèges."
        },
        {
          "id": "fee0f645-1e26-4342-bc85-7a1a4cfc6f02",
          "type": "mcq",
          "prompt": "Qui adopte la Déclaration le 26 août 1789 ?",
          "options": [
            "Les philosophes des Lumières",
            "Le clergé",
            "L'Assemblée nationale constituante",
            "Le roi Louis XVI"
          ],
          "answer": 2,
          "explanation": "Ce sont les députés de l'**Assemblée nationale constituante**. Le roi ne l'accepte que le **5 octobre 1789**."
        },
        {
          "id": "1d2db1e4-f0f6-4308-8397-3bac0cf6dccd",
          "type": "sort",
          "prompt": "Range chaque droit dans la bonne colonne.",
          "categories": [
            {
              "id": "egalite",
              "label": "⚖️ Égalité"
            },
            {
              "id": "libertes",
              "label": "🕊️ Libertés"
            },
            {
              "id": "souverainete",
              "label": "🗳️ Souveraineté du peuple"
            }
          ],
          "items": [
            {
              "text": "Naître égaux en droits",
              "cat": "egalite"
            },
            {
              "text": "Une loi la même pour tous",
              "cat": "egalite"
            },
            {
              "text": "Un impôt réparti entre tous",
              "cat": "egalite"
            },
            {
              "text": "Être présumé innocent",
              "cat": "libertes"
            },
            {
              "text": "Parler, écrire, imprimer librement",
              "cat": "libertes"
            },
            {
              "text": "Avoir ses opinions, même religieuses",
              "cat": "libertes"
            },
            {
              "text": "Le pouvoir vient de la nation",
              "cat": "souverainete"
            },
            {
              "text": "La loi exprime la volonté générale",
              "cat": "souverainete"
            }
          ],
          "explanation": "Les trois grandes idées de la Déclaration :\n- l'**égalité** des droits et des devoirs\n- les **libertés** fondamentales\n- la **souveraineté** du peuple (la nation)"
        },
        {
          "id": "3d318408-b9f8-4507-ac1b-4a826f66e80d",
          "type": "fill",
          "prompt": "Lis la Déclaration. Complète l'article 1.",
          "docId": "ddhc",
          "sentence": "Les hommes naissent et demeurent libres et ___ en droits.",
          "answers": [
            "égaux"
          ],
          "explanation": "Article 1 : « Les hommes naissent et demeurent libres et **égaux** en droits. » Fini les privilèges !"
        },
        {
          "id": "6bd92659-e150-4704-a12a-25535249ef6f",
          "type": "mcq",
          "prompt": "Lis l'article 2. Lesquels sont des droits naturels de l'homme ?",
          "docId": "ddhc",
          "options": [
            "la liberté",
            "les privilèges",
            "la propriété",
            "la résistance à l'oppression"
          ],
          "answer": [
            0,
            2,
            3
          ],
          "explanation": "Article 2 : la **liberté**, la **propriété**, la **sûreté** et la **résistance à l'oppression**. Les privilèges, eux, sont abolis depuis le 4 août."
        },
        {
          "id": "75dab2e4-c915-4e8e-94cb-47e277814723",
          "type": "fill",
          "prompt": "Lis l'article 3. Complète.",
          "docId": "ddhc",
          "sentence": "Le principe de toute souveraineté réside essentiellement dans la ___.",
          "answers": [
            "nation"
          ],
          "explanation": "Le pouvoir vient de la **nation**, l'ensemble des citoyens, et non plus du roi ni de Dieu."
        },
        {
          "id": "dd372b3a-daeb-45a2-a751-8cfc7a801a5b",
          "type": "mcq",
          "prompt": "Lis l'article 9. Que veut dire « présumé innocent » ?",
          "docId": "ddhc",
          "options": [
            "Le roi décide seul qui est coupable",
            "On est coupable dès qu'on est arrêté",
            "On est considéré comme innocent tant que la justice n'a pas prouvé qu'on est coupable",
            "On ne peut jamais être puni"
          ],
          "answer": 2,
          "explanation": "Article 9 : tout homme est **présumé innocent** jusqu'à ce qu'il soit déclaré coupable. Fini les lettres de cachet !"
        },
        {
          "id": "c2ccd3cf-178a-4886-8464-555fd68d6355",
          "type": "fill",
          "prompt": "Lis l'article 10. Complète.",
          "docId": "ddhc",
          "sentence": "Nul ne doit être inquiété pour ses opinions, même ___.",
          "answers": [
            "religieuses"
          ],
          "explanation": "Article 10 : la liberté d'opinion, **même religieuse**. C'est la **tolérance** que défendait Voltaire."
        },
        {
          "id": "caeeace4-ba7b-417f-9a3b-158fcfe98557",
          "type": "mcq",
          "prompt": "Lis l'article 11. Quelle liberté défend-il ?",
          "docId": "ddhc",
          "options": [
            "La liberté d'expression : parler, écrire, imprimer",
            "La liberté de circuler",
            "La liberté de porter des armes",
            "La liberté de ne pas payer l'impôt"
          ],
          "answer": 0,
          "explanation": "Article 11 : « tout citoyen peut donc parler, écrire, imprimer librement » : c'est la **liberté d'expression** et de la **presse**."
        },
        {
          "id": "54fb9ee7-453e-48bc-bf29-16055beef218",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Louis XVI accepte la Déclaration le ___ octobre 1789.",
          "answers": [
            "5",
            "cinq"
          ],
          "explanation": "Le roi accepte la Déclaration le **5 octobre 1789**, quand les Parisiens arrivent à Versailles. Elle est promulguée le **3 novembre**."
        },
        {
          "id": "7d92a05c-c6b1-45f2-8c24-11a2ef9373d5",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "La",
            "Déclaration",
            "des",
            "droits",
            "de",
            "l'homme",
            "est",
            "adoptée",
            "le",
            "26",
            "juillet",
            "1789",
            "."
          ],
          "wrongIndex": 10,
          "correction": "août",
          "explanation": "La DDHC est adoptée le **26 août 1789**."
        }
      ]
    },
    {
      "id": 5,
      "title": "Lire le tableau",
      "subtitle": "Les symboles de la Déclaration",
      "icon": "🖼️",
      "color": "#16A34A",
      "lesson": {
        "title": "Le tableau de la Déclaration",
        "points": [
          "Vers 1789, le peintre **Jean-Jacques Le Barbier** peint la Déclaration comme les [[Tables de la Loi|tables de pierre où sont gravés les Dix Commandements, dans la Bible]] : le texte paraît **sacré** et **éternel**.",
          "Les personnages :\n- à gauche, la **France** tient les **chaînes brisées** de la tyrannie : elle est libérée de la monarchie absolue\n- à droite, le **génie de la Nation**, avec des ailes, tient le **sceptre** du pouvoir : le pouvoir passe à la nation\n- en haut, l'**œil** dans un triangle lumineux : la **Raison** (ou l'Être suprême), qui chasse les nuages de l'erreur",
          "Les symboles :\n- le **bonnet phrygien** rouge : la **liberté**\n- le **faisceau** de baguettes liées : l'**union** et la **force**\n- la **pique** : l'arme du peuple en révolution\n- le **serpent qui se mord la queue** : l'**éternité**\n- les **lauriers** : la **gloire**",
          "Présenter la Déclaration :\n- **nature** : un texte politique qui proclame des droits\n- **date** : 26 août 1789\n- **lieu** : Versailles\n- **auteurs** : « les représentants du peuple français, constitués en Assemblée nationale » (préambule)"
        ],
        "examples": [
          "🧠 Astuce : des chaînes **brisées** = un peuple **libéré**."
        ]
      },
      "exercises": [
        {
          "id": "66ac0f96-faf6-4933-81f3-79b2fb5271e6",
          "type": "mcq",
          "prompt": "Lis la description. Que tient la figure ailée, à droite ?",
          "docId": "tableau",
          "options": [
            "Une balance",
            "Un sceptre",
            "Une épée",
            "Un flambeau"
          ],
          "answer": 1,
          "explanation": "Le **génie de la Nation** tient le **sceptre**, symbole du pouvoir : le pouvoir passe à la nation."
        },
        {
          "id": "4cacddb0-a361-49ee-973d-628c12f1f3de",
          "type": "match",
          "prompt": "Relie chaque symbole à son sens.",
          "docId": "tableau",
          "pairs": [
            {
              "left": "bonnet phrygien",
              "right": "la liberté"
            },
            {
              "left": "faisceau de baguettes",
              "right": "l'union et la force"
            },
            {
              "left": "serpent qui se mord la queue",
              "right": "l'éternité"
            },
            {
              "left": "lauriers",
              "right": "la gloire"
            },
            {
              "left": "chaînes brisées",
              "right": "la fin de la tyrannie"
            }
          ],
          "explanation": "Chaque objet a un sens : le tableau se lit comme un message."
        },
        {
          "id": "22a9afa2-2199-4e33-9519-0e6dbf64a614",
          "type": "match",
          "prompt": "Relie chaque personnage à ce qu'il représente.",
          "docId": "tableau",
          "pairs": [
            {
              "left": "la femme à gauche",
              "right": "la France libérée"
            },
            {
              "left": "la figure ailée à droite",
              "right": "le génie de la Nation"
            },
            {
              "left": "l'œil dans le triangle",
              "right": "la Raison, qui chasse l'erreur"
            }
          ],
          "explanation": "La **France**, libérée de ses chaînes, et le **génie de la Nation** encadrent le texte, sous l'œil de la **Raison**."
        },
        {
          "id": "567de057-7e82-4ccf-a0a9-ce6abe041cef",
          "type": "mcq",
          "prompt": "Pourquoi le texte est-il peint sur deux pierres arrondies en haut ?",
          "docId": "tableau",
          "options": [
            "Parce que la Déclaration est gravée sur un mur de Versailles",
            "Pour montrer que l'Église a écrit le texte",
            "Pour rappeler les Tables de la Loi : un texte sacré et éternel",
            "Parce que le peintre manquait de toile"
          ],
          "answer": 2,
          "explanation": "Les pierres rappellent les **Tables de la Loi** de la Bible : la Déclaration devient un texte **sacré**."
        },
        {
          "id": "02c9dcfd-cf82-4888-a206-e07b2ab61f90",
          "type": "mcq",
          "prompt": "Que représentent les chaînes brisées que tient la France ?",
          "docId": "tableau",
          "options": [
            "La prison de la Bastille",
            "La force de l'armée du roi",
            "L'union des trois ordres",
            "La fin de la tyrannie de la monarchie absolue"
          ],
          "answer": 3,
          "explanation": "Les chaînes **brisées** montrent que la France est **libérée** de la tyrannie."
        },
        {
          "id": "98146565-ce0f-4951-bfd2-d8724fb4401e",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Le bonnet phrygien rouge est le symbole de la ___.",
          "answers": [
            "liberté"
          ],
          "explanation": "Le **bonnet phrygien** est le symbole de la **liberté** ; on le retrouve sur Marianne."
        },
        {
          "id": "364d48cb-f624-434d-a054-8f1e46ca4085",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Le serpent qui se mord la queue est le symbole de l'___.",
          "answers": [
            "éternité"
          ],
          "explanation": "Le serpent forme un cercle sans fin : les droits de la Déclaration sont **éternels**."
        },
        {
          "id": "cba1f23a-7ed9-42b1-8d94-3ebdcaad12e3",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "À",
            "droite",
            "du",
            "tableau",
            ",",
            "le",
            "génie",
            "de",
            "la",
            "Nation",
            "tient",
            "un",
            "flambeau",
            "."
          ],
          "wrongIndex": 12,
          "correction": "sceptre",
          "explanation": "Il tient un **sceptre**, symbole du pouvoir, comme le décrit le musée Carnavalet."
        },
        {
          "id": "34e050bc-bcc5-40ee-9cc6-7d2cf7147069",
          "type": "mcq",
          "prompt": "Lis le préambule. Qui sont les auteurs de la Déclaration ?",
          "docId": "ddhc",
          "options": [
            "Le roi Louis XVI",
            "Les représentants du peuple français, constitués en Assemblée nationale",
            "Voltaire et Rousseau",
            "Les évêques de France"
          ],
          "answer": 1,
          "explanation": "Le préambule commence par : « Les **représentants du peuple français**, constitués en **Assemblée nationale**… »"
        },
        {
          "id": "f7c402b8-4430-4da7-9390-ea649aa98809",
          "type": "mcq",
          "prompt": "Quelle est la nature de la Déclaration des droits de l'homme et du citoyen ?",
          "options": [
            "Un texte politique qui proclame les droits des citoyens",
            "Une lettre au roi",
            "Un article de journal",
            "Un roman"
          ],
          "answer": 0,
          "explanation": "C'est un **texte politique** (et juridique) : il proclame les droits de tous les hommes et des citoyens."
        }
      ]
    },
    {
      "id": 6,
      "title": "Boss : le contrôle",
      "subtitle": "Toute l'année 1789, en questions",
      "icon": "🏆",
      "color": "#9333EA",
      "lesson": {
        "title": "Prêt pour le contrôle ?",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Réponds par :\n- une **date**\n- un **nom**\n- un mot ou une expression courte\nUn seul essai par question : relis-toi.",
          "Revois la frise de 1789, du 5 mai aux 5 et 6 octobre : chaque date a son événement."
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "b30d3cbc-748d-42f9-be64-a8e0117d9052",
          "type": "question",
          "prompt": "Quel roi convoque les États généraux de 1789 ?",
          "answers": [
            "Louis XVI",
            "Louis 16",
            "Louis seize"
          ],
          "explanation": "**Louis XVI**, roi depuis 1774, convoque les États généraux car le royaume n'a plus d'argent."
        },
        {
          "id": "019e9d40-ddb2-465b-a0ec-b8203a30d0d7",
          "type": "question",
          "prompt": "Quel directeur général des finances pousse Louis XVI à convoquer les États généraux ?",
          "answers": [
            "Necker",
            "Jacques Necker"
          ],
          "explanation": "**Necker**, directeur général des finances, veut trouver de l'argent avec l'accord des trois ordres."
        },
        {
          "id": "f3bc1c7b-7dbd-4493-a6fe-f71705768ea0",
          "type": "question",
          "prompt": "Comment appelle-t-on les cahiers où les Français écrivent leurs plaintes en 1789 ?",
          "answers": [
            "les cahiers de doléances",
            "cahiers de doléances",
            "des cahiers de doléances",
            "les doléances",
            "doléances"
          ],
          "explanation": "Les **cahiers de doléances** : plus de 40 000 selon le cours, environ 60 000 selon les historiens."
        },
        {
          "id": "ecd7aa5d-69b4-4a00-bbf3-5a2baa23171f",
          "type": "question",
          "prompt": "À quelle date s'ouvrent les États généraux ?",
          "answers": [
            "le 5 mai 1789",
            "5 mai 1789",
            "le 5 mai",
            "5 mai"
          ],
          "explanation": "Les États généraux s'ouvrent le **5 mai 1789**, à Versailles."
        },
        {
          "id": "efe022c8-6f5a-40a6-89d8-67c6aa607622",
          "type": "question",
          "prompt": "Dans quelle ville s'ouvrent les États généraux de 1789 ?",
          "answers": [
            "Versailles",
            "à Versailles"
          ],
          "explanation": "À **Versailles**, là où vivent le roi et sa cour."
        },
        {
          "id": "df3953b4-0456-4914-8767-9e2e8923795b",
          "type": "question",
          "prompt": "Combien de députés le Tiers état a-t-il aux États généraux de 1789 ?",
          "answers": [
            "578",
            "578 députés"
          ],
          "explanation": "Le Tiers état a **578** députés sur 1 139 : à peu près autant que le clergé et la noblesse réunis."
        },
        {
          "id": "cd875b70-ef3f-4dc4-aaf0-725f6ee4a2b3",
          "type": "question",
          "prompt": "Comment appelle-t-on la décision de donner au Tiers état autant de députés que le clergé et la noblesse réunis ?",
          "answers": [
            "le doublement du Tiers",
            "doublement du Tiers",
            "le doublement du Tiers état",
            "doublement du Tiers état"
          ],
          "explanation": "Le **doublement du Tiers** : 578 députés pour le Tiers état."
        },
        {
          "id": "d3e013d9-f3f9-42bd-9ace-b89c59a0bfb0",
          "type": "question",
          "prompt": "Quel mode de vote le Tiers état réclame-t-il, avec une voix par député ?",
          "answers": [
            "le vote par tête",
            "vote par tête",
            "par tête"
          ],
          "explanation": "Le **vote par tête** : une voix par député. Le clergé et la noblesse veulent le vote par ordre."
        },
        {
          "id": "d977f46a-287f-4e7d-abf3-a4a8b0a2641b",
          "type": "question",
          "prompt": "Quel jour de juin 1789 les députés du Tiers état se proclament-ils Assemblée nationale ?",
          "answers": [
            "le 17 juin 1789",
            "17 juin 1789",
            "le 17 juin",
            "17 juin",
            "17"
          ],
          "explanation": "Le **17 juin 1789**, le Tiers état se proclame **Assemblée nationale**."
        },
        {
          "id": "ea6e4c8b-d06d-4934-a82e-74c09bbb095f",
          "type": "question",
          "prompt": "Comment s'appelle le serment prêté par les députés le 20 juin 1789 ?",
          "answers": [
            "le serment du Jeu de paume",
            "serment du Jeu de paume",
            "le Jeu de paume",
            "Jeu de paume"
          ],
          "explanation": "Le **serment du Jeu de paume** : ne pas se séparer avant d'avoir donné une constitution à la France."
        },
        {
          "id": "f4cb1bc3-eea5-4ef5-841b-f198ed0abb38",
          "type": "question",
          "prompt": "À quelle date les députés prêtent-ils le serment du Jeu de paume ?",
          "answers": [
            "le 20 juin 1789",
            "20 juin 1789",
            "le 20 juin",
            "20 juin"
          ],
          "explanation": "Le **20 juin 1789**, dans la salle du Jeu de paume, à Versailles."
        },
        {
          "id": "4aff9fbd-b31e-45fa-9f9d-9319024bd18a",
          "type": "question",
          "prompt": "Que jurent de donner à la France les députés du Jeu de paume ?",
          "answers": [
            "une constitution",
            "constitution",
            "la constitution"
          ],
          "explanation": "Ils jurent de ne pas se séparer avant d'avoir donné une **constitution** à la France."
        },
        {
          "id": "287d2873-0f4f-48eb-84ea-91b892a90bb2",
          "type": "question",
          "prompt": "Quel nom prend l'Assemblée nationale le 9 juillet 1789, pour écrire une constitution ?",
          "answers": [
            "l'Assemblée nationale constituante",
            "Assemblée nationale constituante",
            "l'Assemblée constituante",
            "Assemblée constituante",
            "la Constituante",
            "Constituante"
          ],
          "explanation": "L'**Assemblée nationale constituante** : elle doit écrire une constitution."
        },
        {
          "id": "457a3987-f35b-4c3e-a243-29aa5244ee2d",
          "type": "question",
          "prompt": "À quelle date l'Assemblée nationale devient-elle constituante ?",
          "answers": [
            "le 9 juillet 1789",
            "9 juillet 1789",
            "le 9 juillet",
            "9 juillet"
          ],
          "explanation": "Le **9 juillet 1789**, l'Assemblée nationale se proclame **constituante**."
        },
        {
          "id": "344b64ec-ba75-44d3-baa2-86d0a5c6eab9",
          "type": "question",
          "prompt": "Quelle prison les Parisiens prennent-ils le 14 juillet 1789 ?",
          "answers": [
            "la Bastille",
            "Bastille"
          ],
          "explanation": "La **Bastille**, prison et symbole du pouvoir arbitraire du roi."
        },
        {
          "id": "12f23c8f-532a-4459-8b78-cef2419fa022",
          "type": "question",
          "prompt": "À quelle date a lieu la prise de la Bastille ?",
          "answers": [
            "le 14 juillet 1789",
            "14 juillet 1789",
            "le 14 juillet",
            "14 juillet"
          ],
          "explanation": "Le **14 juillet 1789**. Ce jour est aujourd'hui la fête nationale."
        },
        {
          "id": "5f1d013b-4bd6-4678-9ef0-051779c67644",
          "type": "question",
          "prompt": "Comment appelle-t-on la panique qui touche les campagnes à la fin de juillet 1789 ?",
          "answers": [
            "la Grande Peur",
            "Grande Peur"
          ],
          "explanation": "La **Grande Peur** : les paysans, qui croient voir arriver des brigands, attaquent des châteaux."
        },
        {
          "id": "dc02760f-b350-4e63-adce-f29a1f5d6b67",
          "type": "question",
          "prompt": "Que supprime l'Assemblée dans la nuit du 4 août 1789 ?",
          "answers": [
            "les privilèges",
            "privilèges",
            "des privilèges"
          ],
          "explanation": "Dans la nuit du 4 août, l'Assemblée **abolit les privilèges** : fin de la société d'ordres."
        },
        {
          "id": "c063d6b1-64d1-40ee-bced-8c1c9f747440",
          "type": "question",
          "prompt": "Quelle nuit de 1789 l'Assemblée abolit-elle les privilèges ?",
          "answers": [
            "la nuit du 4 août 1789",
            "nuit du 4 août 1789",
            "la nuit du 4 août",
            "nuit du 4 août",
            "le 4 août 1789",
            "4 août 1789",
            "le 4 août",
            "4 août"
          ],
          "explanation": "La **nuit du 4 août 1789**."
        },
        {
          "id": "d07472fd-972f-4286-8512-1f51692a122c",
          "type": "question",
          "prompt": "Quels jours de 1789 les femmes de Paris marchent-elles sur Versailles ?",
          "answers": [
            "les 5 et 6 octobre 1789",
            "5 et 6 octobre 1789",
            "les 5 et 6 octobre",
            "5 et 6 octobre",
            "5-6 octobre 1789",
            "5-6 octobre",
            "du 5 au 6 octobre 1789",
            "du 5 au 6 octobre"
          ],
          "explanation": "Les **5 et 6 octobre 1789**, les femmes de Paris et la garde nationale ramènent le roi à Paris."
        },
        {
          "id": "b37c8673-a921-49a1-93b5-173eda475a29",
          "type": "question",
          "prompt": "Où le roi est-il ramené les 5 et 6 octobre 1789 ?",
          "answers": [
            "à Paris",
            "Paris",
            "aux Tuileries",
            "Tuileries",
            "au palais des Tuileries",
            "palais des Tuileries"
          ],
          "explanation": "Louis XVI quitte Versailles et doit vivre à **Paris**, au palais des Tuileries."
        },
        {
          "id": "51cd5e5c-ca57-4f71-9104-ffa5ff462c6d",
          "type": "question",
          "prompt": "Quel texte l'Assemblée adopte-t-elle le 26 août 1789 ?",
          "answers": [
            "la Déclaration des droits de l'homme et du citoyen",
            "Déclaration des droits de l'homme et du citoyen",
            "la Déclaration des droits de l'homme",
            "Déclaration des droits de l'homme",
            "la DDHC",
            "DDHC"
          ],
          "explanation": "La **Déclaration des droits de l'homme et du citoyen** (DDHC) : un préambule et 17 articles."
        },
        {
          "id": "6544de9f-1587-40ab-8118-36076127dc0b",
          "type": "question",
          "prompt": "À quelle date la Déclaration des droits de l'homme et du citoyen est-elle adoptée ?",
          "answers": [
            "le 26 août 1789",
            "26 août 1789",
            "le 26 août",
            "26 août"
          ],
          "explanation": "Le **26 août 1789**, par l'Assemblée nationale constituante."
        },
        {
          "id": "3f379138-61db-41ac-95a8-70aa6955a005",
          "type": "question",
          "prompt": "À quelle date Louis XVI accepte-t-il la Déclaration des droits de l'homme et du citoyen ?",
          "answers": [
            "le 5 octobre 1789",
            "5 octobre 1789",
            "le 5 octobre",
            "5 octobre"
          ],
          "explanation": "Le roi l'accepte le **5 octobre 1789**, sous la pression des Parisiens ; elle est promulguée le 3 novembre."
        },
        {
          "id": "660189f7-7f9c-46e4-a4b8-408220428cb5",
          "type": "question",
          "prompt": "Complète l'article 1 : « Les hommes naissent et demeurent libres et … en droits. »",
          "answers": [
            "égaux"
          ],
          "explanation": "« Les hommes naissent et demeurent libres et **égaux** en droits. » : la fin des privilèges."
        },
        {
          "id": "5643b83c-3aec-49fa-bb42-e3aed5ccb0f4",
          "type": "question",
          "prompt": "Selon l'article 3 de la Déclaration, dans quoi réside le principe de toute souveraineté ?",
          "answers": [
            "dans la nation",
            "la nation",
            "nation"
          ],
          "explanation": "La souveraineté réside dans la **nation** : le pouvoir ne vient plus du roi."
        },
        {
          "id": "50f4fa7a-d177-4543-8c56-c62421ebd3eb",
          "type": "question",
          "prompt": "Quelle liberté l'article 11 défend-il, en permettant de parler, écrire et imprimer librement ?",
          "answers": [
            "la liberté d'expression",
            "liberté d'expression",
            "la liberté de la presse",
            "liberté de la presse"
          ],
          "explanation": "La **liberté d'expression** (et de la presse), que défendaient Voltaire et Diderot."
        },
        {
          "id": "88fbc877-0291-4ac9-a31e-6c4b3755d828",
          "type": "question",
          "prompt": "Selon l'article 9, comment est tout homme tant qu'il n'a pas été déclaré coupable ?",
          "answers": [
            "présumé innocent",
            "innocent"
          ],
          "explanation": "Tout homme est **présumé innocent** jusqu'à ce qu'il ait été déclaré coupable."
        },
        {
          "id": "73f16569-7418-4e63-9a8b-b974f9f480cc",
          "type": "question",
          "prompt": "Dans le tableau de la Déclaration, quel symbole rouge représente la liberté ?",
          "answers": [
            "le bonnet phrygien",
            "bonnet phrygien",
            "un bonnet phrygien"
          ],
          "explanation": "Le **bonnet phrygien** rouge : le symbole de la **liberté**."
        },
        {
          "id": "0e00e095-8236-411b-a9e0-ee12bc74a46a",
          "type": "question",
          "prompt": "Dans le tableau de la Déclaration, que représente le serpent qui se mord la queue ?",
          "answers": [
            "l'éternité",
            "éternité"
          ],
          "explanation": "Le serpent forme un cercle sans fin : l'**éternité** des droits de la Déclaration."
        }
      ]
    }
  ]
});
