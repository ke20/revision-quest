/* Pack « Likes and dislikes » — anglais 4e (path: 4e/anglais/likes-and-dislikes). Format : voir packs/README.md
   Source: 4e English notebook — « Get to know me » card (hobbies: I like + noun / -ing / to + verb; I'd like to,
   I want to; I am good at), « You like / You dislike / You neither like nor dislike » list of expressions with its
   broken sentences, and a gerunds worksheet (like / love / hate + -ing or to; enjoy / dislike + -ing; hobbies in -ing).
   Sentences reworded; the profile of world 6 is invented.
   Syntax in texts: **bold** and [[word|traduction]]. */
window.registerPack({
  "path": "4e/anglais/likes-and-dislikes",
  "format": 1,
  "lang": "en",
  "meta": {
    "title": "Likes and dislikes",
    "description": "Dire ce qu'on aime ou pas : I'm keen on, I can't stand, I don't mind… et le verbe en -ing (skiing, swimming).",
    "icon": "👍",
    "color": "#E11D48"
  },
  "documents": [
    {
      "id": "profile",
      "title": "Get to know me: Lucy",
      "screen": true,
      "text": "Hi! I'm Lucy and I'm thirteen. I live in a small town near the [[sea|la mer]].\n**My hobbies**\nI'm crazy about surfing: every weekend in the summer, I go surfing with my cousin. I'm also keen on reading. At school, I'm interested in science and I'm good at maths.\n**What I don't like**\nI can't stand getting up early and I really don't like cold weather. I hate washing the dishes, but I don't mind doing my homework.\n**My family**\nMy little brother, Sam, is fond of animals, so he can't stand hunting. He enjoys cooking and he's crazy about chocolate.\n**My future**\nI prefer the sea to the [[mountains|la montagne]]. I'd like to be a surf teacher, and one day I'd like to go to Australia."
    }
  ],
  "worlds": [
    {
      "id": 1,
      "title": "Hobbies",
      "subtitle": "Activities in -ing",
      "subtitleFr": "Les loisirs en -ing",
      "icon": "🏄",
      "color": "#FF5C8A",
      "lesson": {
        "title": "[[My hobbies|Mes loisirs]]",
        "points": [
          "Un loisir, c'est souvent un verbe + **-ing** :\n- [[swimming|la natation]]\n- [[skiing|le ski]]\n- [[skating|le patin à glace]]\n- [[surfing|le surf]]\n- [[fishing|la pêche]]\n- [[hunting|la chasse]]",
          "D'autres loisirs :\n- [[cycling|le vélo]]\n- [[running|la course à pied]]\n- [[dancing|la danse]]\n- [[cooking|la cuisine]]\n- [[painting|la peinture]]\n- [[reading|la lecture]]\n- [[driving|la conduite]]",
          "Le verbe en -ing (le **gérondif**, en anglais **gerund**) s'emploie comme un **nom**, sans *the* : [[I like **skiing**.|J'aime le ski.]]"
        ],
        "examples": [
          "[[I often go to the beach. I love **swimming**.|Je vais souvent à la plage. J'adore nager.]]",
          "[[He goes **fishing** with his grandfather.|Il va à la pêche avec son grand-père.]]"
        ]
      },
      "exercises": [
        {
          "id": "99afc65a-ff86-4504-a776-4cd918c67d89",
          "type": "match",
          "prompt": "Relie chaque image au loisir.",
          "pairs": [
            {
              "left": "⛷️",
              "right": "skiing"
            },
            {
              "left": "🏄",
              "right": "surfing"
            },
            {
              "left": "🚴",
              "right": "cycling"
            },
            {
              "left": "💃",
              "right": "dancing"
            },
            {
              "left": "📚",
              "right": "reading"
            },
            {
              "left": "🏃",
              "right": "running"
            }
          ],
          "explanation": "✅ Les loisirs :\n- ⛷️ **skiing** = le ski\n- 🏄 **surfing** = le surf\n- 🚴 **cycling** = le vélo\n- 💃 **dancing** = la danse\n- 📚 **reading** = la lecture\n- 🏃 **running** = la course"
        },
        {
          "id": "c868ae21-2805-4b8c-b703-27e42a40fd8e",
          "type": "match",
          "prompt": "Relie chaque loisir à sa traduction.",
          "pairs": [
            {
              "left": "hunting",
              "right": "la chasse"
            },
            {
              "left": "fishing",
              "right": "la pêche"
            },
            {
              "left": "skating",
              "right": "le patin à glace"
            },
            {
              "left": "swimming",
              "right": "la natation"
            },
            {
              "left": "painting",
              "right": "la peinture"
            },
            {
              "left": "cooking",
              "right": "la cuisine"
            }
          ],
          "explanation": "✅ Les loisirs en -ing :\n- **hunting** = la chasse\n- **fishing** = la pêche\n- **skating** = le patin à glace\n- **swimming** = la natation\n- **painting** = la peinture\n- **cooking** = la cuisine"
        },
        {
          "id": "be8834c5-6cc1-4fb9-bb55-d56d4fd3b0cd",
          "type": "mcq",
          "prompt": "Complète : \"My uncle lives near a mountain, so he often goes ___ in the winter.\"",
          "options": [
            "surfing",
            "skiing",
            "swimming",
            "fishing"
          ],
          "answer": 1,
          "explanation": "✅ Une montagne (**mountain**) + l'hiver (**winter**) → **skiing**, le ski. [[My uncle lives near a mountain, so he often goes skiing in the winter.|Mon oncle habite près d'une montagne, alors il fait souvent du ski en hiver.]]"
        },
        {
          "id": "25e6378a-7b1b-40b4-94d2-9a555fb93720",
          "type": "mcq",
          "prompt": "Complète : \"I dislike ___ because I always fall on the ice.\"",
          "options": [
            "surfing",
            "skating",
            "cycling",
            "skiing"
          ],
          "answer": 1,
          "explanation": "✅ Sur la glace (**ice**) → **skating**, le patin à glace. Le ski (skiing) se fait sur la neige. [[I dislike skating because I always fall on the ice.|Je n'aime pas le patin parce que je tombe toujours sur la glace.]]"
        },
        {
          "id": "563fa368-6dd0-45a0-a8f7-c20fe71b1d93",
          "type": "mcq",
          "prompt": "Complète : \"Last summer, my cousin tried ___ with her new surfboard.\"",
          "options": [
            "hunting",
            "surfing",
            "skating",
            "painting"
          ],
          "answer": 1,
          "explanation": "✅ Une planche de surf (**surfboard**) → **surfing**. [[Last summer, my cousin tried surfing.|L'été dernier, ma cousine a essayé le surf.]]"
        },
        {
          "id": "0a920b21-5cfa-46d6-8d13-888229bdfd4e",
          "type": "mcq",
          "prompt": "Complète : \"Tom hates killing animals, so he never goes ___.\"",
          "options": [
            "hunting",
            "cycling",
            "skiing",
            "dancing"
          ],
          "answer": 0,
          "explanation": "✅ Tuer des animaux (**killing animals**) → **hunting**, la chasse. [[He never goes hunting.|Il ne va jamais à la chasse.]]"
        },
        {
          "id": "4c08473f-991a-4a26-8bf8-f1d695fc99ff",
          "type": "mcq",
          "prompt": "Complète : \"I'm sorry, I can't go ___ with you. I hurt my foot.\"",
          "options": [
            "cooking",
            "fishing",
            "running",
            "reading"
          ],
          "answer": 2,
          "explanation": "✅ Mal au pied (**I hurt my foot**) : pas de **running**, la course à pied. [[go running|aller courir]]"
        },
        {
          "id": "5b6c1b75-a995-49ed-b940-7dbee10ded4e",
          "type": "mcq",
          "prompt": "Traduis : « J'aime le ski. »",
          "options": [
            "I like skis.",
            "I like the ski.",
            "I like the skiing.",
            "I like skiing."
          ],
          "answer": 3,
          "explanation": "✅ Un loisir = verbe en **-ing**, sans *the* : **I like skiing.**"
        },
        {
          "id": "1f32ccf1-8592-42cc-8575-b76acb3f704d",
          "type": "sort",
          "prompt": "Range chaque loisir : dans l'eau, sur la neige ou la glace, ou sur la route ?",
          "categories": [
            {
              "id": "water",
              "label": "🌊 Water"
            },
            {
              "id": "snow",
              "label": "❄️ Snow and ice"
            },
            {
              "id": "road",
              "label": "🛣️ Road"
            }
          ],
          "items": [
            {
              "text": "swimming",
              "cat": "water"
            },
            {
              "text": "surfing",
              "cat": "water"
            },
            {
              "text": "skiing",
              "cat": "snow"
            },
            {
              "text": "skating",
              "cat": "snow"
            },
            {
              "text": "cycling",
              "cat": "road"
            },
            {
              "text": "running",
              "cat": "road"
            },
            {
              "text": "driving",
              "cat": "road"
            }
          ],
          "explanation": "✅ Dans l'eau :\n- swimming, surfing\nSur la neige ou la glace :\n- skiing, skating\nSur la route :\n- cycling, running, driving"
        },
        {
          "id": "1c6f3231-5d28-498f-86ba-298a85784daa",
          "type": "fill",
          "prompt": "Complète avec **watch** + -ing.",
          "sentence": "My sister likes ___ TV in the evening.",
          "answers": [
            "watching"
          ],
          "explanation": "✅ watch → **watching**. [[My sister likes watching TV in the evening.|Ma sœur aime regarder la télé le soir.]]"
        }
      ]
    },
    {
      "id": 2,
      "title": "Spell the -ing",
      "subtitle": "Add -ing to the verb",
      "subtitleFr": "Comment écrire le verbe en -ing",
      "icon": "✍️",
      "color": "#FF8A3D",
      "lesson": {
        "title": "[[How to spell -ing|Comment écrire -ing]]",
        "points": [
          "En général, on ajoute **-ing** au verbe :\n- read → reading\n- fish → fishing\n- play → playing\n- ski → **skiing** (deux i !)",
          "Verbe terminé par un **e** muet, on enlève le e :\n- dance → **dancing**\n- skate → **skating**\n- drive → **driving**\n- cycle → **cycling**",
          "Verbe court en **consonne + voyelle + consonne**, on **double** la dernière consonne :\n- swim → **swimming**\n- run → **running**\n- shop → **shopping**\n- get → **getting**"
        ],
        "examples": [
          "[[I love **swimming** and **dancing**.|J'adore nager et danser.]]",
          "[[We go **shopping** on Saturdays.|Nous faisons les magasins le samedi.]]"
        ]
      },
      "exercises": [
        {
          "id": "4d330cae-64bb-49e3-97ea-9234d1e46dd8",
          "type": "sort",
          "prompt": "Comment écrit-on le verbe en -ing ?",
          "categories": [
            {
              "id": "ing",
              "label": "➕ + ing"
            },
            {
              "id": "e",
              "label": "✂️ e → ing"
            },
            {
              "id": "double",
              "label": "✌️ double + ing"
            }
          ],
          "items": [
            {
              "text": "read",
              "cat": "ing"
            },
            {
              "text": "fish",
              "cat": "ing"
            },
            {
              "text": "ski",
              "cat": "ing"
            },
            {
              "text": "dance",
              "cat": "e"
            },
            {
              "text": "skate",
              "cat": "e"
            },
            {
              "text": "drive",
              "cat": "e"
            },
            {
              "text": "swim",
              "cat": "double"
            },
            {
              "text": "run",
              "cat": "double"
            }
          ],
          "explanation": "✅ Les trois règles :\n- **+ ing** : reading, fishing, skiing\n- **e → ing** : dancing, skating, driving\n- **double + ing** : swimming, running"
        },
        {
          "id": "3c40d99a-8ed2-44b3-962d-22939dbc414b",
          "type": "match",
          "prompt": "Relie chaque verbe à sa forme en -ing.",
          "pairs": [
            {
              "left": "swim",
              "right": "swimming"
            },
            {
              "left": "dance",
              "right": "dancing"
            },
            {
              "left": "ski",
              "right": "skiing"
            },
            {
              "left": "run",
              "right": "running"
            },
            {
              "left": "cycle",
              "right": "cycling"
            },
            {
              "left": "paint",
              "right": "painting"
            }
          ],
          "explanation": "✅ Les pièges :\n- swim → swim**m**ing, run → run**n**ing (on double)\n- dance → dancing, cycle → cycling (sans e)\n- ski → sk**ii**ng (deux i)"
        },
        {
          "id": "7e02bf0c-e94f-4829-a83e-fd350782de3a",
          "type": "fill",
          "prompt": "Complète avec **swim** en -ing.",
          "sentence": "I often go to the beach at the weekend. I love ___.",
          "answers": [
            "swimming"
          ],
          "explanation": "✅ swim : consonne + voyelle + consonne, on double le m → **swimming**."
        },
        {
          "id": "b4488b18-a717-497c-88e2-db3308e4ec77",
          "type": "fill",
          "prompt": "Complète avec **drive** en -ing.",
          "sentence": "My uncle has a red sports car. He enjoys ___.",
          "answers": [
            "driving"
          ],
          "explanation": "✅ drive : on enlève le **e** → **driving**. [[He enjoys driving.|Il aime conduire.]]"
        },
        {
          "id": "11d8e006-2a6a-4c82-b59b-4658a938f079",
          "type": "fill",
          "prompt": "Complète avec **ski** en -ing.",
          "sentence": "In the winter, we go ___ in the mountains.",
          "answers": [
            "skiing"
          ],
          "explanation": "✅ ski + ing = **skiing**, avec deux i. [[We go skiing in the mountains.|Nous faisons du ski à la montagne.]]"
        },
        {
          "id": "6282e23d-3334-49df-81bb-8e35a44b4714",
          "type": "fill",
          "prompt": "Complète avec **dance** en -ing.",
          "sentence": "I don't like ___ because I'm not a good dancer.",
          "answers": [
            "dancing"
          ],
          "explanation": "✅ dance : on enlève le **e** → **dancing**. [[I don't like dancing.|Je n'aime pas danser.]]"
        },
        {
          "id": "f0f68646-81db-4b75-aaea-1436bdfde3c4",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "love",
            "swiming",
            "in",
            "the",
            "sea",
            "."
          ],
          "wrongIndex": 2,
          "correction": "swimming",
          "explanation": "✅ swim → **swimming** : on double le m."
        },
        {
          "id": "8d20832a-5841-4eb5-8303-84eda7bdf6b7",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "My",
            "brother",
            "goes",
            "sking",
            "every",
            "winter",
            "."
          ],
          "wrongIndex": 3,
          "correction": "skiing",
          "explanation": "✅ ski + ing = **skiing** : on garde le i du verbe."
        },
        {
          "id": "7554fac6-895a-4425-8f06-68b3a45c7c5c",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "She",
            "enjoys",
            "danceing",
            "with",
            "her",
            "friends",
            "."
          ],
          "wrongIndex": 2,
          "correction": "dancing",
          "explanation": "✅ dance : on enlève le e → **dancing**. [[She enjoys dancing with her friends.|Elle aime danser avec ses amis.]]"
        },
        {
          "id": "3772d3e5-524b-427e-b33c-df07725ad7b6",
          "type": "mcq",
          "prompt": "Quelle forme est bien écrite ?",
          "options": [
            "geting",
            "getteing",
            "getting",
            "gettin"
          ],
          "answer": 2,
          "explanation": "✅ get : consonne + voyelle + consonne, on double le t → **getting**. [[getting up early|se lever tôt]]"
        }
      ]
    },
    {
      "id": 3,
      "title": "Love it or hate it?",
      "subtitle": "From I love to I can't stand",
      "subtitleFr": "Du plus au moins : j'adore… je ne supporte pas",
      "icon": "❤️",
      "color": "#F5B700",
      "lesson": {
        "title": "[[Do you like it?|Est-ce que tu aimes ?]]",
        "points": [
          "😍 Tu aimes :\n- [[I love|j'adore]]\n- [[I really like / I like… a lot|j'aime beaucoup]]\n- [[I like|j'aime]]\n- [[I enjoy|j'aime, je prends plaisir à]]\n- [[I think… is great|je trouve que… c'est génial]]",
          "😐 Ni l'un ni l'autre :\n- [[I don't mind|ça ne me dérange pas, ça m'est égal]]\n- [[… is okay / … is alright|… ça va, c'est correct]]",
          "😠 Tu n'aimes pas :\n- [[I don't like / I dislike|je n'aime pas]]\n- [[I really don't like|je n'aime vraiment pas]]\n- [[I hate|je déteste]]\n- [[I can't stand / I can't bear|je ne supporte pas]]",
          "Après ces verbes, un **nom** (au pluriel et sans *the* pour parler en général) ou un verbe en **-ing** :\n- [[I love **cats**.|J'adore les chats.]]\n- [[I can't stand **getting up early**.|Je ne supporte pas de me lever tôt.]]"
        ],
        "examples": [
          "[[I **love** cats but I **can't stand** spiders.|J'adore les chats mais je ne supporte pas les araignées.]]",
          "[[I **don't mind** cold weather.|Le froid ne me dérange pas.]]"
        ]
      },
      "exercises": [
        {
          "id": "e642e0bc-be87-4592-9b12-81ddf5bb1ffc",
          "type": "sort",
          "prompt": "Range : tu aimes, ni l'un ni l'autre, ou tu n'aimes pas ?",
          "categories": [
            {
              "id": "like",
              "label": "😍 Like"
            },
            {
              "id": "neither",
              "label": "😐 Neither"
            },
            {
              "id": "dislike",
              "label": "😠 Dislike"
            }
          ],
          "items": [
            {
              "text": "I love",
              "cat": "like"
            },
            {
              "text": "I enjoy",
              "cat": "like"
            },
            {
              "text": "I really like",
              "cat": "like"
            },
            {
              "text": "I don't mind",
              "cat": "neither"
            },
            {
              "text": "It's okay",
              "cat": "neither"
            },
            {
              "text": "I hate",
              "cat": "dislike"
            },
            {
              "text": "I can't stand",
              "cat": "dislike"
            },
            {
              "text": "I can't bear",
              "cat": "dislike"
            }
          ],
          "explanation": "✅ 😍 love, enjoy, really like\n😐 don't mind, it's okay\n😠 hate, can't stand, can't bear"
        },
        {
          "id": "03b0b63c-3230-414e-8e94-7debabfc09bf",
          "type": "order",
          "prompt": "Range du plus positif 😍 au plus négatif 😠.",
          "words": [
            "I love",
            "I like",
            "I don't mind",
            "I don't like",
            "I hate"
          ],
          "translation": "j'adore → j'aime → ça ne me dérange pas → je n'aime pas → je déteste",
          "explanation": "✅ Du plus positif au plus négatif :\n- **I love** = j'adore\n- **I like** = j'aime\n- **I don't mind** = ça ne me dérange pas\n- **I don't like** = je n'aime pas\n- **I hate** = je déteste"
        },
        {
          "id": "531ea601-adb4-4ae1-a519-4638f9cc9bd3",
          "type": "mcq",
          "prompt": "Que veut dire **I can't stand** ?",
          "options": [
            "je ne peux pas me lever",
            "je ne peux pas rester debout",
            "je ne supporte pas",
            "je ne comprends pas"
          ],
          "answer": 2,
          "explanation": "✅ **I can't stand** = je ne supporte pas (stand = être debout, mais ici c'est une expression). On dit aussi **I can't bear**."
        },
        {
          "id": "0964d37d-e2ae-4717-8702-053498ad7ccc",
          "type": "match",
          "prompt": "Relie chaque expression à sa traduction.",
          "pairs": [
            {
              "left": "I love",
              "right": "j'adore"
            },
            {
              "left": "I hate",
              "right": "je déteste"
            },
            {
              "left": "I can't stand",
              "right": "je ne supporte pas"
            },
            {
              "left": "I don't mind",
              "right": "ça ne me dérange pas"
            },
            {
              "left": "I really like",
              "right": "j'aime beaucoup"
            }
          ],
          "explanation": "✅ Les expressions :\n- **I love** = j'adore\n- **I hate** = je déteste\n- **I can't stand** = je ne supporte pas\n- **I don't mind** = ça ne me dérange pas\n- **I really like** = j'aime beaucoup"
        },
        {
          "id": "e722853f-c8e6-43a1-a28f-024a21f1bfaf",
          "type": "mcq",
          "prompt": "Le froid ne te dérange pas. Que dis-tu ?",
          "options": [
            "I hate cold weather.",
            "I love cold weather.",
            "I can't stand cold weather.",
            "I don't mind cold weather."
          ],
          "answer": 3,
          "explanation": "✅ Ça ne me dérange pas = **I don't mind**. [[I don't mind cold weather.|Le froid ne me dérange pas.]]"
        },
        {
          "id": "7eff7ded-863a-4269-b8a4-1a05cade9b27",
          "type": "fill",
          "prompt": "Complète : « Je ne supporte pas de me lever tôt. »",
          "sentence": "I can't ___ getting up early.",
          "answers": [
            "stand",
            "bear"
          ],
          "explanation": "✅ Je ne supporte pas = **I can't stand** (ou I can't bear), puis le verbe en -ing."
        },
        {
          "id": "93ae439a-fdac-4f29-99e0-c9317c4f3850",
          "type": "fill",
          "prompt": "Complète : « Ça ne me dérange pas de faire mes devoirs. »",
          "sentence": "I don't ___ doing my homework.",
          "answers": [
            "mind"
          ],
          "explanation": "✅ Ça ne me dérange pas = **I don't mind** + verbe en -ing. [[I don't mind doing my homework.|Ça ne me dérange pas de faire mes devoirs.]]"
        },
        {
          "id": "08672c22-92c5-48b7-9a0d-f90ee7253b0a",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "can't",
            "support",
            "spiders",
            "."
          ],
          "wrongIndex": 2,
          "correction": "stand",
          "explanation": "✅ Faux ami : *support* = soutenir. Je ne supporte pas = **I can't stand** (ou I can't bear)."
        },
        {
          "id": "45dbb109-1169-40a4-84f1-dff395fb35b1",
          "type": "mcq",
          "prompt": "Traduis : « J'aime beaucoup la musique. »",
          "options": [
            "I like music a lot.",
            "I a lot like music.",
            "I like very much music.",
            "I like a lot music."
          ],
          "answer": 0,
          "explanation": "✅ **a lot** se met à la fin de la phrase. On peut dire aussi **I really like music.**"
        },
        {
          "id": "5d537aaf-04cb-420b-a972-77a5bfc66e39",
          "type": "mcq",
          "prompt": "Traduis : « J'adore les chats. »",
          "options": [
            "I loves cats.",
            "I like the cats.",
            "I love cats.",
            "I love the cats."
          ],
          "answer": 2,
          "explanation": "✅ Pour parler en général : nom au pluriel, **sans the**. Et pas de -s après I. **I love cats.**"
        }
      ]
    },
    {
      "id": 4,
      "title": "The little word",
      "subtitle": "Keen on, fond of, interested in",
      "subtitleFr": "Le petit mot qui va avec",
      "icon": "🧩",
      "color": "#2EC27E",
      "lesson": {
        "title": "[[Don't forget the little word!|N'oublie pas le petit mot !]]",
        "points": [
          "Ces expressions ont toujours leur **petit mot** :\n- [[I'm keen **on**|j'aime beaucoup, je suis passionné(e) de]]\n- [[I'm fond **of**|j'aime beaucoup]]\n- [[I'm interested **in**|je m'intéresse à]]\n- [[I'm crazy **about**|je suis fou / folle de, j'adore]]\n- [[I'm good **at**|je suis doué(e) en]]",
          "Ce sont des adjectifs : on les emploie avec **be** :\n- [[She**'s** fond of cats.|Elle aime beaucoup les chats.]]\n- [[**Are** you interested in science?|Est-ce que tu t'intéresses aux sciences ?]]",
          "Après le petit mot, un **nom** ou un verbe en **-ing** : [[I'm keen on **reading**.|J'aime beaucoup lire.]]",
          "Pour comparer, **prefer … to …** (pas *than*) : [[I prefer cats **to** dogs.|Je préfère les chats aux chiens.]]"
        ],
        "examples": [
          "[[I'm interested **in** science and I'm good **at** maths.|Je m'intéresse aux sciences et je suis doué(e) en maths.]]",
          "[[My brother is crazy **about** football.|Mon frère est fou de football.]]"
        ]
      },
      "exercises": [
        {
          "id": "eacb4713-bcdd-4fee-a075-63284807c127",
          "type": "match",
          "prompt": "Relie chaque expression à son petit mot.",
          "pairs": [
            {
              "left": "I'm keen…",
              "right": "on"
            },
            {
              "left": "I'm fond…",
              "right": "of"
            },
            {
              "left": "I'm interested…",
              "right": "in"
            },
            {
              "left": "I'm crazy…",
              "right": "about"
            },
            {
              "left": "I'm good…",
              "right": "at"
            }
          ],
          "explanation": "✅ Les petits mots :\n- keen **on**\n- fond **of**\n- interested **in**\n- crazy **about**\n- good **at**"
        },
        {
          "id": "c7aafcc3-86a7-43d8-a5df-dc9271df0e7b",
          "type": "match",
          "prompt": "Relie le début et la fin de chaque phrase.",
          "pairs": [
            {
              "left": "I enjoy meeting…",
              "right": "new people."
            },
            {
              "left": "I'm fond…",
              "right": "of music."
            },
            {
              "left": "I'm interested…",
              "right": "in science."
            },
            {
              "left": "I'm keen…",
              "right": "on reading."
            },
            {
              "left": "My favourite…",
              "right": "music is rap."
            },
            {
              "left": "The thing I hate most…",
              "right": "is spiders."
            }
          ],
          "explanation": "✅ Les phrases :\n- [[I enjoy meeting new people.|J'aime rencontrer des gens.]]\n- [[I'm fond of music.|J'aime beaucoup la musique.]]\n- [[I'm interested in science.|Je m'intéresse aux sciences.]]\n- [[I'm keen on reading.|J'aime beaucoup lire.]]\n- [[My favourite music is rap.|Ma musique préférée est le rap.]]\n- [[The thing I hate most is spiders.|Ce que je déteste le plus, ce sont les araignées.]]"
        },
        {
          "id": "70010fbe-81c2-444a-8982-fc63ab9d7db7",
          "type": "fill",
          "prompt": "Complète avec le petit mot.",
          "sentence": "I'm interested ___ science.",
          "answers": [
            "in"
          ],
          "explanation": "✅ S'intéresser **à** = be interested **in** (pas *at* ni *by*)."
        },
        {
          "id": "74fe0440-fe4b-4c55-a389-aee9ffe8d71a",
          "type": "fill",
          "prompt": "Complète avec le petit mot.",
          "sentence": "My little sister is fond ___ cats.",
          "answers": [
            "of"
          ],
          "explanation": "✅ **fond of** = aimer beaucoup. [[My little sister is fond of cats.|Ma petite sœur aime beaucoup les chats.]]"
        },
        {
          "id": "9a0df6c2-2035-49db-afbd-d74d8871a708",
          "type": "fill",
          "prompt": "Complète avec le petit mot.",
          "sentence": "My brother is crazy ___ football.",
          "answers": [
            "about"
          ],
          "explanation": "✅ **crazy about** = fou de. [[My brother is crazy about football.|Mon frère est fou de football.]]"
        },
        {
          "id": "d9b4acc3-9ed4-4eda-b2f4-04526dcbcfe0",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "am",
            "interested",
            "by",
            "science",
            "."
          ],
          "wrongIndex": 3,
          "correction": "in",
          "explanation": "✅ Piège : intéressé **par**… mais **interested in**."
        },
        {
          "id": "71bb6ed5-ddf5-4126-afe2-305d510bee4c",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "He",
            "is",
            "good",
            "in",
            "swimming",
            "."
          ],
          "wrongIndex": 3,
          "correction": "at",
          "explanation": "✅ Doué en = **good at**. [[He is good at swimming.|Il est doué en natation.]]"
        },
        {
          "id": "f0a6f080-90fd-4d04-a4e8-9ebaf8463b07",
          "type": "mcq",
          "prompt": "Traduis : « Est-ce que tu t'intéresses aux sciences ? »",
          "options": [
            "Are you interested in science?",
            "Do you interest in science?",
            "Are you interested by science?",
            "Do you interested in science?"
          ],
          "answer": 0,
          "explanation": "✅ **interested** est un adjectif : question avec **be** (Are you…?), puis le petit mot **in**."
        },
        {
          "id": "8155b8fe-0026-41d5-8c22-90d283c3b968",
          "type": "mcq",
          "prompt": "Traduis : « Je préfère les chats aux chiens. »",
          "options": [
            "I prefer cats to dogs.",
            "I prefer cats at dogs.",
            "I prefer cats than dogs.",
            "I prefer the cats to the dogs."
          ],
          "answer": 0,
          "explanation": "✅ Préférer A à B = **prefer A to B**. Pour parler en général : pluriel sans *the*."
        },
        {
          "id": "5b9af761-63c9-409e-b248-3ef1680fab8e",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre : « Je préfère la natation à la course. »",
          "words": [
            "I",
            "prefer",
            "swimming",
            "to",
            "running",
            "."
          ],
          "translation": "Je préfère la natation à la course.",
          "explanation": "✅ **prefer** + loisir en -ing + **to** + loisir en -ing."
        }
      ]
    },
    {
      "id": 5,
      "title": "-ing or to?",
      "subtitle": "Enjoy + -ing, would like + to",
      "subtitleFr": "Verbe en -ing ou to + verbe ?",
      "icon": "⚖️",
      "color": "#00B8D9",
      "lesson": {
        "title": "[[-ing or to?|-ing ou to ?]]",
        "points": [
          "**Toujours -ing** après :\n- enjoy, dislike\n- don't mind, can't stand\n- un petit mot (keen on, interested in…)\n- **go**, pour une activité : [[go swimming|aller nager]], [[go fishing|aller à la pêche]], [[go shopping|faire les magasins]]",
          "**-ing ou to + verbe**, les deux sont justes après **like, love, hate** :\n- [[I like swimming.|J'aime nager.]]\n- [[I like to swim.|J'aime nager.]]",
          "**Toujours to + verbe** après :\n- [[I'd like to (= I would like to)|j'aimerais, je voudrais]]\n- [[I want to|je veux]]",
          "Ne confonds pas :\n- [[I like|j'aime]] (en général)\n- [[I'd like to|j'aimerais]] (un souhait, poli)\n- [[I want to|je veux]] (plus direct)"
        ],
        "examples": [
          "[[I **enjoy** cook**ing**.|J'aime cuisiner.]]",
          "[[I**'d like to** go to the beach.|J'aimerais aller à la plage.]]"
        ]
      },
      "exercises": [
        {
          "id": "4659f4e3-cb34-4cfa-b7c9-218113f00154",
          "type": "sort",
          "prompt": "Après ce verbe : -ing, to + verbe, ou les deux ?",
          "categories": [
            {
              "id": "ing",
              "label": "-ing"
            },
            {
              "id": "both",
              "label": "-ing or to"
            },
            {
              "id": "to",
              "label": "to + verb"
            }
          ],
          "items": [
            {
              "text": "enjoy",
              "cat": "ing"
            },
            {
              "text": "dislike",
              "cat": "ing"
            },
            {
              "text": "don't mind",
              "cat": "ing"
            },
            {
              "text": "like",
              "cat": "both"
            },
            {
              "text": "love",
              "cat": "both"
            },
            {
              "text": "hate",
              "cat": "both"
            },
            {
              "text": "would like",
              "cat": "to"
            },
            {
              "text": "want",
              "cat": "to"
            }
          ],
          "explanation": "✅ Toujours -ing :\n- enjoy, dislike, don't mind\nLes deux :\n- like, love, hate\nToujours to :\n- would like, want"
        },
        {
          "id": "a35f934d-08ff-438e-966a-b2149292e6a8",
          "type": "mcq",
          "prompt": "Traduis : « J'adore nager. » Choisis les phrases justes.",
          "options": [
            "I love to swim.",
            "I love to swimming.",
            "I love swim.",
            "I love swimming."
          ],
          "answer": [
            0,
            3
          ],
          "explanation": "✅ Après **love** (comme like et hate) : **-ing** ou **to + verbe**. Jamais *to* + -ing."
        },
        {
          "id": "71565df6-0e54-4a1a-8001-32a0defabc1b",
          "type": "mcq",
          "prompt": "Complète : \"I'd like ___ to the beach.\"",
          "options": [
            "to go",
            "go",
            "going",
            "goes"
          ],
          "answer": 0,
          "explanation": "✅ Après **I'd like** (= I would like), toujours **to** + verbe. [[I'd like to go to the beach.|J'aimerais aller à la plage.]]"
        },
        {
          "id": "1a666844-1f38-465d-9f6c-a20a20fd498e",
          "type": "fill",
          "prompt": "Complète avec **cook** (deux réponses possibles).",
          "sentence": "My friends hate ___. They always eat at restaurants.",
          "answers": [
            "cooking",
            "to cook"
          ],
          "explanation": "✅ Après **hate** : **cooking** ou **to cook**. [[My friends hate cooking.|Mes amis détestent cuisiner.]]"
        },
        {
          "id": "5322751e-1125-41af-a78b-4aa9eb917ea4",
          "type": "fill",
          "prompt": "Complète avec **paint**.",
          "sentence": "My sister enjoys ___ with lots of colours.",
          "answers": [
            "painting"
          ],
          "explanation": "✅ Après **enjoy**, toujours -ing → **painting**. [[My sister enjoys painting.|Ma sœur aime peindre.]]"
        },
        {
          "id": "ab32093a-c54b-4708-84cb-1ea9415bc70d",
          "type": "fill",
          "prompt": "Complète : « Mon grand-père va à la pêche tous les dimanches. »",
          "sentence": "My grandfather goes ___ every Sunday.",
          "answers": [
            "fishing"
          ],
          "explanation": "✅ **go** + activité en -ing : **go fishing** = aller à la pêche."
        },
        {
          "id": "28397f0f-de2e-4c52-9129-c3db2e6d0710",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "enjoy",
            "read",
            "books",
            "."
          ],
          "wrongIndex": 2,
          "correction": "reading",
          "explanation": "✅ Après **enjoy**, toujours -ing → I enjoy **reading** books."
        },
        {
          "id": "b442033f-6ec0-4a3e-9520-9ef45e1587f3",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "We",
            "go",
            "shop",
            "on",
            "Saturdays",
            "."
          ],
          "wrongIndex": 2,
          "correction": "shopping",
          "explanation": "✅ **go** + -ing : we go **shopping** (on double le p)."
        },
        {
          "id": "e5c5565a-7845-4fdd-9c62-9c9c5221771e",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre : « J'aimerais faire du ski. »",
          "words": [
            "I'd",
            "like",
            "to",
            "go",
            "skiing",
            "."
          ],
          "translation": "J'aimerais faire du ski.",
          "explanation": "✅ **I'd like to** + verbe ; faire du ski = **go skiing**."
        },
        {
          "id": "5a92d434-3342-478a-acdc-95ce20cbe8ec",
          "type": "mcq",
          "prompt": "Que veut dire **I'd like to** ?",
          "options": [
            "j'aime",
            "je dois",
            "je veux",
            "j'aimerais"
          ],
          "answer": 3,
          "explanation": "✅ **I'd like to** = I would like to = j'aimerais, je voudrais.\n- I like = j'aime\n- I want to = je veux"
        }
      ]
    },
    {
      "id": 6,
      "title": "Read the profile",
      "subtitle": "Get to know me",
      "subtitleFr": "Lis le portrait de Lucy et réponds",
      "icon": "📖",
      "color": "#3D7BFF",
      "lesson": {
        "title": "[[Read and answer|Lis et réponds]]",
        "points": [
          "Lis le portrait de Lucy, une collégienne anglaise, puis réponds aux questions.",
          "Pour te présenter (« Get to know me ») :\n- [[My hobbies|mes loisirs]]\n- [[What I don't like|ce que je n'aime pas]]\n- [[My future|mon avenir]]"
        ],
        "examples": [
          "[[I'm crazy about surfing.|Je suis folle de surf.]]"
        ]
      },
      "exercises": [
        {
          "id": "90a43ce7-06bc-40be-bbe1-86117b509221",
          "type": "mcq",
          "prompt": "D'après le texte, quel loisir Lucy adore-t-elle ?",
          "options": [
            "Skating.",
            "Surfing.",
            "Skiing.",
            "Fishing."
          ],
          "answer": 1,
          "explanation": "✅ **I'm crazy about surfing** = je suis folle de surf.",
          "docId": "profile"
        },
        {
          "id": "5cfe5b72-6f09-4d28-9761-3d8f043166a6",
          "type": "mcq",
          "prompt": "D'après le texte, que ne supporte pas Lucy ?",
          "options": [
            "Doing her homework.",
            "Reading.",
            "Getting up early.",
            "Maths."
          ],
          "answer": 2,
          "explanation": "✅ **I can't stand getting up early.** Les devoirs ne la dérangent pas (I don't mind).",
          "docId": "profile"
        },
        {
          "id": "1849d82e-2196-4e52-97c7-895dd0eecabf",
          "type": "mcq",
          "prompt": "D'après le texte, que pense Lucy de ses devoirs ?",
          "options": [
            "Elle ne les fait jamais.",
            "Ça ne la dérange pas.",
            "Elle adore ça.",
            "Elle ne les supporte pas."
          ],
          "answer": 1,
          "explanation": "✅ **I don't mind doing my homework** = ça ne me dérange pas de faire mes devoirs.",
          "docId": "profile"
        },
        {
          "id": "0a340c39-656b-49aa-8044-e6cc97c77e69",
          "type": "mcq",
          "prompt": "D'après le texte, en quoi Lucy est-elle douée ?",
          "options": [
            "Cooking.",
            "Painting.",
            "Maths.",
            "Dancing."
          ],
          "answer": 2,
          "explanation": "✅ **I'm good at maths** = je suis douée en maths. Les sciences, elle s'y intéresse (interested in).",
          "docId": "profile"
        },
        {
          "id": "defb1593-8c7e-46d2-a8bc-f6e3cf96eb8f",
          "type": "mcq",
          "prompt": "D'après le texte, que préfère Lucy ?",
          "options": [
            "La ville à la mer.",
            "La montagne à la ville.",
            "La mer à la montagne.",
            "La montagne à la mer."
          ],
          "answer": 2,
          "explanation": "✅ **I prefer the sea to the mountains** : prefer A **to** B = préférer A à B.",
          "docId": "profile"
        },
        {
          "id": "eac3ac9e-f7ec-4d55-9198-c2f740aca81d",
          "type": "mcq",
          "prompt": "D'après le texte, qu'est-ce que Sam ne supporte pas ?",
          "options": [
            "Cooking.",
            "Hunting.",
            "Animals.",
            "Chocolate."
          ],
          "answer": 1,
          "explanation": "✅ Sam aime beaucoup les animaux (**fond of animals**), alors il ne supporte pas **la chasse** (hunting).",
          "docId": "profile"
        },
        {
          "id": "58b36653-0b3b-4e60-8a4a-77697c2351af",
          "type": "mcq",
          "prompt": "D'après le texte, qu'aimerait faire Lucy plus tard ?",
          "options": [
            "Be a cook.",
            "Be a maths teacher.",
            "Be a surf teacher.",
            "Live in the mountains."
          ],
          "answer": 2,
          "explanation": "✅ **I'd like to be a surf teacher** = j'aimerais être prof de surf.",
          "docId": "profile"
        },
        {
          "id": "e955b750-dffd-4597-ac72-07e5492ce0ee",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre : « Je ne supporte pas de me lever tôt. »",
          "words": [
            "I",
            "can't",
            "stand",
            "getting",
            "up",
            "early",
            "."
          ],
          "distractors": [
            "support"
          ],
          "translation": "Je ne supporte pas de me lever tôt.",
          "explanation": "✅ **can't stand** + verbe en -ing (pas *support*, qui veut dire soutenir)."
        },
        {
          "id": "1cf2f589-271a-4e48-a14e-d3b2e41fb359",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre : « Ça ne me dérange pas de faire mes devoirs. »",
          "words": [
            "I",
            "don't",
            "mind",
            "doing",
            "my",
            "homework",
            "."
          ],
          "distractors": [
            "making"
          ],
          "translation": "Ça ne me dérange pas de faire mes devoirs.",
          "explanation": "✅ **don't mind** + verbe en -ing ; faire ses devoirs = **do** your homework (pas *make*)."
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
          "Les pièges :\n- je ne supporte pas = **I can't stand** (pas *I can't support* : support = soutenir)\n- ça ne me dérange pas = **I don't mind**\n- je m'intéresse à = **I'm interested in** (pas *by*)\n- je suis doué(e) en = **I'm good at** (pas *in*)\n- je préfère A à B = **I prefer A to B** (pas *than*)",
          "À la maison :\n- faire la vaisselle = **wash the dishes** (ou **do the washing-up**, **do the dishes**)\n- faire mes devoirs = **do my homework** (pas *make*)\n- se lever tôt = **get up early**",
          "Les loisirs :\n- la pêche = **fishing** (pas *peach* : une pêche, le fruit)\n- faire les magasins = **go shopping**\n- je suis fou / folle de = **I'm crazy about**",
          "Vouloir :\n- j'aimerais = **I'd like to** (= I would like to)\n- je veux = **I want to**"
        ],
        "examples": [
          "[[I **can't stand** washing the dishes.|Je ne supporte pas de faire la vaisselle.]]",
          "[[He's **interested in** science.|Il s'intéresse aux sciences.]]"
        ]
      },
      "exercises": [
        {
          "id": "b1178769-9d52-4d94-8693-52345379f13b",
          "type": "mcq",
          "prompt": "Traduis : « Je ne supporte pas les araignées. »",
          "options": [
            "I can't stand spiders.",
            "I don't support spiders.",
            "I can't support spiders.",
            "I can't stand to spiders."
          ],
          "answer": 0,
          "explanation": "✅ Je ne supporte pas = **I can't stand** (ou I can't bear). *Support* = soutenir."
        },
        {
          "id": "0e2a28ca-ae58-4ac4-87b9-d7a7d565a10d",
          "type": "question",
          "prompt": "Comment dit-on « je ne supporte pas » en anglais ?",
          "answers": [
            "I can't stand",
            "I can't bear"
          ],
          "explanation": "✅ **I can't stand** (ou I can't bear), pas *I can't support*."
        },
        {
          "id": "678e20d5-5112-4e38-aa3c-8fed341bac57",
          "type": "question",
          "prompt": "Comment dit-on « ça ne me dérange pas » en anglais ?",
          "answers": [
            "I don't mind"
          ],
          "explanation": "✅ **I don't mind** + verbe en -ing : [[I don't mind doing my homework.|Ça ne me dérange pas de faire mes devoirs.]]"
        },
        {
          "id": "d7e09bbc-c22a-4c21-8338-7a29a5d4cf3b",
          "type": "question",
          "prompt": "Comment dit-on « je m'intéresse à » en anglais ?",
          "answers": [
            "I'm interested in"
          ],
          "explanation": "✅ **I'm interested in**, avec **be** et le petit mot **in** (pas *by*)."
        },
        {
          "id": "d13cea66-40e7-4af6-a82d-25c90102af19",
          "type": "question",
          "prompt": "Comment dit-on « je suis doué(e) en » en anglais ?",
          "answers": [
            "I'm good at"
          ],
          "explanation": "✅ **I'm good at** (pas *good in*) : [[I'm good at maths.|Je suis doué(e) en maths.]]"
        },
        {
          "id": "a87b0940-2d2d-4105-adf8-7e2483b39a95",
          "type": "question",
          "prompt": "Comment dit-on « je suis fou / folle de » en anglais ?",
          "answers": [
            "I'm crazy about"
          ],
          "explanation": "✅ **I'm crazy about** : [[My brother is crazy about football.|Mon frère est fou de football.]]"
        },
        {
          "id": "7510e5cf-227e-4b7b-a08f-cc228bfd5f5a",
          "type": "question",
          "prompt": "Comment dit-on « faire la vaisselle » en anglais ?",
          "answers": [
            "wash the dishes",
            "to wash the dishes",
            "do the washing-up",
            "to do the washing-up",
            "do the washing up",
            "to do the washing up",
            "do the dishes",
            "to do the dishes"
          ],
          "explanation": "✅ **wash the dishes** (ou do the washing-up, do the dishes)."
        },
        {
          "id": "d0df94d0-c9d5-42cd-859c-8f06333a64db",
          "type": "mcq",
          "prompt": "Traduis : « Je ne supporte pas de faire la vaisselle. »",
          "options": [
            "I can't support washing the dishes.",
            "I can't stand washing the dishes.",
            "I can't stand making the dishes.",
            "I can't stand to washing the dishes."
          ],
          "answer": 1,
          "explanation": "✅ **can't stand** + verbe en -ing ; faire la vaisselle = **wash the dishes**."
        },
        {
          "id": "8b29dbb2-e307-4e1e-a560-11ad8f27fc9a",
          "type": "question",
          "prompt": "Comment dit-on « faire mes devoirs » en anglais ?",
          "answers": [
            "do my homework",
            "to do my homework"
          ],
          "explanation": "✅ **do my homework** (pas *make*)."
        },
        {
          "id": "8eb6dea3-da66-4080-ae59-25d1be40159e",
          "type": "question",
          "prompt": "Comment dit-on « se lever tôt » en anglais ?",
          "answers": [
            "get up early",
            "to get up early"
          ],
          "explanation": "✅ **get up early** : [[I can't stand getting up early.|Je ne supporte pas de me lever tôt.]]"
        },
        {
          "id": "5db842c7-2850-4deb-b02b-b4c716ff952e",
          "type": "mcq",
          "prompt": "Traduis : « J'aime la pêche. »",
          "options": [
            "I like peach.",
            "I like fishing.",
            "I like the peach.",
            "I like fish."
          ],
          "answer": 1,
          "explanation": "✅ La pêche (le loisir) = **fishing**. *A peach* = une pêche (le fruit) ; *fish* = le poisson."
        },
        {
          "id": "57574398-bab8-4ec7-8ddb-4a62af24d64e",
          "type": "question",
          "prompt": "Comment dit-on « faire les magasins » en anglais ?",
          "answers": [
            "go shopping",
            "to go shopping"
          ],
          "explanation": "✅ **go shopping** : [[We go shopping on Saturdays.|Nous faisons les magasins le samedi.]]"
        },
        {
          "id": "bbf94572-00c9-45bb-bdda-723059ffcc6c",
          "type": "mcq",
          "prompt": "Traduis : « Je préfère la natation au vélo. »",
          "options": [
            "I prefer swim to cycle.",
            "I prefer swimming than cycling.",
            "I prefer the swimming to the cycling.",
            "I prefer swimming to cycling."
          ],
          "answer": 3,
          "explanation": "✅ **prefer** + loisir en -ing + **to** + loisir en -ing, sans *the*."
        },
        {
          "id": "2adf6397-c33c-49df-8a89-ad555a0cf288",
          "type": "question",
          "prompt": "Comment dit-on « j'aimerais » (+ verbe) en anglais ?",
          "answers": [
            "I'd like to",
            "I would like to",
            "I'd like",
            "I would like"
          ],
          "explanation": "✅ **I'd like to** (= I would like to) + verbe : [[I'd like to go skiing.|J'aimerais faire du ski.]]"
        },
        {
          "id": "dcb93c4f-3b42-48e0-81d8-9080196a5d89",
          "type": "question",
          "prompt": "Comment dit-on « je veux » (+ verbe) en anglais ?",
          "answers": [
            "I want to",
            "I want"
          ],
          "explanation": "✅ **I want to** + verbe : [[I want to go to the beach.|Je veux aller à la plage.]] Plus poli : I'd like to (j'aimerais)."
        }
      ]
    },
    {
      "id": 7,
      "title": "Boss: Translate!",
      "subtitle": "Likes and dislikes test",
      "subtitleFr": "Le contrôle : traduis en anglais",
      "icon": "👑",
      "color": "#E5383B",
      "lesson": {
        "title": "[[Boss: translate!|Boss : traduis !]]",
        "points": [
          "Avec ce que tu as appris, traduis correctement les phrases ci-dessous en anglais. Une seule chance par phrase !",
          "Vérifie chaque phrase :\n- après enjoy, dislike, don't mind, can't stand : verbe en **-ing**\n- après like, love, hate : **-ing** ou **to** + verbe\n- après I'd like, I want : **to** + verbe\n- le petit mot : keen **on**, fond **of**, interested **in**, crazy **about**, good **at**"
        ],
        "examples": [
          "[[I **can't stand** washing the dishes.|Je ne supporte pas de faire la vaisselle.]]",
          "[[I**'d like to** go skiing.|J'aimerais faire du ski.]]"
        ]
      },
      "draw": 12,
      "exercises": [
        {
          "id": "793e210c-3813-4a40-bc8d-6287f386bf09",
          "type": "question",
          "prompt": "Traduis : « Je ne supporte pas de faire la vaisselle. »",
          "answers": [
            "I can't stand washing the dishes.",
            "I can't bear washing the dishes.",
            "I can't stand doing the washing-up.",
            "I can't bear doing the washing-up.",
            "I can't stand doing the washing up.",
            "I can't bear doing the washing up.",
            "I can't stand doing the dishes.",
            "I can't bear doing the dishes.",
            "I can't stand washing dishes.",
            "I can't bear washing dishes."
          ],
          "explanation": "✅ **can't stand** + -ing ; faire la vaisselle = **wash the dishes**. (« Words to remember »)"
        },
        {
          "id": "06f9dd58-9ce9-4a45-a444-5233b7faa73d",
          "type": "question",
          "prompt": "Traduis : « Il s'intéresse aux sciences. »",
          "answers": [
            "He's interested in science.",
            "He's interested in sciences."
          ],
          "explanation": "✅ **be interested in** (pas *by*) : he**'s** interested **in**. (monde 4 et « Words to remember »)"
        },
        {
          "id": "c5838925-6b9c-43f2-814a-522ab0b7e54f",
          "type": "question",
          "prompt": "Traduis : « Est-ce que tu t'intéresses aux sciences ? »",
          "answers": [
            "Are you interested in science?",
            "Are you interested in sciences?"
          ],
          "explanation": "✅ Question avec **be** : **Are** you interested **in** science? (monde 4)"
        },
        {
          "id": "56fe9f9a-ab8e-43ab-80c4-4da64a816588",
          "type": "question",
          "prompt": "Traduis : « J'aime nager. »",
          "answers": [
            "I like swimming.",
            "I like to swim.",
            "I enjoy swimming."
          ],
          "explanation": "✅ Après **like** : swimming ou to swim. (monde 5)"
        },
        {
          "id": "ee2101f3-f194-43a2-b814-0a593e9f40d9",
          "type": "question",
          "prompt": "Traduis : « J'adore skier. »",
          "answers": [
            "I love skiing.",
            "I love to ski.",
            "I'm crazy about skiing."
          ],
          "explanation": "✅ Après **love** : skiing ou to ski (deux i à skiing). (mondes 2 et 5)"
        },
        {
          "id": "66c1c0a9-2803-4745-ae72-8f0e10ed0e8f",
          "type": "question",
          "prompt": "Traduis : « Ça ne me dérange pas de faire mes devoirs. »",
          "answers": [
            "I don't mind doing my homework."
          ],
          "explanation": "✅ **don't mind** + -ing ; faire ses devoirs = **do** (pas *make*). (mondes 3 et 6)"
        },
        {
          "id": "b13824e2-73ee-44fe-9c71-08bc3dbe52a3",
          "type": "question",
          "prompt": "Traduis : « Je ne supporte pas de me lever tôt. »",
          "answers": [
            "I can't stand getting up early.",
            "I can't bear getting up early."
          ],
          "explanation": "✅ **can't stand** + -ing : getting (on double le t). (mondes 3 et 6)"
        },
        {
          "id": "d9e15675-d314-4022-82c1-e2d644a5ce91",
          "type": "question",
          "prompt": "Traduis : « Le froid ne me dérange pas. »",
          "answers": [
            "I don't mind cold weather.",
            "I don't mind the cold."
          ],
          "explanation": "✅ Ça ne me dérange pas = **I don't mind**. (exemple du monde 3)"
        },
        {
          "id": "0595605d-d3c7-4535-b997-499d067e22a2",
          "type": "question",
          "prompt": "Traduis : « Je préfère les chats aux chiens. »",
          "answers": [
            "I prefer cats to dogs."
          ],
          "explanation": "✅ **prefer A to B**, pluriel sans *the*. (monde 4)"
        },
        {
          "id": "1b5160d8-d089-4ff1-957b-0309510d210e",
          "type": "question",
          "prompt": "Traduis : « Je préfère la natation au vélo. »",
          "answers": [
            "I prefer swimming to cycling."
          ],
          "explanation": "✅ **prefer** + -ing + **to** + -ing. (« Words to remember »)"
        },
        {
          "id": "d9726e80-5324-49cd-a5b8-77b77c927cc3",
          "type": "question",
          "prompt": "Traduis : « J'aimerais aller à la plage. »",
          "answers": [
            "I'd like to go to the beach.",
            "I would like to go to the beach."
          ],
          "explanation": "✅ **I'd like to** + verbe = j'aimerais. (exemple du monde 5)"
        },
        {
          "id": "056b90eb-8dc0-472a-9c75-827e695e4583",
          "type": "question",
          "prompt": "Traduis : « J'aimerais faire du ski. »",
          "answers": [
            "I'd like to go skiing.",
            "I would like to go skiing.",
            "I'd like to ski.",
            "I would like to ski."
          ],
          "explanation": "✅ **I'd like to** + verbe ; faire du ski = **go skiing**. (monde 5)"
        },
        {
          "id": "2c59df29-0744-4a4d-9e1f-f4db17098cb8",
          "type": "question",
          "prompt": "Traduis : « Je veux aller à la plage. »",
          "answers": [
            "I want to go to the beach."
          ],
          "explanation": "✅ Je veux = **I want to** (j'aimerais = I'd like to). (monde 5 et « Words to remember »)"
        },
        {
          "id": "c2c65a30-8a48-4cad-afbd-a5be56332b72",
          "type": "question",
          "prompt": "Traduis : « Elle aime danser avec ses amis. »",
          "answers": [
            "She enjoys dancing with her friends.",
            "She likes dancing with her friends.",
            "She likes to dance with her friends."
          ],
          "explanation": "✅ she → **enjoys** / **likes** + dancing (sans e). (mondes 2 et 5)"
        },
        {
          "id": "3f550586-d204-46b3-9d92-de6cbfedc922",
          "type": "question",
          "prompt": "Traduis : « Je n'aime pas danser. »",
          "answers": [
            "I don't like dancing.",
            "I don't like to dance.",
            "I dislike dancing."
          ],
          "explanation": "✅ **don't like** + dancing (ou to dance) ; **dislike** + -ing seulement. (monde 2)"
        },
        {
          "id": "ffc1d7fc-48bc-4e08-9f92-7180343ce1cc",
          "type": "question",
          "prompt": "Traduis : « Mon grand-père va à la pêche tous les dimanches. »",
          "answers": [
            "My grandfather goes fishing every Sunday.",
            "My grandfather goes fishing on Sundays."
          ],
          "explanation": "✅ **go fishing** = aller à la pêche ; he → **goes**. (monde 5)"
        },
        {
          "id": "6c79f25d-3346-4edc-a020-d7a4d30c42de",
          "type": "question",
          "prompt": "Traduis : « Nous faisons les magasins le samedi. »",
          "answers": [
            "We go shopping on Saturdays.",
            "We go shopping every Saturday."
          ],
          "explanation": "✅ **go shopping**, avec deux p. (mondes 2 et 5)"
        },
        {
          "id": "55efbc71-5a7d-466a-976b-62661b926063",
          "type": "question",
          "prompt": "Traduis : « Il est doué en natation. »",
          "answers": [
            "He's good at swimming."
          ],
          "explanation": "✅ **good at** (pas *in*) + swimming. (monde 4)"
        },
        {
          "id": "d1025237-2218-4251-abbf-ba2e226a471e",
          "type": "question",
          "prompt": "Traduis : « Mon frère est fou de football. »",
          "answers": [
            "My brother is crazy about football."
          ],
          "explanation": "✅ **crazy about** = fou de. (exemple du monde 4)"
        },
        {
          "id": "e04d81e5-dfc4-4e1f-ad4b-acf2db158930",
          "type": "question",
          "prompt": "Traduis : « Ma petite sœur aime beaucoup les chats. »",
          "answers": [
            "My little sister is fond of cats.",
            "My little sister is keen on cats.",
            "My little sister really likes cats.",
            "My little sister likes cats a lot."
          ],
          "explanation": "✅ **fond of** (ou keen on, really likes). (monde 4)"
        },
        {
          "id": "b0f217a7-062e-4167-8d13-a9c053386bc8",
          "type": "question",
          "prompt": "Traduis : « Je ne supporte pas les araignées. »",
          "answers": [
            "I can't stand spiders.",
            "I can't bear spiders."
          ],
          "explanation": "✅ **can't stand** (pas *support*) ; spiders sans *the*. (« Words to remember »)"
        },
        {
          "id": "247dbf61-4f45-4539-80c6-c0492de90ba1",
          "type": "question",
          "prompt": "Traduis : « J'aime beaucoup la musique. »",
          "answers": [
            "I really like music.",
            "I like music a lot.",
            "I'm keen on music.",
            "I'm fond of music."
          ],
          "explanation": "✅ **really like** ou **like… a lot** (a lot à la fin). (monde 3)"
        },
        {
          "id": "0fa6bc6a-d966-4514-9678-bd6ccbec9600",
          "type": "question",
          "prompt": "Traduis : « Mes amis détestent cuisiner. »",
          "answers": [
            "My friends hate cooking.",
            "My friends hate to cook."
          ],
          "explanation": "✅ Après **hate** : cooking ou to cook. (monde 5)"
        },
        {
          "id": "709ab891-9126-4f70-8a53-b307296834fe",
          "type": "question",
          "prompt": "Traduis : « Mon frère ne supporte pas la chasse. »",
          "answers": [
            "My brother can't stand hunting.",
            "My brother can't bear hunting."
          ],
          "explanation": "✅ **can't stand** + -ing ; la chasse = **hunting**. (portrait de Lucy, monde 6)"
        },
        {
          "id": "082aa345-4ae4-4424-8c7f-fd97fa8704f2",
          "type": "question",
          "prompt": "Traduis : « J'aime la pêche. »",
          "answers": [
            "I like fishing.",
            "I like to fish.",
            "I enjoy fishing."
          ],
          "explanation": "✅ La pêche = **fishing** (pas *peach*). (« Words to remember »)"
        },
        {
          "id": "2110a1e6-fb52-4365-82b1-7c04fcdcb490",
          "type": "question",
          "prompt": "Traduis : « Ma sœur aime peindre. »",
          "answers": [
            "My sister enjoys painting.",
            "My sister likes painting.",
            "My sister likes to paint."
          ],
          "explanation": "✅ she → **enjoys** ou **likes** + painting. (monde 5)"
        },
        {
          "id": "80d6e1fd-f0c0-4810-a906-4b53cee573cf",
          "type": "question",
          "prompt": "Traduis : « J'aime regarder la télé. »",
          "answers": [
            "I like watching TV.",
            "I like to watch TV.",
            "I enjoy watching TV."
          ],
          "explanation": "✅ **like** + watching (ou to watch). (monde 1)"
        },
        {
          "id": "327266e2-79b3-4e57-8d06-7f9f9501c33d",
          "type": "question",
          "prompt": "Traduis : « Je préfère la mer à la montagne. »",
          "answers": [
            "I prefer the sea to the mountains.",
            "I prefer the sea to the mountain."
          ],
          "explanation": "✅ **prefer A to B**. (portrait de Lucy, monde 6)"
        },
        {
          "id": "553a9bd2-8919-4bde-aedc-415a9f01ced3",
          "type": "question",
          "prompt": "Traduis : « Je n'aime pas le patin à glace. »",
          "answers": [
            "I don't like skating.",
            "I dislike skating.",
            "I don't like to skate.",
            "I don't like ice skating.",
            "I dislike ice skating."
          ],
          "explanation": "✅ Le patin à glace = **skating** (sans e). (monde 1)"
        }
      ]
    }
  ]
});
