/* Pack « De la monarchie constitutionnelle à l'Empire (1789-1815) » — histoire 4e
   (path: 4e/histoire/revolution-et-empire). Format : voir packs/README.md.
   Source : programme d'histoire de 4e (cycle 4, BO n° 31 du 30 juillet 2020), thème 1, « La Révolution française et
   l'Empire : nouvel ordre politique et société révolutionnée en France et en Europe » (apports politiques,
   économiques et sociaux, guerres républicaines et impériales). Suite du chapitre « 1789, l'année de la rupture ».
   Complété avec le cours de la classe « Une révolution politique (1789-1793) » : manuel (serment du Jeu de
   paume, discours de Louis XV du 3 mars 1766, Constitution de 1791, déclaration de Louis XVI du 20 juin 1791,
   décret du 21 septembre 1792, exécution du roi), cours sur la monarchie constitutionnelle (manifeste de
   Brunswick, 10 août 1792) et fiche sur La Marseillaise.
   Faits vérifiés : vie-publique.fr (droit de vote : suffrage censitaire en 1791, Convention élue en 1792,
   retour du cens en 1795), Wikipédia et napoleon.org (fuite à Varennes, Constitution du 3 septembre 1791, 10 août
   1792, Valmy, abolition de l'esclavage le 16 pluviôse an II, loi du 20 mai 1802), Wikipédia (manifeste de
   Brunswick, publié à Paris début août 1792 ; La Marseillaise : 25-26 avril 1792, paroles de Rouget de Lisle,
   musique d'attribution discutée, chant national en 1795, hymne national en 1879). */
