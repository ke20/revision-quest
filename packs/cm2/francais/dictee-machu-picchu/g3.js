/* Pack « Dictée · Machu Picchu » — français CM2, groupe 3 (path: cm2/francais/dictee-machu-picchu/g3).
   Format : voir packs/README.md (chapitre « par groupes »).
   Source : manuel de CM2, « Dictée 11 — Machu Picchu » (série 1 « Les merveilles du monde ») : mots à apprendre,
   dictées flash, dictée bilan et critères de réussite du groupe 3 ; texte « À lire » reformulé.
   Orthographe rectifiée, comme le manuel (deux-mille-sept-cents, disparait) ; la forme traditionnelle des nombres
   est aussi acceptée dans les réponses à taper.
   Altitude : la dictée dit « deux-mille-sept-cents mètres » ; les explications donnent la mesure (environ 2 430 m).
   « Un archéologue américain » : Hiram Bingham, explorateur ; le site était connu des paysans de la région.
   Les exercices « Écoute et écris » (champ listen) sont lus par la voix de l'appareil. */
window.registerPack({
  "path": "cm2/francais/dictee-machu-picchu/g3",
  "format": 1,
  "lang": "fr",
  "documents": [
    {
      "id": "a-lire",
      "title": "L'empire des Incas",
      "text": "Au **XIIe siècle**, les **Incas** ne sont qu'une petite tribu de guerriers installée à **Cuzco**, une cité au centre de l'actuel **Pérou**. Peu à peu, cette tribu bâtit le plus grand empire que l'Amérique ait connu.\n\nL'empire inca est à son âge d'or entre **1450** et **1532**. Cette année-là, les **conquistadors espagnols** arrivent : l'empire perd très vite sa puissance et disparait en moins de **40 ans**."
    }
  ],
  "worlds": [
    {
      "id": "mots",
      "title": "Les mots à apprendre",
      "subtitle": "Sens et orthographe",
      "icon": "📚",
      "color": "#7C3AED",
      "lesson": {
        "title": "Les 16 mots de la dictée",
        "points": [
          "Des **noms** :\n- roche\n- relique\n- cité\n- Pérou\n- ossement\n- archéologue\n- effondrement",
          "Des **adjectifs** et des **participes passés** :\n- nombreux\n- espagnol\n- construit (construire)\n- oublié (oublier)\nDes **verbes** :\n- découvrir\n- cesser",
          "Les pièges :\n- ce**ss**er, o**ss**ement, e**ff**ondrement\n- **cité** sans e\n- **archéologue** : ch se dit « k »"
        ],
        "examples": [
          "🧠 Un **archéologue** étudie les traces des peuples anciens :\n- des **ossements**\n- des **reliques**\n- des céramiques"
        ]
      },
      "exercises": [
        {
          "id": "8038fcc3-86d4-4875-8f07-c17b8ae8a0be",
          "type": "match",
          "prompt": "Relie chaque mot à son sens.",
          "pairs": [
            {
              "left": "environ",
              "right": "à peu près"
            },
            {
              "left": "lors de",
              "right": "au moment de"
            },
            {
              "left": "cesser",
              "right": "arrêter"
            },
            {
              "left": "en effet",
              "right": "c'est vrai, car"
            }
          ],
          "explanation": "Le sens des mots :\n- **environ** = à peu près\n- **lors de** = au moment de\n- **cesser** = arrêter\n- **en effet** annonce une explication"
        },
        {
          "id": "edba88f3-57f2-46b1-86f0-30d55c9d75fc",
          "type": "mcq",
          "prompt": "Un archéologue, c'est…",
          "options": [
            "un soldat espagnol",
            "un savant qui étudie les traces des peuples anciens",
            "un bâtisseur de temples",
            "un habitant du Pérou"
          ],
          "answer": 1,
          "explanation": "Un **archéologue** fouille le sol pour comprendre comment vivaient les peuples anciens."
        },
        {
          "id": "a970fae7-414d-4fba-8ef3-6137668fbda3",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "archéoloque",
            "archéologue",
            "arkéologue",
            "archéologe"
          ],
          "answer": 1,
          "explanation": "**archéologue** : **ch** qui se dit « k », un accent aigu, et **-logue** à la fin."
        },
        {
          "id": "ee631c9f-25ad-4537-b530-be30cf71db46",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "listen": "La cité se trouve à environ deux-mille-sept-cents mètres.",
          "sentence": "La cité se trouve à ___ deux-mille-sept-cents mètres.",
          "answers": [
            "environ"
          ],
          "hint": "À peu près.",
          "explanation": "**environ** (à peu près) : **en** puis **on**. Il ne change jamais."
        },
        {
          "id": "c3935399-3a1b-4801-9e94-739a3a1703dc",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Machu",
            "Picchu",
            "est",
            "une",
            "ancienne",
            "citée",
            "inca",
            "."
          ],
          "wrongIndex": 5,
          "correction": "cité",
          "explanation": "**cité** est un nom féminin en **-é**, sans **e** à la fin, comme **liberté**."
        },
        {
          "id": "68d8a184-ecf6-45fe-90b8-4785b1ba68f7",
          "type": "mcq",
          "prompt": "Quelle est la bonne orthographe ?",
          "options": [
            "éffondrement",
            "effondrement",
            "effondremant",
            "efondrement"
          ],
          "answer": 1,
          "explanation": "**effondrement** : deux **f**, pas d'accent sur le premier **e**, et **-ment** à la fin."
        },
        {
          "id": "ed52ddd8-a879-4031-b282-c7a739a76c76",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "La",
            "cité",
            "a",
            "sessé",
            "d'être",
            "habitée",
            "vers",
            "1570",
            "."
          ],
          "wrongIndex": 3,
          "correction": "cessé",
          "explanation": "**cesser** (arrêter) commence par un **c** et prend deux **s**."
        },
        {
          "id": "e5c2693b-b0ac-453a-99ae-7da7e6ba24b0",
          "type": "mcq",
          "prompt": "Complète : « La cité est abandonnée ___ l'effondrement de l'empire. »",
          "options": [
            "l'or de",
            "lors de",
            "lord de",
            "lor de"
          ],
          "answer": 1,
          "explanation": "**lors de** (au moment de) : **lors** finit par un **s** muet."
        },
        {
          "id": "ff52db26-698c-4e4f-9e4e-97e823479d27",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Il",
            "découvre",
            "de",
            "diverses",
            "relikes",
            "."
          ],
          "wrongIndex": 4,
          "correction": "reliques",
          "explanation": "**relique** : **qu** devant le **e**, comme dans **musique**."
        },
        {
          "id": "339f7ec3-f876-4934-beb3-d3ea8d8d4b98",
          "type": "fill",
          "prompt": "Complète avec le pays de Machu Picchu.",
          "sentence": "Machu Picchu se trouve au ___.",
          "answers": [
            "Pérou"
          ],
          "explanation": "**Pérou** : une majuscule (nom de pays), un accent aigu et **ou** à la fin.",
          "hint": "Un pays d'Amérique du Sud."
        },
        {
          "id": "74ef85bb-77c2-4f2b-8d61-76553c9fb3e9",
          "type": "mcq",
          "prompt": "Complète : « Ce trésor est ___ depuis longtemps. »",
          "options": [
            "oubliai",
            "oublié",
            "oublier",
            "oubliez"
          ],
          "answer": 1,
          "explanation": "On peut dire « est **perdu** » (et pas « est perdre ») : c'est le participe passé **oublié**, avec **é**."
        }
      ]
    },
    {
      "id": "homophones",
      "title": "Les homophones",
      "subtitle": "et/est, a/à, on/ont, ce/se, ces/ses",
      "icon": "🔀",
      "color": "#EA580C",
      "lesson": {
        "title": "Des mots qui se prononcent pareil",
        "points": [
          "Remplace pour vérifier :\n- **est** → était ; **et** → et puis\n- **a** → avait ; **à** ne se remplace pas\n- **ont** → avaient ; **on** → il",
          "**se** va devant un verbe (il **se** trouve) ; **ce** va devant un nom ou **est** (**ce** n'est que…).",
          "**ses** = les siens (ses vestiges → son vestige) ; **ces** montre (ces vestiges-là → ce vestige)."
        ],
        "examples": [
          "🧠 « Elle **a** (avait) cessé d'être habitée **à** (pas « avait ») cette époque. »"
        ]
      },
      "exercises": [
        {
          "id": "17f57c3e-23e2-42ec-aa55-8e0a11d0d252",
          "type": "mcq",
          "prompt": "« Machu Picchu ___ une ancienne cité inca. »",
          "options": [
            "et",
            "est"
          ],
          "answer": 1,
          "explanation": "On peut dire « Machu Picchu **était** » : c'est **est** (être)."
        },
        {
          "id": "b41eb7b2-cc95-4517-91ee-27c3bb93a101",
          "type": "mcq",
          "prompt": "« La cité ___ cessé d'être habitée vers 1570. »",
          "options": [
            "a",
            "à"
          ],
          "answer": 0,
          "explanation": "On peut dire « la cité **avait** cessé » : c'est **a** (avoir)."
        },
        {
          "id": "8cd7f54e-7930-4d40-bc0e-62fac4c4a946",
          "type": "mcq",
          "prompt": "« Elle se trouve ___ environ deux-mille-sept-cents mètres d'altitude. »",
          "options": [
            "a",
            "à"
          ],
          "answer": 1,
          "explanation": "On ne peut pas dire « avait environ… » : c'est **à**."
        },
        {
          "id": "cb5ef64b-3407-4068-ba9d-4be2bd1cb99c",
          "type": "mcq",
          "prompt": "« Les conquistadors n'___ jamais trouvé cette cité. »",
          "options": [
            "ont",
            "on"
          ],
          "answer": 0,
          "explanation": "On peut dire « n'**avaient** jamais trouvé » : c'est **ont** (avoir)."
        },
        {
          "id": "6649fc86-35f6-4f06-9196-9c9729d01e93",
          "type": "mcq",
          "prompt": "« ___ n'est qu'en 1911 qu'un archéologue la découvre. »",
          "options": [
            "Se",
            "Ce"
          ],
          "answer": 1,
          "explanation": "**Ce** va devant **est** : « **ce** n'est que… ». **se** va devant un verbe : il **se** trouve."
        },
        {
          "id": "fa861903-9199-4744-83fe-185a7a6716e3",
          "type": "mcq",
          "prompt": "« L'archéologue la découvre avec ___ nombreux vestiges. »",
          "options": [
            "ses",
            "ces"
          ],
          "answer": 0,
          "explanation": "Ce sont les vestiges de la cité (les siens, son vestige) : **ses**."
        },
        {
          "id": "b7eff627-df7b-471b-be0b-42eba6761876",
          "type": "sort",
          "prompt": "Range chaque phrase : et ou est ?",
          "categories": [
            {
              "id": "et",
              "label": "et (et puis)"
            },
            {
              "id": "est",
              "label": "est (était)"
            }
          ],
          "items": [
            {
              "text": "des ossements … des céramiques",
              "cat": "et"
            },
            {
              "text": "La cité … située au Pérou.",
              "cat": "est"
            },
            {
              "text": "Elle … très ancienne.",
              "cat": "est"
            },
            {
              "text": "des reliques … des vestiges",
              "cat": "et"
            }
          ],
          "explanation": "Si on peut dire « était », c'est **est**. Si on peut dire « et puis », c'est **et**."
        },
        {
          "id": "ca1d0ff3-2aa0-4f11-9290-88c82a7c5aa4",
          "type": "fill",
          "prompt": "Complète avec et ou est.",
          "sentence": "Il trouve des ossements, des céramiques ___ diverses reliques.",
          "answers": [
            "et"
          ],
          "explanation": "On peut dire « et puis diverses reliques » : c'est **et**.",
          "hint": "Essaie « était » à la place."
        },
        {
          "id": "e214458e-8ac1-4f63-9717-c9e13e2c1956",
          "type": "mcq",
          "prompt": "« Machu Picchu ___ trouve au Pérou. »",
          "options": [
            "se",
            "ce"
          ],
          "answer": 0,
          "explanation": "**se** va devant le verbe : Machu Picchu **se** trouve (il **se** trouve)."
        },
        {
          "id": "022390b6-9040-4671-ac0f-29aa1cc504c7",
          "type": "mcq",
          "prompt": "« Elle ___ ensuite été oubliée. »",
          "options": [
            "à",
            "a"
          ],
          "answer": 1,
          "explanation": "On peut dire « elle **avait** été oubliée » : **a**."
        },
        {
          "id": "4af71b8b-509d-4ac5-b982-00e31b7a149b",
          "type": "fill",
          "prompt": "Complète avec on ou ont.",
          "sentence": "___ a découvert la cité en 1911.",
          "answers": [
            "on"
          ],
          "explanation": "On peut dire « **il** a découvert » : c'est **on**.",
          "hint": "Essaie « il » à la place."
        },
        {
          "id": "9446e83c-88fe-4a8c-bddd-ab26f77cded9",
          "type": "mcq",
          "prompt": "« Regarde ___ céramiques, dans la vitrine du musée ! »",
          "options": [
            "ces",
            "ses"
          ],
          "answer": 0,
          "explanation": "On montre les céramiques (cette céramique) : **ces**."
        },
        {
          "id": "ecd0ec83-4c44-4e71-ab4d-5133d3272ee5",
          "type": "fill",
          "prompt": "Complète avec a ou à.",
          "sentence": "La cité ___ été construite vers 1450.",
          "answers": [
            "a"
          ],
          "explanation": "On peut dire « la cité **avait** été construite » : c'est **a**.",
          "hint": "Essaie « avait » à la place."
        }
      ]
    },
    {
      "id": "accords",
      "title": "Les accords",
      "subtitle": "Sujet-verbe, nom-adjectif, participe",
      "icon": "🔗",
      "color": "#16A34A",
      "lesson": {
        "title": "Accorder les mots",
        "points": [
          "Le verbe s'accorde avec son **sujet** :\n- un archéologue la **découvre**\n- les conquistadors n'**ont** jamais trouvé",
          "Passé composé : la cité **a cessé** (avoir + participe passé). Avec **être**, le participe s'accorde : elle a été **oubliée**.",
          "Le nom et l'adjectif s'accordent :\n- une **ancienne** cité\n- des roches **magmatiques**\n- les conquistadors **espagnols**"
        ],
        "examples": [
          "🧠 **nombreux** finit déjà par x : de **nombreux** vestiges, sans rien ajouter."
        ]
      },
      "exercises": [
        {
          "id": "6f8a6f42-9f8a-4fd3-8486-1793bfffef62",
          "type": "mcq",
          "prompt": "« Les conquistadors espagnols n'___ jamais trouvé cette cité. »",
          "options": [
            "as",
            "avez",
            "ont",
            "a"
          ],
          "answer": 2,
          "explanation": "Le sujet « les conquistadors » est au pluriel : **ont**."
        },
        {
          "id": "130f21ad-5498-4a34-a103-b1af3782ae93",
          "type": "fill",
          "prompt": "Complète avec le verbe découvrir au présent.",
          "sentence": "En 1911, un archéologue américain la ___.",
          "answers": [
            "découvre"
          ],
          "explanation": "Le sujet « un archéologue » est au singulier : **découvre**."
        },
        {
          "id": "a7e1ad7e-658f-434b-9e76-5357d6485960",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "La",
            "cité",
            "ont",
            "cessé",
            "d'être",
            "habitée",
            "vers",
            "1570",
            "."
          ],
          "wrongIndex": 2,
          "correction": "a",
          "explanation": "Le sujet « la cité » est au singulier : la cité **a** cessé."
        },
        {
          "id": "115218aa-e6cf-4c5f-8ea4-7bcb171c970d",
          "type": "mcq",
          "prompt": "« une ___ cité inca »",
          "options": [
            "ancienne",
            "anciennes",
            "ancien",
            "anciens"
          ],
          "answer": 0,
          "explanation": "Cité est féminin singulier : **ancienne**."
        },
        {
          "id": "938c4462-764d-433d-9f36-7cd65cd83e9d",
          "type": "mcq",
          "prompt": "« des roches ___ »",
          "options": [
            "magmatique",
            "magmatiquent",
            "magmatiqes",
            "magmatiques"
          ],
          "answer": 3,
          "explanation": "Roches est au pluriel : **magmatiques**, avec un **s** (jamais **-ent**, réservé aux verbes)."
        },
        {
          "id": "47045c54-2d35-41f2-a040-27f4cfa08e27",
          "type": "fill",
          "prompt": "Accorde l'adjectif nombreux.",
          "sentence": "Il la découvre avec ses ___ vestiges.",
          "answers": [
            "nombreux"
          ],
          "explanation": "**nombreux** finit déjà par **x** : au masculin pluriel, il ne change pas."
        },
        {
          "id": "575470c9-8ef4-458f-aa9e-def7487fe04f",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "Construit",
            "sur",
            "des",
            "roches",
            ",",
            "la",
            "cité",
            "a",
            "cessé",
            "d'être",
            "habitée",
            "."
          ],
          "wrongIndex": 0,
          "correction": "Construite",
          "explanation": "**Construite** parle de la cité (féminin) : il faut un **e**."
        },
        {
          "id": "8475d75a-c34f-4127-9ea9-c9b7e70ba9c0",
          "type": "mcq",
          "prompt": "« Elle a ensuite été ___ pendant plus de quatre siècles. »",
          "options": [
            "oubliées",
            "oublié",
            "oubliée",
            "oubliés"
          ],
          "answer": 2,
          "explanation": "Avec **être**, le participe s'accorde : elle → **oubliée**."
        },
        {
          "id": "41abd4f8-b1df-4e79-9d87-07fd10095b8e",
          "type": "fill",
          "prompt": "Accorde l'adjectif espagnol.",
          "sentence": "Les conquistadors ___ n'ont jamais trouvé cette cité.",
          "answers": [
            "espagnols"
          ],
          "explanation": "Conquistadors est masculin pluriel : **espagnols**."
        },
        {
          "id": "eaf69564-2c4a-42ed-8f1d-8edceb09d68d",
          "type": "spot",
          "prompt": "Touche le mot mal accordé.",
          "tokens": [
            "Une",
            "cité",
            "inca",
            "situé",
            "au",
            "Pérou",
            "."
          ],
          "wrongIndex": 3,
          "correction": "située",
          "explanation": "La cité est féminin : **située**."
        },
        {
          "id": "6a225187-a660-4add-8fe4-b583e392709c",
          "type": "mcq",
          "prompt": "« des ___ reliques »",
          "options": [
            "diverse",
            "diversent",
            "divers",
            "diverses"
          ],
          "answer": 3,
          "explanation": "Reliques est féminin pluriel : **diverses**."
        },
        {
          "id": "418b7a2a-ce49-44ec-b013-3d5248d4ab14",
          "type": "fill",
          "prompt": "Accorde le mot habité.",
          "sentence": "La cité a cessé d'être ___ vers 1570.",
          "answers": [
            "habitée"
          ],
          "explanation": "Le mot parle de la cité (féminin) : **habitée**."
        },
        {
          "id": "b4c9645e-984a-4009-ac12-0e24a7b09029",
          "type": "fill",
          "prompt": "Complète avec le verbe cesser au passé composé.",
          "sentence": "La cité ___ d'être habitée vers 1570.",
          "answers": [
            "a cessé"
          ],
          "explanation": "Passé composé : **a** (avoir) + **cessé** (participe en **é**)."
        },
        {
          "id": "3f6da424-17d0-40d0-98a0-e5079e62b9a6",
          "type": "mcq",
          "prompt": "« Au XIIe siècle, les Incas ___ une petite tribu. »",
          "options": [
            "sont",
            "sommes",
            "son",
            "est"
          ],
          "answer": 0,
          "explanation": "Le sujet « les Incas » est au pluriel : **sont** (être)."
        }
      ]
    },
    {
      "id": "nombres",
      "title": "Les nombres",
      "subtitle": "En lettres et en chiffres romains",
      "icon": "🔢",
      "color": "#2563EB",
      "lesson": {
        "title": "Les nombres de la dictée",
        "points": [
          "En lettres :\n- **deux-mille-sept-cents** (2 700)\n- **quatre** siècles",
          "**cent** prend un **s** s'il est multiplié et que rien ne le suit : sept-cent**s**, mais sept-cent-vingt. **mille** et **quatre** ne prennent jamais de s.",
          "En chiffres romains :\n- X = 10, V = 5, I = 1\n- **XV**e siècle = quinzième siècle\n- **XII**e siècle = douzième siècle"
        ],
        "examples": [
          "🧠 Orthographe d'aujourd'hui : des traits d'union partout (deux-mille-sept-cents). On peut aussi écrire deux mille sept cents."
        ]
      },
      "exercises": [
        {
          "id": "96a6632e-0663-44ec-b564-a1aaa5ee0650",
          "type": "fill",
          "prompt": "Écris 2 700 en lettres.",
          "sentence": "Machu Picchu se trouve à environ ___ mètres d'altitude.",
          "answers": [
            "deux-mille-sept-cents",
            "deux mille sept cents"
          ],
          "explanation": "**cents** prend un **s** (sept × cent, rien après) ; **mille** jamais. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        },
        {
          "id": "f52056f0-04ee-447c-bc8c-c6234891bd23",
          "type": "mcq",
          "prompt": "Comment écrit-on 700 ?",
          "options": [
            "sept-cent",
            "sept-cens",
            "cept-cents",
            "sept-cents"
          ],
          "answer": 3,
          "explanation": "**sept-cents** : cent est multiplié par sept et rien ne le suit, donc un **s**."
        },
        {
          "id": "f41cde2f-09d6-41f8-8727-83425ca00d1c",
          "type": "mcq",
          "prompt": "Comment écrit-on 2 720 ?",
          "options": [
            "deux-mille-sept-cents-vingt",
            "deux-mille-sept-cent-vingts",
            "deux-milles-sept-cent-vingt",
            "deux-mille-sept-cent-vingt"
          ],
          "answer": 3,
          "explanation": "**cent** ne prend pas de s quand un autre nombre le suit (vingt). **mille** jamais."
        },
        {
          "id": "db4d5644-1fdd-4301-b4f8-0fdab5bf9605",
          "type": "mcq",
          "prompt": "Que veut dire « XVe siècle » ?",
          "options": [
            "le onzième siècle",
            "le cinquième siècle",
            "le douzième siècle",
            "le quinzième siècle"
          ],
          "answer": 3,
          "explanation": "XV = 10 + 5 = **15** : le quinzième."
        },
        {
          "id": "9f402fdd-fced-4275-95e1-d5d376a325ae",
          "type": "match",
          "prompt": "Relie chaque nombre romain à sa valeur.",
          "pairs": [
            {
              "left": "XV",
              "right": "15"
            },
            {
              "left": "XII",
              "right": "12"
            },
            {
              "left": "XX",
              "right": "20"
            },
            {
              "left": "XXI",
              "right": "21"
            }
          ],
          "explanation": "X = 10, V = 5, I = 1 : on additionne. **XV** = 15, **XII** = 12."
        },
        {
          "id": "6b129ee2-2d22-434c-8ef5-6442397171aa",
          "type": "fill",
          "prompt": "Écris 4 en lettres.",
          "sentence": "Elle a été oubliée pendant plus de ___ siècles.",
          "answers": [
            "quatre"
          ],
          "explanation": "**quatre** ne prend jamais de s, même au pluriel."
        },
        {
          "id": "95f6ab92-2aeb-4973-a616-d767587e5e30",
          "type": "spot",
          "prompt": "Touche le mot mal écrit.",
          "tokens": [
            "Elle",
            "a",
            "été",
            "oubliée",
            "pendant",
            "quatres",
            "siècles",
            "."
          ],
          "wrongIndex": 5,
          "correction": "quatre",
          "explanation": "**quatre** ne prend jamais de s."
        },
        {
          "id": "2396bbcf-a3be-4826-8036-a3eb8ee7a818",
          "type": "fill",
          "prompt": "Écris 15 en chiffres romains.",
          "sentence": "Machu Picchu est une cité du ___e siècle.",
          "answers": [
            "XV"
          ],
          "explanation": "15 = 10 + 5 = **XV** : le XVe siècle (de 1401 à 1500)."
        }
      ]
    },
    {
      "id": "a-lire",
      "title": "À lire : les Incas",
      "subtitle": "Un empire dans les Andes",
      "icon": "📖",
      "color": "#0891B2",
      "lesson": {
        "title": "Ce qu'il faut savoir",
        "points": [
          "Au **XIIe siècle**, les **Incas** sont une petite tribu de guerriers de **Cuzco**, au Pérou. Ils bâtissent ensuite le plus grand empire d'Amérique.",
          "L'âge d'or de l'empire : de **1450** à **1532**. En 1532, les **conquistadors espagnols** arrivent : l'empire disparait en moins de **40 ans**.",
          "**Machu Picchu** est construite vers **1450** dans la cordillère des **Andes**. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        ],
        "examples": [
          "🔎 En 1911, l'Américain **Hiram Bingham**, un explorateur, fait connaitre la cité au monde. Des paysans de la région la connaissaient déjà."
        ]
      },
      "exercises": [
        {
          "id": "6678be2d-3195-416a-b1c8-8dec38fc288e",
          "type": "mcq",
          "prompt": "Au XIIe siècle, les Incas sont…",
          "options": [
            "des conquistadors",
            "des marins venus d'Europe",
            "une petite tribu de guerriers",
            "un immense empire"
          ],
          "answer": 2,
          "explanation": "Au XIIe siècle, les Incas ne sont qu'une **petite tribu** de guerriers, à Cuzco."
        },
        {
          "id": "9459f110-e7f9-453f-bc25-1914e6b18299",
          "type": "mcq",
          "prompt": "Dans quelle cité vivait cette tribu ?",
          "options": [
            "Madrid",
            "Cuzco",
            "Mexico",
            "Lima"
          ],
          "answer": 1,
          "explanation": "La tribu vivait à **Cuzco**, au centre du Pérou actuel."
        },
        {
          "id": "0965ad31-17b1-4284-b9cc-eb953018ebfb",
          "type": "mcq",
          "prompt": "Dans quelle chaîne de montagnes se trouve Machu Picchu ?",
          "options": [
            "les Pyrénées",
            "la cordillère des Andes",
            "l'Himalaya",
            "les Alpes"
          ],
          "answer": 1,
          "explanation": "Machu Picchu est dans la **cordillère des Andes**, en Amérique du Sud. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        },
        {
          "id": "add91d80-4694-406c-b336-a805e67efe5f",
          "type": "mcq",
          "prompt": "Qui arrive au Pérou en 1532 ?",
          "options": [
            "les conquistadors espagnols",
            "des archéologues américains",
            "les Romains",
            "les Vikings"
          ],
          "answer": 0,
          "explanation": "En **1532**, les **conquistadors espagnols** arrivent et l'empire perd sa puissance."
        },
        {
          "id": "ae3e409b-7597-40be-bd02-b136d9d852da",
          "type": "match",
          "prompt": "Relie chaque date à ce qui se passe.",
          "pairs": [
            {
              "left": "vers 1450",
              "right": "construction de Machu Picchu"
            },
            {
              "left": "1532",
              "right": "arrivée des conquistadors"
            },
            {
              "left": "vers 1570",
              "right": "plus personne n'habite la cité"
            },
            {
              "left": "1911",
              "right": "la cité est connue du monde entier"
            }
          ],
          "explanation": "Les dates :\n- vers **1450** : construction\n- **1532** : les conquistadors\n- vers **1570** : la cité est abandonnée\n- **1911** : découverte par un Américain"
        },
        {
          "id": "a3a8ab1a-27af-4b0e-aa68-49df5924edd3",
          "type": "mcq",
          "prompt": "Qui fait connaitre Machu Picchu au monde en 1911 ?",
          "options": [
            "un conquistador espagnol",
            "un Américain, Hiram Bingham",
            "un empereur inca",
            "un roi de France"
          ],
          "answer": 1,
          "explanation": "La dictée dit « un archéologue américain » : **Hiram Bingham** était surtout un explorateur. Des paysans de la région connaissaient déjà la cité."
        },
        {
          "id": "5fc87c6e-12c1-402d-95d9-f7b2fd2c5bb2",
          "type": "fill",
          "prompt": "Lis le texte, puis complète la phrase.",
          "sentence": "L'empire disparait en moins de ___ ans.",
          "answers": [
            "40",
            "quarante"
          ],
          "explanation": "Après l'arrivée des conquistadors en 1532, l'empire disparait en moins de **40 ans**.",
          "docId": "a-lire"
        },
        {
          "id": "d1c6c23c-26cc-4419-a005-fac3fe978aa2",
          "type": "fill",
          "prompt": "Lis le texte, puis complète la phrase.",
          "sentence": "L'empire inca est à son âge d'or entre 1450 et ___.",
          "answers": [
            "1532"
          ],
          "explanation": "L'âge d'or va de **1450** à **1532**, l'année où arrivent les conquistadors.",
          "docId": "a-lire"
        }
      ]
    },
    {
      "id": "dictee",
      "title": "Dictée bilan",
      "subtitle": "Le texte de la dictée (83 mots)",
      "icon": "🏔️",
      "color": "#059669",
      "lesson": {
        "title": "Le texte de la dictée",
        "points": [
          "Machu Picchu **est** une **ancienne** **cité** inca du XVe siècle, **située** au Pérou, dans la cordillère des Andes, **à** environ **deux-mille-sept-cents** mètres d'altitude.",
          "**Construite** sur des roches **magmatiques** vers 1450, la cité **a cessé** d'être **habitée** vers 1570, lors de l'effondrement de l'empire inca. Elle **a** ensuite été **oubliée** pendant plus de **quatre** siècles.",
          "En effet, les conquistadors **espagnols** n'**ont** jamais trouvé cette cité. **Ce** n'**est** qu'en 1911 qu'un archéologue américain la **découvre**, avec **ses** **nombreux** vestiges : ossements, céramiques **et** **diverses** reliques."
        ]
      },
      "exercises": [
        {
          "id": "db173688-0d15-494c-811b-d3eb598d5ce7",
          "type": "fill",
          "prompt": "Complète avec a ou à.",
          "sentence": "La cité ___ cessé d'être habitée vers 1570.",
          "answers": [
            "a"
          ],
          "explanation": "On peut dire « la cité avait cessé » : **a**, sans accent."
        },
        {
          "id": "1e617f30-5ddb-4aff-b4f0-52d7112d7b15",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Les",
            "conquistadors",
            "espagnol",
            "n'ont",
            "jamais",
            "trouvé",
            "cette",
            "cité",
            "."
          ],
          "wrongIndex": 2,
          "correction": "espagnols",
          "explanation": "Les conquistadors : masculin pluriel, donc **espagnols**."
        },
        {
          "id": "6b42f6a3-a71d-4174-8fdd-cd750d8ae928",
          "type": "fill",
          "prompt": "Complète avec on ou ont.",
          "sentence": "Les conquistadors n'___ jamais trouvé cette cité.",
          "answers": [
            "ont"
          ],
          "explanation": "On peut dire « n'avaient jamais trouvé » : **ont**."
        },
        {
          "id": "f1c45e6f-33c5-476f-b531-98838a2f235d",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Elle",
            "se",
            "trouve",
            "a",
            "environ",
            "deux-mille-sept-cents",
            "mètres",
            "d'altitude",
            "."
          ],
          "wrongIndex": 3,
          "correction": "à",
          "explanation": "On ne peut pas dire « avait environ » : **à**."
        },
        {
          "id": "5584d674-f4ea-4cf2-acc8-5104b99ab600",
          "type": "mcq",
          "prompt": "Choisis les bons mots : « La cité a ensuite été ___ pendant plus de ___ siècles. »",
          "options": [
            "oubliée / quatres",
            "oubliée / quatre",
            "oublié / quatres",
            "oublier / quatre"
          ],
          "answer": 1,
          "explanation": "Dans cette phrase :\n- elle → **oubliée**\n- **quatre** ne prend jamais de s"
        },
        {
          "id": "96dfad52-ff34-4a68-b80d-9d82dac3391c",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Ce",
            "n'est",
            "qu'en",
            "1911",
            "qu'un",
            "archéologue",
            "américain",
            "la",
            "découvre",
            "."
          ],
          "translation": "Ce n'est qu'en 1911 qu'un archéologue américain la découvre.",
          "explanation": "**Ce** va devant **est**. Un archéologue la **découvre** : le sujet est au singulier."
        },
        {
          "id": "a30defc9-5f6a-4567-8132-6d234a0e94cc",
          "type": "fill",
          "prompt": "Écris le nombre en lettres.",
          "sentence": "Elle se trouve à environ ___ mètres d'altitude (2 700).",
          "answers": [
            "deux-mille-sept-cents",
            "deux mille sept cents"
          ],
          "explanation": "**cents** prend un s, **mille** jamais. Le manuel donne environ 2 700 m ; les mesures donnent plutôt **2 430 m** pour la cité. On garde 2 700 pour la dictée."
        },
        {
          "id": "4bab68b4-415c-43a8-a928-4b9ceef173ba",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Il",
            "la",
            "découvre",
            "avec",
            "ces",
            "nombreux",
            "vestiges",
            "."
          ],
          "wrongIndex": 4,
          "correction": "ses",
          "explanation": "Ce sont les vestiges de la cité (son vestige) : **ses**."
        },
        {
          "id": "6646e19e-e843-45a5-86b6-f96ea4ba7bc9",
          "type": "fill",
          "prompt": "Accorde le mot construit.",
          "sentence": "___ sur des roches magmatiques vers 1450, la cité a cessé d'être habitée.",
          "answers": [
            "Construite"
          ],
          "explanation": "Il parle de la cité (féminin) : **Construite**."
        },
        {
          "id": "27fd7f53-9416-49c1-bdb7-24c33c15923f",
          "type": "mcq",
          "prompt": "Choisis les bons mots : « des ossements, des céramiques ___ ___ reliques »",
          "options": [
            "est / diverses",
            "et / divers",
            "est / divers",
            "et / diverses"
          ],
          "answer": 3,
          "explanation": "Dans cette phrase :\n- **et** (et puis)\n- reliques, féminin pluriel → **diverses**"
        }
      ]
    },
    {
      "id": "bonus",
      "title": "⭐ Le grand test",
      "subtitle": "Toute la dictée du groupe 3",
      "icon": "🏆",
      "color": "#B45309",
      "lesson": {
        "title": "Le grand test",
        "points": [
          "Avec ce que tu as appris, réponds correctement aux questions ci-dessous.",
          "Pour chaque mot, demande-toi :\n- est-ce un homophone ? remplace pour vérifier\n- avec quoi s'accorde-t-il ?\n- est-ce un mot à apprendre ?"
        ]
      },
      "exercises": [
        {
          "id": "466c781d-7842-4008-830f-fdd0e825afc9",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « anviron deux-mille mètres ». Écris-le correctement.",
          "answers": [
            "environ"
          ],
          "explanation": "**environ** : **en** puis **on** (mots à apprendre)."
        },
        {
          "id": "4f6c8154-7344-43bf-83ed-59c2c183d234",
          "type": "question",
          "prompt": "Ces mots sont mal écrits : « lor de l'effondrement ». Écris-les correctement.",
          "answers": [
            "lors de"
          ],
          "explanation": "**lors de** : un **s** muet à **lors** (mots à apprendre)."
        },
        {
          "id": "8cc6f1e2-2089-452d-babf-783decb73f82",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « diverses relikes ». Écris-le correctement.",
          "answers": [
            "reliques"
          ],
          "explanation": "**relique** : **qu** devant le e (mots à apprendre)."
        },
        {
          "id": "0e6fd167-2365-4e24-bd74-5948842ee615",
          "type": "question",
          "prompt": "Dans quel pays se trouve Machu Picchu ?",
          "answers": [
            "Pérou",
            "le Pérou",
            "au Pérou"
          ],
          "explanation": "Le **Pérou** : majuscule, accent aigu et **ou** à la fin (mots à apprendre)."
        },
        {
          "id": "9cffe6ad-cd8c-4eba-a9b6-5ef334283ade",
          "type": "question",
          "prompt": "Complète : « Ce trésor est ___ depuis longtemps. » (le verbe oublier)",
          "answers": [
            "oublié"
          ],
          "explanation": "On peut dire « est perdu » : participe passé **oublié**, avec **é** (mots à apprendre)."
        },
        {
          "id": "103ee446-aa40-491e-85fe-e02396b8cc15",
          "type": "question",
          "prompt": "Ce mot est mal écrit : « l'éffondrement de l'empire ». Écris-le correctement.",
          "answers": [
            "effondrement"
          ],
          "explanation": "**effondrement** : deux **f**, pas d'accent (mots à apprendre)."
        },
        {
          "id": "ed585c11-898f-4728-87e9-810f44966121",
          "type": "question",
          "prompt": "Complète avec et ou est : « Machu Picchu ___ une ancienne cité inca. »",
          "answers": [
            "est"
          ],
          "explanation": "On peut dire « était » : **est** (homophones)."
        },
        {
          "id": "d171365e-26e5-4770-abbf-acb6f2e7a460",
          "type": "question",
          "prompt": "Complète avec a ou à : « La cité ___ cessé d'être habitée. »",
          "answers": [
            "a"
          ],
          "explanation": "On peut dire « avait cessé » : **a** (homophones)."
        },
        {
          "id": "7cab8f85-51f0-4ea7-b79a-47aff55cfd01",
          "type": "question",
          "prompt": "Complète avec a ou à : « Elle se trouve ___ environ deux-mille-sept-cents mètres. »",
          "answers": [
            "à"
          ],
          "explanation": "On ne peut pas dire « avait environ » : **à** (homophones)."
        },
        {
          "id": "b3bf9d48-08c1-4706-baa9-df0249081c57",
          "type": "question",
          "prompt": "Complète avec on ou ont : « Les conquistadors n'___ jamais trouvé cette cité. »",
          "answers": [
            "ont"
          ],
          "explanation": "On peut dire « n'avaient jamais » : **ont** (homophones)."
        },
        {
          "id": "6762450d-c51d-4625-a075-9ce3050f4a09",
          "type": "question",
          "prompt": "Complète avec ce ou se : « ___ n'est qu'en 1911 qu'un archéologue la découvre. »",
          "answers": [
            "ce"
          ],
          "explanation": "**ce** devant **est** (homophones)."
        },
        {
          "id": "12533229-3c60-4c1a-b39e-7a43da6affc9",
          "type": "question",
          "prompt": "Complète avec ces ou ses : « Il la découvre avec ___ nombreux vestiges. »",
          "answers": [
            "ses"
          ],
          "explanation": "Les vestiges de la cité (son vestige) : **ses** (homophones)."
        },
        {
          "id": "1715506c-f13e-4c2e-b684-3bf12a6abb9f",
          "type": "question",
          "prompt": "Complète avec a ou à : « Elle ___ ensuite été oubliée. »",
          "answers": [
            "a"
          ],
          "explanation": "On peut dire « avait été » : **a** (homophones)."
        },
        {
          "id": "e56529f4-af90-4673-9a73-0114836e7eb6",
          "type": "question",
          "prompt": "Complète avec on ou ont : « ___ a découvert la cité en 1911. »",
          "answers": [
            "on"
          ],
          "explanation": "On peut dire « il a découvert » : **on** (homophones)."
        },
        {
          "id": "d843ec02-9b60-4615-8055-3e166a98f969",
          "type": "question",
          "prompt": "Complète avec ces ou ses : « Regarde ___ céramiques, dans la vitrine du musée ! »",
          "answers": [
            "ces"
          ],
          "explanation": "On montre : cette céramique → **ces** (homophones)."
        },
        {
          "id": "bf8a8896-01bb-4e85-b579-829f31a952b0",
          "type": "question",
          "prompt": "Complète avec a ou à : « La cité ___ été construite vers 1450. »",
          "answers": [
            "a"
          ],
          "explanation": "On peut dire « avait été » : **a** (homophones)."
        },
        {
          "id": "7ce544e1-f727-41c7-8b29-638ea17af2b2",
          "type": "question",
          "prompt": "Accorde l'adjectif ancien : « une ___ cité inca »",
          "answers": [
            "ancienne"
          ],
          "explanation": "Cité est féminin : **ancienne** (accords)."
        },
        {
          "id": "5db0976f-7302-4e98-b3bc-928cab8a0444",
          "type": "question",
          "prompt": "Accorde le mot situé : « une cité ___ au Pérou »",
          "answers": [
            "située"
          ],
          "explanation": "Cité est féminin : **située** (accords)."
        },
        {
          "id": "faeccaf7-2a6f-43f0-8aee-6579f6d17f99",
          "type": "question",
          "prompt": "Conjugue découvrir au présent : « En 1911, un archéologue la ___. »",
          "answers": [
            "découvre"
          ],
          "explanation": "Sujet au singulier : **découvre** (accords)."
        },
        {
          "id": "6e157b8b-aade-4f3e-acef-e85be22ea4a2",
          "type": "question",
          "prompt": "Accorde le mot construit : « ___ sur des roches, la cité a cessé d'être habitée. »",
          "answers": [
            "construite"
          ],
          "explanation": "Il parle de la cité : **construite** (accords)."
        },
        {
          "id": "71fc2b09-b6fc-425b-a9f9-373a6cfcbdcc",
          "type": "question",
          "prompt": "Accorde le mot oublié : « Elle a ensuite été ___ pendant quatre siècles. »",
          "answers": [
            "oubliée"
          ],
          "explanation": "Avec être, accord avec elle : **oubliée** (accords)."
        },
        {
          "id": "b3e4977d-ebd0-425d-be7f-0919841e3292",
          "type": "question",
          "prompt": "Complète avec avoir au présent : « Les conquistadors n'___ jamais trouvé cette cité. »",
          "answers": [
            "ont"
          ],
          "explanation": "Sujet pluriel : **ont** (accords)."
        },
        {
          "id": "b49dfc37-0324-488d-a0a9-f7b4cbc3d771",
          "type": "question",
          "prompt": "Accorde l'adjectif divers : « ___ reliques »",
          "answers": [
            "diverses"
          ],
          "explanation": "Féminin pluriel : **diverses** (accords)."
        },
        {
          "id": "718efa36-52c6-4188-9922-b7087442f311",
          "type": "question",
          "prompt": "Accorde le mot habité : « La cité a cessé d'être ___. »",
          "answers": [
            "habitée"
          ],
          "explanation": "Il parle de la cité : **habitée** (accords)."
        },
        {
          "id": "efe6be9d-b109-46a4-a9d3-88b8e5b6fa0f",
          "type": "question",
          "prompt": "Conjugue cesser au passé composé : « La cité ___ d'être habitée vers 1570. »",
          "answers": [
            "a cessé"
          ],
          "explanation": "**a** + **cessé** (accords)."
        },
        {
          "id": "80a0d6f8-87b1-4953-8abe-7f7b4343ee08",
          "type": "question",
          "prompt": "Complète avec être au présent : « Au XIIe siècle, les Incas ___ une petite tribu. »",
          "answers": [
            "sont"
          ],
          "explanation": "Sujet pluriel : **sont** (accords)."
        },
        {
          "id": "5684ab06-27e4-4ad9-a915-d966b1676229",
          "type": "question",
          "prompt": "Écris 2 700 en lettres.",
          "answers": [
            "deux-mille-sept-cents",
            "deux mille sept cents"
          ],
          "explanation": "**cents** avec un s, **mille** sans s (nombres)."
        },
        {
          "id": "f26a483f-c195-40a1-b2da-812a8fb86fd2",
          "type": "question",
          "prompt": "Écris 15 en chiffres romains.",
          "answers": [
            "XV"
          ],
          "explanation": "10 + 5 = **XV** (nombres)."
        },
        {
          "id": "e6a35f9e-4c3d-4d53-9b5b-d05eff20f58e",
          "type": "question",
          "prompt": "Écris 12 en chiffres romains.",
          "answers": [
            "XII"
          ],
          "explanation": "10 + 1 + 1 = **XII** (nombres)."
        },
        {
          "id": "19965164-76f7-4a44-880d-9157b2e788f9",
          "type": "question",
          "prompt": "Écris en lettres le siècle de Machu Picchu : le XVe siècle, c'est le … siècle.",
          "answers": [
            "quinzième",
            "le quinzième"
          ],
          "explanation": "XV = 15 : le **quinzième** siècle (nombres)."
        },
        {
          "id": "dfbd75b9-9ae6-430c-b6c8-0d92f56f5047",
          "type": "question",
          "prompt": "Écris 2 720 en lettres.",
          "answers": [
            "deux-mille-sept-cent-vingt",
            "deux mille sept cent vingt"
          ],
          "explanation": "**cent** sans s, car **vingt** le suit (nombres)."
        }
      ],
      "draw": 12
    }
  ]
});
