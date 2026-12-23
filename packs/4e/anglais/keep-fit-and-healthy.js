/* Pack « Keep fit and healthy » — anglais 4e (path: 4e/anglais/keep-fit-and-healthy). Format : voir packs/README.md
   Source: worksheets « crossword puzzle on Sports », « How healthy are you? », « Which food am I? », food groups and
   food idioms, « The couch potato » (advice: should, had better, If I were him) and « Help them get fit » (4e).
   Sentences reworded. Syntax in texts: **bold** and [[word|traduction]]. */
window.registerPack({
  "path": "4e/anglais/keep-fit-and-healthy",
  "format": 1,
  "lang": "en",
  "meta": {
    "title": "Keep fit and healthy",
    "description": "Le sport et la nourriture : les mots, les groupes d'aliments, les questions d'un quiz santé, des conseils (should, had better, If I were him) et des expressions.",
    "icon": "🏃",
    "color": "#EC4899"
  },
  "worlds": [
    {
      "id": 1,
      "title": "Sports",
      "subtitle": "Words to talk about sport",
      "subtitleFr": "Les mots du sport",
      "icon": "🏅",
      "color": "#FF5C8A",
      "lesson": {
        "title": "[[Sports words|Les mots du sport]]",
        "points": [
          "Des sports :\n- [[tennis|le tennis]]\n- [[basketball|le basket]]\n- [[volleyball|le volley]]\n- [[rugby|le rugby]]\n- [[golf|le golf]]\n- [[badminton|le badminton]]",
          "Les lieux et les objets :\n- [[a tennis court|un court de tennis]]\n- [[a team|une équipe]]\n- [[a coach|un entraîneur]]\n- [[a racket|une raquette]]\n- [[a shuttlecock|un volant]]\n- [[a medal|une médaille]]",
          "Les verbes :\n- [[train|s'entraîner]]\n- [[win → won|gagner → a gagné]]\n- [[score a goal → scored|marquer un but → a marqué]]\n- [[break a record → broke|battre un record → a battu]]",
          "Celui qui gagne, celui qui perd :\n- [[a winner|un gagnant]]\n- [[a loser|un perdant]]"
        ],
        "examples": [
          "[[You play tennis on a **tennis court**.|On joue au tennis sur un court de tennis.]]",
          "[[She **won** a silver **medal** at the Olympic Games.|Elle a gagné une médaille d'argent aux Jeux olympiques.]]",
          "[[He **broke** his own record.|Il a battu son propre record.]]"
        ]
      },
      "exercises": [
        {
          "id": "d7e3f51f-b342-43a4-a5db-1277a9a4bd2e",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "a tennis court",
              "right": "un court de tennis"
            },
            {
              "left": "a team",
              "right": "une équipe"
            },
            {
              "left": "a racket",
              "right": "une raquette"
            },
            {
              "left": "a shuttlecock",
              "right": "un volant"
            },
            {
              "left": "a medal",
              "right": "une médaille"
            },
            {
              "left": "a coach",
              "right": "un entraîneur"
            }
          ],
          "explanation": "✅ Le sport :\n- **a court** = un court (tennis, basket)\n- **a team** = une équipe\n- **a racket** = une raquette\n- **a shuttlecock** = un volant (badminton)\n- **a medal** = une médaille\n- **a coach** = un entraîneur"
        },
        {
          "id": "e0ec9ff4-fd3b-4e01-987d-b25c4d65825a",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "You play tennis on a tennis ___.",
          "answers": [
            "court"
          ],
          "explanation": "✅ un court de tennis = **a tennis court** (pas *field*, qui est un terrain en herbe). [[You play tennis on a tennis court.|On joue au tennis sur un court de tennis.]]",
          "hint": "Un mot de 5 lettres, le même qu'en français."
        },
        {
          "id": "686f4074-9999-44fb-9bc4-c17cce56e41a",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "You need two ___ to play a basketball match.",
          "answers": [
            "teams"
          ],
          "explanation": "✅ une équipe = **a team** ; deux équipes = **two teams**. [[You need two teams to play a basketball match.|Il faut deux équipes pour jouer un match de basket.]]",
          "hint": "une équipe = a team, ici au pluriel."
        },
        {
          "id": "fa0b5f62-f71e-4afc-ad81-fb5f8a0da72a",
          "type": "mcq",
          "prompt": "Pour quel sport faut-il **a racket** et **a shuttlecock** ?",
          "options": [
            "volleyball",
            "golf",
            "tennis",
            "badminton"
          ],
          "answer": 3,
          "explanation": "✅ [[a racket and a shuttlecock|une raquette et un volant]] : c'est le **badminton**. Au tennis, on joue avec une balle."
        },
        {
          "id": "eac3c744-3f33-4a5a-aee8-c661caffc41c",
          "type": "mcq",
          "prompt": "Le film *Invictus* (2009) raconte la Coupe du monde 1995 en Afrique du Sud. De quel sport ?",
          "options": [
            "football",
            "golf",
            "basketball",
            "rugby"
          ],
          "answer": 3,
          "explanation": "✅ *Invictus* raconte la victoire de l'Afrique du Sud à la Coupe du monde de **rugby** 1995."
        },
        {
          "id": "57b83346-0c7b-4856-856a-2590fa7ecc7c",
          "type": "mcq",
          "prompt": "Un Américain parle de la Coupe du monde 2010 en Afrique du Sud. Comment dit-il « le football » ?",
          "options": [
            "track and field",
            "soccer",
            "rugby",
            "football"
          ],
          "answer": 1,
          "explanation": "✅ Aux États-Unis, le football = **soccer**. Pour un Américain, **football** = le football américain, celui du Super Bowl."
        },
        {
          "id": "85ee9f33-9ca9-4589-81de-7e27634b51d1",
          "type": "fill",
          "prompt": "Complète : Tiger Woods est champion de golf.",
          "sentence": "Tiger Woods is a ___ champion.",
          "answers": [
            "golf"
          ],
          "explanation": "✅ Tiger Woods est un champion de **golf**. [[He is a golf champion.|C'est un champion de golf.]]"
        },
        {
          "id": "94d8e485-14d1-4929-a512-504db77fb1f3",
          "type": "fill",
          "prompt": "Complète avec le verbe « marquer » au passé.",
          "sentence": "They only ___ one goal.",
          "answers": [
            "scored"
          ],
          "explanation": "✅ marquer un but = **score a goal** ; au passé : **scored**. [[They only scored one goal.|Ils n'ont marqué qu'un but.]]",
          "hint": "Pas mark : un verbe en -ed qui commence par s."
        },
        {
          "id": "d8da097d-0a80-4636-a8cd-6285d1b3875e",
          "type": "fill",
          "prompt": "Complète avec « battre » au passé (verbe irrégulier).",
          "sentence": "He ___ his own record last year.",
          "answers": [
            "broke"
          ],
          "explanation": "✅ battre un record = **break a record** ; au passé : **broke**. [[He broke his own record last year.|Il a battu son propre record l'année dernière.]]",
          "hint": "break → br…"
        },
        {
          "id": "dec280b3-e429-40d7-85b9-70245f812dc7",
          "type": "fill",
          "prompt": "Complète avec le bon mot.",
          "sentence": "She won a silver ___ at the Olympic Games.",
          "answers": [
            "medal"
          ],
          "explanation": "✅ une médaille d'argent = **a silver medal**. [[She won a silver medal at the Olympic Games.|Elle a gagné une médaille d'argent aux Jeux olympiques.]]"
        },
        {
          "id": "8287d4fa-623b-4fc6-b50e-a0aa8ef85d7c",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Athletes",
            "entrain",
            "every",
            "day",
            "to",
            "win",
            "medals",
            "."
          ],
          "wrongIndex": 1,
          "correction": "train",
          "explanation": "✅ s'entraîner = **train** : [[Athletes train every day to win medals.|Les athlètes s'entraînent tous les jours pour gagner des médailles.]]"
        },
        {
          "id": "935dcb10-9c14-4537-90f6-ba3462c245a6",
          "type": "question",
          "prompt": "Comment dit-on « un gagnant » en anglais ?",
          "answers": [
            "a winner",
            "winner"
          ],
          "explanation": "✅ un gagnant = **a winner** (de *win*, gagner) ; le contraire : **a loser**, un perdant."
        }
      ]
    },
    {
      "id": 2,
      "title": "Food and drink",
      "subtitle": "Which food am I?",
      "subtitleFr": "Quel aliment suis-je ?",
      "icon": "🍎",
      "color": "#FF8A3D",
      "lesson": {
        "title": "[[Which food am I?|Quel aliment suis-je ?]]",
        "points": [
          "Des aliments :\n- [[bread|le pain]]\n- [[cheese|le fromage]]\n- [[an egg|un œuf]]\n- [[honey|le miel]]\n- [[sugar|le sucre]]\n- [[chocolate|le chocolat]]\n- [[fries|les frites]]\n- [[a burger|un hamburger]]\n- [[ice cream|la glace]]\n- [[cake|le gâteau]]",
          "Des boissons :\n- [[milk|le lait]]\n- [[orange juice|le jus d'orange]]\n- [[coffee|le café]]\n- [[water|l'eau]]\n- [[a soda|un soda]]",
          "Pour décrire :\n- [[sweet|sucré]]\n- [[hot / cold|chaud / froid]]\n- [[made from milk|fait avec du lait]]\n- [[for breakfast|au petit déjeuner]]\n- [[for dessert|au dessert]]"
        ],
        "examples": [
          "[[I am cold and sweet. You eat me for dessert. I am **ice cream**.|Je suis froide et sucrée. Tu me manges au dessert. Je suis la glace.]]",
          "[[**Cheese** is made from milk.|Le fromage est fait avec du lait.]]"
        ]
      },
      "exercises": [
        {
          "id": "0893390a-d289-4ec7-b160-456ad4e0b1c6",
          "type": "match",
          "prompt": "Relie chaque aliment à sa traduction.",
          "pairs": [
            {
              "left": "bread",
              "right": "le pain"
            },
            {
              "left": "cheese",
              "right": "le fromage"
            },
            {
              "left": "honey",
              "right": "le miel"
            },
            {
              "left": "cake",
              "right": "le gâteau"
            },
            {
              "left": "ice cream",
              "right": "la glace"
            },
            {
              "left": "sugar",
              "right": "le sucre"
            }
          ],
          "explanation": "✅ La nourriture :\n- **bread** = le pain\n- **cheese** = le fromage\n- **honey** = le miel\n- **cake** = le gâteau\n- **ice cream** = la glace\n- **sugar** = le sucre"
        },
        {
          "id": "1fdda7dd-4904-46dd-bc98-00b7549b7732",
          "type": "fill",
          "prompt": "Devinette : quel aliment suis-je ?",
          "sentence": "I am very cold and sweet. You eat me for dessert. I am ___.",
          "answers": [
            "ice cream",
            "ice-cream"
          ],
          "explanation": "✅ froide, sucrée, au dessert : **ice cream**, la glace.",
          "hint": "Deux mots : ice …"
        },
        {
          "id": "3b484f94-28ba-4408-867f-39815dea1672",
          "type": "fill",
          "prompt": "Devinette : quel aliment suis-je ?",
          "sentence": "I come from a chicken. You often eat me for breakfast. I am an ___.",
          "answers": [
            "egg"
          ],
          "explanation": "✅ **an egg** = un œuf. [[I eat an egg for breakfast.|Je mange un œuf au petit déjeuner.]]"
        },
        {
          "id": "fcfb70bd-537e-432f-8ce3-6c214d25a606",
          "type": "fill",
          "prompt": "Devinette : quel aliment suis-je ?",
          "sentence": "I am sweet. Bees make me. I am ___.",
          "answers": [
            "honey"
          ],
          "explanation": "✅ **honey** = le miel. [[Bees make honey.|Les abeilles font le miel.]]",
          "hint": "bees = les abeilles"
        },
        {
          "id": "8b219dc5-e5e6-4051-9854-5aceb8c3ddcb",
          "type": "fill",
          "prompt": "Devinette : quel aliment suis-je ?",
          "sentence": "I am an orange vegetable. I am a ___.",
          "answers": [
            "carrot"
          ],
          "explanation": "✅ **a carrot** = une carotte, un légume orange."
        },
        {
          "id": "84ae9eb1-adf9-4fb5-add3-191932c7b140",
          "type": "fill",
          "prompt": "Devinette : quelle boisson suis-je ?",
          "sentence": "I am a hot and brown drink. I am ___.",
          "answers": [
            "coffee"
          ],
          "explanation": "✅ **coffee** = le café, une boisson chaude."
        },
        {
          "id": "b14def37-7ef0-4512-a0cd-12fa9a225395",
          "type": "fill",
          "prompt": "Devinette : quel aliment suis-je ?",
          "sentence": "I am made from potatoes. I often come with a burger. I am ___.",
          "answers": [
            "fries",
            "chips",
            "French fries"
          ],
          "explanation": "✅ les frites = **fries** (anglais américain) ou **chips** (anglais britannique). [[Fries are made from potatoes.|Les frites sont faites avec des pommes de terre.]]"
        },
        {
          "id": "dc2eb2b9-7490-4ac9-b533-c50ed54d25c1",
          "type": "mcq",
          "prompt": "Devinette : « I am small and white. I make things sweet. » Qui suis-je ?",
          "options": [
            "cheese",
            "sugar",
            "rice",
            "bread"
          ],
          "answer": 1,
          "explanation": "✅ petit, blanc, il rend les choses sucrées (**sweet**) : **sugar**, le sucre."
        },
        {
          "id": "65e818f1-020a-48e2-b35a-a41b93f63b11",
          "type": "mcq",
          "prompt": "Devinette : « I am a white drink. I come from a cow. » Qui suis-je ?",
          "options": [
            "orange juice",
            "coffee",
            "water",
            "milk"
          ],
          "answer": 3,
          "explanation": "✅ blanc, il vient de la vache (**a cow**) : **milk**, le lait. [[Cheese is made from milk.|Le fromage est fait avec du lait.]]"
        },
        {
          "id": "fab0ea7e-13df-4642-b586-93a44499b984",
          "type": "sort",
          "prompt": "Range chaque mot : un aliment ou une boisson ?",
          "categories": [
            {
              "id": "food",
              "label": "🍽️ food"
            },
            {
              "id": "drink",
              "label": "🥤 drink"
            }
          ],
          "items": [
            {
              "text": "coffee",
              "cat": "drink"
            },
            {
              "text": "cake",
              "cat": "food"
            },
            {
              "text": "orange juice",
              "cat": "drink"
            },
            {
              "text": "water",
              "cat": "drink"
            },
            {
              "text": "cheese",
              "cat": "food"
            },
            {
              "text": "a banana",
              "cat": "food"
            },
            {
              "text": "milk",
              "cat": "drink"
            },
            {
              "text": "bread",
              "cat": "food"
            }
          ],
          "explanation": "✅ Les boissons (**drinks**) :\n- milk\n- orange juice\n- coffee\n- water"
        },
        {
          "id": "e4dd6207-5711-451a-9145-b4fbd1dab517",
          "type": "question",
          "prompt": "Comment dit-on « le miel » en anglais ?",
          "answers": [
            "honey"
          ],
          "explanation": "✅ le miel = **honey**. [[Bees make honey.|Les abeilles font le miel.]]"
        },
        {
          "id": "2808ccdc-d97b-4b08-a485-2b7acfdc7363",
          "type": "question",
          "prompt": "Comment dit-on « un œuf » en anglais ?",
          "answers": [
            "an egg",
            "egg"
          ],
          "explanation": "✅ un œuf = **an egg** (an devant une voyelle)."
        }
      ]
    },
    {
      "id": 3,
      "title": "Food groups",
      "subtitle": "A healthy diet",
      "subtitleFr": "Une alimentation saine",
      "icon": "🥦",
      "color": "#F5B700",
      "lesson": {
        "title": "[[A healthy diet|Une alimentation saine]]",
        "points": [
          "Les 5 groupes d'aliments :\n- [[carbohydrates|les glucides]] : potatoes, rice, bread, pasta, cereals\n- [[calcium|le calcium]] : milk, yogurt, cheese\n- [[vitamins and minerals|les vitamines et les minéraux]] : fruit and vegetables\n- [[proteins|les protéines]] : fish, chicken, meat, eggs\n- [[hidden fats and sugar|les graisses et le sucre cachés]] : sweets, biscuits, crisps, cake, ice cream, chocolate, soda",
          "Leur rôle :\n- carbohydrates, fats and sugar : [[they give you energy|ils te donnent de l'énergie]]\n- vitamins and minerals : [[they keep your body healthy|ils gardent ton corps en bonne santé]]\n- proteins : [[they help your body grow and repair itself|elles aident ton corps à grandir et à se réparer]]\n- calcium : [[they help your body grow|ils aident ton corps à grandir]]",
          "Des fruits et des légumes :\n- [[strawberries|des fraises]]\n- [[cherries|des cerises]]\n- [[grapes|du raisin]]\n- [[pears|des poires]]\n- [[peas|des petits pois]]\n- [[spinach|des épinards]]\n- [[a cucumber|un concombre]]\n- [[onions|des oignons]]"
        ],
        "examples": [
          "[[Carbohydrates **give you energy**.|Les glucides te donnent de l'énergie.]]",
          "[[Proteins **help your body grow** and repair itself.|Les protéines aident ton corps à grandir et à se réparer.]]"
        ]
      },
      "exercises": [
        {
          "id": "6b8eec8b-f6c7-4b13-ac30-250f4eccf8f4",
          "type": "sort",
          "prompt": "Range chaque aliment dans son groupe.",
          "categories": [
            {
              "id": "carbs",
              "label": "🍞 carbohydrates"
            },
            {
              "id": "proteins",
              "label": "🍗 proteins"
            }
          ],
          "items": [
            {
              "text": "rice",
              "cat": "carbs"
            },
            {
              "text": "eggs",
              "cat": "proteins"
            },
            {
              "text": "cereals",
              "cat": "carbs"
            },
            {
              "text": "meat",
              "cat": "proteins"
            },
            {
              "text": "fish",
              "cat": "proteins"
            },
            {
              "text": "chicken",
              "cat": "proteins"
            },
            {
              "text": "potatoes",
              "cat": "carbs"
            },
            {
              "text": "pasta",
              "cat": "carbs"
            }
          ],
          "explanation": "✅ Les glucides (**carbohydrates**) :\n- potatoes\n- rice\n- pasta\n- cereals\nLes protéines (**proteins**) :\n- fish\n- chicken\n- meat\n- eggs"
        },
        {
          "id": "5f1ab688-f61a-460f-a808-55facd5d963d",
          "type": "sort",
          "prompt": "Range chaque aliment dans son groupe.",
          "categories": [
            {
              "id": "calcium",
              "label": "🥛 calcium"
            },
            {
              "id": "vitamins",
              "label": "🥕 vitamins and minerals"
            }
          ],
          "items": [
            {
              "text": "grapes",
              "cat": "vitamins"
            },
            {
              "text": "spinach",
              "cat": "vitamins"
            },
            {
              "text": "milk",
              "cat": "calcium"
            },
            {
              "text": "peas",
              "cat": "vitamins"
            },
            {
              "text": "strawberries",
              "cat": "vitamins"
            },
            {
              "text": "carrots",
              "cat": "vitamins"
            },
            {
              "text": "cheese",
              "cat": "calcium"
            },
            {
              "text": "yogurt",
              "cat": "calcium"
            }
          ],
          "explanation": "✅ Le calcium est dans le lait et ce qu'on fait avec :\n- milk\n- yogurt\n- cheese\nLes fruits et les légumes apportent les vitamines et les minéraux."
        },
        {
          "id": "26c54b8c-b30f-4e62-9b69-b57d2930c49c",
          "type": "sort",
          "prompt": "Range chaque aliment dans son groupe.",
          "categories": [
            {
              "id": "vitamins",
              "label": "🍐 vitamins and minerals"
            },
            {
              "id": "fats",
              "label": "🍬 hidden fats and sugar"
            }
          ],
          "items": [
            {
              "text": "sweets",
              "cat": "fats"
            },
            {
              "text": "soda",
              "cat": "fats"
            },
            {
              "text": "crisps",
              "cat": "fats"
            },
            {
              "text": "biscuits",
              "cat": "fats"
            },
            {
              "text": "a cucumber",
              "cat": "vitamins"
            },
            {
              "text": "cherries",
              "cat": "vitamins"
            },
            {
              "text": "onions",
              "cat": "vitamins"
            },
            {
              "text": "pears",
              "cat": "vitamins"
            }
          ],
          "explanation": "✅ Les graisses et le sucre cachés (**hidden fats and sugar**) :\n- sweets\n- crisps\n- biscuits\n- soda"
        },
        {
          "id": "c06ce901-a8bc-48bc-9528-dbf15c67898b",
          "type": "match",
          "prompt": "Relie chaque groupe à son rôle.",
          "pairs": [
            {
              "left": "carbohydrates",
              "right": "they give you energy"
            },
            {
              "left": "vitamins and minerals",
              "right": "they keep your body healthy"
            },
            {
              "left": "proteins",
              "right": "they help your body grow and repair itself"
            },
            {
              "left": "calcium",
              "right": "they help your body grow"
            }
          ],
          "explanation": "✅ Les rôles :\n- **carbohydrates** : l'énergie\n- **vitamins and minerals** : la bonne santé\n- **proteins** : grandir et se réparer\n- **calcium** : grandir"
        },
        {
          "id": "8514c3ff-f593-4286-966f-af0ce59147ba",
          "type": "mcq",
          "prompt": "Quel groupe aide ton corps à grandir **et à se réparer** ?",
          "options": [
            "carbohydrates",
            "hidden fats and sugar",
            "proteins",
            "calcium"
          ],
          "answer": 2,
          "explanation": "✅ Les **proteins** (fish, chicken, meat, eggs) aident le corps à grandir **et à se réparer** (les muscles). Le calcium aide à grandir."
        },
        {
          "id": "756b465c-f184-4273-9457-bb99ac08c72f",
          "type": "mcq",
          "prompt": "Que sont des **crisps** pour un Britannique ?",
          "options": [
            "des céréales",
            "des frites",
            "des biscuits",
            "des chips"
          ],
          "answer": 3,
          "explanation": "✅ **crisps** (UK) = des chips. Les frites = **chips** (UK) ou **fries** (US)."
        },
        {
          "id": "541875b8-8e0d-4ada-ae00-94c29321bfb0",
          "type": "fill",
          "prompt": "Complète avec le rôle des fruits et des légumes.",
          "sentence": "Fruit and vegetables keep your body ___.",
          "answers": [
            "healthy"
          ],
          "explanation": "✅ [[They keep your body healthy.|Ils gardent ton corps en bonne santé.]] **healthy** = en bonne santé, sain."
        },
        {
          "id": "8dc9a4b5-20df-4441-a4b0-3872eeb12c1a",
          "type": "fill",
          "prompt": "Complète avec le rôle des glucides.",
          "sentence": "Pasta and rice give you ___.",
          "answers": [
            "energy"
          ],
          "explanation": "✅ [[Carbohydrates give you energy.|Les glucides te donnent de l'énergie.]]"
        },
        {
          "id": "67c9d153-5065-4b65-ad46-74c0b6fe24ac",
          "type": "match",
          "prompt": "Relie chaque fruit ou légume à sa traduction.",
          "pairs": [
            {
              "left": "strawberries",
              "right": "des fraises"
            },
            {
              "left": "cherries",
              "right": "des cerises"
            },
            {
              "left": "grapes",
              "right": "du raisin"
            },
            {
              "left": "peas",
              "right": "des petits pois"
            },
            {
              "left": "spinach",
              "right": "des épinards"
            },
            {
              "left": "onions",
              "right": "des oignons"
            }
          ],
          "explanation": "✅ Attention :\n- **grapes** = du raisin (pas des pamplemousses : *grapefruit*)\n- **peas** = des petits pois (pas des poires : *pears*)"
        },
        {
          "id": "7eb7caab-dd41-4963-ba64-91aa51c5217a",
          "type": "question",
          "prompt": "Comment dit-on « les protéines » en anglais ?",
          "answers": [
            "proteins"
          ],
          "explanation": "✅ les protéines = **proteins**. [[Proteins help your body grow.|Les protéines aident ton corps à grandir.]]"
        },
        {
          "id": "979bd70f-75f0-40f0-b877-b04ae56ba551",
          "type": "question",
          "prompt": "Comment dit-on « une alimentation saine » en anglais ?",
          "answers": [
            "a healthy diet",
            "healthy diet"
          ],
          "explanation": "✅ **a healthy diet** : **diet** = ce qu'on mange, l'alimentation (pas seulement un régime pour maigrir)."
        }
      ]
    },
    {
      "id": 4,
      "title": "How healthy are you?",
      "subtitle": "Questions for a health quiz",
      "subtitleFr": "Les questions d'un quiz sur la santé",
      "icon": "❓",
      "color": "#00B8D9",
      "lesson": {
        "title": "[[How healthy are you?|Es-tu en bonne santé ?]]",
        "points": [
          "Les mots pour poser une question :\n- [[How often…?|À quelle fréquence… ?]]\n- [[How much…?|Combien… ?]] + un nom qu'on ne compte pas (sleep, water)\n- [[How many…?|Combien de… ?]] + un nom au pluriel (glasses, steps)\n- [[How…?|Comment… ?]]\n- [[What kind of…?|Quel genre de… ?]]",
          "Mot interrogatif + **do** + sujet + verbe. Sans mot interrogatif : [[**Do** you eat fruit and vegetables every day?|Est-ce que tu manges des fruits et des légumes tous les jours ?]] → Yes, I do. / No, I don't.",
          "Des réponses :\n- [[more than twice a week|plus de deux fois par semaine]]\n- [[once or twice a week|une ou deux fois par semaine]]\n- [[hardly ever|presque jamais]]\n- [[on foot|à pied]]\n- [[by bicycle|à vélo]]\n- [[by car or public transportation|en voiture ou en transports en commun]]"
        ],
        "examples": [
          "[[**How often** do you eat junk food? Hardly ever.|À quelle fréquence manges-tu de la malbouffe ? Presque jamais.]]",
          "[[**How many** glasses of water do you drink a day?|Combien de verres d'eau bois-tu par jour ?]]",
          "[[**How much** sleep do you get a night? Eight hours.|Combien d'heures dors-tu par nuit ? Huit heures.]]"
        ]
      },
      "exercises": [
        {
          "id": "76b45f27-3bf0-4668-ad09-3433ddd4e3bb",
          "type": "mcq",
          "prompt": "Complète : « ___ do you play sport? — More than twice a week. »",
          "options": [
            "How often",
            "How much",
            "What kind",
            "How many"
          ],
          "answer": 0,
          "explanation": "✅ La réponse donne une fréquence : **How often** do you play sport?"
        },
        {
          "id": "68203e35-8667-4c07-8611-90c4954da1c8",
          "type": "mcq",
          "prompt": "Complète : « ___ sleep do you get a night? — Eight hours. »",
          "options": [
            "Do",
            "How much",
            "How many",
            "How often"
          ],
          "answer": 1,
          "explanation": "✅ **sleep** ne se compte pas : **How much** sleep do you get a night? On peut aussi dire : How many hours do you sleep?"
        },
        {
          "id": "1e8b2aea-07c8-40ed-b9b1-df82752661b1",
          "type": "mcq",
          "prompt": "Complète : « ___ glasses of water do you drink a day? »",
          "options": [
            "How much",
            "How many",
            "What",
            "How often"
          ],
          "answer": 1,
          "explanation": "✅ **glasses** est au pluriel, on les compte : **How many** glasses of water do you drink a day?"
        },
        {
          "id": "05cfe053-58e9-4047-831f-08cdddb2633e",
          "type": "fill",
          "prompt": "Complète la question.",
          "sentence": "___ you eat fruit and vegetables every day? — Yes, I do.",
          "answers": [
            "Do"
          ],
          "explanation": "✅ Une question sans mot interrogatif commence par **Do** : réponse Yes, I do. / No, I don't."
        },
        {
          "id": "3278058d-3004-44ae-b305-c72512440907",
          "type": "fill",
          "prompt": "Complète la réponse.",
          "sentence": "How do you go to school? — I go to school on ___.",
          "answers": [
            "foot"
          ],
          "explanation": "✅ à pied = **on foot**. [[I go to school on foot.|Je vais au collège à pied.]]"
        },
        {
          "id": "92ba1d15-b26d-4532-a990-cd8d65721ff9",
          "type": "fill",
          "prompt": "Complète la question.",
          "sentence": "What ___ of snacks do you eat? — Fruit or nuts.",
          "answers": [
            "kind"
          ],
          "explanation": "✅ quel genre de = **what kind of**. [[What kind of snacks do you eat?|Quel genre d'en-cas manges-tu ?]]"
        },
        {
          "id": "febdb971-469a-409f-a1aa-68d615484227",
          "type": "match",
          "prompt": "Relie chaque réponse à sa traduction.",
          "pairs": [
            {
              "left": "hardly ever",
              "right": "presque jamais"
            },
            {
              "left": "once or twice a week",
              "right": "une ou deux fois par semaine"
            },
            {
              "left": "more than twice a week",
              "right": "plus de deux fois par semaine"
            },
            {
              "left": "public transportation",
              "right": "les transports en commun"
            },
            {
              "left": "by bicycle",
              "right": "à vélo"
            }
          ],
          "explanation": "✅ **hardly ever** = presque jamais ; **twice** = deux fois ; **by** + moyen de transport (sauf **on foot**)."
        },
        {
          "id": "8fa9e892-62d9-4090-898b-94d2f8f65615",
          "type": "order",
          "prompt": "Remets la question dans l'ordre.",
          "words": [
            "How",
            "often",
            "do",
            "you",
            "eat",
            "junk",
            "food",
            "?"
          ],
          "translation": "À quelle fréquence manges-tu de la malbouffe ?",
          "explanation": "✅ **How often** + **do** + you + verbe."
        },
        {
          "id": "8b072216-3256-4f6b-8047-bad17ae45d1a",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "How",
            "much",
            "glasses",
            "of",
            "water",
            "do",
            "you",
            "drink",
            "a",
            "day",
            "?"
          ],
          "wrongIndex": 1,
          "correction": "many",
          "explanation": "✅ **glasses** est au pluriel : **How many** glasses of water do you drink a day?"
        },
        {
          "id": "67c753f3-ea58-42d0-bc61-cb3f401eafd2",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "How",
            "many",
            "sleep",
            "do",
            "you",
            "get",
            "a",
            "night",
            "?"
          ],
          "wrongIndex": 1,
          "correction": "much",
          "explanation": "✅ **sleep** ne se compte pas : **How much** sleep do you get a night?"
        },
        {
          "id": "7e86498b-cab8-4322-bdde-80ee5cde80fd",
          "type": "mcq",
          "prompt": "« How often do you eat junk food? » Quelle réponse est la meilleure pour la santé ?",
          "options": [
            "Once or twice a week.",
            "Every day.",
            "More than twice a week.",
            "Hardly ever."
          ],
          "answer": 3,
          "explanation": "✅ **Hardly ever** = presque jamais : c'est la réponse la plus saine."
        },
        {
          "id": "3122a2cd-d1f9-4c90-9950-2a7178cc91f1",
          "type": "question",
          "prompt": "Traduis : « Combien de pas fais-tu par jour ? »",
          "answers": [
            "How many steps do you take a day?",
            "How many steps do you take per day?",
            "How many steps do you take every day?",
            "How many steps do you take each day?"
          ],
          "explanation": "✅ **steps** se comptent : **How many** steps do you take a day? (faire un pas = **take a step**)"
        }
      ]
    },
    {
      "id": 5,
      "title": "The couch potato",
      "subtitle": "Give him some advice",
      "subtitleFr": "Donne-lui des conseils",
      "icon": "🛋️",
      "color": "#3D7BFF",
      "lesson": {
        "title": "[[Give him some advice|Donne-lui des conseils]]",
        "points": [
          "Pour conseiller, + verbe sans *to* :\n- [[He **should** eat balanced meals.|Il devrait manger équilibré.]]\n- [[He **shouldn't** eat junk food.|Il ne devrait pas manger de malbouffe.]]\n- [[He **had better** stop eating junk food.|Il ferait mieux d'arrêter de manger de la malbouffe.]] (une mise en garde ; he'd better)\n- [[**If I were him, I would** work out.|Si j'étais lui, je ferais du sport.]] (I **wouldn't** : je ne … pas)",
          "L'impératif donne un conseil direct :\n- [[**Don't** drink too much soda!|Ne bois pas trop de soda !]]\n- [[**Get out** and take walks!|Sors te promener !]]",
          "Les mots :\n- [[go on a diet|se mettre au régime]]\n- [[lose weight|perdre du poids]]\n- [[work out, exercise|faire du sport]]\n- [[eat balanced meals|manger équilibré]]\n- [[snack|grignoter]]\n- [[junk food|la malbouffe]]",
          "➕ Extra, pour dire pourquoi garder la forme :\n- [[feel better|se sentir mieux]]\n- [[sleep better|mieux dormir]]\n- [[live longer|vivre plus longtemps]]"
        ],
        "examples": [
          "[[A **couch potato** spends too much time on the couch, eating and watching TV.|Un pantouflard passe trop de temps sur le canapé, à manger devant la télé.]]",
          "[[He **should** go on a diet.|Il devrait se mettre au régime.]]",
          "[[If I **were** him, I **wouldn't** snack.|Si j'étais lui, je ne grignoterais pas.]]"
        ]
      },
      "exercises": [
        {
          "id": "d7627000-d18c-411f-9f3b-4b1e9b0a0ec2",
          "type": "match",
          "prompt": "Relie chaque expression à sa traduction.",
          "pairs": [
            {
              "left": "go on a diet",
              "right": "se mettre au régime"
            },
            {
              "left": "lose weight",
              "right": "perdre du poids"
            },
            {
              "left": "work out",
              "right": "faire du sport"
            },
            {
              "left": "snack",
              "right": "grignoter"
            },
            {
              "left": "junk food",
              "right": "la malbouffe"
            }
          ],
          "explanation": "✅ Les mots du couch potato :\n- **go on a diet**\n- **lose weight**\n- **work out**\n- **snack**\n- **junk food**"
        },
        {
          "id": "dfa7fc57-d141-4f44-b6b0-72b08279a67f",
          "type": "mcq",
          "prompt": "Que veut dire « He had better stop eating junk food » ?",
          "options": [
            "Il ferait mieux d'arrêter de manger de la malbouffe.",
            "Il avait mieux arrêté de manger de la malbouffe.",
            "Il a arrêté de manger de la malbouffe.",
            "Il mange mieux que la malbouffe."
          ],
          "answer": 0,
          "explanation": "✅ **had better** + verbe = ferait mieux de (une mise en garde), même si *had* ressemble à un passé."
        },
        {
          "id": "d670aa57-1432-48bf-bc68-897829fc107c",
          "type": "fill",
          "prompt": "Complète le conseil.",
          "sentence": "He should ___ weight.",
          "answers": [
            "lose"
          ],
          "explanation": "✅ perdre du poids = **lose weight**. [[He should lose weight.|Il devrait perdre du poids.]]"
        },
        {
          "id": "2ef77163-7884-4a83-8025-b55742a7790b",
          "type": "fill",
          "prompt": "Complète le conseil.",
          "sentence": "He had better ___ eating junk food.",
          "answers": [
            "stop"
          ],
          "explanation": "✅ arrêter de = **stop** + verbe en -ing : [[He had better stop eating junk food.|Il ferait mieux d'arrêter de manger de la malbouffe.]]"
        },
        {
          "id": "a97dd637-0636-4667-abee-de570e6804a9",
          "type": "fill",
          "prompt": "Complète avec la bonne forme de be.",
          "sentence": "If I ___ him, I would eat healthy food.",
          "answers": [
            "were"
          ],
          "explanation": "✅ Pour un conseil : **If I were** him / you (pas *was*). [[If I were him, I would eat healthy food.|Si j'étais lui, je mangerais sainement.]]",
          "hint": "Pas was : un mot de 4 lettres."
        },
        {
          "id": "3703b6dc-5831-40fa-afd2-36e5c45ac3f4",
          "type": "fill",
          "prompt": "Complète : il ne faut pas grignoter.",
          "sentence": "If I were him, I ___ snack. I would eat an apple.",
          "answers": [
            "wouldn't",
            "would not"
          ],
          "explanation": "✅ **I wouldn't** = je ne … pas (conseil). [[If I were him, I wouldn't snack.|Si j'étais lui, je ne grignoterais pas.]]"
        },
        {
          "id": "1173921b-796d-4674-b35d-3b69b3be9807",
          "type": "fill",
          "prompt": "Complète le conseil négatif.",
          "sentence": "You ___ eat junk food every day.",
          "answers": [
            "shouldn't",
            "should not"
          ],
          "explanation": "✅ **shouldn't** = ne devrais pas. [[You shouldn't eat junk food.|Tu ne devrais pas manger de malbouffe.]]"
        },
        {
          "id": "b139bf12-1488-4864-83cc-554c40568173",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "He",
            "should",
            "goes",
            "on",
            "a",
            "diet",
            "."
          ],
          "wrongIndex": 2,
          "correction": "go",
          "explanation": "✅ Après **should**, le verbe reste sans -s : [[He should go on a diet.|Il devrait se mettre au régime.]]"
        },
        {
          "id": "1742d30e-803b-4ba1-880e-e291eecb41a7",
          "type": "order",
          "prompt": "Remets le conseil dans l'ordre.",
          "words": [
            "You",
            "should",
            "eat",
            "balanced",
            "meals",
            "."
          ],
          "distractors": [
            "to"
          ],
          "translation": "Tu devrais manger équilibré.",
          "explanation": "✅ **should** + verbe sans to."
        },
        {
          "id": "43fdc121-6d91-42ea-8e8a-5eeb99d95f2c",
          "type": "sort",
          "prompt": "Bon conseil ou mauvais conseil ?",
          "categories": [
            {
              "id": "good",
              "label": "✅ good advice"
            },
            {
              "id": "bad",
              "label": "❌ bad advice"
            }
          ],
          "items": [
            {
              "text": "Work out twice a week.",
              "cat": "good"
            },
            {
              "text": "Eat balanced meals.",
              "cat": "good"
            },
            {
              "text": "Drink water.",
              "cat": "good"
            },
            {
              "text": "Take walks.",
              "cat": "good"
            },
            {
              "text": "Eat junk food.",
              "cat": "bad"
            },
            {
              "text": "Snack all day.",
              "cat": "bad"
            },
            {
              "text": "Spend too much time in front of the TV.",
              "cat": "bad"
            },
            {
              "text": "Drink too much soda.",
              "cat": "bad"
            }
          ],
          "explanation": "✅ Ces conseils sont à l'**impératif** : le verbe seul, sans sujet."
        },
        {
          "id": "896aae68-4a76-4891-8606-45156d34b1e8",
          "type": "match",
          "prompt": "➕ Extra : relie chaque bienfait à sa traduction.",
          "pairs": [
            {
              "left": "feel better",
              "right": "se sentir mieux"
            },
            {
              "left": "sleep better",
              "right": "mieux dormir"
            },
            {
              "left": "live longer",
              "right": "vivre plus longtemps"
            }
          ],
          "explanation": "✅ Pour ton affiche : [[Exercise helps you feel better.|Le sport t'aide à te sentir mieux.]]"
        },
        {
          "id": "c66b4ced-b0fd-4c29-bb5b-34ea570b0804",
          "type": "question",
          "prompt": "Traduis : « Il devrait se mettre au régime. »",
          "answers": [
            "He should go on a diet."
          ],
          "explanation": "✅ se mettre au régime = **go on a diet** ; **should** + verbe sans to."
        }
      ]
    },
    {
      "id": 6,
      "title": "Food idioms",
      "subtitle": "Expressions with food",
      "subtitleFr": "Des expressions avec de la nourriture",
      "icon": "🥧",
      "color": "#8B5CF6",
      "lesson": {
        "title": "[[Food idioms|Des expressions avec de la nourriture]]",
        "points": [
          "Une **expression** (an idiom) ne se traduit pas mot à mot :\n- [[a piece of cake|du gâteau : très facile]]\n- [[not my cup of tea|pas mon truc]]\n- [[full of beans|plein d'énergie]]\n- [[as nice as pie|très gentil, adorable]]\n- [[nuts|fou, dingue]]"
        ],
        "examples": [
          "[[English grammar is **a piece of cake**.|La grammaire anglaise, c'est du gâteau.]]",
          "[[Rugby is **not my cup of tea**.|Le rugby, ce n'est pas mon truc.]]",
          "[[The children are always **full of beans**.|Les enfants sont toujours pleins d'énergie.]]"
        ]
      },
      "exercises": [
        {
          "id": "7e153177-b21f-4755-b11a-41d8fd934933",
          "type": "match",
          "prompt": "Relie chaque expression à son sens.",
          "pairs": [
            {
              "left": "a piece of cake",
              "right": "très facile"
            },
            {
              "left": "not my cup of tea",
              "right": "pas mon truc"
            },
            {
              "left": "full of beans",
              "right": "plein d'énergie"
            },
            {
              "left": "as nice as pie",
              "right": "très gentil"
            },
            {
              "left": "nuts",
              "right": "fou"
            }
          ],
          "explanation": "✅ Cinq expressions avec de la nourriture, à ne pas traduire mot à mot."
        },
        {
          "id": "2a9c70c1-be49-4362-b428-96aa51b7c56f",
          "type": "fill",
          "prompt": "Complète l'expression.",
          "sentence": "This exercise is very easy: it's a piece of ___.",
          "answers": [
            "cake"
          ],
          "explanation": "✅ **a piece of cake** = très facile (« du gâteau »)."
        },
        {
          "id": "fea04a0e-fde7-4d59-9615-6e8ee7dbc61f",
          "type": "fill",
          "prompt": "Complète l'expression.",
          "sentence": "I don't like rugby. It's not my cup of ___.",
          "answers": [
            "tea"
          ],
          "explanation": "✅ **not my cup of tea** = pas mon truc."
        },
        {
          "id": "fe55151f-c742-44df-ba7b-d984c04c2114",
          "type": "fill",
          "prompt": "Complète l'expression.",
          "sentence": "The children run all day: they are always full of ___.",
          "answers": [
            "beans"
          ],
          "explanation": "✅ **full of beans** = plein d'énergie (beans = des haricots)."
        },
        {
          "id": "a52bf316-3413-4126-bffc-06e52900bb58",
          "type": "mcq",
          "prompt": "« Our coach is very kind and patient. He is… »",
          "options": [
            "full of beans",
            "nuts",
            "as nice as pie",
            "not my cup of tea"
          ],
          "answer": 2,
          "explanation": "✅ très gentil = **as nice as pie**."
        },
        {
          "id": "0d863c80-7279-4a5c-9321-5f36730ce2bf",
          "type": "mcq",
          "prompt": "« He swims in the river in winter! He's completely… »",
          "options": [
            "a piece of cake",
            "as nice as pie",
            "nuts",
            "full of beans"
          ],
          "answer": 2,
          "explanation": "✅ **nuts** (des noix) = fou, dingue."
        },
        {
          "id": "d6e5428e-e20d-4467-ba09-817661c47693",
          "type": "mcq",
          "prompt": "Que veut dire « It's not my cup of tea » ?",
          "options": [
            "Ce n'est pas mon truc.",
            "Je n'ai plus de thé.",
            "Ce n'est pas ma tasse.",
            "Je n'aime pas le thé."
          ],
          "answer": 0,
          "explanation": "✅ Une expression : **not my cup of tea** = ce n'est pas mon truc (rien à voir avec le thé)."
        },
        {
          "id": "aec31de8-9135-4e93-93b0-f26d7c62a0bb",
          "type": "question",
          "prompt": "Traduis : « La grammaire anglaise, c'est du gâteau. »",
          "answers": [
            "English grammar is a piece of cake."
          ],
          "explanation": "✅ très facile = **a piece of cake**."
        }
      ]
    },
    {
      "id": "words",
      "title": "Words to remember",
      "subtitle": "Tricky words",
      "subtitleFr": "Les mots pièges",
      "icon": "🧠",
      "color": "#14B8A6",
      "lesson": {
        "title": "[[Words to remember|Les mots à retenir]]",
        "points": [
          "Le sport :\n- un court de tennis = **a tennis court** (pas *a tennis field*)\n- s'entraîner = **train**\n- marquer un but = **score a goal** (pas *mark*)\n- battre un record = **break a record** → he **broke**\n- gagner une médaille = **win a medal** → she **won** (pas *gain*)",
          "Anglais britannique (UK) ou américain (US) :\n- le football = **football** (UK) ou **soccer** (US)\n- l'athlétisme = **athletics** (UK) ou **track and field** (US)\n- les frites = **chips** (UK) ou **fries** (US)\n- les chips = **crisps** (UK) ou **potato chips** (US)",
          "La santé :\n- se mettre au régime = **go on a diet**\n- grignoter = **snack**\n- presque jamais = **hardly ever**\n- à pied = **on foot**"
        ],
        "examples": [
          "[[They **scored** a goal.|Ils ont marqué un but.]]",
          "[[I **hardly ever** eat crisps.|Je ne mange presque jamais de chips.]]"
        ]
      },
      "exercises": [
        {
          "id": "83c163bb-5fb2-4509-ae6e-d7d0c5adfe03",
          "type": "mcq",
          "prompt": "Traduis : « Elle a gagné une médaille d'argent. »",
          "options": [
            "She winned a silver medal.",
            "She won a money medal.",
            "She won a silver medal.",
            "She gained a silver medal."
          ],
          "answer": 2,
          "explanation": "✅ gagner (un match, une médaille) = **win**, au passé **won** (pas *gained*, ni *winned*)."
        },
        {
          "id": "8822ecf7-cfdc-4b29-be9a-db8c1d56d8ad",
          "type": "mcq",
          "prompt": "Traduis : « Ils ont marqué un but. »",
          "options": [
            "They scored a goal.",
            "They noted a goal.",
            "They marked a goal.",
            "They scored a but."
          ],
          "answer": 0,
          "explanation": "✅ marquer un but = **score a goal** (pas *mark*)."
        },
        {
          "id": "d67ad16e-f80b-43a0-a430-90e7391bc21f",
          "type": "question",
          "prompt": "Comment dit-on « un court de tennis » en anglais ?",
          "answers": [
            "a tennis court",
            "tennis court"
          ],
          "explanation": "✅ **a tennis court** (pas *a tennis field*)."
        },
        {
          "id": "3d88147d-422b-4ef9-a58c-dd51246eb2d5",
          "type": "question",
          "prompt": "Comment dit-on « battre un record » en anglais ?",
          "answers": [
            "break a record",
            "to break a record",
            "beat a record",
            "to beat a record"
          ],
          "explanation": "✅ **break a record** ; au passé : he **broke** his own record."
        },
        {
          "id": "26d6caeb-a73f-41a8-951f-5e34f4049095",
          "type": "mcq",
          "prompt": "Traduis : « Il s'entraîne tous les jours. »",
          "options": [
            "He trains every day.",
            "He entrains every day.",
            "He train every day.",
            "He trains all the days."
          ],
          "answer": 0,
          "explanation": "✅ s'entraîner = **train** ; **he** → trains ; tous les jours = **every day**."
        },
        {
          "id": "a30732fb-4bae-4cc6-b3d7-935a8e4453c8",
          "type": "mcq",
          "prompt": "Que sont des **crisps** pour un Britannique ?",
          "options": [
            "des chips",
            "des biscuits",
            "des frites",
            "des bonbons"
          ],
          "answer": 0,
          "explanation": "✅ **crisps** (UK) = des chips ; les frites = **chips** (UK) ou **fries** (US)."
        },
        {
          "id": "83167e2f-8016-4a70-879d-8d73aada791f",
          "type": "mcq",
          "prompt": "Un Britannique veut des frites. Il demande :",
          "options": [
            "sweets",
            "crisps",
            "chips",
            "biscuits"
          ],
          "answer": 2,
          "explanation": "✅ les frites = **chips** en anglais britannique, **fries** en anglais américain."
        },
        {
          "id": "02a232de-d223-4193-b2da-309c68bfd802",
          "type": "question",
          "prompt": "Comment dit-on « l'athlétisme » en anglais britannique ?",
          "answers": [
            "athletics"
          ],
          "explanation": "✅ **athletics** (UK) ; les Américains disent **track and field**."
        },
        {
          "id": "9429cbfd-2619-4d70-b2d9-a2a993510a42",
          "type": "question",
          "prompt": "Comment dit-on « presque jamais » en anglais ?",
          "answers": [
            "hardly ever"
          ],
          "explanation": "✅ **hardly ever** = presque jamais. [[I hardly ever eat crisps.|Je ne mange presque jamais de chips.]]"
        },
        {
          "id": "620f4d65-748f-4eab-b236-d92728520368",
          "type": "question",
          "prompt": "Comment dit-on « à pied » en anglais ?",
          "answers": [
            "on foot"
          ],
          "explanation": "✅ **on foot** ; mais à vélo = **by bicycle**."
        },
        {
          "id": "fa615ae2-64b3-4dbf-aa87-ef78614a7567",
          "type": "question",
          "prompt": "Comment dit-on « se mettre au régime » en anglais ?",
          "answers": [
            "go on a diet",
            "to go on a diet"
          ],
          "explanation": "✅ **go on a diet** : **diet** = l'alimentation, le régime."
        },
        {
          "id": "d10ff672-7b55-4c2d-8c0f-904bea09981a",
          "type": "question",
          "prompt": "Comment dit-on « grignoter » en anglais ?",
          "answers": [
            "snack",
            "to snack"
          ],
          "explanation": "✅ grignoter = **snack** ; un en-cas = **a snack**."
        }
      ]
    },
    {
      "id": 7,
      "title": "Boss: Translate!",
      "subtitle": "Keep fit test",
      "subtitleFr": "Le contrôle : traduis en anglais",
      "icon": "👑",
      "color": "#E5383B",
      "lesson": {
        "title": "[[Boss: translate!|Boss : traduis !]]",
        "points": [
          "Avec ce que tu as appris, traduis correctement les phrases ci-dessous en anglais. Une seule chance par phrase !",
          "Vérifie chaque phrase :\n- **should**, **had better**, **would** + verbe sans to\n- **help** + quelqu'un + verbe sans to\n- **How many** + pluriel, **How much** + ce qui ne se compte pas, **How often** pour une fréquence\n- les verbes irréguliers : won, broke"
        ],
        "examples": [
          "[[She **won** a silver medal.|Elle a gagné une médaille d'argent.]]",
          "[[He **had better** stop eating junk food.|Il ferait mieux d'arrêter de manger de la malbouffe.]]"
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "11060cba-b6bc-47f2-b3c0-f6d731efe774",
          "type": "question",
          "prompt": "Traduis : « On joue au tennis sur un court de tennis. »",
          "answers": [
            "You play tennis on a tennis court.",
            "We play tennis on a tennis court."
          ],
          "explanation": "✅ **a tennis court**. (exemple du monde 1)"
        },
        {
          "id": "ba9ee224-66ec-4dce-91de-9056f166c696",
          "type": "question",
          "prompt": "Traduis : « Il faut deux équipes pour jouer un match de basket. »",
          "answers": [
            "You need two teams to play a basketball match."
          ],
          "multiline": true,
          "explanation": "✅ **two teams** ; **a basketball match**. (monde 1)"
        },
        {
          "id": "2a9f7534-2ada-4175-b161-e372111c5673",
          "type": "question",
          "prompt": "Traduis : « Elle a gagné une médaille d'argent aux Jeux olympiques. »",
          "answers": [
            "She won a silver medal at the Olympic Games.",
            "She won a silver medal in the Olympic Games."
          ],
          "multiline": true,
          "explanation": "✅ win → **won** ; **a silver medal**. (exemple du monde 1)"
        },
        {
          "id": "75bb6d20-415a-45de-abe3-f6e3fe8811e7",
          "type": "question",
          "prompt": "Traduis : « Ils n'ont marqué qu'un but. »",
          "answers": [
            "They only scored one goal.",
            "They scored only one goal."
          ],
          "explanation": "✅ marquer = **score** → **scored**. (monde 1)"
        },
        {
          "id": "d778f415-a19c-4810-933c-9b0ea85eef00",
          "type": "question",
          "prompt": "Traduis : « Il a battu son propre record. »",
          "answers": [
            "He broke his own record.",
            "He beat his own record."
          ],
          "explanation": "✅ break → **broke**. (exemple du monde 1)"
        },
        {
          "id": "fbfcb92f-0326-46c9-baff-c788c2ba18b1",
          "type": "question",
          "prompt": "Traduis : « Les athlètes s'entraînent tous les jours pour gagner des médailles. »",
          "answers": [
            "Athletes train every day to win medals."
          ],
          "multiline": true,
          "explanation": "✅ s'entraîner = **train**. (monde 1)"
        },
        {
          "id": "a01aa334-426c-425d-9dfc-cdb6154bb8f1",
          "type": "question",
          "prompt": "Traduis : « Il faut une raquette pour jouer au badminton. »",
          "answers": [
            "You need a racket to play badminton."
          ],
          "explanation": "✅ **a racket** ; **badminton**. (monde 1)"
        },
        {
          "id": "05889304-1917-4f2a-b83b-965435d308ab",
          "type": "question",
          "prompt": "Traduis : « Les abeilles font le miel. »",
          "answers": [
            "Bees make honey."
          ],
          "explanation": "✅ le miel = **honey**. (monde 2)"
        },
        {
          "id": "87654806-d818-48f4-9505-6066d86f09d5",
          "type": "question",
          "prompt": "Traduis : « Je mange un œuf au petit déjeuner. »",
          "answers": [
            "I eat an egg for breakfast.",
            "I have an egg for breakfast."
          ],
          "explanation": "✅ **an egg** ; au petit déjeuner = **for breakfast**. (monde 2)"
        },
        {
          "id": "4e67f86c-34b2-40e7-9360-ce435d8388f9",
          "type": "question",
          "prompt": "Traduis : « Le fromage est fait avec du lait. »",
          "answers": [
            "Cheese is made from milk.",
            "Cheese is made with milk."
          ],
          "explanation": "✅ **made from milk**. (exemple du monde 2)"
        },
        {
          "id": "7c4355c4-1084-4709-995d-9893c326f596",
          "type": "question",
          "prompt": "Traduis : « Les frites sont faites avec des pommes de terre. »",
          "answers": [
            "Fries are made from potatoes.",
            "Chips are made from potatoes.",
            "Fries are made with potatoes.",
            "Chips are made with potatoes.",
            "French fries are made from potatoes."
          ],
          "explanation": "✅ les frites = **fries** (US) ou **chips** (UK). (monde 2)"
        },
        {
          "id": "81f2df56-ab39-48e1-9281-33c15a801b2f",
          "type": "question",
          "prompt": "Traduis : « Les glucides te donnent de l'énergie. »",
          "answers": [
            "Carbohydrates give you energy."
          ],
          "explanation": "✅ **carbohydrates** ; **give you energy**. (exemple du monde 3)"
        },
        {
          "id": "343f8378-213d-47a4-9822-a0a32c49daea",
          "type": "question",
          "prompt": "Traduis : « Les protéines aident ton corps à grandir. »",
          "answers": [
            "Proteins help your body grow."
          ],
          "explanation": "✅ **help** + your body + verbe sans to. (exemple du monde 3)"
        },
        {
          "id": "28404870-1749-455a-9e8e-1b2d2f98e2f0",
          "type": "question",
          "prompt": "Traduis : « Les fruits et les légumes gardent ton corps en bonne santé. »",
          "answers": [
            "Fruit and vegetables keep your body healthy.",
            "Fruits and vegetables keep your body healthy."
          ],
          "multiline": true,
          "explanation": "✅ **keep your body healthy**. (monde 3)"
        },
        {
          "id": "80e551d2-0e81-4d1f-8f02-60b70529fe31",
          "type": "question",
          "prompt": "Traduis : « À quelle fréquence fais-tu du sport ? »",
          "answers": [
            "How often do you play sport?",
            "How often do you do sport?",
            "How often do you exercise?",
            "How often do you do exercise?",
            "How often do you work out?"
          ],
          "explanation": "✅ une fréquence : **How often** + do + you. (monde 4)"
        },
        {
          "id": "5b5ec59f-3afb-4f44-ac8b-cf5ebaac6274",
          "type": "question",
          "prompt": "Traduis : « Combien de verres d'eau bois-tu par jour ? »",
          "answers": [
            "How many glasses of water do you drink a day?",
            "How many glasses of water do you drink per day?",
            "How many glasses of water do you drink every day?"
          ],
          "multiline": true,
          "explanation": "✅ **glasses** se comptent : **How many**. (exemple du monde 4)"
        },
        {
          "id": "919da4b4-eecf-421b-9c58-ffd4bd3452d9",
          "type": "question",
          "prompt": "Traduis : « Combien d'heures dors-tu par nuit ? »",
          "answers": [
            "How much sleep do you get a night?",
            "How much sleep do you get per night?",
            "How many hours do you sleep a night?",
            "How many hours do you sleep per night?",
            "How much sleep do you usually get a night?"
          ],
          "multiline": true,
          "explanation": "✅ **How much sleep** (sleep ne se compte pas) ou **How many hours**. (exemple du monde 4)"
        },
        {
          "id": "3cdc37da-1162-4066-afe3-26d1796ef3cd",
          "type": "question",
          "prompt": "Traduis : « Est-ce que tu manges des fruits et des légumes tous les jours ? »",
          "answers": [
            "Do you eat fruit and vegetables every day?",
            "Do you eat fruits and vegetables every day?"
          ],
          "multiline": true,
          "explanation": "✅ question sans mot interrogatif : **Do** + you + verbe. (monde 4)"
        },
        {
          "id": "7226e0f2-7a68-4c37-b088-9ab2a7935470",
          "type": "question",
          "prompt": "Traduis : « Je vais au collège à pied. »",
          "answers": [
            "I go to school on foot.",
            "I walk to school."
          ],
          "explanation": "✅ à pied = **on foot**. (monde 4)"
        },
        {
          "id": "29f721d6-98d6-488e-bace-3e8225e2db4b",
          "type": "question",
          "prompt": "Traduis : « Quel genre d'en-cas manges-tu ? »",
          "answers": [
            "What kind of snacks do you eat?",
            "What kind of snack do you eat?"
          ],
          "explanation": "✅ **What kind of** + snacks. (monde 4)"
        },
        {
          "id": "e9550b16-67ab-4821-b872-c3364f3241f0",
          "type": "question",
          "prompt": "Traduis : « Il devrait perdre du poids. »",
          "answers": [
            "He should lose weight."
          ],
          "explanation": "✅ **should** + lose weight. (monde 5)"
        },
        {
          "id": "ee5d24fd-3a73-4c95-8823-e97fa06b70bf",
          "type": "question",
          "prompt": "Traduis : « Il ferait mieux d'arrêter de manger de la malbouffe. »",
          "answers": [
            "He had better stop eating junk food.",
            "He'd better stop eating junk food."
          ],
          "multiline": true,
          "explanation": "✅ **had better** + verbe sans to ; **stop eating**. (exemple du monde 5)"
        },
        {
          "id": "5042c687-a275-4b6d-830e-f353b4e6e650",
          "type": "question",
          "prompt": "Traduis : « Si j'étais lui, je ne grignoterais pas. »",
          "answers": [
            "If I were him, I wouldn't snack."
          ],
          "explanation": "✅ **If I were him, I wouldn't** + verbe. (exemple du monde 5)"
        },
        {
          "id": "8c58d71a-2598-441e-9e78-6a1e485cfaf1",
          "type": "question",
          "prompt": "Traduis : « Tu ne devrais pas manger de malbouffe. »",
          "answers": [
            "You shouldn't eat junk food."
          ],
          "explanation": "✅ **shouldn't** + eat junk food. (monde 5)"
        },
        {
          "id": "b06a4ae9-ac3b-4673-8fa3-3034de1402f9",
          "type": "question",
          "prompt": "Traduis : « Ne bois pas trop de soda ! »",
          "answers": [
            "Don't drink too much soda!"
          ],
          "explanation": "✅ l'impératif négatif : **Don't** + verbe. (monde 5)"
        },
        {
          "id": "6d85f988-b2a8-49bb-b918-97d44a141445",
          "type": "question",
          "prompt": "Traduis : « Tu devrais manger équilibré. »",
          "answers": [
            "You should eat balanced meals."
          ],
          "explanation": "✅ manger équilibré = **eat balanced meals**. (monde 5)"
        },
        {
          "id": "304b72e2-3083-4588-9a2c-1b294fb868e8",
          "type": "question",
          "prompt": "Traduis : « Le rugby, ce n'est pas mon truc. »",
          "answers": [
            "Rugby is not my cup of tea."
          ],
          "explanation": "✅ **not my cup of tea**. (exemple du monde 6)"
        },
        {
          "id": "8cc06b19-d90f-441f-a6a4-333dbbd85ea7",
          "type": "question",
          "prompt": "Traduis : « Les enfants sont toujours pleins d'énergie. »",
          "answers": [
            "The children are always full of beans.",
            "Children are always full of beans.",
            "The children are always full of energy.",
            "Children are always full of energy."
          ],
          "explanation": "✅ **full of beans** (ou full of energy). (exemple du monde 6)"
        }
      ]
    }
  ]
});