window.registerPack({
  "path": "4e/histoire/revolution-et-empire",
  "format": 1,
  "lang": "fr",
  "meta": {
    "title": "De la monarchie constitutionnelle à l'Empire (1789-1815)",
    "description": "Après 1789 : la monarchie constitutionnelle, la République et la Terreur, Bonaparte, l'Empire, ce que la Révolution laisse, trois façons de gouverner et La Marseillaise.",
    "icon": "🦅",
    "color": "#1E40AF"
  },
  "worlds": [
    {
      "id": "monarchie-constitutionnelle",
      "title": "La monarchie constitutionnelle",
      "subtitle": "1789-1792 : le roi et l'Assemblée",
      "icon": "👑",
      "color": "#B45309",
      "lesson": {
        "title": "Un roi qui partage le pouvoir",
        "points": [
          "Après 1789, l'Assemblée réorganise la France :\n- la France est divisée en **83 départements** (1790)\n- les **biens du clergé** sont vendus pour payer les dettes du royaume\n- le **14 juillet 1790**, la **fête de la Fédération** célèbre l'unité de la nation",
          "La **Constitution de 1791** crée une **monarchie constitutionnelle** : les pouvoirs sont séparés.\n- l'**Assemblée** vote les lois : pouvoir **législatif**\n- le **roi** les fait appliquer : pouvoir **exécutif** ; il peut retarder une loi, c'est le [[veto suspensif|droit de retarder l'application d'une loi]]\n- les **juges** rendent la justice : pouvoir **judiciaire**",
          "Seuls les hommes qui paient assez d'impôts votent : c'est le **suffrage censitaire**. Ce sont les **citoyens actifs** ; les autres sont des **citoyens passifs**.",
          "En **juin 1791**, Louis XVI tente de fuir à l'étranger : il est arrêté à **Varennes**. Beaucoup de Français ne lui font plus confiance. En **avril 1792**, la France entre en **guerre** contre l'Autriche ; le roi est accusé de soutenir l'ennemi."
        ],
        "examples": [
          "1791 : la France a une Constitution écrite."
        ]
      },
      "exercises": [
        {
          "id": "221b776c-13fc-42da-80f4-82316229dc3f",
          "type": "mcq",
          "prompt": "Quel régime la Constitution de 1791 met-elle en place ?",
          "options": [
            "Une monarchie constitutionnelle",
            "Une monarchie absolue",
            "Une république",
            "Un empire"
          ],
          "answer": 0,
          "explanation": "Le roi reste, mais il partage le pouvoir avec l'Assemblée : c'est une **monarchie constitutionnelle**."
        },
        {
          "id": "69ad8223-3b95-4871-8431-3e3e27eed2b2",
          "type": "match",
          "prompt": "Relie chaque pouvoir à celui qui l'exerce en 1791.",
          "pairs": [
            {
              "left": "pouvoir législatif",
              "right": "l'Assemblée vote les lois"
            },
            {
              "left": "pouvoir exécutif",
              "right": "le roi les fait appliquer"
            },
            {
              "left": "pouvoir judiciaire",
              "right": "les juges rendent la justice"
            }
          ],
          "explanation": "La Constitution de 1791 **sépare les pouvoirs**, comme le voulait Montesquieu."
        },
        {
          "id": "ecfb0d0e-9c53-4ca3-96c8-3aa6d49c8d46",
          "type": "mcq",
          "prompt": "Qu'est-ce que le veto suspensif du roi ?",
          "options": [
            "Le droit de voter les lois à la place de l'Assemblée",
            "Le droit de retarder l'application d'une loi",
            "Le droit d'emprisonner sans jugement",
            "Le droit de choisir les députés"
          ],
          "answer": 1,
          "explanation": "Avec le **veto suspensif**, le roi peut **retarder** une loi votée par l'Assemblée."
        },
        {
          "id": "201f8a0b-e0e8-4396-b78b-fdf28d35a987",
          "type": "mcq",
          "prompt": "Qui peut voter avec la Constitution de 1791 ?",
          "options": [
            "Les hommes qui paient assez d'impôts",
            "Tous les hommes et toutes les femmes",
            "Tous les hommes, riches ou pauvres",
            "Seulement les nobles"
          ],
          "answer": 0,
          "explanation": "Le vote dépend de l'impôt payé : c'est le **suffrage censitaire**."
        },
        {
          "id": "8f0c1057-361d-4eee-9a0f-79832370d0ad",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "Seuls les hommes qui paient assez d'impôts votent : c'est le suffrage ___.",
          "answers": [
            "censitaire"
          ],
          "explanation": "Le **cens** est l'impôt qu'il faut payer pour voter : **suffrage censitaire**."
        },
        {
          "id": "76ae1a6f-5a2f-4fe2-acfa-fc6895f1fa0d",
          "type": "sort",
          "prompt": "Citoyen actif ou citoyen passif ?",
          "categories": [
            {
              "id": "actif",
              "label": "🗳️ Citoyen actif"
            },
            {
              "id": "passif",
              "label": "🚫 Citoyen passif"
            }
          ],
          "items": [
            {
              "text": "un riche marchand",
              "cat": "actif"
            },
            {
              "text": "un paysan propriétaire qui paie l'impôt",
              "cat": "actif"
            },
            {
              "text": "un ouvrier trop pauvre pour payer l'impôt demandé",
              "cat": "passif"
            },
            {
              "text": "un domestique",
              "cat": "passif"
            },
            {
              "text": "un mendiant",
              "cat": "passif"
            }
          ],
          "explanation": "Le citoyen **actif** paie assez d'impôts pour voter ; le citoyen **passif** ne vote pas."
        },
        {
          "id": "e86bcbb5-a7df-4bf8-8daf-b97ee35983c1",
          "type": "fill",
          "prompt": "Complète avec le bon lieu.",
          "sentence": "En juin 1791, le roi qui tente de fuir est arrêté à ___.",
          "answers": [
            "Varennes"
          ],
          "explanation": "La **fuite à Varennes** fait perdre au roi la confiance de beaucoup de Français."
        },
        {
          "id": "60dd529e-8073-4b1d-975e-f24154b93920",
          "type": "fill",
          "prompt": "Complète avec le bon nombre.",
          "sentence": "En 1790, la France est divisée en ___ départements.",
          "answers": [
            "83",
            "quatre-vingt-trois"
          ],
          "explanation": "**83 départements** remplacent les anciennes provinces."
        },
        {
          "id": "00c12275-f14c-4aa6-bb93-fad6d1e7029b",
          "type": "mcq",
          "prompt": "Pourquoi la fuite à Varennes est-elle grave ?",
          "options": [
            "Le roi abdique et quitte la France",
            "Les Français ne font plus confiance au roi",
            "La France perd la guerre",
            "L'Assemblée est dissoute"
          ],
          "answer": 1,
          "explanation": "Le roi a voulu fuir à l'étranger : beaucoup pensent qu'il **trahit** la Révolution."
        },
        {
          "id": "a7487f51-5e6e-48b6-be2b-502326148165",
          "type": "order",
          "prompt": "Remets les événements dans l'ordre.",
          "words": [
            "La fête de la Fédération",
            "La fuite à Varennes",
            "La Constitution de 1791",
            "La guerre contre l'Autriche"
          ],
          "translation": "juillet 1790 → juin 1791 → septembre 1791 → avril 1792",
          "explanation": "De 1790 à 1792, la confiance entre le roi et les Français se brise."
        },
        {
          "id": "8a30d0e3-2256-4a37-8e1d-a3be89a8d760",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Dans",
            "la",
            "Constitution",
            "de",
            "1791",
            ",",
            "le",
            "roi",
            "détient",
            "le",
            "pouvoir",
            "législatif",
            "."
          ],
          "wrongIndex": 11,
          "correction": "exécutif",
          "explanation": "Le roi fait appliquer les lois : il a le pouvoir **exécutif** ; l'Assemblée a le pouvoir législatif."
        },
        {
          "id": "0b60315c-38ef-4cbe-8d63-d4928a79eab0",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "La",
            "fête",
            "de",
            "la",
            "Fédération",
            "a",
            "lieu",
            "le",
            "14",
            "juillet",
            "1791",
            "."
          ],
          "wrongIndex": 10,
          "correction": "1790",
          "explanation": "La fête de la Fédération a lieu le **14 juillet 1790**, un an après la prise de la Bastille."
        }
      ]
    },
    {
      "id": "republique-terreur",
      "title": "La République et la Terreur",
      "subtitle": "1792-1794 : une République en guerre",
      "icon": "⚔️",
      "color": "#DC2626",
      "lesson": {
        "title": "La fin de la monarchie",
        "points": [
          "Début août 1792, Paris apprend le **manifeste de Brunswick** : au nom du chef de l'armée prussienne, il menace la ville d'une « exécution militaire » si la famille royale subit la moindre violence. Les Parisiens se révoltent. Le **10 août 1792**, les [[sans-culottes|Parisiens du peuple, qui portent le pantalon et non la culotte des riches]] prennent le palais des **Tuileries** : le roi est suspendu, puis emprisonné. Une nouvelle assemblée, la **Convention**, est élue au **suffrage universel masculin** : tous les hommes votent.",
          "Le **20 septembre 1792**, l'armée française gagne à **Valmy**. Le **21 septembre 1792**, la Convention **abolit la royauté** : la **République** commence (l'[[an I|1re année du calendrier républicain, créé en 1793]]).",
          "Accusé de **trahison**, **Louis XVI** est jugé, puis **guillotiné** le **21 janvier 1793**.",
          "Menacée par la guerre et par des révoltes (la **Vendée**), la République installe la **Terreur** (1793-1794) :\n- le **Comité de salut public**, mené par **Robespierre**, dirige le pays\n- les [[suspects|personnes soupçonnées d'être ennemies de la Révolution]] sont arrêtés, des milliers sont guillotinés\n- Robespierre est guillotiné à son tour en **juillet 1794**"
        ]
      },
      "exercises": [
        {
          "id": "2cc331f3-2891-4b3c-9706-7dfac96fc3aa",
          "type": "mcq",
          "prompt": "Que dit le manifeste de Brunswick, à l'été 1792 ?",
          "options": [
            "Les privilèges sont abolis",
            "La royauté est abolie",
            "Paris sera puni si la famille royale subit la moindre violence",
            "La France déclare la guerre à l'Autriche"
          ],
          "answer": 2,
          "explanation": "Le **manifeste de Brunswick** menace Paris. Les Parisiens, furieux, prennent les Tuileries le **10 août 1792**."
        },
        {
          "id": "c1ff3753-11e4-4113-a762-97cc21be8d2e",
          "type": "mcq",
          "prompt": "Que se passe-t-il le 10 août 1792 ?",
          "options": [
            "Le roi est arrêté à Varennes",
            "Les sans-culottes prennent les Tuileries et le roi perd son pouvoir",
            "Les Parisiens prennent la Bastille",
            "Louis XVI est guillotiné"
          ],
          "answer": 1,
          "explanation": "Le **10 août 1792**, la prise des **Tuileries** met fin au pouvoir du roi."
        },
        {
          "id": "53aab2a7-0cd9-410c-a3c2-9e3634ac65ac",
          "type": "mcq",
          "prompt": "Comment la Convention est-elle élue en 1792 ?",
          "options": [
            "Au suffrage censitaire",
            "Elle est nommée par le roi",
            "Au suffrage universel masculin",
            "Par les hommes et par les femmes"
          ],
          "answer": 2,
          "explanation": "Pour la première fois, **tous les hommes** votent : c'est le **suffrage universel masculin**."
        },
        {
          "id": "b53fb5e4-4a71-4b46-acfc-cdc54f9b7fe9",
          "type": "fill",
          "prompt": "Complète avec le bon lieu.",
          "sentence": "Le 20 septembre 1792, l'armée française gagne la bataille de ___.",
          "answers": [
            "Valmy"
          ],
          "explanation": "La victoire de **Valmy** arrête l'invasion, la veille de l'abolition de la royauté."
        },
        {
          "id": "6111db0f-5b22-4d81-9105-e4054a623c91",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "La Convention abolit la royauté le ___ 1792.",
          "answers": [
            "21 septembre"
          ],
          "explanation": "Le **21 septembre 1792**, la royauté est abolie : la République commence."
        },
        {
          "id": "f64f1a8a-bbe6-4c5b-b09a-68ec091c5c78",
          "type": "mcq",
          "prompt": "Pourquoi Louis XVI est-il jugé ?",
          "options": [
            "Il est accusé de trahison",
            "Il a perdu la bataille de Valmy",
            "Il refuse de payer l'impôt",
            "Il a fui en Angleterre"
          ],
          "answer": 0,
          "explanation": "On l'accuse de s'être entendu avec les ennemis de la France : de **trahison**."
        },
        {
          "id": "ab0c69ad-468b-4150-99cb-948919c93c32",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Louis XVI est guillotiné le 21 ___ 1793.",
          "answers": [
            "janvier"
          ],
          "explanation": "Louis XVI est guillotiné le **21 janvier 1793**, à Paris."
        },
        {
          "id": "38e5ca0c-05bc-4556-8aa5-bf0d5f5c566f",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "sans-culottes",
              "right": "Parisiens du peuple"
            },
            {
              "left": "Convention",
              "right": "assemblée élue en 1792"
            },
            {
              "left": "Terreur",
              "right": "répression de 1793-1794"
            },
            {
              "left": "suspect",
              "right": "personne soupçonnée d'être ennemie de la Révolution"
            }
          ],
          "explanation": "Ces mots décrivent la République en guerre, de **1792** à **1794**."
        },
        {
          "id": "670e623b-477b-40a8-92a7-209078087e4f",
          "type": "mcq",
          "prompt": "Qui mène le Comité de salut public pendant la Terreur ?",
          "options": [
            "Necker",
            "Robespierre",
            "Louis XVI",
            "Bonaparte"
          ],
          "answer": 1,
          "explanation": "**Robespierre** dirige le Comité de salut public ; il est guillotiné en juillet 1794."
        },
        {
          "id": "7460a3f3-637b-4c60-a249-cbc3c5334549",
          "type": "mcq",
          "prompt": "Pourquoi la République installe-t-elle la Terreur ?",
          "options": [
            "Pour rendre le pouvoir au roi",
            "Pour préparer le sacre de Napoléon",
            "Elle est menacée par la guerre et par des révoltes",
            "Pour abolir les privilèges"
          ],
          "answer": 2,
          "explanation": "En guerre contre l'Europe et face à des révoltes comme la **Vendée**, elle frappe ses ennemis."
        },
        {
          "id": "eee61bd2-f6a9-41e1-b13c-07ef0f98ee5a",
          "type": "order",
          "prompt": "Remets les événements dans l'ordre.",
          "words": [
            "La prise des Tuileries",
            "La victoire de Valmy",
            "L'abolition de la royauté",
            "L'exécution de Louis XVI",
            "La chute de Robespierre"
          ],
          "translation": "10 août 1792 → 20 septembre 1792 → 21 septembre 1792 → 21 janvier 1793 → juillet 1794",
          "explanation": "De la fin de la monarchie à la fin de la Terreur."
        },
        {
          "id": "d160a58a-9382-44af-9eb3-00e415eccb98",
          "type": "sort",
          "prompt": "Monarchie constitutionnelle ou République ?",
          "categories": [
            {
              "id": "monarchie",
              "label": "👑 Monarchie constitutionnelle"
            },
            {
              "id": "republique",
              "label": "🇫🇷 République"
            }
          ],
          "items": [
            {
              "text": "la fête de la Fédération",
              "cat": "monarchie"
            },
            {
              "text": "la fuite à Varennes",
              "cat": "monarchie"
            },
            {
              "text": "le veto du roi",
              "cat": "monarchie"
            },
            {
              "text": "la Convention",
              "cat": "republique"
            },
            {
              "text": "l'exécution de Louis XVI",
              "cat": "republique"
            },
            {
              "text": "la Terreur",
              "cat": "republique"
            }
          ],
          "explanation": "La monarchie constitutionnelle dure de **1791** à **1792** ; la République commence en **septembre 1792**."
        },
        {
          "id": "5c125b2d-c86e-426f-9449-86ec9773dfe7",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Pendant",
            "la",
            "Terreur",
            ",",
            "le",
            "Comité",
            "de",
            "salut",
            "public",
            "est",
            "mené",
            "par",
            "Necker",
            "."
          ],
          "wrongIndex": 12,
          "correction": "Robespierre",
          "explanation": "C'est **Robespierre** qui mène le Comité de salut public ; Necker était ministre de Louis XVI."
        }
      ]
    },
    {
      "id": "bonaparte",
      "title": "Bonaparte au pouvoir",
      "subtitle": "1795-1804 : du Directoire au Consulat",
      "icon": "🎖️",
      "color": "#15803D",
      "lesson": {
        "title": "Un général prend le pouvoir",
        "points": [
          "Après la Terreur, la République est dirigée par le **Directoire** (1795-1799) : **cinq directeurs** et deux assemblées. Le **suffrage censitaire** revient. Le pays reste instable et en guerre.",
          "Le général **Napoléon Bonaparte** devient célèbre par ses victoires en **Italie** (1796-1797), puis part en **Égypte**. Le **18 brumaire** an VIII (**9 novembre 1799**), il prend le pouvoir par un [[coup d'État|prise du pouvoir par la force, contre la loi]]. Il devient **Premier consul** : c'est le **Consulat** (1799-1804).",
          "Il réorganise la France :\n- les **préfets** dirigent les départements (1800)\n- la **Banque de France** (1800)\n- le **Concordat**, accord avec le pape sur la religion (1801)\n- les **lycées** et la **Légion d'honneur** (1802)",
          "Le **Code civil** (1804) rassemble les lois civiles dans un seul livre. Il garantit l'**égalité devant la loi** et la **propriété**, mais la femme mariée doit **obéissance** à son mari."
        ]
      },
      "exercises": [
        {
          "id": "787fa2fc-2969-46b0-9eac-607c3b5ee926",
          "type": "mcq",
          "prompt": "Qui dirige la République de 1795 à 1799 ?",
          "options": [
            "Le Directoire",
            "Le Comité de salut public",
            "Le roi",
            "Le Premier consul"
          ],
          "answer": 0,
          "explanation": "Le **Directoire** : cinq directeurs, de 1795 à 1799."
        },
        {
          "id": "2040dde1-80a2-4f1e-ab3f-32243534ad8a",
          "type": "mcq",
          "prompt": "Comment Bonaparte devient-il célèbre ?",
          "options": [
            "Par ses discours à la Convention",
            "En prenant la Bastille",
            "Par ses victoires en Italie",
            "En dirigeant le Directoire"
          ],
          "answer": 2,
          "explanation": "Ses victoires en **Italie** (1796-1797) font de lui un général très populaire."
        },
        {
          "id": "d5f6d744-ac5d-48c9-8b04-1804f4060737",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Bonaparte prend le pouvoir par un coup d'État le 18 ___ an VIII.",
          "answers": [
            "brumaire"
          ],
          "explanation": "**Brumaire** est un mois du calendrier républicain : le 18 brumaire an VIII = 9 novembre 1799."
        },
        {
          "id": "1b0991f7-8aa1-4648-8251-6f631ffc0380",
          "type": "mcq",
          "prompt": "Qu'est-ce qu'un coup d'État ?",
          "options": [
            "Une élection au suffrage universel",
            "Une bataille gagnée contre l'étranger",
            "Un accord avec le pape",
            "Une prise du pouvoir par la force, contre la loi"
          ],
          "answer": 3,
          "explanation": "Bonaparte prend le pouvoir **par la force**, avec l'appui de l'armée : c'est un **coup d'État**."
        },
        {
          "id": "60356930-7071-4f7f-9a1d-f667a8f7f5a2",
          "type": "mcq",
          "prompt": "Quel titre prend Bonaparte en 1799 ?",
          "options": [
            "Empereur",
            "Roi",
            "Premier consul",
            "Directeur"
          ],
          "answer": 2,
          "explanation": "En 1799, il devient **Premier consul** ; il ne sera empereur qu'en 1804."
        },
        {
          "id": "5440b94d-0d8d-473d-9fb1-1b585473e89b",
          "type": "match",
          "prompt": "Relie chaque création de Bonaparte à son rôle.",
          "pairs": [
            {
              "left": "les préfets",
              "right": "diriger les départements"
            },
            {
              "left": "le Concordat",
              "right": "s'entendre avec le pape"
            },
            {
              "left": "le Code civil",
              "right": "rassembler les lois civiles"
            },
            {
              "left": "la Légion d'honneur",
              "right": "récompenser les mérites"
            },
            {
              "left": "les lycées",
              "right": "former les futurs officiers et fonctionnaires"
            }
          ],
          "explanation": "Ces créations du **Consulat** organisent encore la France aujourd'hui."
        },
        {
          "id": "c4390f7d-6c8f-4585-b5b7-fdb8b59b070d",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Le Code civil est publié en ___.",
          "answers": [
            "1804"
          ],
          "explanation": "Le **Code civil** date de **1804**, l'année où Bonaparte devient empereur."
        },
        {
          "id": "29e821b3-3e7b-423c-b20a-4355541d4ee9",
          "type": "mcq",
          "prompt": "Que garantit le Code civil ?",
          "options": [
            "l'égalité devant la loi",
            "la propriété",
            "les privilèges de la noblesse",
            "l'égalité entre le mari et la femme"
          ],
          "answer": [
            0,
            1
          ],
          "explanation": "Le Code civil garantit l'**égalité devant la loi** et la **propriété**, mais la femme mariée doit obéissance à son mari."
        },
        {
          "id": "9d8e01ea-0eb9-4438-840f-644d4e4f2d7e",
          "type": "order",
          "prompt": "Remets les événements dans l'ordre.",
          "words": [
            "Le Directoire",
            "La campagne d'Italie",
            "Le coup d'État du 18 brumaire",
            "Le Concordat",
            "Le Code civil"
          ],
          "translation": "1795 → 1796 → 1799 → 1801 → 1804",
          "explanation": "Du Directoire au Consulat, Bonaparte arrive au pouvoir et réorganise la France."
        },
        {
          "id": "329831a6-8f8b-4b66-ab7d-8cd807ff875d",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "En",
            "1799",
            ",",
            "Bonaparte",
            "devient",
            "empereur",
            "."
          ],
          "wrongIndex": 5,
          "correction": "Premier consul",
          "explanation": "En 1799, Bonaparte devient **Premier consul** ; il est sacré empereur en 1804."
        },
        {
          "id": "137a200f-865c-4ce8-b801-1042cf17a3b2",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Le",
            "Concordat",
            "est",
            "un",
            "accord",
            "entre",
            "Bonaparte",
            "et",
            "le",
            "roi",
            "."
          ],
          "wrongIndex": 9,
          "correction": "pape",
          "explanation": "Le **Concordat** (1801) est un accord avec le **pape** sur la religion catholique."
        }
      ]
    },
    {
      "id": "empire",
      "title": "L'Empire",
      "subtitle": "1804-1815 : Napoléon Ier et l'Europe",
      "icon": "🦅",
      "color": "#7C3AED",
      "lesson": {
        "title": "Napoléon Ier, empereur des Français",
        "points": [
          "Le **2 décembre 1804**, à **Notre-Dame de Paris**, Bonaparte est sacré **empereur des Français** sous le nom de **Napoléon Ier**, en présence du **pape**. Il pose lui-même la couronne sur sa tête.",
          "L'Empire est un régime **autoritaire** :\n- l'empereur a presque tous les pouvoirs\n- la presse est **censurée**\n- la police surveille les opposants",
          "Grâce à ses victoires (**Austerlitz**, le 2 décembre 1805), Napoléon domine l'Europe : c'est le **Grand Empire** (vers 1811). Il y diffuse le **Code civil** et l'égalité devant la loi. Mais des peuples occupés se révoltent, comme les **Espagnols** dès 1808.",
          "Après la désastreuse **campagne de Russie** (1812), il abdique en 1814 et part sur l'île d'**Elbe**. Il revient en 1815 pour les **Cent-Jours**, mais il est battu à **Waterloo** le **18 juin 1815**, puis exilé à **Sainte-Hélène**, où il meurt en 1821."
        ]
      },
      "exercises": [
        {
          "id": "87dd8d45-5781-4945-a081-f920578d34de",
          "type": "mcq",
          "prompt": "Où Napoléon est-il sacré empereur ?",
          "options": [
            "À Versailles",
            "À Reims",
            "À Notre-Dame de Paris",
            "À Rome"
          ],
          "answer": 2,
          "explanation": "Les rois étaient sacrés à Reims ; Napoléon est sacré à **Notre-Dame de Paris**."
        },
        {
          "id": "459816bd-f832-4eb4-8958-1585586cef4b",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Napoléon est sacré empereur le 2 décembre ___.",
          "answers": [
            "1804"
          ],
          "explanation": "Le sacre a lieu le **2 décembre 1804**."
        },
        {
          "id": "ca5a4364-4dc8-417b-8a70-a971e09959bd",
          "type": "mcq",
          "prompt": "Qui est présent au sacre de Napoléon ?",
          "options": [
            "Louis XVI",
            "Robespierre",
            "Le roi d'Espagne",
            "Le pape"
          ],
          "answer": 3,
          "explanation": "Le **pape** est présent, mais Napoléon pose lui-même la couronne sur sa tête."
        },
        {
          "id": "fd8054e5-7996-4163-ac66-591c4fa4e677",
          "type": "mcq",
          "prompt": "Pourquoi l'Empire est-il un régime autoritaire ?",
          "options": [
            "La presse est censurée",
            "La police surveille les opposants",
            "Le peuple élit librement ses dirigeants",
            "Le roi partage le pouvoir avec l'Assemblée"
          ],
          "answer": [
            0,
            1
          ],
          "explanation": "Un régime **autoritaire** limite les libertés : **censure** et **surveillance** des opposants."
        },
        {
          "id": "41648783-b5a6-42bd-a1dc-46bbb2cd98d6",
          "type": "fill",
          "prompt": "Complète avec le bon lieu.",
          "sentence": "Le 2 décembre 1805, Napoléon gagne la bataille d'___.",
          "answers": [
            "Austerlitz"
          ],
          "explanation": "**Austerlitz** est la plus célèbre victoire de Napoléon, un an après son sacre."
        },
        {
          "id": "19f99d5b-a281-48a2-89e4-439fe49ab85f",
          "type": "mcq",
          "prompt": "Que diffuse Napoléon dans les pays conquis ?",
          "options": [
            "La monarchie absolue",
            "Les privilèges",
            "Le Code civil",
            "Le droit de vote des femmes"
          ],
          "answer": 2,
          "explanation": "Il diffuse le **Code civil** : l'égalité devant la loi et la fin des privilèges."
        },
        {
          "id": "09d81810-07fc-4994-9b9b-22f3cb58bb44",
          "type": "mcq",
          "prompt": "Quel peuple se révolte contre l'occupation française dès 1808 ?",
          "options": [
            "Les Espagnols",
            "Les Anglais",
            "Les Américains",
            "Les Suédois"
          ],
          "answer": 0,
          "explanation": "Les **Espagnols** se soulèvent contre les soldats français dès **1808**."
        },
        {
          "id": "d5f565da-3c17-4670-8ac0-a5d91fda8d4e",
          "type": "order",
          "prompt": "Remets la fin de l'Empire dans l'ordre.",
          "words": [
            "La campagne de Russie",
            "L'exil sur l'île d'Elbe",
            "Les Cent-Jours",
            "La défaite de Waterloo",
            "L'exil à Sainte-Hélène"
          ],
          "translation": "1812 → 1814 → 1815 → 18 juin 1815 → 1815-1821",
          "explanation": "De la campagne de Russie à l'exil définitif."
        },
        {
          "id": "f025de98-d5ea-498c-9b2b-a5a6ba8fdf9e",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "Napoléon est battu à Waterloo le 18 juin ___.",
          "answers": [
            "1815"
          ],
          "explanation": "**Waterloo**, le **18 juin 1815**, met fin à l'Empire."
        },
        {
          "id": "bd034a67-69a1-42e3-b44d-60930cd3a679",
          "type": "match",
          "prompt": "Relie chaque lieu à ce qui s'y passe.",
          "pairs": [
            {
              "left": "Notre-Dame de Paris",
              "right": "le sacre"
            },
            {
              "left": "Austerlitz",
              "right": "une grande victoire"
            },
            {
              "left": "Waterloo",
              "right": "la défaite finale"
            },
            {
              "left": "Sainte-Hélène",
              "right": "l'exil et la mort"
            }
          ],
          "explanation": "Quatre lieux de la vie de **Napoléon Ier**."
        },
        {
          "id": "4915caf9-25a3-41d0-b948-66bfffdfd222",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "En",
            "1821",
            ",",
            "Napoléon",
            "meurt",
            "en",
            "exil",
            "à",
            "Waterloo",
            "."
          ],
          "wrongIndex": 8,
          "correction": "Sainte-Hélène",
          "explanation": "Napoléon meurt à **Sainte-Hélène**, une île de l'Atlantique sud ; Waterloo est sa dernière bataille."
        },
        {
          "id": "31b5a233-3009-4d5a-8d7f-4640f38f40f0",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Napoléon",
            "se",
            "fait",
            "sacrer",
            "empereur",
            "à",
            "Versailles",
            "."
          ],
          "wrongIndex": 6,
          "correction": "Notre-Dame",
          "explanation": "Le sacre a lieu à **Notre-Dame** de Paris, le 2 décembre 1804."
        }
      ]
    },
    {
      "id": "heritage",
      "title": "Ce qui change pour toujours",
      "subtitle": "L'héritage de la Révolution et de l'Empire",
      "icon": "🏛️",
      "color": "#0891B2",
      "lesson": {
        "title": "Une France nouvelle",
        "points": [
          "La Révolution change la **politique** :\n- le pouvoir vient de la **nation**, plus du roi\n- des **constitutions** écrites fixent les règles\n- des symboles restent : le drapeau **tricolore**, **La Marseillaise** (1792), **Marianne**",
          "Elle change la **société** :\n- la fin des **privilèges** : tous sont **égaux devant la loi**\n- l'**état civil** est tenu par les mairies, et le **divorce** est permis (1792)\n- le **système métrique** : mètre, litre, gramme",
          "Les **femmes** restent exclues du vote. **Olympe de Gouges** écrit la **Déclaration des droits de la femme et de la citoyenne** (1791) ; elle est guillotinée en 1793.",
          "Les **esclaves** : la Convention **abolit l'esclavage** dans les colonies le **4 février 1794** ; Bonaparte le **rétablit en 1802**. À Saint-Domingue, les esclaves révoltés gagnent l'indépendance : **Haïti** (1804). L'abolition définitive arrive en **1848**."
        ]
      },
      "exercises": [
        {
          "id": "c83f76d0-36d9-43d3-9fa0-426735044dab",
          "type": "sort",
          "prompt": "Avant ou après la Révolution ?",
          "categories": [
            {
              "id": "avant",
              "label": "👑 Avant 1789"
            },
            {
              "id": "apres",
              "label": "🇫🇷 Après la Révolution"
            }
          ],
          "items": [
            {
              "text": "les privilèges de la noblesse",
              "cat": "avant"
            },
            {
              "text": "la société d'ordres",
              "cat": "avant"
            },
            {
              "text": "un roi de droit divin aux pleins pouvoirs",
              "cat": "avant"
            },
            {
              "text": "les registres tenus par les curés",
              "cat": "avant"
            },
            {
              "text": "l'égalité devant la loi",
              "cat": "apres"
            },
            {
              "text": "le drapeau tricolore",
              "cat": "apres"
            },
            {
              "text": "l'état civil tenu par la mairie",
              "cat": "apres"
            },
            {
              "text": "le mètre et le litre",
              "cat": "apres"
            }
          ],
          "explanation": "La Révolution remplace la **société d'ordres** par l'**égalité devant la loi**."
        },
        {
          "id": "0e4dbfdf-2c2c-483f-941d-1fd8edfc281f",
          "type": "mcq",
          "prompt": "Qui écrit la Déclaration des droits de la femme et de la citoyenne ?",
          "options": [
            "Marie-Antoinette",
            "Robespierre",
            "Necker",
            "Olympe de Gouges"
          ],
          "answer": 3,
          "explanation": "**Olympe de Gouges** réclame en 1791 les mêmes droits pour les femmes ; elle est guillotinée en 1793."
        },
        {
          "id": "6a5a0d33-3a7a-4a05-8ace-19636a19964f",
          "type": "mcq",
          "prompt": "Les femmes peuvent-elles voter pendant la Révolution ?",
          "options": [
            "Oui, dès 1789",
            "Oui, à partir de 1792",
            "Non, elles restent exclues du vote",
            "Seulement les femmes nobles"
          ],
          "answer": 2,
          "explanation": "Même en 1792, le suffrage universel est seulement **masculin**."
        },
        {
          "id": "49e54749-b570-4e49-90c6-c7332148c6fb",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "La Convention abolit l'esclavage dans les colonies le 4 février ___.",
          "answers": [
            "1794"
          ],
          "explanation": "L'esclavage est aboli le **4 février 1794**."
        },
        {
          "id": "c095e0ba-f960-4632-a732-e295b22607ac",
          "type": "mcq",
          "prompt": "Que fait Bonaparte en 1802 ?",
          "options": [
            "Il abolit l'esclavage",
            "Il rétablit l'esclavage dans les colonies",
            "Il devient empereur",
            "Il perd la bataille de Waterloo"
          ],
          "answer": 1,
          "explanation": "En **1802**, Bonaparte **rétablit l'esclavage** aboli en 1794."
        },
        {
          "id": "aa51ec74-c6ac-4590-b5aa-ef0634b06312",
          "type": "fill",
          "prompt": "Complète avec la bonne date.",
          "sentence": "L'esclavage est aboli définitivement en ___.",
          "answers": [
            "1848"
          ],
          "explanation": "Il faut attendre **1848** pour l'abolition définitive."
        },
        {
          "id": "df3776fd-eb72-46f9-95ec-0e331d559455",
          "type": "mcq",
          "prompt": "Quelle colonie française devient indépendante en 1804, après la révolte des esclaves ?",
          "options": [
            "Saint-Domingue, qui devient Haïti",
            "La Martinique",
            "La Guadeloupe",
            "La Réunion"
          ],
          "answer": 0,
          "explanation": "Les esclaves révoltés de **Saint-Domingue** fondent **Haïti** en 1804."
        },
        {
          "id": "cf6f3011-4707-4804-b6ca-ab6dce5247b5",
          "type": "match",
          "prompt": "Relie chaque symbole à ce qu'il est.",
          "pairs": [
            {
              "left": "La Marseillaise",
              "right": "un chant de 1792 devenu hymne national"
            },
            {
              "left": "le drapeau tricolore",
              "right": "bleu, blanc, rouge"
            },
            {
              "left": "Marianne",
              "right": "une femme qui représente la République"
            }
          ],
          "explanation": "Ces **symboles** nés pendant la Révolution sont ceux de la République d'aujourd'hui."
        },
        {
          "id": "d9a2c161-6123-4bdf-a3a0-74a55df21e6c",
          "type": "mcq",
          "prompt": "Regarde la frise. Quel événement a lieu à la date marquée « ? » ?",
          "options": [
            "La prise de la Bastille",
            "Le sacre de Napoléon",
            "L'abolition de la royauté",
            "La défaite de Waterloo"
          ],
          "answer": 1,
          "explanation": "Le repère « ? » est à la fin de **1804** : le sacre a lieu le **2 décembre 1804**.",
          "figure": {
            "frise": {
              "from": 1788,
              "to": 1816,
              "step": 1,
              "every": 4,
              "events": [
                {
                  "at": 1804.92,
                  "label": "?",
                  "date": "2 décembre 1804"
                }
              ]
            },
            "alt": "Frise de 1788 à 1816, avec un repère « ? » à la fin de l'année 1804 : le 2 décembre 1804."
          }
        },
        {
          "id": "945c9085-1ac4-48fb-86c6-0bcfa400c3b5",
          "type": "mcq",
          "prompt": "Regarde la frise. Quel événement a lieu à la date marquée « ? » ?",
          "options": [
            "Le Code civil",
            "L'abolition de la royauté",
            "La défaite de Waterloo",
            "La fête de la Fédération"
          ],
          "answer": 1,
          "explanation": "Le repère « ? » est en septembre **1792** : la royauté est abolie le **21 septembre 1792**.",
          "figure": {
            "frise": {
              "from": 1788,
              "to": 1816,
              "step": 1,
              "every": 4,
              "events": [
                {
                  "at": 1792.72,
                  "label": "?",
                  "date": "21 septembre 1792"
                }
              ]
            },
            "alt": "Frise de 1788 à 1816, avec un repère « ? » en septembre 1792 : le 21 septembre 1792."
          }
        },
        {
          "id": "a80d5440-4641-4a2f-82ca-b87fefd12472",
          "type": "order",
          "prompt": "Remets les régimes dans l'ordre.",
          "words": [
            "La monarchie constitutionnelle",
            "La République et la Terreur",
            "Le Directoire",
            "Le Consulat",
            "L'Empire"
          ],
          "translation": "1791 → 1792 → 1795 → 1799 → 1804",
          "explanation": "De 1791 à 1815, la France change cinq fois de régime."
        },
        {
          "id": "9fb68539-3cb7-42fe-baf7-19a4daeaad65",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "L'",
            "esclavage",
            "est",
            "aboli",
            "définitivement",
            "en",
            "1794",
            "."
          ],
          "wrongIndex": 6,
          "correction": "1848",
          "explanation": "Aboli en 1794, l'esclavage est rétabli en 1802 : l'abolition **définitive** date de **1848**."
        }
      ]
    },
    {
      "id": "trois-regimes",
      "title": "Trois façons de gouverner",
      "subtitle": "1789-1792 : qui a le pouvoir ?",
      "icon": "⚖️",
      "color": "#0F766E",
      "lesson": {
        "title": "Comment la Révolution transforme la manière de gouverner",
        "points": [
          "La [[souveraineté|le droit d'exercer tout le pouvoir politique]] passe du **roi** à la **nation**.",
          "Trois régimes se suivent :\n1. jusqu'en 1789 : la **monarchie absolue**, le roi a tous les pouvoirs\n2. de septembre 1791 à septembre 1792 : la **monarchie constitutionnelle**, le roi partage le pouvoir avec une assemblée élue\n3. à partir du **21 septembre 1792** : la **République**, il n'y a plus de roi",
          "Une **Constitution** est le texte de loi fondamental : elle fixe le régime et l'organisation des pouvoirs. Celle de **1791** dit que la souveraineté appartient à la **Nation**.",
          "En 1766, Louis XV disait : « C'est à moi seul qu'appartient le pouvoir législatif sans dépendance et sans partage. » En 1791, l'**Assemblée** fait les lois ; le roi garde le pouvoir **exécutif** et un droit de **veto**."
        ],
        "examples": [
          "Le serment du Jeu de paume (20 juin 1789) est un bouleversement : sans l'accord du roi, les députés jurent de donner une Constitution à la France."
        ]
      },
      "exercises": [
        {
          "id": "101cc34a-ef04-4766-bed2-81e6603b6ff1",
          "type": "match",
          "prompt": "Relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "Constitution",
              "right": "texte de loi fondamental"
            },
            {
              "left": "souveraineté",
              "right": "droit d'exercer tout le pouvoir politique"
            },
            {
              "left": "monarchie absolue",
              "right": "le roi a tous les pouvoirs"
            },
            {
              "left": "monarchie constitutionnelle",
              "right": "le roi partage le pouvoir avec une assemblée"
            },
            {
              "left": "République",
              "right": "un régime sans roi"
            }
          ],
          "explanation": "Une **Constitution** fixe le régime : monarchie absolue, monarchie constitutionnelle ou **République**."
        },
        {
          "id": "0a114c03-d59e-4dc0-bf36-47cc9d3b70bf",
          "type": "order",
          "prompt": "Range les régimes de la France dans l'ordre.",
          "words": [
            "monarchie absolue",
            "monarchie constitutionnelle",
            "République"
          ],
          "translation": "avant 1789 → 1791-1792 → à partir de septembre 1792",
          "explanation": "Le roi a tous les pouvoirs, puis il les partage, puis il n'y a plus de roi."
        },
        {
          "id": "c25611b9-c505-4cb8-ab56-568e2491b65c",
          "type": "mcq",
          "prompt": "Selon la Constitution de 1791, à qui appartient la souveraineté ?",
          "options": [
            "au roi",
            "au clergé",
            "à la noblesse",
            "à la Nation"
          ],
          "answer": 3,
          "explanation": "« La souveraineté appartient à la **Nation** » : elle ne vient plus du roi."
        },
        {
          "id": "9a314e96-442a-4095-be02-f78b24112571",
          "type": "sort",
          "prompt": "Qui fait les lois ?",
          "categories": [
            {
              "id": "roi",
              "label": "👑 Le roi seul"
            },
            {
              "id": "assemblee",
              "label": "🏛️ Une assemblée élue"
            }
          ],
          "items": [
            {
              "text": "Louis XV en 1766",
              "cat": "roi"
            },
            {
              "text": "Louis XVI avant 1789",
              "cat": "roi"
            },
            {
              "text": "l'Assemblée en 1791",
              "cat": "assemblee"
            },
            {
              "text": "la Convention en 1792",
              "cat": "assemblee"
            }
          ],
          "explanation": "En monarchie absolue, le **roi seul** fait les lois ; à partir de 1791, c'est une **assemblée élue**."
        },
        {
          "id": "4793c530-c5f8-4e74-ac2c-019e4fca753a",
          "type": "mcq",
          "prompt": "« C'est à moi seul qu'appartient le pouvoir législatif sans dépendance et sans partage. » Qui parle ainsi ?",
          "options": [
            "un député du Tiers état",
            "Louis XV, un roi absolu",
            "la Convention",
            "Rouget de Lisle"
          ],
          "answer": 1,
          "explanation": "Louis XV, en **1766** : le roi absolu ne partage pas le pouvoir de faire les lois."
        },
        {
          "id": "2ce548e5-924f-4614-8c29-771dea4e657c",
          "type": "mcq",
          "prompt": "Pourquoi le serment du Jeu de paume est-il un bouleversement ?",
          "options": [
            "La Bastille est prise",
            "La République est proclamée",
            "Sans l'accord du roi, les députés jurent de donner une Constitution à la France",
            "Le roi abdique"
          ],
          "answer": 2,
          "explanation": "Le **20 juin 1789**, les députés décident seuls : le roi n'est plus le seul maître."
        },
        {
          "id": "fe5b4c5e-96a9-4e51-b163-9940476c52f2",
          "type": "mcq",
          "prompt": "En 1791, pourquoi le roi n'est-il plus un monarque absolu ?",
          "options": [
            "Il a quitté la France",
            "L'Assemblée fait les lois, le roi les fait seulement appliquer",
            "Il a été guillotiné",
            "Il n'a plus de droit de veto"
          ],
          "answer": 1,
          "explanation": "La Constitution de **1791** sépare les pouvoirs : **législatif** à l'Assemblée, **exécutif** au roi."
        },
        {
          "id": "79fb6cbf-21b4-4e01-9b33-56fe0b562d7b",
          "type": "mcq",
          "prompt": "Le 20 juin 1791, Louis XVI écrit qu'il ne peut pas gouverner « par les moyens établis par l'Assemblée ». Que montre ce texte ?",
          "options": [
            "Il veut la République",
            "Il abolit les privilèges",
            "Il rejette la Révolution et la Constitution",
            "Il soutient l'Assemblée"
          ],
          "answer": 2,
          "explanation": "Louis XVI **rejette** la Constitution : il tente de fuir le jour même (Varennes)."
        },
        {
          "id": "889077a5-89a4-47bd-b04e-db5ab8a66b66",
          "type": "fill",
          "prompt": "Complète.",
          "sentence": "Depuis le 21 septembre 1792, la France est une ___.",
          "answers": [
            "République"
          ],
          "explanation": "Le **21 septembre 1792**, la royauté est abolie : c'est la **République**."
        },
        {
          "id": "499a69a2-f4b3-470f-aee9-6fb0354e20d8",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "En",
            "1791",
            ",",
            "le",
            "roi",
            "garde",
            "le",
            "pouvoir",
            "législatif",
            "."
          ],
          "wrongIndex": 8,
          "correction": "exécutif",
          "explanation": "En 1791, le roi garde le pouvoir **exécutif** (faire appliquer les lois) ; l'Assemblée a le pouvoir législatif."
        }
      ]
    },
    {
      "id": "marseillaise",
      "title": "La Marseillaise",
      "subtitle": "1792 : un chant de guerre devenu hymne",
      "icon": "🎶",
      "color": "#BE123C",
      "lesson": {
        "title": "Un chant de guerre devenu hymne",
        "points": [
          "Le **20 avril 1792**, la France déclare la **guerre** à l'Autriche. Le maire de **Strasbourg** demande un chant pour donner du courage aux soldats qui partent vers le Rhin.",
          "Dans la nuit du **25 au 26 avril 1792**, à **Strasbourg**, **Rouget de Lisle**, capitaine du génie, en écrit les paroles. Son premier nom : « **Chant de guerre pour l'armée du Rhin** ».",
          "En **juillet 1792**, des **volontaires marseillais** le chantent en entrant dans Paris. Les Parisiens l'appellent « la chanson des Marseillais », puis **La Marseillaise**.",
          "C'est d'abord un chant de guerre **patriotique**. Il devient :\n- **chant national** en **1795**\n- **hymne national** en **1879**"
        ],
        "examples": [
          "« Aux armes, citoyens ! » : la chanson appelle les citoyens à défendre la patrie et la Révolution."
        ]
      },
      "exercises": [
        {
          "id": "3bd4425d-0e75-4b5e-a7c5-9d499a2917ef",
          "type": "mcq",
          "prompt": "Qui a écrit La Marseillaise ?",
          "options": [
            "Robespierre",
            "Danton",
            "Louis XVI",
            "Rouget de Lisle"
          ],
          "answer": 3,
          "explanation": "**Rouget de Lisle**, capitaine du génie à Strasbourg, en écrit les paroles."
        },
        {
          "id": "65ab86b4-e987-4c00-9ae9-9ab4e6b7606e",
          "type": "mcq",
          "prompt": "Pourquoi La Marseillaise a-t-elle été composée ?",
          "options": [
            "Pour l'exécution du roi",
            "Pour donner du courage aux soldats qui partent à la guerre",
            "Pour le sacre de Napoléon",
            "Pour fêter la prise de la Bastille"
          ],
          "answer": 1,
          "explanation": "La France vient de déclarer la **guerre** à l'Autriche (20 avril 1792) : c'est un **chant de guerre**."
        },
        {
          "id": "34834bc0-3aa1-4ef7-8ed8-1539426eb6ff",
          "type": "mcq",
          "prompt": "Quel était son premier nom ?",
          "options": [
            "Hymne de la République",
            "Chanson de Paris",
            "Chant de guerre pour l'armée du Rhin",
            "Chant de la liberté"
          ],
          "answer": 2,
          "explanation": "Elle est écrite pour l'**armée du Rhin**, qui part de Strasbourg."
        },
        {
          "id": "0e3a3447-6448-45d8-be4a-8b658c6900b8",
          "type": "fill",
          "prompt": "Complète avec le nom de la ville.",
          "sentence": "La Marseillaise est composée à ___ en avril 1792.",
          "answers": [
            "Strasbourg"
          ],
          "explanation": "À **Strasbourg**, dans la nuit du 25 au 26 avril 1792.",
          "hint": "Une ville près du Rhin."
        },
        {
          "id": "08dd1fcb-3e2b-475f-a1cf-22d7b1fdce90",
          "type": "mcq",
          "prompt": "Pourquoi s'appelle-t-elle « La Marseillaise » ?",
          "options": [
            "Elle a été écrite à Marseille",
            "Le maire de Marseille l'a demandée",
            "Son auteur est né à Marseille",
            "Des volontaires marseillais la chantent en entrant dans Paris"
          ],
          "answer": 3,
          "explanation": "En **juillet 1792**, les Parisiens l'entendent chanter par des **volontaires marseillais**."
        },
        {
          "id": "6363ce3f-7bbc-47ec-8d82-07d64b6b9f41",
          "type": "match",
          "prompt": "Relie chaque date à ce qui se passe.",
          "pairs": [
            {
              "left": "20 avril 1792",
              "right": "la France déclare la guerre"
            },
            {
              "left": "25-26 avril 1792",
              "right": "le chant est composé"
            },
            {
              "left": "1795",
              "right": "chant national"
            },
            {
              "left": "1879",
              "right": "hymne national"
            }
          ],
          "explanation": "D'abord un chant de guerre (1792), puis un **chant national** (1795) et l'**hymne national** (1879)."
        },
        {
          "id": "bbb6a890-5699-4b09-a560-945426a31460",
          "type": "mcq",
          "prompt": "« Aux armes, citoyens ! » : qui la chanson appelle-t-elle à se battre ?",
          "options": [
            "les prêtres, pour défendre l'Église",
            "les citoyens, pour défendre la patrie",
            "les nobles, pour défendre le roi",
            "les soldats autrichiens"
          ],
          "answer": 1,
          "explanation": "La Marseillaise appelle les **citoyens** à défendre la **patrie** et la Révolution."
        },
        {
          "id": "b6741b33-51c0-46dd-a240-b3dbef0bee69",
          "type": "fill",
          "prompt": "Complète avec la bonne année.",
          "sentence": "La Marseillaise devient l'hymne national en ___.",
          "answers": [
            "1879"
          ],
          "explanation": "**Hymne national** en **1879** (chant national dès 1795)."
        },
        {
          "id": "e656a3da-fefc-4a4e-97f6-30b554ab0987",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Rouget",
            "de",
            "Lisle",
            "compose",
            "La",
            "Marseillaise",
            "à",
            "Marseille",
            "."
          ],
          "wrongIndex": 7,
          "correction": "Strasbourg",
          "explanation": "Elle est composée à **Strasbourg** ; son nom vient des volontaires marseillais."
        }
      ]
    },
    {
      "id": "controle",
      "title": "Boss : le contrôle",
      "subtitle": "De 1790 à 1815, en questions",
      "icon": "🏆",
      "color": "#9333EA",
      "draw": 12,
      "lesson": {
        "title": "Prêt pour le contrôle ?",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Réponds par :\n- une **date**\n- un **nom**\n- un mot ou une expression courte\nUn seul essai par question : relis-toi.",
          "Revois l'ordre des régimes :\n1. la monarchie constitutionnelle\n2. la République\n3. le Directoire\n4. le Consulat\n5. l'Empire"
        ]
      },
      "exercises": [
        {
          "id": "08f04d29-37ed-48b3-b083-1dbbb4a93446",
          "type": "question",
          "prompt": "Quel régime la Constitution de 1791 met-elle en place ?",
          "answers": [
            "monarchie constitutionnelle",
            "une monarchie constitutionnelle",
            "la monarchie constitutionnelle"
          ],
          "explanation": "Une **monarchie constitutionnelle** : le roi partage le pouvoir (monde 1)."
        },
        {
          "id": "58fbebf9-345d-45b4-ae24-95908aefaa37",
          "type": "question",
          "prompt": "Avec la Constitution de 1791, qui vote les lois ?",
          "answers": [
            "l'Assemblée",
            "Assemblée",
            "l'Assemblée législative",
            "Assemblée législative",
            "les députés"
          ],
          "explanation": "L'**Assemblée** a le pouvoir législatif (monde 1)."
        },
        {
          "id": "8bd28d40-ba1b-490f-8b18-8af73184288b",
          "type": "question",
          "prompt": "Comment appelle-t-on le droit du roi de retarder une loi, en 1791 ?",
          "answers": [
            "veto",
            "le veto",
            "veto suspensif",
            "le veto suspensif",
            "droit de veto",
            "le droit de veto"
          ],
          "explanation": "C'est le **veto suspensif** (monde 1)."
        },
        {
          "id": "366adc5d-0b81-40b1-82a0-539fcf0f60d3",
          "type": "question",
          "prompt": "Comment appelle-t-on le vote réservé aux hommes qui paient assez d'impôts ?",
          "answers": [
            "suffrage censitaire",
            "le suffrage censitaire",
            "vote censitaire",
            "le vote censitaire"
          ],
          "explanation": "Le **suffrage censitaire** (monde 1)."
        },
        {
          "id": "d15dcc82-9fb4-4884-8b54-4149ea603118",
          "type": "question",
          "prompt": "Comment appelle-t-on, en 1791, les hommes qui peuvent voter ?",
          "answers": [
            "citoyens actifs",
            "les citoyens actifs",
            "des citoyens actifs",
            "citoyen actif"
          ],
          "explanation": "Les **citoyens actifs** ; les autres sont passifs (monde 1)."
        },
        {
          "id": "6b6276a5-d738-4f0d-95db-78a0c3814e16",
          "type": "question",
          "prompt": "Dans quelle ville Louis XVI est-il arrêté pendant sa fuite, en juin 1791 ?",
          "answers": [
            "Varennes",
            "à Varennes"
          ],
          "explanation": "La **fuite à Varennes** (monde 1)."
        },
        {
          "id": "5e96f01b-8f38-43ea-bdd7-7da68b06cffb",
          "type": "question",
          "prompt": "En combien de départements la France est-elle divisée en 1790 ?",
          "answers": [
            "83",
            "quatre-vingt-trois",
            "83 départements"
          ],
          "explanation": "**83 départements** (monde 1)."
        },
        {
          "id": "bbe37c22-de5a-4bfd-a16e-641e95218637",
          "type": "question",
          "prompt": "Quelle fête célèbre l'unité de la nation le 14 juillet 1790 ?",
          "answers": [
            "fête de la Fédération",
            "la fête de la Fédération",
            "Fédération",
            "la Fédération"
          ],
          "explanation": "La **fête de la Fédération** (monde 1)."
        },
        {
          "id": "6fa975b9-e243-4a5d-b43e-f4f31e046ea9",
          "type": "question",
          "prompt": "Quel palais les sans-culottes prennent-ils le 10 août 1792 ?",
          "answers": [
            "Tuileries",
            "les Tuileries",
            "palais des Tuileries",
            "le palais des Tuileries"
          ],
          "explanation": "Le palais des **Tuileries** (monde 2)."
        },
        {
          "id": "c69da3d3-6775-4723-82e4-06fc4455299d",
          "type": "question",
          "prompt": "Comment s'appelle l'assemblée élue en 1792 au suffrage universel masculin ?",
          "answers": [
            "Convention",
            "la Convention",
            "Convention nationale",
            "la Convention nationale"
          ],
          "explanation": "La **Convention** (monde 2)."
        },
        {
          "id": "4e674162-0d59-4033-a2c3-00694db5dc04",
          "type": "question",
          "prompt": "Quelle bataille l'armée française gagne-t-elle le 20 septembre 1792 ?",
          "answers": [
            "Valmy",
            "bataille de Valmy",
            "la bataille de Valmy"
          ],
          "explanation": "La victoire de **Valmy** (monde 2)."
        },
        {
          "id": "4d1f48dd-1597-4da6-a7a6-70fced48925b",
          "type": "question",
          "prompt": "À quelle date la Convention abolit-elle la royauté ?",
          "answers": [
            "21 septembre 1792",
            "le 21 septembre 1792"
          ],
          "explanation": "Le **21 septembre 1792** (monde 2)."
        },
        {
          "id": "70414314-b3fa-403d-bf51-dda022134b6d",
          "type": "question",
          "prompt": "À quelle date Louis XVI est-il guillotiné ?",
          "answers": [
            "21 janvier 1793",
            "le 21 janvier 1793"
          ],
          "explanation": "Le **21 janvier 1793** (monde 2)."
        },
        {
          "id": "9be99e1e-d57f-428c-8256-92f2eb3cc24a",
          "type": "question",
          "prompt": "Comment appelle-t-on la politique de répression de 1793-1794 ?",
          "answers": [
            "Terreur",
            "la Terreur"
          ],
          "explanation": "La **Terreur** (monde 2)."
        },
        {
          "id": "03bbf596-c1ce-4b89-8202-b7041c21bf6c",
          "type": "question",
          "prompt": "Qui mène le Comité de salut public pendant la Terreur ?",
          "answers": [
            "Robespierre",
            "Maximilien de Robespierre",
            "Maximilien Robespierre"
          ],
          "explanation": "**Robespierre** (monde 2)."
        },
        {
          "id": "29d832fd-5290-4036-8e10-f93d067e1936",
          "type": "question",
          "prompt": "Quel régime, avec cinq directeurs, dirige la République de 1795 à 1799 ?",
          "answers": [
            "Directoire",
            "le Directoire"
          ],
          "explanation": "Le **Directoire** (monde 3)."
        },
        {
          "id": "6f7743e5-d40c-420f-9bd4-b942813f0c55",
          "type": "question",
          "prompt": "Dans quel pays Bonaparte remporte-t-il ses premières victoires célèbres, en 1796-1797 ?",
          "answers": [
            "Italie",
            "l'Italie",
            "en Italie"
          ],
          "explanation": "En **Italie** (monde 3)."
        },
        {
          "id": "f7def698-5576-43a4-8d46-147e273c5646",
          "type": "question",
          "prompt": "Comment appelle-t-on la prise du pouvoir par la force de Bonaparte, le 18 brumaire an VIII ?",
          "answers": [
            "coup d'État",
            "un coup d'État",
            "le coup d'État",
            "coup d'Etat",
            "un coup d'Etat"
          ],
          "explanation": "Un **coup d'État**, le 9 novembre 1799 (monde 3)."
        },
        {
          "id": "2313cb4e-f880-4e24-bc93-538b483429f0",
          "type": "question",
          "prompt": "Quel titre prend Bonaparte après son coup d'État de 1799 ?",
          "answers": [
            "Premier consul",
            "consul",
            "le Premier consul"
          ],
          "explanation": "**Premier consul** (monde 3)."
        },
        {
          "id": "7c81151e-390c-4021-9824-f981bfdb6efa",
          "type": "question",
          "prompt": "Comment s'appelle l'accord signé en 1801 entre Bonaparte et le pape ?",
          "answers": [
            "Concordat",
            "le Concordat"
          ],
          "explanation": "Le **Concordat** (monde 3)."
        },
        {
          "id": "56064870-58b9-43d3-aa96-fecadca897db",
          "type": "question",
          "prompt": "Qui dirige chaque département à partir de 1800 ?",
          "answers": [
            "préfet",
            "le préfet",
            "un préfet",
            "les préfets"
          ],
          "explanation": "Le **préfet** (monde 3)."
        },
        {
          "id": "d70cffe8-2e98-40cc-ac70-9bdbd8686024",
          "type": "question",
          "prompt": "Quel livre de 1804 rassemble les lois civiles des Français ?",
          "answers": [
            "Code civil",
            "le Code civil",
            "Code Napoléon",
            "le Code Napoléon"
          ],
          "explanation": "Le **Code civil** (monde 3)."
        },
        {
          "id": "5b2b99b9-cad5-45ae-a5a0-5e1c67d0268c",
          "type": "question",
          "prompt": "Quelle décoration Bonaparte crée-t-il en 1802 pour récompenser les mérites ?",
          "answers": [
            "Légion d'honneur",
            "la Légion d'honneur"
          ],
          "explanation": "La **Légion d'honneur** (monde 3)."
        },
        {
          "id": "7fb2305a-2f77-4d27-86ae-20425dd7e2ce",
          "type": "question",
          "prompt": "À quelle date Napoléon est-il sacré empereur ?",
          "answers": [
            "2 décembre 1804",
            "le 2 décembre 1804"
          ],
          "explanation": "Le **2 décembre 1804** (monde 4)."
        },
        {
          "id": "1202384a-6fe8-46d2-b4b7-19e2587cf8db",
          "type": "question",
          "prompt": "Dans quelle cathédrale Napoléon est-il sacré ?",
          "answers": [
            "Notre-Dame",
            "Notre-Dame de Paris",
            "à Notre-Dame",
            "à Notre-Dame de Paris"
          ],
          "explanation": "À **Notre-Dame de Paris** (monde 4)."
        },
        {
          "id": "87bcc8bf-a0f9-42c0-983d-50871f4f952c",
          "type": "question",
          "prompt": "Quelle grande victoire Napoléon remporte-t-il le 2 décembre 1805 ?",
          "answers": [
            "Austerlitz",
            "la bataille d'Austerlitz",
            "bataille d'Austerlitz"
          ],
          "explanation": "**Austerlitz** (monde 4)."
        },
        {
          "id": "fb225192-cc21-4a9a-9a5c-c6be3b64da1e",
          "type": "question",
          "prompt": "Où Napoléon est-il battu définitivement, le 18 juin 1815 ?",
          "answers": [
            "Waterloo",
            "à Waterloo"
          ],
          "explanation": "À **Waterloo** (monde 4)."
        },
        {
          "id": "070099ea-dc8a-4d11-9fa6-d0c5ce7171e1",
          "type": "question",
          "prompt": "Sur quelle île Napoléon meurt-il en exil, en 1821 ?",
          "answers": [
            "Sainte-Hélène",
            "à Sainte-Hélène",
            "l'île de Sainte-Hélène",
            "île de Sainte-Hélène"
          ],
          "explanation": "À **Sainte-Hélène** (monde 4)."
        },
        {
          "id": "f0be8cb2-a508-4bee-a721-87ff3127bf6b",
          "type": "question",
          "prompt": "Qui écrit en 1791 la Déclaration des droits de la femme et de la citoyenne ?",
          "answers": [
            "Olympe de Gouges"
          ],
          "explanation": "**Olympe de Gouges** (monde 5)."
        },
        {
          "id": "fb4bde16-426d-4e6d-b071-dd5e6c5cf97a",
          "type": "question",
          "prompt": "En quelle année la Convention abolit-elle l'esclavage dans les colonies ?",
          "answers": [
            "1794",
            "en 1794"
          ],
          "explanation": "Le 4 février **1794** (monde 5)."
        },
        {
          "id": "6d435b75-abb8-4822-b00e-c47178f25dfe",
          "type": "question",
          "prompt": "En quelle année Bonaparte rétablit-il l'esclavage ?",
          "answers": [
            "1802",
            "en 1802"
          ],
          "explanation": "En **1802** (monde 5)."
        },
        {
          "id": "ab93151f-a570-4f68-ac14-4188b7717bf2",
          "type": "question",
          "prompt": "Quel chant de 1792 est devenu l'hymne national ?",
          "answers": [
            "La Marseillaise",
            "Marseillaise"
          ],
          "explanation": "**La Marseillaise** (monde 5)."
        },
        {
          "id": "f33da224-523c-43bd-849e-5f76fa7136fd",
          "type": "question",
          "prompt": "Quel texte, connu à Paris début août 1792, menace la ville si la famille royale subit la moindre violence ?",
          "answers": [
            "le manifeste de Brunswick",
            "manifeste de Brunswick",
            "Brunswick"
          ],
          "explanation": "Le **manifeste de Brunswick** (monde 2)."
        },
        {
          "id": "696b4345-5723-4796-8a3c-7f9e84c8a1ef",
          "type": "question",
          "prompt": "Comment appelle-t-on le texte de loi fondamental qui fixe le régime d'un pays ?",
          "answers": [
            "une Constitution",
            "Constitution",
            "la Constitution"
          ],
          "explanation": "Une **Constitution** (monde 6)."
        },
        {
          "id": "ea5fc93b-f8cf-49a1-ba3b-45c42d549a66",
          "type": "question",
          "prompt": "Selon la Constitution de 1791, à qui appartient la souveraineté ?",
          "answers": [
            "à la Nation",
            "la Nation",
            "Nation"
          ],
          "explanation": "La souveraineté appartient à la **Nation** (monde 6)."
        },
        {
          "id": "580a5d58-3382-451d-86d9-32697f4081fb",
          "type": "question",
          "prompt": "Comment appelle-t-on le régime où le roi a tous les pouvoirs ?",
          "answers": [
            "la monarchie absolue",
            "monarchie absolue"
          ],
          "explanation": "La **monarchie absolue** (monde 6)."
        },
        {
          "id": "e63bbe48-9568-4217-b6e6-9fce6f5a6a06",
          "type": "question",
          "prompt": "Comment appelle-t-on le droit d'exercer tout le pouvoir politique ?",
          "answers": [
            "la souveraineté",
            "souveraineté"
          ],
          "explanation": "La **souveraineté** (monde 6)."
        },
        {
          "id": "fd18a413-bfdd-45d5-89b2-86be0c6b31c1",
          "type": "question",
          "prompt": "Qui écrit La Marseillaise en 1792 ?",
          "answers": [
            "Rouget de Lisle",
            "Claude Joseph Rouget de Lisle"
          ],
          "explanation": "**Rouget de Lisle** (monde 7)."
        },
        {
          "id": "657f8fcf-5453-4091-b2eb-ccd3219644c1",
          "type": "question",
          "prompt": "Dans quelle ville La Marseillaise est-elle composée ?",
          "answers": [
            "Strasbourg",
            "à Strasbourg"
          ],
          "explanation": "À **Strasbourg** (monde 7)."
        },
        {
          "id": "10b4178b-d4e3-4e7b-8aa0-da9a93fd45ea",
          "type": "question",
          "prompt": "En quelle année La Marseillaise devient-elle l'hymne national ?",
          "answers": [
            "1879",
            "en 1879"
          ],
          "explanation": "En **1879** (monde 7)."
        }
      ]
    }
  ]
});
