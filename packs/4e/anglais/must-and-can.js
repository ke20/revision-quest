/* Pack « Must, mustn't, can, can't » — anglais 4e (path: 4e/anglais/must-and-can). Format : voir packs/README.md
   Source: 4e English notebook — lesson "Must / Mustn't / Can / Can't" (obligation, prohibition, possible / allowed,
   impossible / forbidden, same form for every person, followed by the base form), "Spelling bee competition"
   worksheet (contest rules to complete with must, mustn't, can, can't), "Get to know me" talents (I can … very well /
   quite well / a little, I can't … at all) and the can / can't sentences of the "Dear Betty" letters.
   Rules, letters and sentences reworded. Syntax in texts: **bold** and [[word|traduction]]. */
window.registerPack({
  "path": "4e/anglais/must-and-can",
  "format": 1,
  "lang": "en",
  "meta": {
    "title": "Must, mustn't, can, can't",
    "description": "Obligation, interdiction, possibilité et talents : les règles de la classe et du concours d'orthographe (Spelling Bee).",
    "icon": "🐝",
    "color": "#CA8A04"
  },
  "documents": [
    {
      "id": "spelling-bee",
      "title": "Spelling Bee day",
      "screen": true,
      "text": "Today, our English class has a **spelling bee**: a contest where you [[spell|épelles]] words out loud, [[letter by letter|lettre par lettre]].\n- The teacher reads a word from our list of [[school supplies|fournitures scolaires]].\n- One [[contestant|candidat(e)]] spells the word.\n- The contestant doesn't understand the word? [[It's OK to|On a le droit de]] ask the teacher to repeat it.\n- Everybody in the room [[needs to|a besoin de]] hear the letters, so the contestant speaks [[loudly|fort]].\n- [[Once|Dès que]] the contestant starts spelling, it's [[too late|trop tard]] to change the answer.\n- The other students stay [[silent|silencieux]]: helping the contestant is [[forbidden|interdit]]!\n- A correct word: you stay in the game for the [[next round|tour suivant]].\n- A [[mistake|erreur]]: you are [[eliminated|éliminé(e)]].\n- The game goes on until only two students are [[left|restants]]."
    }
  ],
  "worlds": [
    {
      "id": 1,
      "title": "Must",
      "subtitle": "Rules you must follow",
      "subtitleFr": "L'obligation",
      "icon": "☝️",
      "color": "#FF5C8A",
      "lesson": {
        "title": "[[Must: an obligation|Must : une obligation]]",
        "points": [
          "**must** + base verbale = une **obligation** : c'est obligatoire. En français : « tu dois… », « il faut… ».",
          "**must** a la **même forme** à toutes les personnes :\n- I must\n- you must\n- he / she / it must\n- we / you / they must",
          "Après must vient la **base verbale** (le verbe sans **to** et sans **-s**) : [[She **must do** her homework.|Elle doit faire ses devoirs.]]"
        ],
        "examples": [
          "[[You **must** listen to the teacher.|Tu dois écouter le professeur.]]",
          "[[We **must** be on time.|Nous devons être à l'heure.]]",
          "[[Students **must** spell the word correctly.|Les élèves doivent épeler le mot correctement.]]"
        ]
      },
      "exercises": [
        {
          "id": "c93dd897-18d6-4784-afc9-736c6ac16ed4",
          "type": "mcq",
          "prompt": "Que veut dire **must** dans : \"You must be on time.\" ?",
          "options": [
            "C'est possible.",
            "C'est une obligation.",
            "C'est un talent.",
            "C'est interdit."
          ],
          "answer": 1,
          "explanation": "✅ **must** = une **obligation** (devoir, il faut) : [[You must be on time.|Tu dois être à l'heure.]]"
        },
        {
          "id": "509b5b9b-0deb-4893-b7e7-59b650ae207e",
          "type": "match",
          "prompt": "Relie chaque règle de la classe à sa traduction.",
          "pairs": [
            {
              "left": "You must listen to the teacher.",
              "right": "Tu dois écouter le professeur."
            },
            {
              "left": "You must raise your hand.",
              "right": "Tu dois lever la main."
            },
            {
              "left": "You must be on time.",
              "right": "Tu dois être à l'heure."
            },
            {
              "left": "You must bring your books.",
              "right": "Tu dois apporter tes livres."
            },
            {
              "left": "You must do your homework.",
              "right": "Tu dois faire tes devoirs."
            }
          ],
          "explanation": "✅ Les règles :\n- **listen to** = écouter\n- **raise your hand** = lever la main\n- **be on time** = être à l'heure\n- **bring** = apporter\n- **do your homework** = faire tes devoirs"
        },
        {
          "id": "285c427f-08b1-495a-b713-5bfb5fe9e5b6",
          "type": "fill",
          "prompt": "Complète la règle (lever).",
          "sentence": "You must ___ your hand before you speak.",
          "answers": [
            "raise",
            "put up"
          ],
          "explanation": "✅ [[raise your hand|lever la main]] (on dit aussi **put up** your hand). [[You must raise your hand before you speak.|Tu dois lever la main avant de parler.]]",
          "hint": "Le verbe commence par r…"
        },
        {
          "id": "ab40a5a0-6dc2-4511-a7c5-edbf991c07e0",
          "type": "fill",
          "prompt": "Complète la règle (à l'heure).",
          "sentence": "We must be ___.",
          "answers": [
            "on time"
          ],
          "explanation": "✅ être à l'heure = **be on time** : [[We must be on time.|Nous devons être à l'heure.]]"
        },
        {
          "id": "b123db80-3cb4-4617-9142-bee7382d8166",
          "type": "fill",
          "prompt": "Complète la règle (faire tes devoirs).",
          "sentence": "You must ___ your homework.",
          "answers": [
            "do"
          ],
          "explanation": "✅ faire ses devoirs = **do** your homework (pas *make*, et **homework** sans -s) : [[You must do your homework.|Tu dois faire tes devoirs.]]"
        },
        {
          "id": "03cd597d-fc90-4d3e-aa61-ca7d09fe52bc",
          "type": "fill",
          "prompt": "Complète avec le petit mot qui manque.",
          "sentence": "You must listen ___ the teacher.",
          "answers": [
            "to"
          ],
          "explanation": "✅ On écoute **quelqu'un** = listen **to** somebody : [[You must listen to the teacher.|Tu dois écouter le professeur.]]"
        },
        {
          "id": "3827f158-b060-4bdd-900a-91da02887eab",
          "type": "mcq",
          "prompt": "Complète : \"My brother ___ do his homework.\"",
          "options": [
            "must to",
            "musts",
            "is must",
            "must"
          ],
          "answer": 3,
          "explanation": "✅ **must** ne change jamais, même avec he / she : [[My brother must do his homework.|Mon frère doit faire ses devoirs.]]"
        },
        {
          "id": "08e217ec-084b-4e80-8161-9a9d25116057",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "We",
            "must",
            "be",
            "quiet",
            "."
          ],
          "distractors": [
            "are"
          ],
          "translation": "Nous devons être silencieux.",
          "explanation": "✅ must + **be** (base verbale) : [[We must be quiet.|Nous devons être silencieux.]]"
        },
        {
          "id": "41b9b53a-16c8-4489-93ce-4a025cc172da",
          "type": "mcq",
          "prompt": "Traduis : « Tu dois lever la main. »",
          "options": [
            "You must to raise your hand.",
            "You must raise your hand.",
            "You musts raise your hand.",
            "You do must raise your hand."
          ],
          "answer": 1,
          "explanation": "✅ **must** + base verbale, sans to, sans -s, sans do : [[You must raise your hand.|Tu dois lever la main.]]"
        },
        {
          "id": "3959f010-11b8-4c92-b743-7e882665c057",
          "type": "fill",
          "prompt": "Complète avec **must** et le verbe **spell**.",
          "sentence": "Students ___ the word correctly.",
          "answers": [
            "must spell"
          ],
          "explanation": "✅ **must spell** : [[Students must spell the word correctly.|Les élèves doivent épeler le mot correctement.]]"
        }
      ]
    },
    {
      "id": 2,
      "title": "Mustn't",
      "subtitle": "It's forbidden!",
      "subtitleFr": "L'interdiction",
      "icon": "🚫",
      "color": "#FF8A3D",
      "lesson": {
        "title": "[[Mustn't: it's forbidden!|Mustn't : c'est interdit !]]",
        "points": [
          "**mustn't** (must not) + base verbale = une **interdiction** : c'est interdit. En français : « tu ne dois pas… », « il ne faut pas… ».",
          "Même forme à toutes les personnes, et **jamais de do** : *You don't must* ❌ → **You mustn't** ✅",
          "L'apostrophe remplace le **o** de not : **mustn't** (pas *must'nt*). On ne prononce pas le premier **t** : [ˈmʌsnt]."
        ],
        "examples": [
          "[[You **mustn't** run in the corridors.|Tu ne dois pas courir dans les couloirs.]]",
          "[[You **mustn't** use your phone in class.|Tu ne dois pas utiliser ton téléphone en classe.]]",
          "[[The class **mustn't** help the contestant.|La classe ne doit pas aider le candidat.]]"
        ]
      },
      "exercises": [
        {
          "id": "f31fdea5-6c79-44bc-b8cc-b580ea5b5e8a",
          "type": "sort",
          "prompt": "Range chaque règle de la classe : **must** ou **mustn't** ?",
          "categories": [
            {
              "id": "must",
              "label": "✅ You must…"
            },
            {
              "id": "mustnt",
              "label": "🚫 You mustn't…"
            }
          ],
          "items": [
            {
              "text": "listen to the teacher",
              "cat": "must"
            },
            {
              "text": "be on time",
              "cat": "must"
            },
            {
              "text": "raise your hand",
              "cat": "must"
            },
            {
              "text": "bring your books",
              "cat": "must"
            },
            {
              "text": "run in the corridors",
              "cat": "mustnt"
            },
            {
              "text": "chew gum in class",
              "cat": "mustnt"
            },
            {
              "text": "shout in class",
              "cat": "mustnt"
            },
            {
              "text": "use your phone in class",
              "cat": "mustnt"
            }
          ],
          "explanation": "✅ Deux sortes de règles :\n- obligation → **must** (listen, be on time, raise your hand, bring your books)\n- interdiction → **mustn't** (run, chew gum, shout, use your phone)"
        },
        {
          "id": "319c2405-2afd-4e64-b8ad-b59f3c5824e9",
          "type": "mcq",
          "prompt": "« You mustn't chew gum in class. » Qu'est-ce que ça veut dire ?",
          "options": [
            "On sait mâcher du chewing-gum en classe.",
            "On doit mâcher du chewing-gum en classe.",
            "On a le droit de mâcher du chewing-gum en classe.",
            "C'est interdit de mâcher du chewing-gum en classe."
          ],
          "answer": 3,
          "explanation": "✅ **mustn't** = c'est **interdit**. [[chew gum|mâcher du chewing-gum]]"
        },
        {
          "id": "0a050e1d-c683-4c71-8946-20f4bb3464e5",
          "type": "fill",
          "prompt": "Complète avec **must** ou **mustn't**.",
          "sentence": "You ___ use your phone in class. Switch it off!",
          "answers": [
            "mustn't",
            "must not"
          ],
          "explanation": "✅ C'est interdit → **mustn't** : [[You mustn't use your phone in class. Switch it off!|Tu ne dois pas utiliser ton téléphone en classe. Éteins-le !]]"
        },
        {
          "id": "315f4d43-0a1e-456c-86c3-fd8756859d57",
          "type": "fill",
          "prompt": "Complète avec **must** ou **mustn't**.",
          "sentence": "We ___ run in the corridors.",
          "answers": [
            "mustn't",
            "must not"
          ],
          "explanation": "✅ Courir dans les couloirs est interdit → **mustn't** : [[We mustn't run in the corridors.|Nous ne devons pas courir dans les couloirs.]]"
        },
        {
          "id": "426c9ab7-ae01-46c5-b44b-7b238c074084",
          "type": "fill",
          "prompt": "Complète la règle (crier).",
          "sentence": "You mustn't ___ in class.",
          "answers": [
            "shout"
          ],
          "explanation": "✅ crier = **shout** : [[You mustn't shout in class.|Tu ne dois pas crier en classe.]]"
        },
        {
          "id": "27de093f-c06f-4523-afa5-bd9e3bcc837a",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "The",
            "class",
            "mustn't",
            "help",
            "the",
            "contestant",
            "."
          ],
          "distractors": [
            "don't",
            "helps"
          ],
          "translation": "La classe ne doit pas aider le candidat.",
          "explanation": "✅ mustn't + **help** (base verbale, sans -s) : [[The class mustn't help the contestant.|La classe ne doit pas aider le candidat.]]"
        },
        {
          "id": "f381005b-6892-43e2-aa8e-013170036079",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "You",
            "mustn't",
            "chew",
            "gum",
            "in",
            "class",
            "."
          ],
          "distractors": [
            "don't"
          ],
          "translation": "Tu ne dois pas mâcher de chewing-gum en classe.",
          "explanation": "✅ Sujet + **mustn't** + verbe, sans do : [[You mustn't chew gum in class.|Tu ne dois pas mâcher de chewing-gum en classe.]]"
        },
        {
          "id": "b074b16f-501b-4898-803c-96194d6f9e8f",
          "type": "mcq",
          "prompt": "Traduis : « Tu ne dois pas crier. »",
          "options": [
            "You don't must shout.",
            "You mustn't shout.",
            "You mustn't to shout.",
            "You must don't shout."
          ],
          "answer": 1,
          "explanation": "✅ **mustn't** + base verbale, sans do et sans to : [[You mustn't shout.|Tu ne dois pas crier.]]"
        },
        {
          "id": "2224576b-592f-4b65-b949-685bf9f03f78",
          "type": "mcq",
          "prompt": "Traduis : « Il ne faut pas courir dans les couloirs. »",
          "options": [
            "You mustn't run in the corridors.",
            "It doesn't must run in the corridors.",
            "It mustn't to run in the corridors.",
            "You don't must run in the corridors."
          ],
          "answer": 0,
          "explanation": "✅ « il ne faut pas » = une interdiction → **You mustn't** : [[You mustn't run in the corridors.|Il ne faut pas courir dans les couloirs.]]"
        },
        {
          "id": "9c47e0d5-ccfb-4a79-8259-39d613687b39",
          "type": "spot",
          "prompt": "Cette règle de la classe est fausse : touche le mot à changer.",
          "tokens": [
            "You",
            "must",
            "run",
            "in",
            "the",
            "corridors",
            "."
          ],
          "wrongIndex": 1,
          "correction": "mustn't",
          "explanation": "✅ Courir dans les couloirs, c'est dangereux : c'est **interdit** → [[You mustn't run in the corridors.|Tu ne dois pas courir dans les couloirs.]]"
        },
        {
          "id": "3a9cc7b8-6e54-4376-88f1-122f10022428",
          "type": "mcq",
          "prompt": "Comment écrit-on **must not** en forme courte ?",
          "options": [
            "musn't",
            "mus'tn",
            "must'nt",
            "mustn't"
          ],
          "answer": 3,
          "explanation": "✅ L'apostrophe remplace le **o** de not : must n**o**t → **mustn't**. Le premier t ne se prononce pas, mais il s'écrit."
        }
      ]
    },
    {
      "id": 3,
      "title": "Can",
      "subtitle": "Allowed, possible, talents",
      "subtitleFr": "La permission, la possibilité, les talents",
      "icon": "💪",
      "color": "#F5B700",
      "lesson": {
        "title": "[[Can: allowed, possible or a talent|Can : permis, possible ou talent]]",
        "points": [
          "**can** + base verbale :\n- c'est **permis** ou **possible** : [[You **can** use a dictionary.|Tu peux utiliser un dictionnaire.]]\n- c'est un **talent**, ce qu'on **sait** faire : [[I **can** swim.|Je sais nager.]]",
          "Pour dire à quel point, à la fin de la phrase :\n- [[I can swim **very well**.|Je sais très bien nager.]]\n- [[I can draw **quite well**.|Je sais assez bien dessiner.]]\n- [[I can cook **a little**.|Je sais un peu cuisiner.]]",
          "Question : **Can** + sujet + base verbale, sans do :\n- [[**Can** you help me?|Peux-tu m'aider ?]]\n- [[What **can** I do?|Que puis-je faire ?]]"
        ],
        "examples": [
          "[[She **can** play the piano very well.|Elle sait très bien jouer du piano.]]",
          "[[You **can** ask the teacher to repeat the word.|Tu peux demander au professeur de répéter le mot.]]"
        ]
      },
      "exercises": [
        {
          "id": "f9041362-616a-4d37-8c73-19456d46d43a",
          "type": "mcq",
          "prompt": "Que veut dire **can** dans : \"You can use a dictionary.\" ?",
          "options": [
            "C'est permis.",
            "C'est obligatoire.",
            "C'est interdit.",
            "C'est impossible."
          ],
          "answer": 0,
          "explanation": "✅ **can** = c'est **permis** : [[You can use a dictionary.|Tu peux utiliser un dictionnaire.]]"
        },
        {
          "id": "b7ae7e29-cceb-4389-bee9-135277478837",
          "type": "mcq",
          "prompt": "Que veut dire : \"I can swim.\" ?",
          "options": [
            "Je dois nager.",
            "Je n'ai pas le droit de nager.",
            "Je sais nager.",
            "J'aime nager."
          ],
          "answer": 2,
          "explanation": "✅ **can** = un talent, ce qu'on **sait** faire : [[I can swim.|Je sais nager.]]"
        },
        {
          "id": "6b19b9fb-c0fa-4108-bff1-17eba2c9fb98",
          "type": "match",
          "prompt": "Relie chaque talent à sa traduction.",
          "pairs": [
            {
              "left": "I can swim very well.",
              "right": "Je sais très bien nager."
            },
            {
              "left": "I can draw quite well.",
              "right": "Je sais assez bien dessiner."
            },
            {
              "left": "I can cook a little.",
              "right": "Je sais un peu cuisiner."
            },
            {
              "left": "She can play the piano.",
              "right": "Elle sait jouer du piano."
            }
          ],
          "explanation": "✅ À quel point :\n- **very well** = très bien\n- **quite well** = assez bien\n- **a little** = un peu"
        },
        {
          "id": "b92255ac-8e00-4e96-8381-bd5aa898ea7b",
          "type": "fill",
          "prompt": "Complète (très bien).",
          "sentence": "I can swim ___.",
          "answers": [
            "very well"
          ],
          "explanation": "✅ très bien = **very well** (pas *very good*) : [[I can swim very well.|Je sais très bien nager.]]"
        },
        {
          "id": "22cb0136-07ca-4602-9392-9a0cac2afe6a",
          "type": "fill",
          "prompt": "Complète (un peu).",
          "sentence": "He can speak Spanish ___.",
          "answers": [
            "a little"
          ],
          "explanation": "✅ un peu = **a little** : [[He can speak Spanish a little.|Il sait un peu parler espagnol.]]"
        },
        {
          "id": "8b19ca21-ab0d-4dd8-9f1c-47428d218c7d",
          "type": "fill",
          "prompt": "Complète (assez bien).",
          "sentence": "I can draw ___.",
          "answers": [
            "quite well",
            "fairly well",
            "pretty well"
          ],
          "explanation": "✅ assez bien = **quite well** : [[I can draw quite well.|Je sais assez bien dessiner.]]"
        },
        {
          "id": "bbe03477-55e1-499c-ae35-a2af252fc227",
          "type": "mcq",
          "prompt": "Traduis : « Elle sait très bien jouer du piano. »",
          "options": [
            "She knows play the piano very well.",
            "She can very well play the piano.",
            "She can play the piano very good.",
            "She can play the piano very well."
          ],
          "answer": 3,
          "explanation": "✅ savoir faire = **can** ; **very well** se met à la fin : [[She can play the piano very well.|Elle sait très bien jouer du piano.]]"
        },
        {
          "id": "783390be-9ab6-4575-ae59-1d00218b7d55",
          "type": "fill",
          "prompt": "Complète la question.",
          "sentence": "___ I go to the toilet, please?",
          "answers": [
            "Can",
            "May"
          ],
          "explanation": "✅ Pour demander la permission : **Can** + I + verbe ? [[Can I go to the toilet, please?|Est-ce que je peux aller aux toilettes, s'il vous plaît ?]]"
        },
        {
          "id": "a265ad46-da58-4c42-873f-61fb0fb93dc7",
          "type": "order",
          "prompt": "Remets la question dans l'ordre.",
          "words": [
            "Can",
            "you",
            "help",
            "me",
            "?"
          ],
          "distractors": [
            "Do"
          ],
          "translation": "Peux-tu m'aider ?",
          "explanation": "✅ **Can** passe devant le sujet, sans do : [[Can you help me?|Peux-tu m'aider ?]]"
        },
        {
          "id": "7a3e410f-75ed-4bd8-a3bb-0b6bae396587",
          "type": "order",
          "prompt": "Remets la question dans l'ordre.",
          "words": [
            "What",
            "can",
            "I",
            "do",
            "?"
          ],
          "distractors": [
            "to"
          ],
          "translation": "Que puis-je faire ?",
          "explanation": "✅ Mot interrogatif + **can** + sujet + verbe : [[What can I do?|Que puis-je faire ?]]"
        },
        {
          "id": "c243f2a9-48ac-468c-a4f8-35eeff9461bd",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "You",
            "can",
            "ask",
            "the",
            "teacher",
            "to",
            "repeat",
            "the",
            "word",
            "."
          ],
          "translation": "Tu peux demander au professeur de répéter le mot.",
          "explanation": "✅ **can ask** = c'est permis. [[ask the teacher to repeat the word|demander au professeur de répéter le mot]]"
        }
      ]
    },
    {
      "id": 4,
      "title": "Can't",
      "subtitle": "Impossible or forbidden",
      "subtitleFr": "L'impossibilité et l'interdiction",
      "icon": "🙅",
      "color": "#2EC27E",
      "lesson": {
        "title": "[[Can't: impossible or forbidden|Can't : impossible ou interdit]]",
        "points": [
          "**can't** (forme longue : **cannot**, en un seul mot) + base verbale :\n- c'est **impossible**, on ne **sait** pas : [[I **can't** sing.|Je ne sais pas chanter.]]\n- c'est **interdit** : [[You **can't** eat in class.|Tu ne peux pas manger en classe.]]",
          "Un talent qu'on n'a **pas du tout** : can't + verbe + **at all**, à la fin : [[I **can't** dance **at all**.|Je ne sais pas du tout danser.]]",
          "Jamais de do : *I don't can* ❌ → **I can't** ✅"
        ],
        "examples": [
          "[[My brother **can't** cook **at all**.|Mon frère ne sait pas du tout cuisiner.]]",
          "[[She **can't** take the lift: she's scared.|Elle ne peut pas prendre l'ascenseur : elle a peur.]]"
        ]
      },
      "exercises": [
        {
          "id": "f9bb7257-1799-4d79-82e9-3955797554c8",
          "type": "sort",
          "prompt": "Range chaque phrase : impossible ou interdit ?",
          "categories": [
            {
              "id": "impossible",
              "label": "🤷 impossible"
            },
            {
              "id": "interdit",
              "label": "🚫 interdit"
            }
          ],
          "items": [
            {
              "text": "I can't swim at all.",
              "cat": "impossible"
            },
            {
              "text": "My brother can't cook.",
              "cat": "impossible"
            },
            {
              "text": "She can't take the lift: she's scared.",
              "cat": "impossible"
            },
            {
              "text": "He can't sing at all.",
              "cat": "impossible"
            },
            {
              "text": "You can't use your phone in class.",
              "cat": "interdit"
            },
            {
              "text": "You can't eat in class.",
              "cat": "interdit"
            },
            {
              "text": "You can't run in the corridors.",
              "cat": "interdit"
            },
            {
              "text": "Contestants can't change their answer.",
              "cat": "interdit"
            }
          ],
          "explanation": "✅ **can't** a deux sens :\n- **impossible** : on ne sait pas, on n'y arrive pas (swim, cook, sing, take the lift)\n- **interdit** : c'est une règle (phone, eat, run, change the answer)"
        },
        {
          "id": "48f6a8a3-787b-4095-b3a6-863dd22ebb8e",
          "type": "mcq",
          "prompt": "« She can't take the lift. » Que veut dire cette phrase ?",
          "options": [
            "Elle ne doit pas prendre l'ascenseur.",
            "Elle ne peut pas prendre l'ascenseur.",
            "Elle prend l'ascenseur.",
            "Elle ne veut pas prendre l'ascenseur."
          ],
          "answer": 1,
          "explanation": "✅ **can't** = ne pas pouvoir. [[the lift|l'ascenseur]]"
        },
        {
          "id": "9bdcdb16-0a3d-4951-8b71-c3f7a58a6355",
          "type": "fill",
          "prompt": "Complète (l'ascenseur).",
          "sentence": "My aunt is scared: she can't take the ___.",
          "answers": [
            "lift",
            "elevator"
          ],
          "explanation": "✅ l'ascenseur = **the lift** (en anglais américain : the elevator). [[My aunt is scared: she can't take the lift.|Ma tante a peur : elle ne peut pas prendre l'ascenseur.]]"
        },
        {
          "id": "f64f77f2-6bf1-4301-b717-1bf426dd99cb",
          "type": "fill",
          "prompt": "Complète avec **can** ou **can't**.",
          "sentence": "I ___ swim at all. I'm scared of water.",
          "answers": [
            "can't",
            "cannot",
            "can not"
          ],
          "explanation": "✅ **at all** (pas du tout) va avec la négation → **can't** : [[I can't swim at all. I'm scared of water.|Je ne sais pas du tout nager. J'ai peur de l'eau.]]"
        },
        {
          "id": "00a51f88-9ffd-4b43-8c62-b4d59cd93f89",
          "type": "fill",
          "prompt": "Complète (pas du tout).",
          "sentence": "He can't sing at ___.",
          "answers": [
            "all"
          ],
          "explanation": "✅ pas du tout = **at all**, à la fin de la phrase : [[He can't sing at all.|Il ne sait pas du tout chanter.]]"
        },
        {
          "id": "853b69f7-2b0b-4519-b0b5-83280886c1ff",
          "type": "mcq",
          "prompt": "Traduis : « Je ne sais pas du tout danser. »",
          "options": [
            "I can't dance at all.",
            "I don't know dance at all.",
            "I can't at all dance.",
            "I can't dance not at all."
          ],
          "answer": 0,
          "explanation": "✅ savoir = **can** ; pas du tout = **at all**, à la fin, sans deuxième not : [[I can't dance at all.|Je ne sais pas du tout danser.]]"
        },
        {
          "id": "d6ca5318-1f1f-4d15-980a-6384d55b27eb",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "I",
            "can",
            "sing",
            "at",
            "all",
            "."
          ],
          "wrongIndex": 1,
          "correction": "can't",
          "explanation": "✅ **at all** (pas du tout) va avec la négation : [[I can't sing at all.|Je ne sais pas du tout chanter.]]"
        },
        {
          "id": "7de0a201-1fd5-4d57-a231-cfd66e91bb9e",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "My",
            "brother",
            "can't",
            "cooks",
            "at",
            "all",
            "."
          ],
          "wrongIndex": 3,
          "correction": "cook",
          "explanation": "✅ Après **can't**, la base verbale, sans -s : [[My brother can't cook at all.|Mon frère ne sait pas du tout cuisiner.]]"
        },
        {
          "id": "2f63ffe7-736e-4301-a5be-83c4556a596e",
          "type": "mcq",
          "prompt": "Quelle est la forme longue de **can't** ?",
          "options": [
            "can'not",
            "cann't",
            "cannot",
            "don't can"
          ],
          "answer": 2,
          "explanation": "✅ **cannot**, en un seul mot. Jamais de do avec can."
        },
        {
          "id": "29e71f6c-9c17-4a9a-a668-db384e8381fb",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "You",
            "can't",
            "use",
            "your",
            "phone",
            "in",
            "class",
            "."
          ],
          "distractors": [
            "don't"
          ],
          "translation": "Tu ne peux pas utiliser ton téléphone en classe.",
          "explanation": "✅ **can't** = c'est interdit : [[You can't use your phone in class.|Tu ne peux pas utiliser ton téléphone en classe.]]"
        }
      ]
    },
    {
      "id": 5,
      "title": "No to, no -s",
      "subtitle": "The base form after a modal",
      "subtitleFr": "La base verbale après must et can",
      "icon": "🧩",
      "color": "#00B8D9",
      "lesson": {
        "title": "[[No to, no -s!|Pas de to, pas de -s !]]",
        "points": [
          "Après **must**, **mustn't**, **can** et **can't** vient la **base verbale** : le verbe tout simple.",
          "Les 3 pièges :\n- pas de **to** : *You must to listen* ❌ → **You must listen** ✅\n- pas de **-s**, même avec he / she / it : *He musts*, *She can swims* ❌ → **He must**, **She can swim** ✅\n- pas de **do** : *Do you can swim?* ❌ → **Can you swim?** ✅"
        ],
        "examples": [
          "[[My sister **can play** the guitar.|Ma sœur sait jouer de la guitare.]]",
          "[[He **must be** quiet.|Il doit être silencieux.]]"
        ]
      },
      "exercises": [
        {
          "id": "d5de32fe-43c4-4522-b99f-121b1b0623d0",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "He",
            "musts",
            "be",
            "quiet",
            "."
          ],
          "wrongIndex": 1,
          "correction": "must",
          "explanation": "✅ **must** ne prend jamais de -s : [[He must be quiet.|Il doit être silencieux.]]"
        },
        {
          "id": "9e17e6bc-d1fb-443f-a1dc-439c1bc7ac01",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "She",
            "can",
            "swims",
            "very",
            "well",
            "."
          ],
          "wrongIndex": 2,
          "correction": "swim",
          "explanation": "✅ Après **can**, la base verbale, sans -s : [[She can swim very well.|Elle sait très bien nager.]]"
        },
        {
          "id": "1d6036b3-1631-4ca7-81f5-f0897f1d38d6",
          "type": "spot",
          "prompt": "Touche le mot faux.",
          "tokens": [
            "My",
            "sister",
            "cans",
            "play",
            "the",
            "guitar",
            "."
          ],
          "wrongIndex": 2,
          "correction": "can",
          "explanation": "✅ **can** ne prend jamais de -s : [[My sister can play the guitar.|Ma sœur sait jouer de la guitare.]]"
        },
        {
          "id": "a0174412-6629-4b29-9b0f-d9638d7951f9",
          "type": "mcq",
          "prompt": "Choisis la phrase correcte.",
          "options": [
            "You must listen to the teacher.",
            "You musts listen to the teacher.",
            "You must listening to the teacher.",
            "You must to listen to the teacher."
          ],
          "answer": 0,
          "explanation": "✅ must + **listen** (base verbale), sans to : [[You must listen to the teacher.|Tu dois écouter le professeur.]]"
        },
        {
          "id": "b2c03f88-1897-44bc-b654-08f26eb0c846",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "She",
            "must",
            "do",
            "her",
            "homework",
            "."
          ],
          "distractors": [
            "to",
            "musts"
          ],
          "translation": "Elle doit faire ses devoirs.",
          "explanation": "✅ must + **do**, sans to et sans -s : [[She must do her homework.|Elle doit faire ses devoirs.]]"
        },
        {
          "id": "310e160c-b252-41f5-bd2f-e1209fbc75f0",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "He",
            "can",
            "play",
            "the",
            "guitar",
            "very",
            "well",
            "."
          ],
          "distractors": [
            "plays",
            "to"
          ],
          "translation": "Il sait très bien jouer de la guitare.",
          "explanation": "✅ can + **play** (sans -s, sans to), very well à la fin : [[He can play the guitar very well.|Il sait très bien jouer de la guitare.]]"
        },
        {
          "id": "4267b056-4eb2-488c-91c1-1798f127e06b",
          "type": "fill",
          "prompt": "Complète avec le verbe **be**.",
          "sentence": "The class must ___ quiet.",
          "answers": [
            "be"
          ],
          "explanation": "✅ Après must, la base verbale **be** (pas is) : [[The class must be quiet.|La classe doit être silencieuse.]]"
        },
        {
          "id": "a2267a41-ab45-44cb-bbb2-670d6bcdfb2f",
          "type": "fill",
          "prompt": "Complète avec le verbe **speak**.",
          "sentence": "She can ___ English very well.",
          "answers": [
            "speak"
          ],
          "explanation": "✅ Après can, **speak** sans -s : [[She can speak English very well.|Elle sait très bien parler anglais.]]"
        },
        {
          "id": "9a3bf987-4f17-4437-ab83-19de896cbb4b",
          "type": "mcq",
          "prompt": "Choisis la bonne question.",
          "options": [
            "Can you swim?",
            "Do you can swim?",
            "Can you to swim?",
            "Can you swims?"
          ],
          "answer": 0,
          "explanation": "✅ **Can** passe devant le sujet, sans do : [[Can you swim?|Est-ce que tu sais nager ?]]"
        },
        {
          "id": "14acf736-2dfa-4d2c-8043-cfa6be94c2b5",
          "type": "sort",
          "prompt": "Phrase correcte ou fausse ?",
          "categories": [
            {
              "id": "ok",
              "label": "✅ correct"
            },
            {
              "id": "ko",
              "label": "❌ wrong"
            }
          ],
          "items": [
            {
              "text": "He must be on time.",
              "cat": "ok"
            },
            {
              "text": "She can sing very well.",
              "cat": "ok"
            },
            {
              "text": "Can you help me?",
              "cat": "ok"
            },
            {
              "text": "We mustn't shout.",
              "cat": "ok"
            },
            {
              "text": "He musts be on time.",
              "cat": "ko"
            },
            {
              "text": "She can sings very well.",
              "cat": "ko"
            },
            {
              "text": "Do you can help me?",
              "cat": "ko"
            },
            {
              "text": "We don't must shout.",
              "cat": "ko"
            }
          ],
          "explanation": "✅ Les erreurs :\n- **He must** (pas musts)\n- **She can sing** (pas sings)\n- **Can you help me?** (pas de do)\n- **We mustn't shout** (pas don't must)"
        }
      ]
    },
    {
      "id": 6,
      "title": "Spelling Bee",
      "subtitle": "Our contest rules",
      "subtitleFr": "Les règles du concours d'orthographe",
      "icon": "🐝",
      "color": "#3D7BFF",
      "lesson": {
        "title": "[[Our Spelling Bee rules|Les règles de notre Spelling Bee]]",
        "points": [
          "Un **spelling bee** est un concours d'orthographe : on épelle (**spell**) un mot à voix haute, lettre par lettre.",
          "Pour écrire une règle, choisis le bon mot :\n- c'est obligatoire → **must**\n- c'est interdit → **mustn't** ou **can't**\n- c'est permis → **can**",
          "Pour épeler, attention aux lettres qui se ressemblent :\n- **E** [iː] et **I** [aɪ]\n- **G** [dʒiː] et **J** [dʒeɪ]\n- **A** [eɪ] et **R** [ɑː]"
        ],
        "examples": [
          "[[Contestants **can't** use a dictionary.|Les candidats ne peuvent pas utiliser de dictionnaire.]]"
        ]
      },
      "exercises": [
        {
          "id": "93baefae-1713-415e-9aa5-e0928b6318f4",
          "type": "mcq",
          "prompt": "Que fait un candidat au spelling bee ?",
          "options": [
            "Il lit une liste de mots.",
            "Il épelle un mot, lettre par lettre.",
            "Il écrit un mot au tableau.",
            "Il traduit un mot en français."
          ],
          "answer": 1,
          "explanation": "✅ [[One contestant spells the word, letter by letter.|Un candidat épelle le mot, lettre par lettre.]]",
          "docId": "spelling-bee"
        },
        {
          "id": "f94b7e1e-ee00-4c67-b784-0a2c4c9ddbf5",
          "type": "fill",
          "prompt": "Complète la règle avec **must**, **mustn't**, **can** ou **can't**.",
          "sentence": "Contestants ___ ask the teacher to repeat the word.",
          "answers": [
            "can"
          ],
          "explanation": "✅ « It's OK to ask » : c'est **permis** → **can**. [[Contestants can ask the teacher to repeat the word.|Les candidats peuvent demander au professeur de répéter le mot.]]",
          "docId": "spelling-bee"
        },
        {
          "id": "f88dcca9-3025-4d2b-9bea-831dfb88361a",
          "type": "fill",
          "prompt": "Complète la règle avec **must**, **mustn't**, **can** ou **can't**.",
          "sentence": "Contestants ___ speak loudly.",
          "answers": [
            "must"
          ],
          "explanation": "✅ Tout le monde doit entendre : c'est **obligatoire** → **must**. [[Contestants must speak loudly.|Les candidats doivent parler fort.]]",
          "docId": "spelling-bee"
        },
        {
          "id": "27daec16-eea2-4290-a57e-3590e9dbb257",
          "type": "fill",
          "prompt": "Complète la règle avec **must**, **mustn't**, **can** ou **can't**.",
          "sentence": "Once they start spelling, they ___ change their answer.",
          "answers": [
            "can't",
            "cannot",
            "can not",
            "mustn't",
            "must not"
          ],
          "explanation": "✅ « too late » : c'est **interdit** → **can't** (ou mustn't). [[They can't change their answer.|Ils ne peuvent pas changer leur réponse.]]",
          "docId": "spelling-bee"
        },
        {
          "id": "f57ffd15-4a40-4090-974b-10b58a02f7f9",
          "type": "fill",
          "prompt": "Complète la règle avec **must**, **mustn't**, **can** ou **can't**.",
          "sentence": "The other students ___ help the contestant.",
          "answers": [
            "mustn't",
            "must not",
            "can't",
            "cannot",
            "can not"
          ],
          "explanation": "✅ « forbidden » : c'est **interdit** → **mustn't** (ou can't). [[The other students mustn't help the contestant.|Les autres élèves ne doivent pas aider le candidat.]]",
          "docId": "spelling-bee"
        },
        {
          "id": "bafac320-7cc9-4f41-8f5e-b63a8989baeb",
          "type": "fill",
          "prompt": "Complète la règle avec **must**, **mustn't**, **can** ou **can't**.",
          "sentence": "The other students ___ be quiet.",
          "answers": [
            "must"
          ],
          "explanation": "✅ « stay silent » : c'est **obligatoire** → **must**. [[The other students must be quiet.|Les autres élèves doivent être silencieux.]]",
          "docId": "spelling-bee"
        },
        {
          "id": "84832fe8-4ca5-41cd-b0ff-d48ec7c48e81",
          "type": "mcq",
          "prompt": "Que se passe-t-il quand un candidat fait une erreur ?",
          "options": [
            "Il passe au tour suivant.",
            "Il est éliminé.",
            "La classe l'aide.",
            "Il recommence le mot."
          ],
          "answer": 1,
          "explanation": "✅ [[A mistake: you are eliminated.|Une erreur : tu es éliminé(e).]]",
          "docId": "spelling-bee"
        },
        {
          "id": "daa5e631-ad4e-429c-81ab-06b2662ac103",
          "type": "mcq",
          "prompt": "Quand le jeu s'arrête-t-il ?",
          "options": [
            "Après dix mots.",
            "Quand la cloche sonne.",
            "Quand un élève fait une erreur.",
            "Quand il ne reste que deux élèves."
          ],
          "answer": 3,
          "explanation": "✅ [[The game goes on until only two students are left.|Le jeu continue jusqu'à ce qu'il ne reste que deux élèves.]]",
          "docId": "spelling-bee"
        },
        {
          "id": "447c9542-b705-416d-bf13-7bbb11824964",
          "type": "fill",
          "prompt": "Écoute le mot et écris-le, comme au spelling bee.",
          "listen": "Scissors.",
          "sentence": "The word is ___.",
          "answers": [
            "scissors"
          ],
          "explanation": "✅ **scissors** = des ciseaux : S-C-I-S-S-O-R-S, avec **sc** au début et deux **s** au milieu.",
          "hint": "✂️ Pour couper le papier."
        },
        {
          "id": "0ad525de-97ff-4423-8949-dfc013b532a3",
          "type": "fill",
          "prompt": "Écoute les lettres et écris le mot.",
          "listen": "R, U, L, E, R.",
          "sentence": "The word is ___.",
          "answers": [
            "ruler"
          ],
          "explanation": "✅ R-U-L-E-R : **ruler** = une règle (pour tracer des traits).",
          "hint": "📏 Pour tracer des traits droits."
        },
        {
          "id": "89c8982f-5d8d-46e3-a1d1-f489b9ccfb60",
          "type": "fill",
          "prompt": "Écoute le mot et écris-le, comme au spelling bee.",
          "listen": "Dictionary.",
          "sentence": "The word is ___.",
          "answers": [
            "dictionary"
          ],
          "explanation": "✅ **dictionary** = un dictionnaire : D-I-C-T-I-O-N-A-R-Y, avec un seul **n** et un **y** à la fin.",
          "hint": "📖 Pour chercher le sens d'un mot."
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
          "Pas de mot à mot :\n- je sais nager = **I can swim** (pas *I know swim*)\n- très bien = **very well** (pas *very good*)\n- pas du tout = **at all**, à la fin : I can't sing **at all**",
          "Le spelling bee :\n- épeler = **spell**\n- parler fort = **speak loudly** (ou **speak up** ; pas *speak strong*)\n- un candidat = **a contestant**\n- faire une erreur = **make a mistake** (pas *do a mistake*)",
          "La classe :\n- un camarade de classe = **a classmate**\n- écouter le professeur = **listen to** the teacher\n- être à l'heure = **be on time**\n- être silencieux = **be quiet**"
        ],
        "examples": [
          "[[I **can** swim **very well**.|Je sais très bien nager.]]",
          "[[If you **make a mistake**, you are eliminated.|Si tu fais une erreur, tu es éliminé.]]"
        ]
      },
      "exercises": [
        {
          "id": "57d7cb4b-7fc6-4894-8c95-76124f2c169b",
          "type": "mcq",
          "prompt": "Traduis : « Je sais nager. »",
          "options": [
            "I know to swim.",
            "I can to swim.",
            "I know swim.",
            "I can swim."
          ],
          "answer": 3,
          "explanation": "✅ savoir nager = **can swim** : un talent se dit avec **can**."
        },
        {
          "id": "e9aceffe-ce49-402e-9be5-f23e91f12fbf",
          "type": "question",
          "prompt": "Comment dit-on « Je sais nager. » en anglais ?",
          "answers": [
            "I can swim.",
            "I know how to swim."
          ],
          "explanation": "✅ **I can swim.** (pas *I know swim*)"
        },
        {
          "id": "f6d8dddf-d81a-432c-abe0-54446bbf6573",
          "type": "question",
          "prompt": "Comment dit-on « très bien » (après un verbe) en anglais ?",
          "answers": [
            "very well"
          ],
          "explanation": "✅ **very well** : [[I can swim very well.|Je sais très bien nager.]] (pas *very good*)"
        },
        {
          "id": "a0ced50d-b06e-4d5c-b07f-46bd917c395a",
          "type": "mcq",
          "prompt": "Traduis : « Il sait très bien chanter. »",
          "options": [
            "He can sing very well.",
            "He can sing very good.",
            "He can sings very well.",
            "He knows sing very well."
          ],
          "answer": 0,
          "explanation": "✅ **can** + sing (sans -s) + **very well**."
        },
        {
          "id": "204a8a28-7dcd-43a4-ab48-3249f685842c",
          "type": "question",
          "prompt": "Comment dit-on « pas du tout » en anglais ?",
          "answers": [
            "at all",
            "not at all"
          ],
          "explanation": "✅ **at all**, à la fin de la phrase : [[I can't sing at all.|Je ne sais pas du tout chanter.]]"
        },
        {
          "id": "2033a70e-e4b4-4c67-8b0b-694c1c984f61",
          "type": "mcq",
          "prompt": "Traduis : « Elle ne sait pas du tout chanter. »",
          "options": [
            "She can't sing at all.",
            "She doesn't know sing at all.",
            "She can't sing not at all.",
            "She can't at all sing."
          ],
          "answer": 0,
          "explanation": "✅ **can't** + sing + **at all** à la fin, sans deuxième not."
        },
        {
          "id": "c3ba263a-50eb-4df7-8431-7e6bd5ee1053",
          "type": "question",
          "prompt": "Comment dit-on « épeler » en anglais ?",
          "answers": [
            "spell",
            "to spell"
          ],
          "explanation": "✅ **spell** : [[a spelling bee|un concours d'orthographe]]"
        },
        {
          "id": "61580cb4-f4a8-4d56-87dc-f93d38881fa5",
          "type": "question",
          "prompt": "Comment dit-on « parler fort » en anglais ?",
          "answers": [
            "speak loudly",
            "to speak loudly",
            "speak up",
            "to speak up",
            "speak loud",
            "to speak loud"
          ],
          "explanation": "✅ **speak loudly** (ou speak up), pas *speak strong*."
        },
        {
          "id": "7334eeb2-f2da-42b7-8693-13b26e93170c",
          "type": "mcq",
          "prompt": "Traduis : « Tu dois parler fort. »",
          "options": [
            "You must speak hard.",
            "You must to speak loudly.",
            "You must speak loudly.",
            "You must speak strong."
          ],
          "answer": 2,
          "explanation": "✅ parler fort = **speak loudly** (ou speak up) ; must + base verbale, sans to."
        },
        {
          "id": "10dba491-4c11-41a4-99d1-5d0e56d1778c",
          "type": "question",
          "prompt": "Comment dit-on « un candidat » (dans un concours) en anglais ?",
          "answers": [
            "a contestant",
            "contestant",
            "the contestant"
          ],
          "explanation": "✅ **a contestant** : [[The class mustn't help the contestant.|La classe ne doit pas aider le candidat.]]"
        },
        {
          "id": "e46961ed-a0c7-46f8-bd1e-efdb1d7e4154",
          "type": "question",
          "prompt": "Comment dit-on « faire une erreur » en anglais ?",
          "answers": [
            "make a mistake",
            "to make a mistake"
          ],
          "explanation": "✅ **make a mistake** (pas *do a mistake*)."
        },
        {
          "id": "0daa08b9-a8f8-4ede-b2fe-b9f70f0af32d",
          "type": "mcq",
          "prompt": "Traduis : « Si tu fais une erreur, tu es éliminé. »",
          "options": [
            "If you do a fault, you are eliminated.",
            "If you make a mistake, you are eliminated.",
            "If you make a mistake, you eliminated.",
            "If you do a mistake, you are eliminated."
          ],
          "answer": 1,
          "explanation": "✅ faire une erreur = **make a mistake** ; être éliminé = **be eliminated**."
        },
        {
          "id": "12843f18-7562-4fac-ad40-378ff759f54f",
          "type": "question",
          "prompt": "Comment dit-on « un camarade de classe » en anglais ?",
          "answers": [
            "a classmate",
            "classmate",
            "the classmate"
          ],
          "explanation": "✅ **a classmate** : [[You mustn't help your classmate.|Tu ne dois pas aider ton camarade.]]"
        },
        {
          "id": "f3b73c16-c98e-4ade-9691-ad26f8fcda65",
          "type": "mcq",
          "prompt": "Traduis : « Tu ne dois pas aider ton camarade. »",
          "options": [
            "You mustn't help your classmate.",
            "You mustn't help your comrade.",
            "You mustn't to help your classmate.",
            "You don't must help your classmate."
          ],
          "answer": 0,
          "explanation": "✅ un camarade de classe = **a classmate** ; mustn't + help, sans do et sans to."
        }
      ]
    },
    {
      "id": 7,
      "title": "Boss: Translate!",
      "subtitle": "Must and can test",
      "subtitleFr": "Le contrôle : traduis en anglais",
      "icon": "👑",
      "color": "#E5383B",
      "draw": 12,
      "lesson": {
        "title": "[[Boss: translate!|Boss : traduis !]]",
        "points": [
          "Avec ce que tu as appris, traduis correctement les phrases ci-dessous en anglais. Une seule chance par phrase !",
          "Choisis le bon mot :\n- obligation → **must**\n- interdiction → **mustn't**\n- permis, possible, talent → **can**\n- impossible, interdit → **can't**",
          "Après must, mustn't, can et can't : la **base verbale**, sans to et sans -s."
        ],
        "examples": [
          "[[We **must** bring our books.|Nous devons apporter nos livres.]]",
          "[[He **can't** swim **at all**.|Il ne sait pas du tout nager.]]"
        ]
      },
      "exercises": [
        {
          "id": "4ec9d2f4-29b4-43df-a459-c30072a533bb",
          "type": "question",
          "prompt": "Traduis : « Tu dois écouter le professeur. »",
          "answers": [
            "You must listen to the teacher.",
            "You must listen to your teacher."
          ],
          "explanation": "✅ **must** + listen **to**. (monde 1)"
        },
        {
          "id": "a9489ce5-6f40-4fd9-b970-e767bcbc1966",
          "type": "question",
          "prompt": "Traduis : « Nous devons être à l'heure. »",
          "answers": [
            "We must be on time."
          ],
          "explanation": "✅ **must be on time**. (exemple du monde 1)"
        },
        {
          "id": "51ee9498-6447-4ec7-94f5-5c117164e9ae",
          "type": "question",
          "prompt": "Traduis : « Elle doit faire ses devoirs. »",
          "answers": [
            "She must do her homework."
          ],
          "explanation": "✅ must + **do**, sans -s. (mondes 1 et 5)"
        },
        {
          "id": "7bca3ca5-812d-4e83-81ab-0d2f62b0ecbc",
          "type": "question",
          "prompt": "Traduis : « Les élèves doivent épeler le mot correctement. »",
          "answers": [
            "Students must spell the word correctly.",
            "The students must spell the word correctly.",
            "Pupils must spell the word correctly.",
            "The pupils must spell the word correctly."
          ],
          "explanation": "✅ **must spell**. (exemple du monde 1)"
        },
        {
          "id": "b27f0996-64e8-42a4-a956-fcc6ebc33a3d",
          "type": "question",
          "prompt": "Traduis : « Tu dois lever la main. »",
          "answers": [
            "You must raise your hand.",
            "You must put up your hand.",
            "You must put your hand up."
          ],
          "explanation": "✅ [[raise your hand|lever la main]]. (monde 1)"
        },
        {
          "id": "6798625c-5eb2-4a87-be5f-7f9f2d257781",
          "type": "question",
          "prompt": "Traduis : « Tu ne dois pas courir dans les couloirs. »",
          "answers": [
            "You mustn't run in the corridors.",
            "You mustn't run in the corridor."
          ],
          "explanation": "✅ Interdiction → **mustn't**. (exemple du monde 2)"
        },
        {
          "id": "a2fe338f-f09c-4643-96a1-65b12454cc38",
          "type": "question",
          "prompt": "Traduis : « Tu ne dois pas utiliser ton téléphone en classe. »",
          "answers": [
            "You mustn't use your phone in class.",
            "You mustn't use your mobile phone in class.",
            "You mustn't use your phone in the classroom."
          ],
          "explanation": "✅ Interdiction → **mustn't** + use. (monde 2)"
        },
        {
          "id": "335f168d-7a11-4831-9ba5-b57c139aef00",
          "type": "question",
          "prompt": "Traduis : « La classe ne doit pas aider le candidat. »",
          "answers": [
            "The class mustn't help the contestant."
          ],
          "explanation": "✅ **mustn't help** ; un candidat = **a contestant**. (exemple du monde 2)"
        },
        {
          "id": "66831c0c-5098-4dbc-9e0c-7d1e86da0337",
          "type": "question",
          "prompt": "Traduis : « Tu ne dois pas aider ton camarade. »",
          "answers": [
            "You mustn't help your classmate."
          ],
          "explanation": "✅ **mustn't** ; un camarade = **a classmate**. (« Words to remember »)"
        },
        {
          "id": "542e2235-3d76-4309-b7d7-c9035cd19445",
          "type": "question",
          "prompt": "Traduis : « Nous ne devons pas crier. »",
          "answers": [
            "We mustn't shout."
          ],
          "explanation": "✅ **mustn't shout**. (monde 2 : You mustn't shout.)"
        },
        {
          "id": "05b99bd8-940e-406e-9c13-bee8f3d7d4c5",
          "type": "question",
          "prompt": "Traduis : « Je sais très bien nager. »",
          "answers": [
            "I can swim very well.",
            "I know how to swim very well."
          ],
          "explanation": "✅ savoir = **can** ; **very well** à la fin. (exemple du monde 3)"
        },
        {
          "id": "31e381ae-ec75-4875-be40-10915e8dd94f",
          "type": "question",
          "prompt": "Traduis : « Elle sait très bien jouer du piano. »",
          "answers": [
            "She can play the piano very well.",
            "She can play piano very well.",
            "She knows how to play the piano very well."
          ],
          "explanation": "✅ **can play** ; very well à la fin. (exemple du monde 3)"
        },
        {
          "id": "357eb5fc-3c07-49b4-90c5-b108576c9599",
          "type": "question",
          "prompt": "Traduis : « Je sais un peu cuisiner. »",
          "answers": [
            "I can cook a little.",
            "I know how to cook a little."
          ],
          "explanation": "✅ un peu = **a little**, à la fin. (monde 3)"
        },
        {
          "id": "8118c993-d5ad-4f4f-a687-d6b65171b88e",
          "type": "question",
          "prompt": "Traduis : « Je sais assez bien dessiner. »",
          "answers": [
            "I can draw quite well.",
            "I can draw fairly well.",
            "I can draw pretty well.",
            "I know how to draw quite well."
          ],
          "explanation": "✅ assez bien = **quite well**. (monde 3)"
        },
        {
          "id": "55f3d15c-7ea4-44cb-a81a-d526fd20d1cf",
          "type": "question",
          "prompt": "Traduis : « Peux-tu m'aider ? »",
          "answers": [
            "Can you help me?"
          ],
          "explanation": "✅ **Can** + you + help, sans do. (exemple du monde 3)"
        },
        {
          "id": "38dc584c-401a-40bb-996c-da328c8bfe7f",
          "type": "question",
          "prompt": "Traduis : « Que puis-je faire ? »",
          "answers": [
            "What can I do?"
          ],
          "explanation": "✅ What + **can** + I + do ? (exemple du monde 3)"
        },
        {
          "id": "ac1769cd-cdd3-491f-9cf5-c6f3ac2c75aa",
          "type": "question",
          "prompt": "Traduis : « Tu peux demander au professeur de répéter le mot. »",
          "answers": [
            "You can ask the teacher to repeat the word.",
            "You can ask your teacher to repeat the word."
          ],
          "explanation": "✅ C'est permis → **can**. (exemple du monde 3)"
        },
        {
          "id": "4f239c40-de62-402c-82e3-23f9037f97d0",
          "type": "question",
          "prompt": "Traduis : « Je ne sais pas du tout danser. »",
          "answers": [
            "I can't dance at all.",
            "I don't know how to dance at all."
          ],
          "explanation": "✅ **can't** + dance + **at all**. (exemple du monde 4)"
        },
        {
          "id": "e81d42ad-4010-456d-afbd-38ef6151c17c",
          "type": "question",
          "prompt": "Traduis : « Il ne sait pas du tout chanter. »",
          "answers": [
            "He can't sing at all.",
            "He doesn't know how to sing at all."
          ],
          "explanation": "✅ **can't** + sing + **at all**. (monde 4)"
        },
        {
          "id": "bfa9becd-5da6-4290-9614-9e9e1ddbe0b6",
          "type": "question",
          "prompt": "Traduis : « Mon frère ne sait pas du tout cuisiner. »",
          "answers": [
            "My brother can't cook at all.",
            "My brother doesn't know how to cook at all."
          ],
          "explanation": "✅ can't + **cook** (sans -s) + at all. (exemple du monde 4)"
        },
        {
          "id": "2215e021-3872-4fde-9e30-c3b531d1161c",
          "type": "question",
          "prompt": "Traduis : « Tu ne peux pas manger en classe. »",
          "answers": [
            "You can't eat in class.",
            "You can't eat in the classroom."
          ],
          "explanation": "✅ C'est interdit → **can't**. (exemple du monde 4)"
        },
        {
          "id": "19ed74ac-5afe-429c-9015-f814d6b943bd",
          "type": "question",
          "prompt": "Traduis : « Elle ne peut pas prendre l'ascenseur. »",
          "answers": [
            "She can't take the lift.",
            "She can't take the elevator."
          ],
          "explanation": "✅ **can't take** ; l'ascenseur = **the lift**. (monde 4)"
        },
        {
          "id": "786bfaf8-ed64-40b9-ad1d-6b734d6eb7ca",
          "type": "question",
          "prompt": "Traduis : « Ma sœur sait jouer de la guitare. »",
          "answers": [
            "My sister can play the guitar.",
            "My sister can play guitar.",
            "My sister knows how to play the guitar."
          ],
          "explanation": "✅ **can play**, sans -s. (exemple du monde 5)"
        },
        {
          "id": "bdf80240-813c-4320-bdec-edc5f0bbe96f",
          "type": "question",
          "prompt": "Traduis : « Il doit être silencieux. »",
          "answers": [
            "He must be quiet.",
            "He must be silent."
          ],
          "explanation": "✅ must + **be** (pas is). (exemple du monde 5)"
        },
        {
          "id": "0805f638-e277-444e-a4fc-e4459cd9f9c1",
          "type": "question",
          "prompt": "Traduis : « Est-ce que tu sais nager ? »",
          "answers": [
            "Can you swim?",
            "Do you know how to swim?"
          ],
          "explanation": "✅ **Can** + you + swim, sans do. (monde 5)"
        },
        {
          "id": "6cc29e89-c1ca-476b-86bd-6b9b6e443ae2",
          "type": "question",
          "prompt": "Traduis : « Les candidats doivent parler fort. »",
          "answers": [
            "Contestants must speak loudly.",
            "The contestants must speak loudly.",
            "Contestants must speak up.",
            "The contestants must speak up.",
            "Contestants must speak loud.",
            "The contestants must speak loud."
          ],
          "explanation": "✅ **must** ; parler fort = **speak loudly**. (monde 6)"
        },
        {
          "id": "7f89ebfd-8068-4499-8004-510aabcf9c18",
          "type": "question",
          "prompt": "Traduis : « Ils ne peuvent pas changer leur réponse. »",
          "answers": [
            "They can't change their answer.",
            "They can't change their answers."
          ],
          "explanation": "✅ **can't change**. (monde 6)"
        },
        {
          "id": "3990b986-9578-4cee-8548-e57bae7685de",
          "type": "question",
          "prompt": "Traduis : « Si tu fais une erreur, tu es éliminé. »",
          "answers": [
            "If you make a mistake, you are eliminated.",
            "You are eliminated if you make a mistake."
          ],
          "explanation": "✅ faire une erreur = **make a mistake**. (monde 6 et « Words to remember »)"
        },
        {
          "id": "0aa097a9-2637-481c-b818-50bcb61a75be",
          "type": "question",
          "prompt": "Traduis : « La classe doit être silencieuse. »",
          "answers": [
            "The class must be quiet.",
            "The class must be silent."
          ],
          "explanation": "✅ **must be quiet**. (mondes 5 et 6)"
        },
        {
          "id": "93085e6e-c645-4d1a-b9b7-166855bb4a6a",
          "type": "question",
          "prompt": "Traduis : « Tu dois épeler le mot. »",
          "answers": [
            "You must spell the word."
          ],
          "explanation": "✅ **must spell**. (mondes 1 et 6)"
        }
      ]
    }
  ]
});
