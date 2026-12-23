/* Pack « Will: the future » — anglais 4e (path: 4e/anglais/will-future). Format : voir packs/README.md
   Source: Grammar recap « WILL to talk about the future » (4e) + exercises (will or won't, questions about the
   future). Sentences reworded. The sheet's « nine billion people by 2050 » is replaced by « nearly ten billion »
   (UN World Population Prospects 2024: about 9.7 billion in 2050).
   Syntax in texts: **bold** and [[word|traduction]]. */
window.registerPack({
  "path": "4e/anglais/will-future",
  "format": 1,
  "lang": "en",
  "meta": {
    "title": "Will: the future",
    "description": "Le futur avec will et won't : formes, questions et réponses courtes, les cinq emplois (décision, prédiction, offre, fait certain, refus) et le monde de demain.",
    "icon": "🔮",
    "color": "#EC4899"
  },
  "worlds": [
    {
      "id": 1,
      "title": "Will + verb",
      "subtitle": "Talk about the future",
      "subtitleFr": "Parle du futur avec will",
      "icon": "🚀",
      "color": "#FF5C8A",
      "lesson": {
        "title": "[[The future with will|Le futur avec will]]",
        "points": [
          "Pour parler du **futur** :\n- sujet + **will** + verbe sans to (la base verbale)\n- [[I will cook.|Je cuisinerai.]]",
          "**will** est le même à toutes les personnes, et le verbe ne prend jamais de **-s** :\n- [[He **will cook**.|Il cuisinera.]] (pas *he wills cooks*)",
          "La forme courte de will est **'ll** :\n- I will = **I'll**\n- you will = **you'll**\n- he will = **he'll**\n- she will = **she'll**\n- it will = **it'll**\n- we will = **we'll**\n- they will = **they'll**"
        ],
        "examples": [
          "[[I **will** be at home tomorrow.|Je serai à la maison demain.]]",
          "[[She**'ll** be at the party.|Elle sera à la fête.]]"
        ]
      },
      "exercises": [
        {
          "id": "05faa5cc-3207-4d32-83f7-8e0e3270d96e",
          "type": "match",
          "prompt": "Relie chaque forme longue à sa forme courte.",
          "pairs": [
            {
              "left": "I will",
              "right": "I'll"
            },
            {
              "left": "she will",
              "right": "she'll"
            },
            {
              "left": "it will",
              "right": "it'll"
            },
            {
              "left": "we will",
              "right": "we'll"
            },
            {
              "left": "they will",
              "right": "they'll"
            }
          ],
          "explanation": "✅ **will** devient **'ll** après le sujet :\n- I'll\n- she'll\n- it'll\n- we'll\n- they'll"
        },
        {
          "id": "c97ebc66-1320-4eab-8db2-f2b0b5b26234",
          "type": "mcq",
          "prompt": "Choisis la phrase juste.",
          "options": [
            "He will to bake cookies tomorrow.",
            "He will bakes cookies tomorrow.",
            "He wills bake cookies tomorrow.",
            "He will bake cookies tomorrow."
          ],
          "answer": 3,
          "explanation": "✅ **will** + verbe sans to et sans -s : [[He will bake cookies tomorrow.|Il fera des cookies demain.]]"
        },
        {
          "id": "d1016007-d189-4443-ba5c-d4aee9b30bd7",
          "type": "mcq",
          "prompt": "Quelle est la forme courte de « they will » ?",
          "options": [
            "they're",
            "they'd",
            "they've",
            "they'll"
          ],
          "answer": 3,
          "explanation": "✅ they will = **they'll**. (*they're* = they are)"
        },
        {
          "id": "f084abcc-4b45-49f7-bf2b-8929b7aa8d15",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "My friend ___ be at the party.",
          "answers": [
            "will"
          ],
          "explanation": "✅ **will** + be : [[My friend will be at the party.|Mon ami sera à la fête.]]"
        },
        {
          "id": "46d37700-b08a-43e8-85ea-4a04dbbf2240",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Let's sit down: the film ___ start soon.",
          "answers": [
            "will"
          ],
          "explanation": "✅ **will start** : [[The film will start soon.|Le film va bientôt commencer.]]",
          "hint": "Le film commence dans quelques minutes."
        },
        {
          "id": "5f54a04e-fd21-42ce-8901-df26ac036404",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "We",
            "will",
            "have",
            "a",
            "test",
            "next",
            "week",
            "."
          ],
          "translation": "Nous aurons un contrôle la semaine prochaine.",
          "explanation": "✅ Sujet + **will** + verbe ; **next week** à la fin : [[We will have a test next week.|Nous aurons un contrôle la semaine prochaine.]]"
        },
        {
          "id": "9b7058c5-8d23-44bc-9cf2-e78f31e7366f",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "It'll",
            "be",
            "midnight",
            "in",
            "ten",
            "minutes",
            "."
          ],
          "translation": "Il sera minuit dans dix minutes.",
          "explanation": "✅ **It'll** = it will : [[It'll be midnight in ten minutes.|Il sera minuit dans dix minutes.]]"
        },
        {
          "id": "ed3ae6a9-064a-4501-9e58-75dba7218b62",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "She",
            "will",
            "plays",
            "tennis",
            "tomorrow",
            "."
          ],
          "wrongIndex": 2,
          "correction": "play",
          "explanation": "✅ Après **will**, le verbe ne prend pas de -s : [[She will play tennis tomorrow.|Elle jouera au tennis demain.]]"
        },
        {
          "id": "186312e8-bc01-4e68-86bb-e2a32105b363",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Tom",
            "wills",
            "be",
            "twenty",
            "next",
            "month",
            "."
          ],
          "wrongIndex": 1,
          "correction": "will",
          "explanation": "✅ **will** ne prend jamais de -s : [[Tom will be twenty next month.|Tom aura vingt ans le mois prochain.]]"
        },
        {
          "id": "fd2d0358-dcf1-4564-8e1e-03ef33ddde96",
          "type": "question",
          "prompt": "Traduis : « Je serai à la maison demain. »",
          "answers": [
            "I will be at home tomorrow.",
            "I will be home tomorrow.",
            "Tomorrow, I will be at home.",
            "Tomorrow I will be home."
          ],
          "explanation": "✅ [[I will be at home tomorrow.|Je serai à la maison demain.]] (I'll = I will)"
        }
      ]
    },
    {
      "id": 2,
      "title": "Won't",
      "subtitle": "The negative form",
      "subtitleFr": "La forme négative : won't",
      "icon": "🚫",
      "color": "#FF8A3D",
      "lesson": {
        "title": "[[Will not = won't|La négation du futur]]",
        "points": [
          "Négation : sujet + **won't** + verbe sans to.",
          "**won't** est la forme courte de **will not** (pas *willn't*).",
          "**won't** est le même à toutes les personnes :\n- [[I won't come.|Je ne viendrai pas.]]\n- [[He won't come.|Il ne viendra pas.]]"
        ],
        "examples": [
          "[[I'm sick, so I **won't** be at school tomorrow.|Je suis malade, donc je ne serai pas à l'école demain.]]",
          "[[There **won't** be enough food for everyone.|Il n'y aura pas assez de nourriture pour tout le monde.]]"
        ]
      },
      "exercises": [
        {
          "id": "9b457d1d-a366-4e12-800d-01b36a545f24",
          "type": "mcq",
          "prompt": "« won't » est la forme courte de…",
          "options": [
            "was not",
            "will not",
            "want not",
            "would not"
          ],
          "answer": 1,
          "explanation": "✅ **won't** = **will not**."
        },
        {
          "id": "e01f2375-c3d5-47e8-bee2-c1a2df6a9390",
          "type": "match",
          "prompt": "Relie chaque phrase à sa traduction.",
          "pairs": [
            {
              "left": "I'll come.",
              "right": "Je viendrai."
            },
            {
              "left": "I won't come.",
              "right": "Je ne viendrai pas."
            },
            {
              "left": "It will rain.",
              "right": "Il pleuvra."
            },
            {
              "left": "It won't rain.",
              "right": "Il ne pleuvra pas."
            }
          ],
          "explanation": "✅ **will** = oui ; **won't** = non :\n- I'll come = je viendrai\n- I won't come = je ne viendrai pas"
        },
        {
          "id": "94315642-2f2b-4c70-a42b-e8feed135733",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "I'm sick, so I ___ be at school tomorrow.",
          "answers": [
            "won't",
            "will not"
          ],
          "explanation": "✅ Je suis malade : **won't** : [[I'm sick, so I won't be at school tomorrow.|Je suis malade, donc je ne serai pas à l'école demain.]]"
        },
        {
          "id": "e22cd2d1-ce89-4a78-b3a0-30095c7ed041",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "My brother is very angry: he ___ speak to me.",
          "answers": [
            "won't",
            "will not"
          ],
          "explanation": "✅ Il est en colère : il **won't** speak : [[My brother is very angry: he won't speak to me.|Mon frère est très en colère : il ne me parlera pas.]]"
        },
        {
          "id": "68107854-ac3b-4fc2-8b88-39d741de37e8",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "There ___ be enough food for everyone.",
          "answers": [
            "won't",
            "will not"
          ],
          "explanation": "✅ **There won't be** = il n'y aura pas : [[There won't be enough food for everyone.|Il n'y aura pas assez de nourriture pour tout le monde.]]",
          "hint": "Il n'y aura pas…"
        },
        {
          "id": "30023c7a-f9d0-4f19-ae01-1c1fec288927",
          "type": "question",
          "prompt": "Mets à la forme négative : « She will come to the party. »",
          "answers": [
            "She won't come to the party."
          ],
          "explanation": "✅ **will** → **won't** : [[She won't come to the party.|Elle ne viendra pas à la fête.]]"
        },
        {
          "id": "f2a25778-6c3f-46fa-b9e6-278e74a8049c",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "He",
            "won't",
            "comes",
            "tomorrow",
            "."
          ],
          "wrongIndex": 2,
          "correction": "come",
          "explanation": "✅ Après **won't**, le verbe ne prend pas de -s : [[He won't come tomorrow.|Il ne viendra pas demain.]]"
        },
        {
          "id": "9a604d6a-86fe-42a3-bde8-baaeb0e7bf9b",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "We",
            "willn't",
            "play",
            "football",
            "on",
            "Saturday",
            "."
          ],
          "wrongIndex": 1,
          "correction": "won't",
          "explanation": "✅ *willn't* n'existe pas : will not = **won't** : [[We won't play football on Saturday.|Nous ne jouerons pas au football samedi.]]"
        },
        {
          "id": "feca3699-dd57-40a6-9c35-0a0989372259",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "They",
            "won't",
            "come",
            "to",
            "the",
            "party",
            "."
          ],
          "translation": "Ils ne viendront pas à la fête.",
          "explanation": "✅ Sujet + **won't** + verbe : [[They won't come to the party.|Ils ne viendront pas à la fête.]]"
        },
        {
          "id": "f25a0b7c-0728-44f0-8d1a-c3e8e8656c6d",
          "type": "question",
          "prompt": "Traduis : « Il ne pleuvra pas demain. »",
          "answers": [
            "It won't rain tomorrow."
          ],
          "explanation": "✅ **won't** + rain : [[It won't rain tomorrow.|Il ne pleuvra pas demain.]]"
        }
      ]
    },
    {
      "id": 3,
      "title": "Will you…? Yes, I will.",
      "subtitle": "Questions and short answers",
      "subtitleFr": "Les questions et les réponses courtes",
      "icon": "❓",
      "color": "#F5B700",
      "lesson": {
        "title": "[[Ask about the future|Poser une question sur le futur]]",
        "points": [
          "Question : **Will** + sujet + verbe + ? :\n- [[Will you come?|Est-ce que tu viendras ?]]",
          "Réponse courte : on reprend **will** ou **won't** :\n- [[Yes, I will.|Oui.]]\n- [[No, I won't.|Non.]]",
          "Pas de forme courte à la fin d'une réponse : **Yes, I will** (pas *Yes, I'll*).",
          "Avec un mot interrogatif : mot + **will** + sujet + verbe :\n- [[When will we have our next test?|Quand aurons-nous notre prochain contrôle ?]]"
        ],
        "examples": [
          "[[**Will** your friend be at the party? — Yes, she **will**.|Est-ce que ton amie sera à la fête ? — Oui.]]",
          "[[**Will** it rain tomorrow? — No, it **won't**.|Est-ce qu'il pleuvra demain ? — Non.]]"
        ]
      },
      "exercises": [
        {
          "id": "5e46d915-32e6-43a7-a247-528c2482fc90",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Will",
            "your",
            "friend",
            "be",
            "at",
            "the",
            "party",
            "?"
          ],
          "translation": "Est-ce que ton ami(e) sera à la fête ?",
          "explanation": "✅ **Will** + sujet + verbe : [[Will your friend be at the party?|Est-ce que ton ami(e) sera à la fête ?]]"
        },
        {
          "id": "0edfe213-3319-4ada-82af-41b777644525",
          "type": "mcq",
          "prompt": "« Will you be thirteen next month? » — Oui. Que réponds-tu ?",
          "options": [
            "Yes, I'll.",
            "Yes, I will.",
            "Yes, I am.",
            "Yes, I do."
          ],
          "answer": 1,
          "explanation": "✅ On reprend **will**, sans forme courte : **Yes, I will.**"
        },
        {
          "id": "463eca54-192a-42e8-b398-1a0c262cf29d",
          "type": "mcq",
          "prompt": "« Will they come tomorrow? » — Non. Que réponds-tu ?",
          "options": [
            "No, they don't.",
            "No, they willn't.",
            "No, they aren't.",
            "No, they won't."
          ],
          "answer": 3,
          "explanation": "✅ On reprend **won't** : **No, they won't.**"
        },
        {
          "id": "27982c4e-1388-4cea-add3-3dfd5c84c940",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Will you be thirteen next month? — Yes, I ___.",
          "answers": [
            "will"
          ],
          "explanation": "✅ Réponse courte : **Yes, I will.** (pas *Yes, I'll*)"
        },
        {
          "id": "ced67742-8df2-4537-9881-5552dce41b15",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Will it rain tomorrow? — No, it ___.",
          "answers": [
            "won't",
            "will not"
          ],
          "explanation": "✅ Réponse courte négative : **No, it won't.**"
        },
        {
          "id": "95f4e6c7-0bce-4deb-b3ff-66c20585004e",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "___ you marry me? — Yes, I will!",
          "answers": [
            "Will"
          ],
          "explanation": "✅ Question : **Will** + sujet + verbe : [[Will you marry me? — Yes, I will!|Veux-tu m'épouser ? — Oui !]]"
        },
        {
          "id": "a68b56fc-900b-4247-90d4-e562146f396b",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "What time ___ the sun rise tomorrow morning?",
          "answers": [
            "will"
          ],
          "explanation": "✅ Mot interrogatif + **will** + sujet : [[What time will the sun rise tomorrow morning?|À quelle heure le soleil se lèvera-t-il demain matin ?]]"
        },
        {
          "id": "4caaf55b-3b38-4afd-b248-8527bcd73882",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Will",
            "she",
            "comes",
            "to",
            "the",
            "party",
            "?"
          ],
          "wrongIndex": 2,
          "correction": "come",
          "explanation": "✅ **Will** + sujet + verbe sans -s : [[Will she come to the party?|Est-ce qu'elle viendra à la fête ?]]"
        },
        {
          "id": "421edb8f-c386-40b5-ade4-7c8e5b6a2ffa",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "When",
            "will",
            "we",
            "have",
            "our",
            "next",
            "test",
            "?"
          ],
          "translation": "Quand aurons-nous notre prochain contrôle ?",
          "explanation": "✅ **When** + **will** + sujet + verbe : [[When will we have our next test?|Quand aurons-nous notre prochain contrôle ?]]"
        },
        {
          "id": "80df1bce-2530-4bc6-98b5-d8e5066d64e9",
          "type": "question",
          "prompt": "Traduis : « Est-ce que tu viendras à la fête ? »",
          "answers": [
            "Will you come to the party?"
          ],
          "explanation": "✅ **Will** + you + come : [[Will you come to the party?|Est-ce que tu viendras à la fête ?]]"
        }
      ]
    },
    {
      "id": 4,
      "title": "Five uses of will",
      "subtitle": "When do we use will?",
      "subtitleFr": "Quand emploie-t-on will ?",
      "icon": "🧭",
      "color": "#2EC27E",
      "lesson": {
        "title": "[[Why will?|Pourquoi will ?]]",
        "points": [
          "On emploie **will** pour :\n1. une **décision** prise sur le moment\n2. une **prédiction**, un avis sur le futur\n3. une **offre** ou une **demande** polie\n4. un **fait futur** certain\n5. un **refus** (avec won't)",
          "Pour une prédiction :\n- [[I think|je pense que]]\n- [[I'm sure|je suis sûr(e) que]]\n- [[probably|probablement]], après will : it will **probably** rain",
          "Un refus peut venir d'une chose : [[The car **won't** start.|La voiture ne veut pas démarrer.]]"
        ],
        "examples": [
          "[[At the restaurant: I**'ll** have chicken with chips.|Au restaurant : je vais prendre du poulet avec des frites.]]",
          "[[I**'ll** carry that bag for you.|Je vais te porter ce sac.]]",
          "[[**Will** you open the window, please?|Peux-tu ouvrir la fenêtre, s'il te plaît ?]]"
        ]
      },
      "exercises": [
        {
          "id": "0d706d03-1143-4c94-a1ad-766ed7e01416",
          "type": "sort",
          "prompt": "Range ces phrases : décision, offre ou refus ?",
          "categories": [
            {
              "id": "decision",
              "label": "⚡ décision"
            },
            {
              "id": "offer",
              "label": "🤝 offre"
            },
            {
              "id": "refusal",
              "label": "🚫 refus"
            }
          ],
          "items": [
            {
              "text": "I'll have the fish, please.",
              "cat": "decision"
            },
            {
              "text": "OK, I'll take the red T-shirt.",
              "cat": "decision"
            },
            {
              "text": "Those bags look heavy: I'll help you.",
              "cat": "offer"
            },
            {
              "text": "I'll carry that box for you.",
              "cat": "offer"
            },
            {
              "text": "The car won't start.",
              "cat": "refusal"
            },
            {
              "text": "My little sister won't eat her vegetables.",
              "cat": "refusal"
            }
          ],
          "explanation": "✅ Les emplois :\n- **décision** : on choisit sur le moment (I'll have…)\n- **offre** : on propose son aide (I'll help you)\n- **refus** : quelqu'un ou quelque chose ne veut pas (won't)"
        },
        {
          "id": "339f74cb-5788-4350-930d-64b309012757",
          "type": "sort",
          "prompt": "Range ces phrases : prédiction ou fait certain ?",
          "categories": [
            {
              "id": "prediction",
              "label": "🔮 prédiction"
            },
            {
              "id": "fact",
              "label": "📅 fait certain"
            }
          ],
          "items": [
            {
              "text": "I think it will rain tomorrow.",
              "cat": "prediction"
            },
            {
              "text": "I'm sure you'll win the match.",
              "cat": "prediction"
            },
            {
              "text": "People will probably live longer.",
              "cat": "prediction"
            },
            {
              "text": "The sun will rise at six tomorrow morning.",
              "cat": "fact"
            },
            {
              "text": "She will be twenty next month.",
              "cat": "fact"
            },
            {
              "text": "It will be midnight in ten minutes.",
              "cat": "fact"
            }
          ],
          "explanation": "✅ Une **prédiction** est un avis (I think, I'm sure, probably). Un **fait certain** arrivera de toute façon."
        },
        {
          "id": "51292153-37ba-4f37-9153-528e98ef5c8f",
          "type": "mcq",
          "prompt": "« I'll carry that bag for you. » : c'est…",
          "options": [
            "un fait certain",
            "un refus",
            "une prédiction",
            "une offre"
          ],
          "answer": 3,
          "explanation": "✅ On propose son aide : c'est une **offre**. [[I'll carry that bag for you.|Je vais te porter ce sac.]]"
        },
        {
          "id": "e2388e73-bae3-433a-bb92-7ef1d0b39e0e",
          "type": "mcq",
          "prompt": "« Will you open the window, please? » : c'est…",
          "options": [
            "un refus",
            "un fait certain",
            "une demande polie",
            "une prédiction"
          ],
          "answer": 2,
          "explanation": "✅ **Will you…, please?** = une **demande** polie : [[Will you open the window, please?|Peux-tu ouvrir la fenêtre, s'il te plaît ?]]"
        },
        {
          "id": "49d7cb1b-0a2d-47b9-a58e-ab888d66e7e6",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Mum, ___ you help me with my homework, please?",
          "answers": [
            "will"
          ],
          "explanation": "✅ Demande polie : **Will you…, please?** [[Mum, will you help me with my homework, please?|Maman, peux-tu m'aider à faire mes devoirs, s'il te plaît ?]]"
        },
        {
          "id": "ed733817-283c-4bba-a906-4cf1b03642e9",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Look at the blue sky! I think it ___ rain today.",
          "answers": [
            "won't",
            "will not"
          ],
          "explanation": "✅ Le ciel est bleu : **won't** : [[I think it won't rain today.|Je pense qu'il ne pleuvra pas aujourd'hui.]]"
        },
        {
          "id": "918cef35-bce1-4ca6-81c1-7b836a70d2d7",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "It",
            "will",
            "probably",
            "rain",
            "tomorrow",
            "."
          ],
          "translation": "Il pleuvra probablement demain.",
          "explanation": "✅ **probably** se place après **will** : [[It will probably rain tomorrow.|Il pleuvra probablement demain.]]",
          "distractors": [
            "probable"
          ]
        },
        {
          "id": "0e393811-016a-4214-8183-4542997dfbe5",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "think",
            "it",
            "won't",
            "rains",
            "today",
            "."
          ],
          "wrongIndex": 4,
          "correction": "rain",
          "explanation": "✅ Après **won't**, le verbe ne prend pas de -s : [[I think it won't rain today.|Je pense qu'il ne pleuvra pas aujourd'hui.]]"
        },
        {
          "id": "8f35d881-5cf8-473c-97d0-6a66bf8cf330",
          "type": "question",
          "prompt": "Au restaurant, tu choisis sur le moment. Traduis : « Je vais prendre du poulet avec des frites. »",
          "answers": [
            "I'll have chicken with chips.",
            "I'll have chicken with fries.",
            "I'll have chicken and chips."
          ],
          "explanation": "✅ Décision sur le moment : **I'll have…** [[I'll have chicken with chips.|Je vais prendre du poulet avec des frites.]]"
        },
        {
          "id": "2b87b871-f504-49e6-83d0-23afbeb294b4",
          "type": "question",
          "prompt": "Traduis : « Je vais te porter ce sac. »",
          "answers": [
            "I'll carry that bag for you.",
            "I'll carry this bag for you."
          ],
          "explanation": "✅ Une offre : **I'll** + verbe : [[I'll carry that bag for you.|Je vais te porter ce sac.]]"
        },
        {
          "id": "582b554b-ec8e-47cf-a9b3-353307b0ef9c",
          "type": "question",
          "prompt": "Traduis : « Elle aura vingt ans le mois prochain. »",
          "answers": [
            "She will be twenty next month.",
            "She will be 20 next month."
          ],
          "explanation": "✅ L'âge se dit avec **be** : [[She will be twenty next month.|Elle aura vingt ans le mois prochain.]]",
          "hint": "avoir … ans = be …"
        }
      ]
    },
    {
      "id": 5,
      "title": "Will or won't?",
      "subtitle": "Choose the right word",
      "subtitleFr": "Choisis will ou won't",
      "icon": "⚖️",
      "color": "#00B8D9",
      "lesson": {
        "title": "[[Yes or no?|Oui ou non ?]]",
        "points": [
          "Lis toute la phrase : elle dit si l'action aura lieu.\n- oui → **will**\n- non → **won't**",
          "Les indices d'un **won't** :\n- [[I'm sick|je suis malade]]\n- [[he's very angry|il est très en colère]]"
        ],
        "examples": [
          "[[Maybe it **will** rain tomorrow, and maybe it **won't**.|Peut-être qu'il pleuvra demain, et peut-être pas.]]"
        ]
      },
      "exercises": [
        {
          "id": "649d2550-839c-4ff0-a0d9-5f734d2c3896",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Those boxes look heavy. I ___ help you.",
          "answers": [
            "will",
            "'ll"
          ],
          "explanation": "✅ Une offre : **I'll help you** : [[I'll help you.|Je vais t'aider.]]"
        },
        {
          "id": "8b0e36b4-f8ec-4ddd-9346-06fcdaacd178",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "It's Peter. I'm sick, so I ___ go to school today.",
          "answers": [
            "won't",
            "will not"
          ],
          "explanation": "✅ Il est malade : **won't** : [[I'm sick, so I won't go to school today.|Je suis malade, donc je n'irai pas à l'école aujourd'hui.]]"
        },
        {
          "id": "08b35b3a-89c0-4387-b503-d0ae73c0d9a7",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "It's late: it ___ be midnight in ten minutes.",
          "answers": [
            "will"
          ],
          "explanation": "✅ Un fait certain : **will** : [[It will be midnight in ten minutes.|Il sera minuit dans dix minutes.]]"
        },
        {
          "id": "234d91b1-9e46-4850-8ba8-b42358b9e3ca",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Our train ___ leave in ten minutes. Hurry up!",
          "answers": [
            "will"
          ],
          "explanation": "✅ Un fait certain, à l'heure prévue : **will** : [[Our train will leave in ten minutes.|Notre train partira dans dix minutes.]]"
        },
        {
          "id": "426fbd4a-39a8-45fc-b67e-75ce09d523e4",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Are you ready to order? — Yes, I ___ have a pizza, please.",
          "answers": [
            "will"
          ],
          "explanation": "✅ Une décision sur le moment : **I will have**… [[Yes, I will have a pizza, please.|Oui, je vais prendre une pizza, s'il vous plaît.]]"
        },
        {
          "id": "b001f951-c47f-47d8-8c95-83dd5e26faea",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Maybe it will rain tomorrow, and maybe it ___.",
          "answers": [
            "won't"
          ],
          "explanation": "✅ **will**, puis le contraire **won't** : [[Maybe it will rain tomorrow, and maybe it won't.|Peut-être qu'il pleuvra demain, et peut-être pas.]]"
        },
        {
          "id": "136e8da1-a8f4-4e10-81c9-63b8509ec928",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Oh no! The car ___ start!",
          "answers": [
            "won't",
            "will not"
          ],
          "explanation": "✅ Un refus : **won't** : [[The car won't start.|La voiture ne veut pas démarrer.]]"
        },
        {
          "id": "f6de3830-7870-4897-9c65-efb4acd2bab9",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "Do you think people ___ live on the Moon in the future?",
          "answers": [
            "will"
          ],
          "explanation": "✅ Une prédiction : **will** : [[Do you think people will live on the Moon in the future?|Penses-tu que les gens vivront sur la Lune dans le futur ?]]"
        },
        {
          "id": "1dda3c52-14db-4c98-adcb-b180d39a0b4f",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I'm",
            "sick",
            ",",
            "so",
            "I",
            "will",
            "go",
            "to",
            "school",
            "today",
            "."
          ],
          "wrongIndex": 5,
          "correction": "won't",
          "explanation": "✅ Il est malade, donc il n'ira pas : **won't** : [[I'm sick, so I won't go to school today.|Je suis malade, donc je n'irai pas à l'école aujourd'hui.]]"
        },
        {
          "id": "2ea24087-1503-4050-bdbf-485dfad6a30d",
          "type": "question",
          "prompt": "Traduis : « Peut-être qu'il pleuvra demain, et peut-être pas. »",
          "answers": [
            "Maybe it will rain tomorrow, and maybe it won't.",
            "Perhaps it will rain tomorrow, and perhaps it won't."
          ],
          "explanation": "✅ **will**, puis **won't** sans verbe : [[Maybe it will rain tomorrow, and maybe it won't.|Peut-être qu'il pleuvra demain, et peut-être pas.]]",
          "multiline": true
        }
      ]
    },
    {
      "id": 6,
      "title": "The future",
      "subtitle": "What will the world be like?",
      "subtitleFr": "Comment sera le monde de demain ?",
      "icon": "🛸",
      "color": "#3D7BFF",
      "lesson": {
        "title": "[[Imagine the future|Imagine le futur]]",
        "points": [
          "Pour situer dans le futur :\n- [[in the future|dans le futur]]\n- [[by 2050|d'ici 2050]]",
          "Des idées pour demain :\n- [[flying cars|des voitures volantes]]\n- [[robots|des robots]]\n- [[live on other planets|vivre sur d'autres planètes]]\n- [[live longer|vivre plus longtemps]]\n- [[eat insects|manger des insectes]]\n- [[lab meat|la viande de laboratoire]]",
          "Pour donner ton avis :\n- [[I think people will…|Je pense que les gens vont…]]\n- [[I don't think we will…|Je ne pense pas que nous allons…]]"
        ],
        "examples": [
          "[[By 2050, there **will** be nearly ten billion people on Earth.|D'ici 2050, il y aura presque dix milliards d'habitants sur Terre.]]",
          "[[In the future, people **will** eat insects or lab meat.|Dans le futur, les gens mangeront des insectes ou de la viande de laboratoire.]]"
        ]
      },
      "exercises": [
        {
          "id": "54833903-d9fd-49cf-9a5e-97528a8801ff",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "flying cars",
              "right": "des voitures volantes"
            },
            {
              "left": "lab meat",
              "right": "la viande de laboratoire"
            },
            {
              "left": "insects",
              "right": "des insectes"
            },
            {
              "left": "live longer",
              "right": "vivre plus longtemps"
            },
            {
              "left": "daily life",
              "right": "la vie quotidienne"
            }
          ],
          "explanation": "✅ Les mots du futur :\n- **flying cars** = des voitures volantes\n- **lab meat** = la viande de laboratoire\n- **daily life** = la vie quotidienne"
        },
        {
          "id": "32c0feea-9bab-4704-b42e-debe4a3a4795",
          "type": "mcq",
          "prompt": "Comment dit-on « d'ici 2050 » ?",
          "options": [
            "since 2050",
            "for 2050",
            "in 2050",
            "by 2050"
          ],
          "answer": 3,
          "explanation": "✅ **by 2050** = d'ici 2050 (au plus tard en 2050)."
        },
        {
          "id": "8dc9b9d7-5f51-4444-99dd-835154a1386f",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Do",
            "you",
            "think",
            "we",
            "will",
            "have",
            "flying",
            "cars",
            "?"
          ],
          "translation": "Penses-tu que nous aurons des voitures volantes ?",
          "explanation": "✅ [[Do you think we will have flying cars?|Penses-tu que nous aurons des voitures volantes ?]]"
        },
        {
          "id": "87a68bf6-953d-4ed4-85df-84cc1b84c77b",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Robots",
            "will",
            "be",
            "part",
            "of",
            "our",
            "daily",
            "life",
            "."
          ],
          "translation": "Les robots feront partie de notre vie quotidienne.",
          "explanation": "✅ **be part of** = faire partie de : [[Robots will be part of our daily life.|Les robots feront partie de notre vie quotidienne.]]"
        },
        {
          "id": "2abc77f0-9c86-476a-bdb4-e67ce12fd078",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "In the future, people ___ probably eat insects or lab meat.",
          "answers": [
            "will"
          ],
          "explanation": "✅ **will** + probably : [[In the future, people will probably eat insects or lab meat.|Dans le futur, les gens mangeront probablement des insectes ou de la viande de laboratoire.]]"
        },
        {
          "id": "15ed48d8-762a-4726-ad28-1e51e62a2425",
          "type": "fill",
          "prompt": "Complète avec un mot.",
          "sentence": "What ___ schools be like in the future?",
          "answers": [
            "will"
          ],
          "explanation": "✅ **What will… be like?** = comment sera… ? [[What will schools be like in the future?|Comment seront les écoles dans le futur ?]]"
        },
        {
          "id": "f57b8bfd-e462-4e49-b4a9-69f684360786",
          "type": "mcq",
          "prompt": "Traduis : « Est-ce que les gens liront encore des livres ? »",
          "options": [
            "Will people still reads books?",
            "Do people still read books?",
            "Will people still to read books?",
            "Will people still read books?"
          ],
          "answer": 3,
          "explanation": "✅ **Will** + sujet + verbe sans -s : [[Will people still read books?|Est-ce que les gens liront encore des livres ?]]"
        },
        {
          "id": "4ac2833c-afeb-429a-abb6-4dc655586eba",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Cities",
            "will",
            "are",
            "bigger",
            "in",
            "the",
            "future",
            "."
          ],
          "wrongIndex": 2,
          "correction": "be",
          "explanation": "✅ Après **will**, on met **be** : [[Cities will be bigger in the future.|Les villes seront plus grandes dans le futur.]]"
        },
        {
          "id": "448eaa0c-5c9e-4724-bc69-34d14f02e0db",
          "type": "question",
          "prompt": "Traduis : « Dans le futur, les gens vivront plus longtemps. »",
          "answers": [
            "In the future, people will live longer.",
            "People will live longer in the future."
          ],
          "explanation": "✅ **will live longer** : [[In the future, people will live longer.|Dans le futur, les gens vivront plus longtemps.]]"
        },
        {
          "id": "178d15d6-7869-4d39-99fa-50725f732fce",
          "type": "question",
          "prompt": "Traduis : « Je pense que nous vivrons sur d'autres planètes. »",
          "answers": [
            "I think we will live on other planets.",
            "I think that we will live on other planets."
          ],
          "explanation": "✅ **I think** + we will : [[I think we will live on other planets.|Je pense que nous vivrons sur d'autres planètes.]]"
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
          "Le temps :\n- demain matin = **tomorrow morning** (pas *tomorrow in the morning*)\n- le mois prochain = **next month** (pas *the next month*)\n- bientôt = **soon**\n- dans dix minutes = **in ten minutes**\n- ➕ Extra : ce soir = **tonight**",
          "Donner son avis :\n- je pense que = **I think**\n- je suis sûr(e) que = **I'm sure**\n- probablement = **probably**, après will\n- peut-être = **maybe**",
          "avoir … ans = **be** … : [[She will be twenty.|Elle aura vingt ans.]] (pas *have twenty years*)",
          "Le futur :\n- dans le futur = **in the future**\n- des voitures volantes = **flying cars**\n- la viande de laboratoire = **lab meat**\n- la vie quotidienne = **daily life**"
        ],
        "examples": [
          "[[It will **probably** rain **tomorrow morning**.|Il pleuvra probablement demain matin.]]"
        ]
      },
      "exercises": [
        {
          "id": "2113fdee-22e7-467e-941f-e85242591b31",
          "type": "question",
          "prompt": "Comment dit-on « demain matin » en anglais ?",
          "answers": [
            "tomorrow morning"
          ],
          "explanation": "✅ **tomorrow morning** = demain matin."
        },
        {
          "id": "f43b21b9-2699-4a01-a656-6bfef6879b09",
          "type": "question",
          "prompt": "Comment dit-on « le mois prochain » en anglais ?",
          "answers": [
            "next month"
          ],
          "explanation": "✅ **next month**, sans the : [[She will be twenty next month.|Elle aura vingt ans le mois prochain.]]"
        },
        {
          "id": "7f151059-1b0a-4783-a106-8e0c49f99342",
          "type": "question",
          "prompt": "➕ Extra : comment dit-on « ce soir » en anglais ?",
          "answers": [
            "tonight",
            "this evening"
          ],
          "explanation": "✅ **tonight** = ce soir."
        },
        {
          "id": "1d3f86ed-6507-44b3-ae1b-5d8b6a857ff1",
          "type": "question",
          "prompt": "Comment dit-on « probablement » en anglais ?",
          "answers": [
            "probably"
          ],
          "explanation": "✅ **probably**, après will : [[It will probably rain.|Il pleuvra probablement.]]"
        },
        {
          "id": "c86d736f-a1c5-49c8-995e-de56d9eef01e",
          "type": "question",
          "prompt": "Comment dit-on « je suis sûr que » en anglais ?",
          "answers": [
            "I'm sure",
            "I'm sure that"
          ],
          "explanation": "✅ **I'm sure** (that) : [[I'm sure you'll win.|Je suis sûr que tu gagneras.]]"
        },
        {
          "id": "a3a5e1cd-7f7e-4a80-b2c1-33571afc07a8",
          "type": "question",
          "prompt": "Comment dit-on « dans le futur » en anglais ?",
          "answers": [
            "in the future"
          ],
          "explanation": "✅ **in the future** = dans le futur."
        },
        {
          "id": "0794b49b-b846-4ee5-b520-8add0c0e122b",
          "type": "question",
          "prompt": "Comment dit-on « la viande de laboratoire » en anglais ?",
          "answers": [
            "lab meat",
            "laboratory meat"
          ],
          "explanation": "✅ **lab meat** = la viande de laboratoire."
        },
        {
          "id": "84146fab-1367-4e80-a0b7-9c552c2df503",
          "type": "mcq",
          "prompt": "Traduis : « Elle aura vingt ans le mois prochain. »",
          "options": [
            "She will has twenty next month.",
            "She will be twenty the next month.",
            "She will have twenty years next month.",
            "She will be twenty next month."
          ],
          "answer": 3,
          "explanation": "✅ avoir … ans = **be** …, et **next month** sans the."
        },
        {
          "id": "51b43761-e3c6-4cdf-b587-159f3160bd00",
          "type": "mcq",
          "prompt": "Comment dit-on « des voitures volantes » ?",
          "options": [
            "flight cars",
            "fly cars",
            "flying cars",
            "cars flying"
          ],
          "answer": 2,
          "explanation": "✅ L'adjectif se met avant le nom : **flying cars**."
        },
        {
          "id": "e79156c9-08c2-4c6b-a6f6-ba6d65322c38",
          "type": "mcq",
          "prompt": "Traduis : « Il pleuvra probablement demain matin. »",
          "options": [
            "It wills probably rain tomorrow morning.",
            "It will probably rain tomorrow in the morning.",
            "It will rain probable tomorrow morning.",
            "It will probably rain tomorrow morning."
          ],
          "answer": 3,
          "explanation": "✅ **probably** après will, et **tomorrow morning** = demain matin."
        }
      ]
    },
    {
      "id": 7,
      "title": "Boss: Translate!",
      "subtitle": "Will test",
      "subtitleFr": "Le contrôle : traduis en anglais",
      "icon": "👑",
      "color": "#E5383B",
      "lesson": {
        "title": "[[Boss: translate!|Boss : traduis !]]",
        "points": [
          "Avec ce que tu as appris, traduis correctement les phrases ci-dessous en anglais. Une seule chance par phrase !",
          "Vérifie chaque phrase :\n- **will** / **won't** + verbe sans to et sans -s\n- question : **Will** + sujet + verbe ?\n- réponse courte : **Yes, I will.** / **No, I won't.**\n- **probably** après will"
        ],
        "examples": [
          "[[I think it **won't** rain today.|Je pense qu'il ne pleuvra pas aujourd'hui.]]",
          "[[**Will** you come to the party? — Yes, I **will**.|Est-ce que tu viendras à la fête ? — Oui.]]"
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "0b45e5a8-fc97-4a7c-8e51-670a04d72efe",
          "type": "question",
          "prompt": "Traduis : « Je serai à la maison demain. »",
          "answers": [
            "I will be at home tomorrow.",
            "I will be home tomorrow.",
            "Tomorrow, I will be at home."
          ],
          "explanation": "✅ **will** + be. (monde 1)"
        },
        {
          "id": "1f9ed921-daa8-4a2b-86aa-6c3891d8a991",
          "type": "question",
          "prompt": "Traduis : « Mon ami sera à la fête. »",
          "answers": [
            "My friend will be at the party."
          ],
          "explanation": "✅ **will** + be. (monde 1)"
        },
        {
          "id": "6d5ed37d-ea0b-4021-b672-781930a9f201",
          "type": "question",
          "prompt": "Traduis : « Le film va bientôt commencer. »",
          "answers": [
            "The film will start soon.",
            "The movie will start soon.",
            "The film will begin soon."
          ],
          "explanation": "✅ **will start** ; bientôt = **soon**. (monde 1)"
        },
        {
          "id": "4e8a8631-a0ab-4d8d-8bf2-e71348fe74e5",
          "type": "question",
          "prompt": "Traduis : « Nous aurons un contrôle la semaine prochaine. »",
          "answers": [
            "We will have a test next week."
          ],
          "explanation": "✅ **will have** ; **next week** à la fin. (monde 1)"
        },
        {
          "id": "2bcf236e-66af-4142-86f7-99ea5ca6ce30",
          "type": "question",
          "prompt": "Traduis : « Il sera minuit dans dix minutes. »",
          "answers": [
            "It will be midnight in ten minutes.",
            "It will be midnight in 10 minutes."
          ],
          "explanation": "✅ **It will be** ; dans dix minutes = **in ten minutes**. (monde 1)"
        },
        {
          "id": "e8539fcd-23c4-4abf-b83e-79e625084e33",
          "type": "question",
          "prompt": "Traduis : « Je ne serai pas à l'école demain. »",
          "answers": [
            "I won't be at school tomorrow."
          ],
          "explanation": "✅ **won't** + be. (monde 2)"
        },
        {
          "id": "0a62fed6-be00-44b9-8cd5-3894f029d0fb",
          "type": "question",
          "prompt": "Traduis : « Il ne pleuvra pas demain. »",
          "answers": [
            "It won't rain tomorrow."
          ],
          "explanation": "✅ **won't** + rain. (monde 2)"
        },
        {
          "id": "70c76ef7-237b-4e1d-8e7d-e65ee7cc1617",
          "type": "question",
          "prompt": "Traduis : « Mon frère est très en colère : il ne me parlera pas. »",
          "answers": [
            "My brother is very angry: he won't speak to me.",
            "My brother is very angry, so he won't speak to me.",
            "My brother is very angry: he won't talk to me."
          ],
          "explanation": "✅ un refus : **won't speak**. (monde 2)",
          "multiline": true
        },
        {
          "id": "8706b692-f1a3-44a5-a49a-425fa89246ff",
          "type": "question",
          "prompt": "Traduis : « Ils ne viendront pas à la fête. »",
          "answers": [
            "They won't come to the party."
          ],
          "explanation": "✅ **won't** + come. (monde 2)"
        },
        {
          "id": "8876ea0b-590f-4efb-9593-abc3cbbee8fe",
          "type": "question",
          "prompt": "Traduis : « Il n'y aura pas assez de nourriture pour tout le monde. »",
          "answers": [
            "There won't be enough food for everyone.",
            "There won't be enough food for everybody."
          ],
          "explanation": "✅ **There won't be** = il n'y aura pas. (monde 2)"
        },
        {
          "id": "364641a7-c22b-4e1b-b428-5bf7945a6f06",
          "type": "question",
          "prompt": "Traduis : « Est-ce que tu viendras à la fête ? »",
          "answers": [
            "Will you come to the party?"
          ],
          "explanation": "✅ **Will** + sujet + verbe ? (monde 3)"
        },
        {
          "id": "f6d8bbf0-c8d7-4c9a-af1b-44d37bc9508a",
          "type": "question",
          "prompt": "Traduis : « Est-ce qu'il pleuvra demain ? — Non. »",
          "answers": [
            "Will it rain tomorrow? No, it won't."
          ],
          "explanation": "✅ réponse courte : **No, it won't.** (monde 3)",
          "multiline": true
        },
        {
          "id": "c6a0841f-6d51-49e6-82e4-c634481412b8",
          "type": "question",
          "prompt": "Traduis : « Est-ce que tu auras treize ans le mois prochain ? — Oui. »",
          "answers": [
            "Will you be thirteen next month? Yes, I will.",
            "Will you be 13 next month? Yes, I will."
          ],
          "explanation": "✅ avoir … ans = **be** ; réponse courte : **Yes, I will.** (monde 3)",
          "multiline": true
        },
        {
          "id": "f251716b-593b-4c95-85a4-529a00306b8a",
          "type": "question",
          "prompt": "Traduis : « Quand aurons-nous notre prochain contrôle ? »",
          "answers": [
            "When will we have our next test?"
          ],
          "explanation": "✅ **When** + **will** + sujet + verbe ? (monde 3)"
        },
        {
          "id": "94d9f41b-8509-4659-9868-a6ee98218279",
          "type": "question",
          "prompt": "Traduis : « À quelle heure le soleil se lèvera-t-il demain matin ? »",
          "answers": [
            "What time will the sun rise tomorrow morning?",
            "When will the sun rise tomorrow morning?"
          ],
          "explanation": "✅ **What time** + **will** + sujet + verbe ? ; **tomorrow morning**. (monde 3)"
        },
        {
          "id": "9b592984-4e73-4773-9ee3-57ef5179f92c",
          "type": "question",
          "prompt": "Traduis : « Au restaurant : je vais prendre du poulet avec des frites. »",
          "answers": [
            "I'll have chicken with chips.",
            "I'll have chicken with fries.",
            "I'll have chicken and chips."
          ],
          "explanation": "✅ une décision sur le moment : **I'll have**… (monde 4)"
        },
        {
          "id": "49241f4d-d481-4f7f-8c49-fdd55618cc72",
          "type": "question",
          "prompt": "Traduis : « Je vais te porter ce sac. »",
          "answers": [
            "I'll carry that bag for you.",
            "I'll carry this bag for you."
          ],
          "explanation": "✅ une offre : **I'll carry**… (monde 4)"
        },
        {
          "id": "c768bafd-e322-4d45-8d26-b3c4b3eb5b9b",
          "type": "question",
          "prompt": "Traduis : « Peux-tu ouvrir la fenêtre, s'il te plaît ? (avec will) »",
          "answers": [
            "Will you open the window, please?",
            "Will you please open the window?"
          ],
          "explanation": "✅ une demande polie : **Will you…, please?** (monde 4)"
        },
        {
          "id": "b664ba9d-3b61-42a8-bd72-1ed71e1f965e",
          "type": "question",
          "prompt": "Traduis : « Je pense qu'il ne pleuvra pas aujourd'hui. »",
          "answers": [
            "I think it won't rain today.",
            "I don't think it will rain today."
          ],
          "explanation": "✅ une prédiction : **I think** + **won't**. (monde 4)"
        },
        {
          "id": "4b5b935a-6f4a-4736-bb52-56252d489d3c",
          "type": "question",
          "prompt": "Traduis : « Il pleuvra probablement demain. »",
          "answers": [
            "It will probably rain tomorrow."
          ],
          "explanation": "✅ **probably** après will. (monde 4)"
        },
        {
          "id": "f9eccfa9-8a27-466c-9825-e245e7e6909e",
          "type": "question",
          "prompt": "Traduis : « Elle aura vingt ans le mois prochain. »",
          "answers": [
            "She will be twenty next month.",
            "She will be 20 next month."
          ],
          "explanation": "✅ avoir … ans = **be** ; **next month** sans the. (monde 4 et « Words to remember »)"
        },
        {
          "id": "94c984eb-dc9f-46f3-8e98-503cff5244a3",
          "type": "question",
          "prompt": "Traduis : « La voiture ne veut pas démarrer. »",
          "answers": [
            "The car won't start."
          ],
          "explanation": "✅ un refus : **won't start**. (monde 4)"
        },
        {
          "id": "34d8899d-eb5e-4bc1-813e-14a24cbac6c9",
          "type": "question",
          "prompt": "Traduis : « Je suis sûr que tu gagneras le match. »",
          "answers": [
            "I'm sure you will win the match.",
            "I'm sure that you will win the match."
          ],
          "explanation": "✅ **I'm sure** + **will**. (monde 4)"
        },
        {
          "id": "61dab5f8-40f1-40ae-89da-8cdfe83dd018",
          "type": "question",
          "prompt": "Traduis : « Peut-être qu'il pleuvra demain, et peut-être pas. »",
          "answers": [
            "Maybe it will rain tomorrow, and maybe it won't.",
            "Perhaps it will rain tomorrow, and perhaps it won't."
          ],
          "explanation": "✅ **will**, puis **won't** sans verbe. (monde 5)",
          "multiline": true
        },
        {
          "id": "41bd5251-1404-43a0-88c0-67bfd2d7e5c5",
          "type": "question",
          "prompt": "Traduis : « Je suis malade, donc je n'irai pas à l'école aujourd'hui. »",
          "answers": [
            "I'm sick, so I won't go to school today."
          ],
          "explanation": "✅ **won't go**. (monde 5)"
        },
        {
          "id": "618e081a-42a8-402e-8a41-73726b465c3b",
          "type": "question",
          "prompt": "Traduis : « Dans le futur, les gens vivront plus longtemps. »",
          "answers": [
            "In the future, people will live longer.",
            "People will live longer in the future."
          ],
          "explanation": "✅ **in the future** ; **will live longer**. (monde 6)"
        },
        {
          "id": "4b5d3542-2f07-41a8-99c3-4adc0360c39b",
          "type": "question",
          "prompt": "Traduis : « Est-ce que nous aurons des voitures volantes ? »",
          "answers": [
            "Will we have flying cars?"
          ],
          "explanation": "✅ **Will we have** + **flying cars**. (monde 6)"
        },
        {
          "id": "6a9972d5-a264-4adf-a042-34cc5d5d42e3",
          "type": "question",
          "prompt": "Traduis : « Les robots feront partie de notre vie quotidienne. »",
          "answers": [
            "Robots will be part of our daily life.",
            "Robots will be part of our daily lives."
          ],
          "explanation": "✅ **be part of** ; **daily life**. (monde 6)"
        },
        {
          "id": "6b4dbdd3-a7be-4b51-8b11-3a61757a856f",
          "type": "question",
          "prompt": "Traduis : « Je pense que les gens mangeront des insectes. »",
          "answers": [
            "I think people will eat insects.",
            "I think that people will eat insects."
          ],
          "explanation": "✅ **I think** + **will eat**. (monde 6)"
        },
        {
          "id": "6392cdd5-84b8-48f5-95f5-fc6d1ebde32d",
          "type": "question",
          "prompt": "Traduis : « Est-ce que les gens liront encore des livres ? »",
          "answers": [
            "Will people still read books?"
          ],
          "explanation": "✅ **Will** + people + read, sans -s. (monde 6)"
        }
      ]
    }
  ]
});
