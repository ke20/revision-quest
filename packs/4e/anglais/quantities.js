/* Pack « Quantities » — anglais 4e (path: 4e/anglais/quantities). Format : voir packs/README.md
   Source: worksheets « Grammar: Quantities », « The couch potato » and « Help them get fit » (4e),
   with the notes on countable and uncountable nouns. Sentences reworded.
   Syntax in texts: **bold** and [[word|traduction]]. */
window.registerPack({
  "path": "4e/anglais/quantities",
  "format": 1,
  "lang": "en",
  "meta": {
    "title": "Quantities",
    "description": "Les noms comptables et indénombrables, how much / how many, a lot of, not much / not many, too much / too many, enough, a little / a few.",
    "icon": "⚖️",
    "color": "#EC4899"
  },
  "worlds": [
    {
      "id": 1,
      "title": "Countable or uncountable?",
      "subtitle": "Can you count it?",
      "subtitleFr": "Est-ce qu'on peut le compter ?",
      "icon": "🔢",
      "color": "#FF5C8A",
      "lesson": {
        "title": "[[Countable and uncountable nouns|Les noms comptables et indénombrables]]",
        "points": [
          "Un nom **countable** (comptable) se compte : one egg, two eggs. Au pluriel, il prend un **-s** :\n- [[eggs|des œufs]]\n- [[strawberries|des fraises]]\n- [[carrots|des carottes]]\n- [[apples|des pommes]]\n- [[vegetables|des légumes]]",
          "Un nom **uncountable** (indénombrable) ne se compte pas : jamais de **-s**, jamais de **a** devant :\n- [[flour|la farine]]\n- [[butter|le beurre]]\n- [[sugar|le sucre]]\n- [[milk|le lait]]\n- [[water|l'eau]]\n- [[bread|le pain]]\n- [[money|l'argent]]\n- [[time|le temps]]",
          "**uncountable** se lit en trois morceaux :\n- **un-** = le contraire : [[happy → unhappy|heureux → malheureux]], [[fair → unfair|juste → injuste]], [[lucky → unlucky|chanceux → malchanceux]]\n- **count** = compter\n- **-able** = que l'on peut\nDonc **uncountable** = que l'on ne peut pas compter.",
          "Piège : **advice** (des conseils) est indénombrable en anglais : jamais *advices*."
        ],
        "examples": [
          "[[I need flour, butter and eggs.|J'ai besoin de farine, de beurre et d'œufs.]]",
          "[[There are two carrots in the fridge.|Il y a deux carottes dans le frigo.]]"
        ]
      },
      "exercises": [
        {
          "id": "f98f3ce1-9b9a-4986-9b95-3596aae3ebc9",
          "type": "sort",
          "prompt": "Range chaque nom : est-ce qu'on peut le compter ?",
          "categories": [
            {
              "id": "count",
              "label": "🔢 countable"
            },
            {
              "id": "uncount",
              "label": "💧 uncountable"
            }
          ],
          "items": [
            {
              "text": "eggs",
              "cat": "count"
            },
            {
              "text": "flour",
              "cat": "uncount"
            },
            {
              "text": "carrots",
              "cat": "count"
            },
            {
              "text": "butter",
              "cat": "uncount"
            },
            {
              "text": "apples",
              "cat": "count"
            },
            {
              "text": "sugar",
              "cat": "uncount"
            },
            {
              "text": "peanuts",
              "cat": "count"
            },
            {
              "text": "milk",
              "cat": "uncount"
            }
          ],
          "explanation": "✅ On compte les œufs, les carottes, les pommes et les cacahuètes (**eggs**, **carrots**, **apples**, **peanuts**). On ne compte pas la farine, le beurre, le sucre et le lait : pas de -s."
        },
        {
          "id": "f044987f-02a6-462b-bd56-8671c5153cc6",
          "type": "sort",
          "prompt": "Range chaque nom.",
          "categories": [
            {
              "id": "count",
              "label": "🔢 countable"
            },
            {
              "id": "uncount",
              "label": "💧 uncountable"
            }
          ],
          "items": [
            {
              "text": "biscuits",
              "cat": "count"
            },
            {
              "text": "water",
              "cat": "uncount"
            },
            {
              "text": "sweets",
              "cat": "count"
            },
            {
              "text": "bread",
              "cat": "uncount"
            },
            {
              "text": "vegetables",
              "cat": "count"
            },
            {
              "text": "money",
              "cat": "uncount"
            },
            {
              "text": "hamburgers",
              "cat": "count"
            },
            {
              "text": "time",
              "cat": "uncount"
            }
          ],
          "explanation": "✅ **water**, **bread**, **money** et **time** sont indénombrables : jamais de -s. Les biscuits, les bonbons, les légumes et les hamburgers se comptent."
        },
        {
          "id": "cab98489-f0a9-4c8a-845e-cd28b175970b",
          "type": "mcq",
          "prompt": "Quel nom est **indénombrable** (uncountable) ?",
          "options": [
            "apple",
            "carrot",
            "egg",
            "flour"
          ],
          "answer": 3,
          "explanation": "✅ **flour** (la farine) ne se compte pas : on ne dit pas *two flours*."
        },
        {
          "id": "ca009a05-1f2f-4bfe-b088-d240df42e251",
          "type": "mcq",
          "prompt": "Quel nom est **comptable** (countable) ?",
          "options": [
            "butter",
            "milk",
            "money",
            "strawberry"
          ],
          "answer": 3,
          "explanation": "✅ **strawberry** (une fraise) se compte : [[two strawberries|deux fraises]]."
        },
        {
          "id": "1ebe580d-0369-4cfb-b84a-bd569e0943e1",
          "type": "mcq",
          "prompt": "Dans **un**happy, que veut dire **un-** ?",
          "options": [
            "un seul",
            "le contraire",
            "encore une fois",
            "très"
          ],
          "answer": 1,
          "explanation": "✅ **un-** donne le contraire : [[happy → unhappy|heureux → malheureux]]. De même, **countable** → **uncountable**."
        },
        {
          "id": "a01310ab-a6bb-45bc-8c6e-a9cc5126e8a1",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "unhappy",
              "right": "malheureux"
            },
            {
              "left": "unfair",
              "right": "injuste"
            },
            {
              "left": "unlucky",
              "right": "malchanceux"
            },
            {
              "left": "countable",
              "right": "comptable"
            },
            {
              "left": "uncountable",
              "right": "indénombrable"
            }
          ],
          "explanation": "✅ **un-** = le contraire, **-able** = que l'on peut : **uncountable** = que l'on ne peut pas compter."
        },
        {
          "id": "4188bb01-dc84-47b5-9505-10c66f7beb3c",
          "type": "fill",
          "prompt": "Complète avec **egg** ou **eggs**.",
          "sentence": "I need three ___ for the pancakes.",
          "answers": [
            "eggs"
          ],
          "explanation": "✅ **egg** est comptable : three **eggs**, avec un -s.",
          "hint": "On peut les compter."
        },
        {
          "id": "626142eb-47a4-4b22-a022-6a3f8d229e42",
          "type": "fill",
          "prompt": "Complète avec **sugar** ou **sugars**.",
          "sentence": "There is ___ in my coffee.",
          "answers": [
            "sugar"
          ],
          "explanation": "✅ **sugar** est indénombrable : jamais de -s."
        },
        {
          "id": "18e653ba-01f4-423b-bba1-e646598cdfa2",
          "type": "mcq",
          "prompt": "Quelle phrase est juste ?",
          "options": [
            "I drink a milk every morning.",
            "I drink milk every morning.",
            "I drink two milks every morning.",
            "I drink milks every morning."
          ],
          "answer": 1,
          "explanation": "✅ **milk** est indénombrable : ni **a** devant, ni **-s**. [[I drink milk every morning.|Je bois du lait tous les matins.]]"
        },
        {
          "id": "8112e201-2a06-42f0-a190-d5f936d0c403",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "There",
            "are",
            "three",
            "apple",
            "on",
            "the",
            "table",
            "."
          ],
          "wrongIndex": 3,
          "correction": "apples",
          "explanation": "✅ **apple** est comptable : three **apples**, avec un -s."
        },
        {
          "id": "fb31f29a-a20f-4c38-a8ce-cd215c3c3c79",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "She",
            "gives",
            "me",
            "good",
            "advices",
            "."
          ],
          "wrongIndex": 4,
          "correction": "advice",
          "explanation": "✅ **advice** est indénombrable : jamais de -s. [[She gives me good advice.|Elle me donne de bons conseils.]]"
        }
      ]
    },
    {
      "id": 2,
      "title": "How much? How many? A lot of",
      "subtitle": "Ask and say how much",
      "subtitleFr": "Demander combien, dire beaucoup",
      "icon": "❓",
      "color": "#FF8A3D",
      "lesson": {
        "title": "[[How much, how many, a lot of|Combien, beaucoup de]]",
        "points": [
          "Combien ? :\n- **how much** + nom indénombrable : [[How much water do you drink?|Combien d'eau bois-tu ?]]\n- **how many** + nom comptable au pluriel : [[How many eggs do you need?|Combien d'œufs te faut-il ?]]",
          "Beaucoup de, dans une phrase **positive** : **a lot of** ou **lots of** (même sens), avec les deux sortes de noms :\n- [[There are lots of edible insects.|Il y a beaucoup d'insectes comestibles.]]\n- [[We eat a lot of bread.|Nous mangeons beaucoup de pain.]]",
          "N'oublie pas **of** : a lot **of** vegetables (pas *a lot vegetables*)."
        ],
        "examples": [
          "[[How much money does lab meat cost?|Combien coûte la viande de laboratoire ?]]",
          "[[How many insects are edible?|Combien d'insectes sont comestibles ?]]"
        ]
      },
      "exercises": [
        {
          "id": "3dba1404-470b-47e7-ae4b-3a654510cf07",
          "type": "sort",
          "prompt": "How much ou how many ? Range chaque nom.",
          "categories": [
            {
              "id": "much",
              "label": "💧 How much…?"
            },
            {
              "id": "many",
              "label": "🔢 How many…?"
            }
          ],
          "items": [
            {
              "text": "water",
              "cat": "much"
            },
            {
              "text": "eggs",
              "cat": "many"
            },
            {
              "text": "money",
              "cat": "much"
            },
            {
              "text": "apples",
              "cat": "many"
            },
            {
              "text": "sugar",
              "cat": "much"
            },
            {
              "text": "glasses of water",
              "cat": "many"
            },
            {
              "text": "time",
              "cat": "much"
            },
            {
              "text": "steps",
              "cat": "many"
            }
          ],
          "explanation": "✅ **how much** + indénombrable (water, money, sugar, time) ; **how many** + pluriel (eggs, apples, glasses, steps). On compte les verres d'eau : **how many** glasses of water."
        },
        {
          "id": "76379586-1e4a-44e5-8312-b746fe972554",
          "type": "mcq",
          "prompt": "Complète : « ___ sugar do you put in your tea? »",
          "options": [
            "How many",
            "How lots",
            "How a lot",
            "How much"
          ],
          "answer": 3,
          "explanation": "✅ **sugar** est indénombrable : **How much** sugar…?"
        },
        {
          "id": "fdd1d943-52c4-4d53-99af-ed0bbb4b5491",
          "type": "fill",
          "prompt": "Complète avec **much** ou **many**.",
          "sentence": "How ___ carrots do you need for the soup?",
          "answers": [
            "many"
          ],
          "explanation": "✅ **carrots** est comptable et au pluriel : How **many**."
        },
        {
          "id": "cf77dc93-66b2-4934-a293-6703e2198d16",
          "type": "fill",
          "prompt": "Complète avec **much** ou **many**.",
          "sentence": "How ___ milk is there in the fridge?",
          "answers": [
            "much"
          ],
          "explanation": "✅ **milk** est indénombrable : How **much**."
        },
        {
          "id": "5bdae5e6-42e5-4a43-97a0-d99718699554",
          "type": "mcq",
          "prompt": "Traduis : « Nous mangeons beaucoup de légumes. »",
          "options": [
            "We eat lots vegetables.",
            "We eat a lot vegetables.",
            "We eat many of vegetables.",
            "We eat a lot of vegetables."
          ],
          "answer": 3,
          "explanation": "✅ **a lot of** (ou **lots of**), toujours avec **of**."
        },
        {
          "id": "0656d662-40c4-4284-9cc8-0f1b6e068609",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "There",
            "are",
            "lots",
            "of",
            "edible",
            "insects",
            "."
          ],
          "distractors": [
            "much"
          ],
          "translation": "Il y a beaucoup d'insectes comestibles.",
          "explanation": "✅ **lots of** + pluriel, dans une phrase positive."
        },
        {
          "id": "f9738ce8-f914-4e33-8818-798ace7907d5",
          "type": "order",
          "prompt": "Remets la question dans l'ordre.",
          "words": [
            "How",
            "many",
            "glasses",
            "of",
            "water",
            "do",
            "you",
            "drink",
            "?"
          ],
          "distractors": [
            "much"
          ],
          "translation": "Combien de verres d'eau bois-tu ?",
          "explanation": "✅ On compte les verres : **How many** glasses of water…?"
        },
        {
          "id": "3db9c0bc-d49c-4bc7-bb21-48d60a3dd63e",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "How",
            "much",
            "apples",
            "do",
            "you",
            "eat",
            "a",
            "day",
            "?"
          ],
          "wrongIndex": 1,
          "correction": "many",
          "explanation": "✅ **apples** est au pluriel : How **many** apples…?"
        },
        {
          "id": "820fada9-5ecd-4ace-88f5-51e7c03191cf",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "She",
            "drinks",
            "lots",
            "of",
            "milks",
            "."
          ],
          "wrongIndex": 4,
          "correction": "milk",
          "explanation": "✅ **milk** est indénombrable : lots of **milk**, sans -s."
        },
        {
          "id": "f2919c03-ac86-42e6-9b7b-06ddbcca9c06",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "how much",
              "right": "combien (+ indénombrable)"
            },
            {
              "left": "how many",
              "right": "combien (+ pluriel)"
            },
            {
              "left": "a lot of",
              "right": "beaucoup de"
            },
            {
              "left": "edible",
              "right": "comestible"
            },
            {
              "left": "lab meat",
              "right": "viande de laboratoire"
            }
          ],
          "explanation": "✅ **how much** / **how many** = combien ; **a lot of** = **lots of** = beaucoup de."
        },
        {
          "id": "61ae7ce8-b5bf-4b93-b80f-ab9796fe6f1c",
          "type": "question",
          "prompt": "Traduis : « Combien d'œufs te faut-il ? »",
          "answers": [
            "How many eggs do you need?"
          ],
          "explanation": "✅ **eggs** se compte : **How many** eggs do you need? (exemple de la leçon)"
        }
      ]
    },
    {
      "id": 3,
      "title": "Not much, not many",
      "subtitle": "Negative sentences",
      "subtitleFr": "Pas beaucoup de",
      "icon": "🚫",
      "color": "#F5B700",
      "lesson": {
        "title": "[[Not much, not many|Pas beaucoup de]]",
        "points": [
          "Pas beaucoup de, dans une phrase **négative** :\n- **not many** + nom comptable : [[There aren't many appetizing insects.|Il n'y a pas beaucoup d'insectes appétissants.]]\n- **not much** + nom indénombrable : [[There isn't much time left.|Il ne reste pas beaucoup de temps.]]",
          "On peut aussi dire **not a lot of** ou **not lots of**, avec les deux sortes de noms : [[There isn't a lot of time left.|Il ne reste pas beaucoup de temps.]]",
          "Dans une phrase **positive**, on emploie **a lot of** : [[I eat a lot of vegetables.|Je mange beaucoup de légumes.]] (pas *I eat much vegetables*).",
          "Il reste… = **There is / There are … left** : [[There isn't much milk left.|Il ne reste pas beaucoup de lait.]]"
        ],
        "examples": [
          "[[We haven't got much money.|Nous n'avons pas beaucoup d'argent.]]",
          "[[He doesn't eat many apples.|Il ne mange pas beaucoup de pommes.]]"
        ]
      },
      "exercises": [
        {
          "id": "25c483dd-8b1b-412e-a40a-3b4d3cc79588",
          "type": "mcq",
          "prompt": "Complète : « There aren't ___ vegetables in the fridge. »",
          "options": [
            "lots",
            "a lot",
            "many",
            "much"
          ],
          "answer": 2,
          "explanation": "✅ **vegetables** est comptable : not **many**."
        },
        {
          "id": "d22b953b-b8fd-48da-b26b-5f172bf4e3db",
          "type": "mcq",
          "prompt": "Complète : « We haven't got ___ money. »",
          "options": [
            "many",
            "a lot",
            "lots",
            "much"
          ],
          "answer": 3,
          "explanation": "✅ **money** est indénombrable : not **much**. [[We haven't got much money.|Nous n'avons pas beaucoup d'argent.]]"
        },
        {
          "id": "71abcb52-9771-4062-b9c4-105da0a1afc3",
          "type": "sort",
          "prompt": "Not much ou not many ? Range chaque nom.",
          "categories": [
            {
              "id": "much",
              "label": "💧 not much"
            },
            {
              "id": "many",
              "label": "🔢 not many"
            }
          ],
          "items": [
            {
              "text": "butter",
              "cat": "much"
            },
            {
              "text": "eggs",
              "cat": "many"
            },
            {
              "text": "time",
              "cat": "much"
            },
            {
              "text": "biscuits",
              "cat": "many"
            },
            {
              "text": "sugar",
              "cat": "much"
            },
            {
              "text": "strawberries",
              "cat": "many"
            }
          ],
          "explanation": "✅ **not much** + indénombrable (butter, time, sugar) ; **not many** + pluriel (eggs, biscuits, strawberries)."
        },
        {
          "id": "65d459c0-3030-45c7-9b4b-182261d51238",
          "type": "fill",
          "prompt": "Complète avec un mot de quantité.",
          "sentence": "There isn't ___ flour left for the cake.",
          "answers": [
            "much",
            "a lot of",
            "lots of"
          ],
          "explanation": "✅ **flour** est indénombrable : not **much** (ou not **a lot of**).",
          "hint": "flour ne se compte pas."
        },
        {
          "id": "54456509-e221-4d35-b8c1-d1d8beb4e4b4",
          "type": "fill",
          "prompt": "Complète avec un mot de quantité.",
          "sentence": "He doesn't eat ___ apples.",
          "answers": [
            "many",
            "a lot of",
            "lots of"
          ],
          "explanation": "✅ **apples** est comptable : not **many** (ou not **a lot of**)."
        },
        {
          "id": "5e1d8b93-d906-4a0b-bcd8-25c76b7cfacf",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "There",
            "aren't",
            "much",
            "carrots",
            "left",
            "."
          ],
          "wrongIndex": 2,
          "correction": "many",
          "explanation": "✅ **carrots** se compte : not **many**."
        },
        {
          "id": "f80e58a1-379f-4db6-86f4-45ff30225de2",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "don't",
            "drink",
            "many",
            "milk",
            "."
          ],
          "wrongIndex": 3,
          "correction": "much",
          "explanation": "✅ **milk** ne se compte pas : not **much**."
        },
        {
          "id": "d1bb07ba-8fb5-4110-8bc6-4291b6e0f2cc",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "There",
            "isn't",
            "much",
            "time",
            "left",
            "."
          ],
          "distractors": [
            "many"
          ],
          "translation": "Il ne reste pas beaucoup de temps.",
          "explanation": "✅ **time** est indénombrable, donc not **much** time. **left** = qui reste."
        },
        {
          "id": "f2c08abc-adca-42a7-9f4e-8da7be55f7e7",
          "type": "mcq",
          "prompt": "Quelle phrase est juste ?",
          "options": [
            "I eat much vegetables.",
            "I eat many of vegetables.",
            "I don't eat much vegetables.",
            "I eat a lot of vegetables."
          ],
          "answer": 3,
          "explanation": "✅ Phrase positive : **a lot of**. Et **vegetables** se compte : not *much* vegetables, mais not **many** vegetables."
        },
        {
          "id": "2109e1e9-c304-4875-9e46-f203e0d9b08f",
          "type": "question",
          "prompt": "Traduis : « Il n'y a pas beaucoup d'œufs. »",
          "answers": [
            "There aren't many eggs.",
            "There aren't a lot of eggs.",
            "There aren't lots of eggs."
          ],
          "explanation": "✅ **eggs** se compte : There **aren't many** eggs."
        }
      ]
    },
    {
      "id": 4,
      "title": "Too much, too many",
      "subtitle": "The couch potato",
      "subtitleFr": "Trop de : le pantouflard",
      "icon": "🛋️",
      "color": "#2EC27E",
      "lesson": {
        "title": "[[Too much, too many|Trop de]]",
        "points": [
          "Trop de :\n- **too much** + nom indénombrable : [[He drinks too much soda.|Il boit trop de soda.]]\n- **too many** + nom comptable au pluriel : [[He eats too many crisps.|Il mange trop de chips.]]",
          "A **couch potato** (un pantouflard) : [[someone who spends too much time on the sofa, eating and watching television|quelqu'un qui passe trop de temps sur le canapé à manger et à regarder la télévision]].",
          "Pour conseiller :\n- [[Don't eat too many sweets!|Ne mange pas trop de bonbons !]]\n- [[Stop eating too many snacks.|Arrête de manger trop d'en-cas.]]"
        ],
        "examples": [
          "[[You spend too much time in front of the TV.|Tu passes trop de temps devant la télé.]]",
          "[[There is too much pollution. There are too many cars.|Il y a trop de pollution. Il y a trop de voitures.]]"
        ]
      },
      "exercises": [
        {
          "id": "123dfc7e-8bbf-402b-a91c-7fa59e897eda",
          "type": "sort",
          "prompt": "Le pantouflard mange ou boit trop de… Range chaque mot.",
          "categories": [
            {
              "id": "much",
              "label": "💧 too much"
            },
            {
              "id": "many",
              "label": "🔢 too many"
            }
          ],
          "items": [
            {
              "text": "butter",
              "cat": "much"
            },
            {
              "text": "peanuts",
              "cat": "many"
            },
            {
              "text": "sugar",
              "cat": "much"
            },
            {
              "text": "sweets",
              "cat": "many"
            },
            {
              "text": "white bread",
              "cat": "much"
            },
            {
              "text": "biscuits",
              "cat": "many"
            },
            {
              "text": "junk food",
              "cat": "much"
            },
            {
              "text": "soft drinks",
              "cat": "many"
            }
          ],
          "explanation": "✅ **too much** + indénombrable (butter, sugar, white bread, junk food) ; **too many** + pluriel (peanuts, sweets, biscuits, soft drinks)."
        },
        {
          "id": "42ad66a6-b377-4345-b36a-2d5f18e83e35",
          "type": "fill",
          "prompt": "Complète avec **much** ou **many**.",
          "sentence": "Don't drink too ___ soda!",
          "answers": [
            "much"
          ],
          "explanation": "✅ **soda** se boit sans se compter : too **much** soda."
        },
        {
          "id": "3a0e2c1d-09de-4f90-a0ac-0b12d445ce7e",
          "type": "fill",
          "prompt": "Complète avec **much** ou **many**.",
          "sentence": "Stop eating too ___ snacks.",
          "answers": [
            "many"
          ],
          "explanation": "✅ **snacks** est au pluriel : too **many** snacks."
        },
        {
          "id": "7c502569-2fdf-45e0-a7f5-8994778be734",
          "type": "fill",
          "prompt": "Complète avec **much** ou **many**.",
          "sentence": "You eat too ___ fries.",
          "answers": [
            "many"
          ],
          "explanation": "✅ **fries** (les frites) est au pluriel : too **many** fries."
        },
        {
          "id": "e213c22c-3a30-4934-befd-52310af6bce7",
          "type": "fill",
          "prompt": "Complète avec **much** ou **many**.",
          "sentence": "Don't spend too ___ time on your computer.",
          "answers": [
            "much"
          ],
          "explanation": "✅ **time** est indénombrable : too **much** time."
        },
        {
          "id": "25d8422a-2109-447a-b797-3553acc4b404",
          "type": "mcq",
          "prompt": "Complète : « There are too ___ cars in the city. »",
          "options": [
            "lots",
            "lot",
            "much",
            "many"
          ],
          "answer": 3,
          "explanation": "✅ **cars** se compte : too **many** cars."
        },
        {
          "id": "09119fe3-7513-4892-a17e-b3381f78135f",
          "type": "mcq",
          "prompt": "Complète : « He eats too ___ junk food. »",
          "options": [
            "lot",
            "few",
            "much",
            "many"
          ],
          "answer": 2,
          "explanation": "✅ **junk food** (la malbouffe) est indénombrable : too **much**."
        },
        {
          "id": "443b50f6-98d2-47bc-8d4d-5e4f8495f249",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "You",
            "eat",
            "too",
            "much",
            "sweets",
            "."
          ],
          "wrongIndex": 3,
          "correction": "many",
          "explanation": "✅ **sweets** est au pluriel : too **many** sweets."
        },
        {
          "id": "44fe41c1-b373-4a79-803b-9b66b014bc41",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "Don't",
            "put",
            "too",
            "many",
            "sugar",
            "in",
            "your",
            "tea",
            "."
          ],
          "wrongIndex": 3,
          "correction": "much",
          "explanation": "✅ **sugar** est indénombrable : too **much** sugar."
        },
        {
          "id": "dacd698c-0b7a-4a99-b106-236f1164f892",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "A",
            "couch",
            "potato",
            "spends",
            "too",
            "much",
            "time",
            "on",
            "the",
            "sofa",
            "."
          ],
          "distractors": [
            "many"
          ],
          "translation": "Un pantouflard passe trop de temps sur le canapé.",
          "explanation": "✅ **time** est indénombrable : too **much** time."
        },
        {
          "id": "103866f2-c64c-42aa-a590-b5c1ed09c0cc",
          "type": "match",
          "prompt": "Relie chaque expression à sa traduction.",
          "pairs": [
            {
              "left": "too much soda",
              "right": "trop de soda"
            },
            {
              "left": "too many sweets",
              "right": "trop de bonbons"
            },
            {
              "left": "too much time",
              "right": "trop de temps"
            },
            {
              "left": "too many fries",
              "right": "trop de frites"
            },
            {
              "left": "too much butter",
              "right": "trop de beurre"
            }
          ],
          "explanation": "✅ **too much** + indénombrable, **too many** + pluriel."
        },
        {
          "id": "832d84b7-7525-4bc9-ab9e-b695644d103f",
          "type": "question",
          "prompt": "Traduis : « Il boit trop de soda. »",
          "answers": [
            "He drinks too much soda."
          ],
          "explanation": "✅ **soda** est indénombrable : too **much** soda. (exemple de la leçon)"
        }
      ]
    },
    {
      "id": 5,
      "title": "Enough, too little, too few",
      "subtitle": "Not enough!",
      "subtitleFr": "Assez, pas assez, trop peu",
      "icon": "🥦",
      "color": "#00B8D9",
      "lesson": {
        "title": "[[Enough, too little, too few|Assez, trop peu]]",
        "points": [
          "Assez de = **enough**, devant le nom, avec les deux sortes de noms :\n- [[Is there enough food for everybody?|Y a-t-il assez de nourriture pour tout le monde ?]]\n- [[There aren't enough eggs to make pancakes.|Il n'y a pas assez d'œufs pour faire des crêpes.]]",
          "Trop peu de :\n- **too little** + nom indénombrable : [[You do too little exercise.|Tu fais trop peu de sport.]]\n- **too few** + nom comptable au pluriel : [[You eat too few vegetables.|Tu manges trop peu de légumes.]]",
          "Même idée avec **not … enough** (plus courant) :\n- too little exercise → [[You don't do enough exercise.|Tu ne fais pas assez de sport.]]\n- too few vegetables → [[You don't eat enough vegetables.|Tu ne manges pas assez de légumes.]]"
        ],
        "examples": [
          "[[You don't drink enough water.|Tu ne bois pas assez d'eau.]]",
          "[[An apple a day keeps the doctor away.|Une pomme par jour éloigne le médecin.]]"
        ]
      },
      "exercises": [
        {
          "id": "3f16b039-c397-4e5b-9ece-419326a4ae73",
          "type": "sort",
          "prompt": "Too little ou too few ? Range chaque nom.",
          "categories": [
            {
              "id": "little",
              "label": "💧 too little"
            },
            {
              "id": "few",
              "label": "🔢 too few"
            }
          ],
          "items": [
            {
              "text": "water",
              "cat": "little"
            },
            {
              "text": "vegetables",
              "cat": "few"
            },
            {
              "text": "exercise",
              "cat": "little"
            },
            {
              "text": "apples",
              "cat": "few"
            },
            {
              "text": "sleep",
              "cat": "little"
            },
            {
              "text": "carrots",
              "cat": "few"
            },
            {
              "text": "time",
              "cat": "little"
            },
            {
              "text": "eggs",
              "cat": "few"
            }
          ],
          "explanation": "✅ **too little** + indénombrable (water, exercise, sleep, time) ; **too few** + pluriel (vegetables, apples, carrots, eggs)."
        },
        {
          "id": "f24bdda7-b9e4-42da-b225-c6ed9e0dc0ab",
          "type": "mcq",
          "prompt": "Complète : « You drink too ___ water. »",
          "options": [
            "a few",
            "many",
            "few",
            "little"
          ],
          "answer": 3,
          "explanation": "✅ **water** est indénombrable : too **little** water (trop peu d'eau)."
        },
        {
          "id": "7fb3c65b-9fcd-403e-bc9b-bc965e9cf465",
          "type": "mcq",
          "prompt": "Complète : « You eat too ___ apples. »",
          "options": [
            "few",
            "a little",
            "much",
            "little"
          ],
          "answer": 0,
          "explanation": "✅ **apples** est au pluriel : too **few** apples (trop peu de pommes)."
        },
        {
          "id": "e2bccef4-a343-4df9-893e-02ce79a72d25",
          "type": "fill",
          "prompt": "Complète avec **little** ou **few**.",
          "sentence": "Go out and take walks: you do too ___ exercise!",
          "answers": [
            "little"
          ],
          "explanation": "✅ **exercise** (le sport) est indénombrable : too **little**."
        },
        {
          "id": "a11e7598-7820-4ef7-9292-225cd2a7a991",
          "type": "fill",
          "prompt": "Complète avec **little** ou **few**.",
          "sentence": "You eat too ___ carrots.",
          "answers": [
            "few"
          ],
          "explanation": "✅ **carrots** se compte : too **few**."
        },
        {
          "id": "12d6e2cb-c9a7-4064-a2e9-7d5387c0855d",
          "type": "fill",
          "prompt": "Complète avec un mot de quantité.",
          "sentence": "There aren't ___ eggs to make a cake.",
          "answers": [
            "enough"
          ],
          "explanation": "✅ **not … enough** = pas assez de : There aren't **enough** eggs.",
          "hint": "assez = …"
        },
        {
          "id": "a4f81981-80bb-413c-a57e-a0ce11971b5e",
          "type": "mcq",
          "prompt": "Transforme avec not … enough : « You drink too little water. »",
          "options": [
            "You don't enough drink water.",
            "You don't drink water enough.",
            "You don't drink enough water.",
            "You drink not enough water."
          ],
          "answer": 2,
          "explanation": "✅ **don't** + verbe + **enough** + nom : You don't drink **enough** water."
        },
        {
          "id": "a054402a-703b-4c8f-9cd0-8aeec5dd513c",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "You",
            "don't",
            "eat",
            "enough",
            "vegetables",
            "."
          ],
          "distractors": [
            "few"
          ],
          "translation": "Tu ne manges pas assez de légumes.",
          "explanation": "✅ **enough** se place devant le nom : enough vegetables."
        },
        {
          "id": "600ddfcb-9e48-4890-9d0b-61c588bbe557",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "He",
            "eats",
            "too",
            "little",
            "apples",
            "."
          ],
          "wrongIndex": 3,
          "correction": "few",
          "explanation": "✅ **apples** est au pluriel : too **few** apples."
        },
        {
          "id": "8233b66c-2bd5-488a-a02d-abb5b41794ab",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "We",
            "do",
            "too",
            "few",
            "exercise",
            "."
          ],
          "wrongIndex": 3,
          "correction": "little",
          "explanation": "✅ **exercise** (le sport) est indénombrable : too **little** exercise."
        },
        {
          "id": "e4729a7d-4da8-41d6-a241-04fdbfa23fb9",
          "type": "question",
          "prompt": "Transforme avec not … enough : « You do too little exercise. »",
          "answers": [
            "You don't do enough exercise."
          ],
          "explanation": "✅ too little exercise = not … **enough** exercise : You don't do **enough** exercise."
        },
        {
          "id": "73189a8a-871b-466c-9783-847cae0432f5",
          "type": "question",
          "prompt": "Traduis : « Tu ne bois pas assez d'eau. »",
          "answers": [
            "You don't drink enough water."
          ],
          "explanation": "✅ **don't** + drink + **enough** + water. (exemple de la leçon)"
        }
      ]
    },
    {
      "id": 6,
      "title": "A little, a few, little, few",
      "subtitle": "A little or little?",
      "subtitleFr": "Un peu, quelques, peu",
      "icon": "🤏",
      "color": "#3D7BFF",
      "lesson": {
        "title": "[[A little, a few, little, few|Un peu, quelques, peu]]",
        "points": [
          "Sens **positif** (un peu, quelques : il y en a, ça va) :\n- **a little** + nom indénombrable : [[There is a little milk left.|Il reste un peu de lait.]]\n- **a few** + nom comptable : [[There are a few eggs left.|Il reste quelques œufs.]]",
          "Sens **négatif** (peu, presque pas : ce n'est pas assez) :\n- **little** + nom indénombrable : [[There is little milk left.|Il reste peu de lait.]]\n- **few** + nom comptable : [[There are few eggs left.|Il reste peu d'œufs.]]",
          "Truc : avec **a**, le verre est à moitié plein 🙂 ; sans **a**, il est à moitié vide 🙁.",
          "Des mots utiles :\n- [[traffic|la circulation]]\n- [[lucky|chanceux]]\n- [[a problem|un problème]]"
        ],
        "examples": [
          "[[Can I ask you a few questions?|Je peux te poser quelques questions ?]]",
          "[[He's lucky: he has few problems.|Il a de la chance : il a peu de problèmes.]]"
        ]
      },
      "exercises": [
        {
          "id": "fcd840d8-fff5-407a-9d2e-749a6d61a391",
          "type": "sort",
          "prompt": "A little ou a few ? Range chaque nom.",
          "categories": [
            {
              "id": "little",
              "label": "💧 a little"
            },
            {
              "id": "few",
              "label": "🔢 a few"
            }
          ],
          "items": [
            {
              "text": "milk",
              "cat": "little"
            },
            {
              "text": "questions",
              "cat": "few"
            },
            {
              "text": "time",
              "cat": "little"
            },
            {
              "text": "eggs",
              "cat": "few"
            },
            {
              "text": "advice",
              "cat": "little"
            },
            {
              "text": "minutes",
              "cat": "few"
            },
            {
              "text": "sugar",
              "cat": "little"
            },
            {
              "text": "carrots",
              "cat": "few"
            }
          ],
          "explanation": "✅ **a little** + indénombrable (milk, time, advice, sugar) ; **a few** + pluriel (questions, eggs, minutes, carrots)."
        },
        {
          "id": "6477c8f1-8b97-471e-921f-16185b575df4",
          "type": "mcq",
          "prompt": "Traduis : « un peu de lait »",
          "options": [
            "little milk",
            "a little milk",
            "a few milk",
            "few milk"
          ],
          "answer": 1,
          "explanation": "✅ un peu de (sens positif) + indénombrable = **a little**."
        },
        {
          "id": "afd3f75a-c7bd-4142-9633-8581b718aca5",
          "type": "mcq",
          "prompt": "Complète : « He's lucky: he has ___ problems. »",
          "options": [
            "a few",
            "few",
            "a little",
            "little"
          ],
          "answer": 1,
          "explanation": "✅ Il a de la chance : il a **peu** de problèmes. Sens négatif (presque pas) + pluriel = **few**."
        },
        {
          "id": "b1511173-fd2e-4a7e-8a46-b162c17204e2",
          "type": "mcq",
          "prompt": "Complète : « Things are not going well: he has ___ problems. »",
          "options": [
            "little",
            "a few",
            "few",
            "a little"
          ],
          "answer": 1,
          "explanation": "✅ Ça ne va pas : il a **quelques** problèmes. Sens positif (il y en a) + pluriel = **a few**."
        },
        {
          "id": "a24fb391-e6ae-43d2-bdd0-ea5518a12148",
          "type": "fill",
          "prompt": "Complète avec **little**, **a little**, **few** ou **a few**.",
          "sentence": "Can you lend me ___ euros?",
          "answers": [
            "a few"
          ],
          "explanation": "✅ quelques euros = **a few** euros.",
          "hint": "quelques"
        },
        {
          "id": "cfa6c0e7-7e72-4771-91a0-9441bdc770b8",
          "type": "fill",
          "prompt": "Complète avec **little**, **a little**, **few** ou **a few**.",
          "sentence": "Wait, I need ___ time to think.",
          "answers": [
            "a little"
          ],
          "explanation": "✅ un peu de temps = **a little** time.",
          "hint": "un peu de"
        },
        {
          "id": "16cf1b0d-d174-4c72-8d39-fa8d226b94e1",
          "type": "fill",
          "prompt": "Complète avec **little**, **a little**, **few** ou **a few**.",
          "sentence": "We must hurry: we have ___ time.",
          "answers": [
            "little"
          ],
          "explanation": "✅ Il faut se dépêcher : on a **peu** de temps. Sens négatif + indénombrable = **little**.",
          "hint": "peu de"
        },
        {
          "id": "3726a290-6331-4928-8606-7e7edb8d7c27",
          "type": "fill",
          "prompt": "Complète avec **little**, **a little**, **few** ou **a few**.",
          "sentence": "The road was quiet: there was ___ traffic, so we arrived early.",
          "answers": [
            "little"
          ],
          "explanation": "✅ Il y avait **peu** de circulation (presque pas) : **little** traffic."
        },
        {
          "id": "98e17699-31f4-4136-b425-361678e2044b",
          "type": "fill",
          "prompt": "Complète avec **little**, **a little**, **few** ou **a few**.",
          "sentence": "It was a big surprise: ___ people expected him to win.",
          "answers": [
            "few"
          ],
          "explanation": "✅ Une surprise : **peu** de gens s'y attendaient. Sens négatif + pluriel = **few**."
        },
        {
          "id": "6c7b57cb-fab2-4a82-9adb-e85e024007ef",
          "type": "fill",
          "prompt": "Complète avec **little**, **a little**, **few** ou **a few**.",
          "sentence": "Would you like some milk in your tea? — Yes, please, just ___.",
          "answers": [
            "a little"
          ],
          "explanation": "✅ Oui, **un peu** : sens positif + indénombrable = **a little**."
        },
        {
          "id": "1741bf66-91bc-416b-b355-e6e7057ff977",
          "type": "fill",
          "prompt": "Complète avec **little**, **a little**, **few** ou **a few**.",
          "sentence": "I love London: I've been there ___ times.",
          "answers": [
            "a few"
          ],
          "explanation": "✅ J'y suis allé **quelques** fois : **a few** times.",
          "hint": "quelques"
        },
        {
          "id": "f6797e4f-0521-4378-b71e-786411ca0fd2",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "don't",
            "speak",
            "much",
            "Spanish",
            ":",
            "only",
            "few",
            "words",
            "."
          ],
          "wrongIndex": 7,
          "correction": "a few",
          "explanation": "✅ Je parle seulement **quelques** mots : only **a few** words."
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
          "Au pluriel en français, mais indénombrables en anglais :\n- des conseils = **advice** (pas *advices*)\n- de l'argent = **money**\n- du pain = **bread**\n- ➕ Extra : un conseil = **a piece of advice**",
          "Les mots de la nourriture :\n- la farine = **flour** (pas *flower*, la fleur)\n- le beurre = **butter**\n- les cacahuètes = **peanuts**\n- un en-cas = **a snack**\n- des crêpes = **pancakes**\n- comestible = **edible**",
          "Les chips et les frites (anglais britannique) :\n- les chips = **crisps**\n- les frites = **chips** (en américain : **fries**)",
          "D'autres pièges :\n- faire du sport = **exercise** (on dit aussi **do sport**)\n- avoir de la chance = **be lucky** : [[He's lucky.|Il a de la chance.]]\n- devant la télé = **in front of the TV**"
        ],
        "examples": [
          "[[He gives me advice.|Il me donne des conseils.]]",
          "[[A couch potato eats too many crisps.|Un pantouflard mange trop de chips.]]"
        ]
      },
      "exercises": [
        {
          "id": "b325a793-cb2a-4cbf-aa4c-54dc7dc86647",
          "type": "mcq",
          "prompt": "Traduis : « Il me donne des conseils. »",
          "options": [
            "He gives me advice.",
            "He gives me an advice.",
            "He gives me some advices.",
            "He gives me advices."
          ],
          "answer": 0,
          "explanation": "✅ **advice** est indénombrable : jamais de -s, jamais de **an**."
        },
        {
          "id": "763444c0-c6b0-452c-b1f5-8d0f7b4f5c35",
          "type": "question",
          "prompt": "➕ Extra : comment dit-on « un conseil » en anglais ?",
          "answers": [
            "a piece of advice"
          ],
          "explanation": "✅ **a piece of advice** : on ne dit pas *an advice*."
        },
        {
          "id": "a3a78de5-3313-4c1d-a5a8-20d38ab76e45",
          "type": "mcq",
          "prompt": "Comment dit-on « la farine » en anglais ?",
          "options": [
            "floor",
            "flour",
            "flavour",
            "flower"
          ],
          "answer": 1,
          "explanation": "✅ **flour** = la farine. Attention : **flower** = la fleur."
        },
        {
          "id": "ddf07a48-06d2-4484-ab01-2628a500f24f",
          "type": "question",
          "prompt": "Comment dit-on « le beurre » en anglais ?",
          "answers": [
            "butter"
          ],
          "explanation": "✅ **butter** = le beurre, indénombrable."
        },
        {
          "id": "50f12f85-8c37-463e-b8de-036246e8c5de",
          "type": "question",
          "prompt": "Comment dit-on « les chips » en anglais britannique ?",
          "answers": [
            "crisps"
          ],
          "explanation": "✅ **crisps** = les chips. Attention : en britannique, **chips** = les frites."
        },
        {
          "id": "25e317e3-7256-4c4a-967a-aabc7ca3c154",
          "type": "mcq",
          "prompt": "En anglais britannique, que veut dire **chips** ?",
          "options": [
            "les biscuits",
            "les cacahuètes",
            "les frites",
            "les chips"
          ],
          "answer": 2,
          "explanation": "✅ **chips** = les frites (en américain : **fries**). Les chips = **crisps**."
        },
        {
          "id": "93c51fbd-432e-40f4-9338-94a0cda74ccd",
          "type": "question",
          "prompt": "Comment dit-on « les cacahuètes » en anglais ?",
          "answers": [
            "peanuts"
          ],
          "explanation": "✅ **peanuts** = les cacahuètes, comptable : too many **peanuts**."
        },
        {
          "id": "cb03d70b-71f7-4fed-b5ae-73a4ba3e7fae",
          "type": "question",
          "prompt": "Comment dit-on « un en-cas » en anglais ?",
          "answers": [
            "a snack",
            "snack"
          ],
          "explanation": "✅ **a snack** = un en-cas ; des en-cas = **snacks**."
        },
        {
          "id": "9ec78963-ac5a-4c71-bdb9-a3a642ea0dc9",
          "type": "question",
          "prompt": "Comment dit-on « des crêpes » en anglais ?",
          "answers": [
            "pancakes"
          ],
          "explanation": "✅ **pancakes** = des crêpes."
        },
        {
          "id": "dfc3bce7-15a2-4054-afca-2a5a00c7d4a9",
          "type": "question",
          "prompt": "Comment dit-on « comestible » en anglais ?",
          "answers": [
            "edible"
          ],
          "explanation": "✅ **edible** = comestible : edible insects."
        },
        {
          "id": "d6aa7ffc-65d3-4d09-ae78-0f8960ace9ad",
          "type": "question",
          "prompt": "Comment dit-on « faire du sport » en anglais ?",
          "answers": [
            "exercise",
            "do exercise",
            "do sport",
            "to exercise",
            "to do sport",
            "to do exercise"
          ],
          "explanation": "✅ **exercise** (ou do sport)."
        },
        {
          "id": "75345f65-a501-4390-bc2e-f3722915c38f",
          "type": "question",
          "prompt": "Traduis : « Il a de la chance. »",
          "answers": [
            "He's lucky."
          ],
          "explanation": "✅ avoir de la chance = **be lucky** : He**'s** lucky (pas *He has luck*)."
        },
        {
          "id": "9d2132d9-518d-4a0f-9afa-e786ce1a5947",
          "type": "question",
          "prompt": "Traduis : « devant la télé »",
          "answers": [
            "in front of the TV",
            "in front of the television"
          ],
          "explanation": "✅ devant = **in front of** : in front of the TV."
        }
      ]
    },
    {
      "id": 7,
      "title": "Boss: Translate!",
      "subtitle": "Quantities test",
      "subtitleFr": "Le contrôle : traduis en anglais",
      "icon": "👑",
      "color": "#E5383B",
      "lesson": {
        "title": "[[Boss: translate!|Boss : traduis !]]",
        "points": [
          "Avec ce que tu as appris, traduis correctement les phrases ci-dessous en anglais. Une seule chance par phrase !",
          "Avant chaque nom, demande-toi : est-ce qu'on peut le compter ?\n- oui : how **many**, not **many**, too **many**, too **few**, **a few**, **few**\n- non : how **much**, not **much**, too **much**, too **little**, **a little**, **little**\n- les deux : **a lot of**, **lots of**, **enough**"
        ],
        "examples": [
          "[[How many eggs do you need?|Combien d'œufs te faut-il ?]]",
          "[[There isn't much time left.|Il ne reste pas beaucoup de temps.]]"
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "f4f53f81-0c1c-4f99-b1a6-c8a76ea4cf14",
          "type": "question",
          "prompt": "Traduis : « J'ai besoin de farine, de beurre et d'œufs. »",
          "answers": [
            "I need flour, butter and eggs."
          ],
          "explanation": "✅ **flour** et **butter** sans -s ; **eggs** au pluriel. (exemple du monde 1)"
        },
        {
          "id": "0d0fc9f4-9e78-4923-8ebd-f5948a0e1046",
          "type": "question",
          "prompt": "Traduis : « Il y a deux carottes dans le frigo. »",
          "answers": [
            "There are two carrots in the fridge."
          ],
          "explanation": "✅ **carrots** se compte : There **are** two carrots. (exemple du monde 1)"
        },
        {
          "id": "c931c968-cf96-4563-a4af-c3b126d7d362",
          "type": "question",
          "prompt": "Traduis : « Elle me donne de bons conseils. »",
          "answers": [
            "She gives me good advice."
          ],
          "explanation": "✅ **advice** est indénombrable : jamais de -s. (monde 1 et « Words to remember »)"
        },
        {
          "id": "46e65a3c-a57b-468c-87dc-286d64ac099b",
          "type": "question",
          "prompt": "Traduis : « Combien d'eau bois-tu ? »",
          "answers": [
            "How much water do you drink?"
          ],
          "explanation": "✅ **water** est indénombrable : **How much**. (leçon du monde 2)"
        },
        {
          "id": "9ce20ef6-5002-48a3-a3e3-0e1efc08c4d8",
          "type": "question",
          "prompt": "Traduis : « Combien d'œufs te faut-il ? »",
          "answers": [
            "How many eggs do you need?"
          ],
          "explanation": "✅ **eggs** se compte : **How many**. (monde 2)"
        },
        {
          "id": "feffc1c0-c04f-4086-88c2-17cff6db5233",
          "type": "question",
          "prompt": "Traduis : « Combien de verres d'eau bois-tu ? »",
          "answers": [
            "How many glasses of water do you drink?"
          ],
          "explanation": "✅ On compte les verres : **How many** glasses of water. (monde 2)"
        },
        {
          "id": "317d86d0-454e-4471-81aa-63e9b449e24a",
          "type": "question",
          "prompt": "Traduis : « Il y a beaucoup d'insectes comestibles. »",
          "answers": [
            "There are a lot of edible insects.",
            "There are lots of edible insects."
          ],
          "explanation": "✅ **a lot of** / **lots of** + pluriel ; **edible** = comestible. (monde 2)"
        },
        {
          "id": "ad23ba50-e8d2-4a01-a16e-f34d1e440797",
          "type": "question",
          "prompt": "Traduis : « Nous mangeons beaucoup de pain. »",
          "answers": [
            "We eat a lot of bread.",
            "We eat lots of bread."
          ],
          "explanation": "✅ Phrase positive : **a lot of** bread, sans -s. (leçon du monde 2)"
        },
        {
          "id": "ac293d8a-6192-4e71-a532-7d765da43892",
          "type": "question",
          "prompt": "Traduis : « Je mange beaucoup de légumes. »",
          "answers": [
            "I eat a lot of vegetables.",
            "I eat lots of vegetables."
          ],
          "explanation": "✅ Phrase positive : **a lot of** (pas *much*). (monde 3)"
        },
        {
          "id": "76e0759c-25ba-4080-9f59-00016042870f",
          "type": "question",
          "prompt": "Traduis : « Il n'y a pas beaucoup d'œufs. »",
          "answers": [
            "There aren't many eggs.",
            "There aren't a lot of eggs.",
            "There aren't lots of eggs."
          ],
          "explanation": "✅ **eggs** se compte : not **many**. (monde 3)"
        },
        {
          "id": "a8d59dd6-cab3-4359-bcaf-69019848690f",
          "type": "question",
          "prompt": "Traduis : « Il ne reste pas beaucoup de temps. »",
          "answers": [
            "There isn't much time left.",
            "There isn't a lot of time left.",
            "There isn't lots of time left."
          ],
          "explanation": "✅ **time** est indénombrable : not **much** ; il reste = **left**. (monde 3)"
        },
        {
          "id": "d5f01171-ee7e-4881-8472-7991cb6015b5",
          "type": "question",
          "prompt": "Traduis : « Nous n'avons pas beaucoup d'argent. »",
          "answers": [
            "We haven't got much money.",
            "We don't have much money.",
            "We haven't got a lot of money.",
            "We don't have a lot of money.",
            "We haven't got lots of money.",
            "We don't have lots of money."
          ],
          "explanation": "✅ **money** est indénombrable : not **much** money. (monde 3)"
        },
        {
          "id": "a96d7c50-2750-42fd-8670-e6b52a3cf10e",
          "type": "question",
          "prompt": "Traduis : « Il ne mange pas beaucoup de pommes. »",
          "answers": [
            "He doesn't eat many apples.",
            "He doesn't eat a lot of apples.",
            "He doesn't eat lots of apples."
          ],
          "explanation": "✅ **apples** se compte : not **many**. (monde 3)"
        },
        {
          "id": "c913f7e0-e697-492f-a02d-8c32b94d6a38",
          "type": "question",
          "prompt": "Traduis : « Il boit trop de soda. »",
          "answers": [
            "He drinks too much soda."
          ],
          "explanation": "✅ **soda** : too **much**. (leçon du monde 4)"
        },
        {
          "id": "4b8fbd70-52cd-456a-9759-8b91e7a57db6",
          "type": "question",
          "prompt": "Traduis : « Il mange trop de chips. »",
          "answers": [
            "He eats too many crisps."
          ],
          "explanation": "✅ **crisps** (les chips) est au pluriel : too **many**. (monde 4 et « Words to remember »)"
        },
        {
          "id": "2142b219-13da-4dc3-adb2-e775cf61bd43",
          "type": "question",
          "prompt": "Traduis : « Tu passes trop de temps devant la télé. »",
          "answers": [
            "You spend too much time in front of the TV.",
            "You spend too much time in front of the television."
          ],
          "explanation": "✅ **time** est indénombrable, donc too **much**. Devant = **in front of**. (exemple du monde 4)"
        },
        {
          "id": "f4a87911-4388-451d-9221-ce718542e5e9",
          "type": "question",
          "prompt": "Traduis : « Ne mange pas trop de bonbons ! »",
          "answers": [
            "Don't eat too many sweets!"
          ],
          "explanation": "✅ **sweets** au pluriel : too **many**. (leçon du monde 4)"
        },
        {
          "id": "83ea0082-cbcb-4c3c-aa9b-db08111e95c3",
          "type": "question",
          "prompt": "Traduis : « Arrête de manger trop d'en-cas. »",
          "answers": [
            "Stop eating too many snacks."
          ],
          "explanation": "✅ **snacks** est au pluriel, donc too **many**. Après **stop**, le verbe prend **-ing**. (monde 4)"
        },
        {
          "id": "b361b933-cc86-4970-95af-cc6cd8500971",
          "type": "question",
          "prompt": "Traduis : « Il y a trop de voitures. »",
          "answers": [
            "There are too many cars."
          ],
          "explanation": "✅ **cars** se compte : too **many**. (exemple du monde 4)"
        },
        {
          "id": "310f7246-fd8d-4b7d-9874-19d51214d1c2",
          "type": "question",
          "prompt": "Traduis : « Tu fais trop peu de sport. »",
          "answers": [
            "You do too little exercise.",
            "You do too little sport."
          ],
          "explanation": "✅ **exercise** est indénombrable : too **little**. (leçon du monde 5)"
        },
        {
          "id": "ba62cd6b-db27-445e-b219-94aa145c8b0b",
          "type": "question",
          "prompt": "Traduis : « Tu manges trop peu de légumes. »",
          "answers": [
            "You eat too few vegetables."
          ],
          "explanation": "✅ **vegetables** au pluriel : too **few**. (leçon du monde 5)"
        },
        {
          "id": "23ed3960-99e9-48a0-8c6a-cb26e9c9904a",
          "type": "question",
          "prompt": "Traduis : « Tu ne manges pas assez de légumes. »",
          "answers": [
            "You don't eat enough vegetables."
          ],
          "explanation": "✅ **don't** + eat + **enough** + vegetables. (monde 5)"
        },
        {
          "id": "fa2b3dd0-eb3a-462b-bec2-48b6537dadbc",
          "type": "question",
          "prompt": "Traduis : « Tu ne bois pas assez d'eau. »",
          "answers": [
            "You don't drink enough water."
          ],
          "explanation": "✅ **enough** devant le nom. (monde 5)"
        },
        {
          "id": "da743532-2a7b-4a5e-a108-0807de450d85",
          "type": "question",
          "prompt": "Traduis : « Il n'y a pas assez d'œufs pour faire des crêpes. »",
          "answers": [
            "There aren't enough eggs to make pancakes."
          ],
          "multiline": true,
          "explanation": "✅ not … **enough** eggs ; des crêpes = **pancakes**. (leçon du monde 5)"
        },
        {
          "id": "56260d88-b3e7-405c-918f-501b67737087",
          "type": "question",
          "prompt": "Traduis : « Il reste un peu de lait. »",
          "answers": [
            "There is a little milk left."
          ],
          "explanation": "✅ un peu de (sens positif) + indénombrable : **a little**. (leçon du monde 6)"
        },
        {
          "id": "3b30344b-fc3b-4b42-89e5-3842dae72628",
          "type": "question",
          "prompt": "Traduis : « Il reste quelques œufs. »",
          "answers": [
            "There are a few eggs left."
          ],
          "explanation": "✅ quelques + pluriel : **a few**. (leçon du monde 6)"
        },
        {
          "id": "78429e58-7912-494a-82e3-83543365e6d2",
          "type": "question",
          "prompt": "Traduis : « Il reste peu de lait. »",
          "answers": [
            "There is little milk left."
          ],
          "explanation": "✅ peu de (sens négatif) + indénombrable : **little**, sans a. (leçon du monde 6)"
        },
        {
          "id": "fca454f6-ca93-4c5c-9603-04eba5e55654",
          "type": "question",
          "prompt": "Traduis : « Je peux te poser quelques questions ? »",
          "answers": [
            "Can I ask you a few questions?"
          ],
          "explanation": "✅ quelques questions = **a few** questions. (exemple du monde 6)"
        },
        {
          "id": "cb808209-64ff-4876-866a-956206da66d9",
          "type": "question",
          "prompt": "Traduis : « Il a de la chance : il a peu de problèmes. »",
          "answers": [
            "He's lucky: he has few problems.",
            "He's lucky: he's got few problems."
          ],
          "explanation": "✅ **be lucky** ; peu de (sens négatif) + pluriel : **few**. (exemple du monde 6)"
        }
      ]
    }
  ]
});
