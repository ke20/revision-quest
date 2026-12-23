/* Pack « El deporte cambia el mundo » — espagnol 4e (path: 4e/espagnol/el-deporte-cambia-el-mundo).
   Format : voir packs/README.md.
   Source : texte « El deporte tiene el poder de cambiar el mundo » et son vocabulaire, atelier oral « lo que
   aporta / permite el deporte », et le portrait « Conoce la historia de Alberto Abarza » (nageur paralympique
   chilien), résumé et reformulé ; la fiche « ¿Qué quiere Alberto? ¿Qué espera? » (souhaits d'Alberto et de sa
   fille, querer que / esperar que + subjonctif), monde « Alberto y su hija ». Les formes du subjonctif sont dans
   4e/espagnol/presente-de-subjuntivo. */
window.registerPack({
  "path": "4e/espagnol/el-deporte-cambia-el-mundo",
  "format": 1,
  "lang": "es",
  "meta": {
    "title": "El deporte cambia el mundo",
    "description": "Le vocabulaire du sport et de ses valeurs (respeto, esfuerzo, superarse…), dire ce que le sport nous permet, et l'histoire du nageur paralympique Alberto Abarza et de sa fille.",
    "icon": "⚽",
    "color": "#16A34A"
  },
  "documents": [
    {
      "id": "abarza",
      "title": "Alberto Abarza",
      "screen": true,
      "text": "**Alberto Abarza** es un [[nadador|nageur]] **chileno**. Tiene una [[discapacidad|un handicap]] : una [[enfermedad|maladie]] que se llama Charcot-Marie-Tooth. Cuando era niño, podía caminar y correr. Hoy anda en [[silla de ruedas|fauteuil roulant]].\n\nEn la [[natación|natation]], una milésima es tu vida. Para él, el tiempo es el [[regalo|cadeau]] más lindo. En el agua, siente que no tiene una discapacidad, porque no [[depende de nadie|dépend de personne]].\n\nEs **campeón mundial paralímpico de natación**. Para él, cada día es un día ganado, un día feliz."
    },
    {
      "id": "abarza-hija",
      "title": "Alberto y su hija",
      "screen": true,
      "text": "Alberto Abarza tiene una **hija**.\n\nPara Alberto, la natación es una [[ayuda|aide]]: le da [[fuerzas|des forces]] y, en el agua, se siente **como los demás**. Sueña también con ver a su hija [[orgullosa de él|fière de lui]] y con [[compartir|partager]] momentos de alegría con ella.\n\nPara su hija, su padre es un campeón. Ella lo [[anima|encourage]] a **superar las dificultades**, a ir a **competiciones internacionales**, a **luchar** y a **ganar medallas**. Ganar o [[perder|perdre]] no le importa: para ella, **lo más importante es intentarlo**. ¡[[Darse por vencido|S'avouer vaincu]] o [[abandonar|abandonner]], nunca!"
    }
  ],
  "worlds": [
    {
      "id": "texto-1",
      "title": "Las palabras del texto (1)",
      "subtitle": "Luchar, intentar, lograr",
      "subtitleFr": "Les mots du texte (1)",
      "icon": "📖",
      "color": "#0369A1",
      "lesson": {
        "title": "[[El deporte tiene el poder de cambiar el mundo|Le sport a le pouvoir de changer le monde]]",
        "points": [
          "Les mots du texte :\n- [[**la alegría**|la joie]]\n- [[**regresar**|revenir, retourner]]\n- [[**enfocarse**|se concentrer sur]]\n- [[**luchar por**|lutter pour]]\n- [[**intentar**|essayer]]\n- [[**conseguir** / **lograr**|réussir (à faire quelque chose)]]",
          "réussir à + verbe = **conseguir** ou **lograr** + infinitif, sans *a* : [[Logramos ganar.|Nous réussissons à gagner.]]"
        ],
        "examples": [
          "[[Luchamos por eso que tanto queremos.|Nous luttons pour ce que nous voulons tant.]]"
        ]
      },
      "exercises": [
        {
          "id": "07487993-a925-459f-8745-c9a1780a5c3b",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "la alegría",
              "right": "la joie"
            },
            {
              "left": "regresar",
              "right": "revenir"
            },
            {
              "left": "luchar por",
              "right": "lutter pour"
            },
            {
              "left": "intentar",
              "right": "essayer"
            },
            {
              "left": "lograr",
              "right": "réussir"
            }
          ],
          "explanation": "✅ Six mots du texte sur le sport."
        },
        {
          "id": "ecb08769-96c8-4a96-aa26-f43730da0ecd",
          "type": "mcq",
          "prompt": "Que veut dire **enfocarse** ?",
          "options": [
            "se fâcher",
            "se reposer",
            "se concentrer sur",
            "s'enfoncer"
          ],
          "answer": 2,
          "explanation": "✅ **enfocarse** = se focaliser, se concentrer sur. Ce n'est pas « s'enfoncer »."
        },
        {
          "id": "0bac926d-cc18-46ba-8c6d-a0b525ddf2aa",
          "type": "mcq",
          "prompt": "Quel mot veut aussi dire « réussir » ?",
          "options": [
            "enfocarse",
            "intentar",
            "conseguir",
            "regresar"
          ],
          "answer": 2,
          "explanation": "✅ **conseguir** = **lograr** = réussir (à faire quelque chose)."
        },
        {
          "id": "d1ef3d2b-1973-4610-89eb-17b7c5daaf47",
          "type": "fill",
          "prompt": "Écris en espagnol : « la joie ».",
          "sentence": "Es un momento de ___.",
          "answers": [
            "alegría"
          ],
          "explanation": "✅ **la alegría** : un accent sur le **í**.",
          "hint": "la ale…"
        },
        {
          "id": "21efe1e2-f07b-4a4b-8a7a-0fad4a1fc001",
          "type": "fill",
          "prompt": "Complète : « lutter pour ».",
          "sentence": "Luchamos ___ ganar.",
          "answers": [
            "por"
          ],
          "explanation": "✅ lutter pour = **luchar por**. [[Luchamos por ganar.|Nous luttons pour gagner.]]"
        },
        {
          "id": "0ddd4292-c342-41a7-9869-68cc2cf0d4ff",
          "type": "fill",
          "prompt": "Écris en espagnol : « revenir ».",
          "sentence": "Queremos ___ a esos momentos.",
          "answers": [
            "regresar"
          ],
          "explanation": "✅ **regresar** = revenir, retourner. [[Queremos regresar a esos momentos.|Nous voulons revenir à ces moments.]]"
        },
        {
          "id": "03893be2-f7d5-42ea-befb-5b7594c6a7a3",
          "type": "mcq",
          "prompt": "Traduis : « Nous réussissons à gagner. »",
          "options": [
            "Logramos ganar.",
            "Logramos a ganar.",
            "Intentamos ganar."
          ],
          "answer": 0,
          "explanation": "✅ réussir à = **lograr** + infinitif, sans *a*. Intentar = essayer."
        },
        {
          "id": "fd9b31e6-7178-4924-9c10-fdd4f015a17c",
          "type": "fill",
          "prompt": "Écoute et écris le mot qui manque.",
          "sentence": "No tenemos miedo de ___ una y otra vez.",
          "answers": [
            "intentarlo"
          ],
          "explanation": "✅ **intentarlo** = l'essayer : intentar + **lo**, collé au verbe.",
          "hint": "Essayer + le.",
          "listen": "No tenemos miedo de intentarlo una y otra vez."
        }
      ]
    },
    {
      "id": "texto-2",
      "title": "Las palabras del texto (2)",
      "subtitle": "Compartir, mejorar…",
      "subtitleFr": "Les mots du texte (2)",
      "icon": "🤝",
      "color": "#0F766E",
      "lesson": {
        "title": "[[Más palabras del texto|D'autres mots du texte]]",
        "points": [
          "Les mots du texte :\n- [[**recordar**|se rappeler]] (o → ue : **recuerdo**)\n- [[**estrechar lazos**|resserrer des liens]]\n- [[**compartir**|partager]]\n- [[**las derrotas**|les échecs, les défaites]]\n- [[**mejorar**|améliorer]]",
          "Deux expressions :\n- [[**darse por vencido**|s'avouer vaincu]] : no me **doy** por vencido\n- [[**lo que está a nuestro alcance**|ce qui est à notre portée]]"
        ],
        "examples": [
          "[[Damos todo lo que está a nuestro alcance.|Nous donnons tout ce qui est à notre portée.]]"
        ]
      },
      "exercises": [
        {
          "id": "ad0d56b3-02d3-4dc1-853d-51b2d62496d6",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "recordar",
              "right": "se rappeler"
            },
            {
              "left": "compartir",
              "right": "partager"
            },
            {
              "left": "las derrotas",
              "right": "les défaites"
            },
            {
              "left": "mejorar",
              "right": "améliorer"
            },
            {
              "left": "estrechar lazos",
              "right": "resserrer des liens"
            }
          ],
          "explanation": "✅ Cinq mots du texte sur le sport."
        },
        {
          "id": "60bc2c57-c859-4a65-a4f6-2b256e888488",
          "type": "mcq",
          "prompt": "Que veut dire **darse por vencido** ?",
          "options": [
            "se venger",
            "s'avouer vaincu",
            "se donner du mal",
            "gagner un match"
          ],
          "answer": 1,
          "explanation": "✅ **darse por vencido** = s'avouer vaincu, abandonner."
        },
        {
          "id": "b27cf666-7918-4df8-91e0-8e3e7e0e9185",
          "type": "fill",
          "prompt": "Complète : « Je ne m'avoue pas vaincu. »",
          "sentence": "No me ___ por vencido.",
          "answers": [
            "doy"
          ],
          "explanation": "✅ darse → **me doy** (yo). [[No me doy por vencido.|Je ne m'avoue pas vaincu.]]"
        },
        {
          "id": "ea80a712-07da-4548-aae3-eb62d91564c1",
          "type": "fill",
          "prompt": "Complète avec « recordar » (yo).",
          "sentence": "___ este momento.",
          "answers": [
            "Recuerdo"
          ],
          "explanation": "✅ recordar (o → ue) : **recuerdo**. [[Recuerdo este momento.|Je me rappelle ce moment.]]"
        },
        {
          "id": "ba7638ae-1701-4163-a600-8634bc91a834",
          "type": "mcq",
          "prompt": "Traduis : « ce qui est à notre portée ».",
          "options": [
            "lo que está a nuestro alcance",
            "lo que es a nuestro alcance",
            "que está a nuestro alcance"
          ],
          "answer": 0,
          "explanation": "✅ ce qui = **lo que** ; être (situation) = **estar**."
        },
        {
          "id": "dbf1828e-90bf-4bae-866a-0c6c92637a37",
          "type": "fill",
          "prompt": "Écris en espagnol : « améliorer ».",
          "sentence": "Queremos ___.",
          "answers": [
            "mejorar"
          ],
          "explanation": "✅ **mejorar** = améliorer. [[Queremos mejorar.|Nous voulons nous améliorer.]]"
        },
        {
          "id": "d4778d68-a773-42dd-8386-7c478a71a935",
          "type": "fill",
          "prompt": "Écris en espagnol : « partager ».",
          "sentence": "___ la alegría.",
          "answers": [
            "Compartimos"
          ],
          "explanation": "✅ compartir → **compartimos** (nosotros). [[Compartimos la alegría.|Nous partageons la joie.]]",
          "hint": "compartir avec nosotros"
        },
        {
          "id": "fa48ab70-9105-46e5-8dd0-01c17e04a0f1",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "El",
            "deporte",
            "nos",
            "permite",
            "estrechar",
            "lazos",
            "."
          ],
          "translation": "Le sport nous permet de resserrer les liens.",
          "explanation": "✅ **estrechar lazos** = resserrer des liens."
        },
        {
          "id": "9245477a-b35b-427a-9994-98b037965d76",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Damos",
            "todo",
            "lo",
            "que",
            "está",
            "a",
            "nuestro",
            "alcance",
            "."
          ],
          "translation": "Nous donnons tout ce qui est à notre portée.",
          "explanation": "✅ **lo que está a nuestro alcance**."
        }
      ]
    },
    {
      "id": "inolvidable",
      "title": "Momentos inolvidables",
      "subtitle": "Soñar, disfrutar, superar",
      "subtitleFr": "Des moments inoubliables",
      "icon": "✨",
      "color": "#7C3AED",
      "lesson": {
        "title": "[[Momentos inolvidables|Des moments inoubliables]]",
        "points": [
          "Les mots :\n- [[**un momento inolvidable**|un moment inoubliable]]\n- [[**soñar**|rêver]] (o → ue : sueño)\n- [[**disfrutar de**|profiter de]]\n- [[**superar**|dépasser]] ; **superarse** = se dépasser",
          "profiter **de** = disfrutar **de** : [[Disfrutamos de los triunfos.|Nous profitons des victoires.]]"
        ],
        "examples": [
          "[[El deporte nos enseña a soñar.|Le sport nous apprend à rêver.]]"
        ]
      },
      "exercises": [
        {
          "id": "6284a909-4ac8-4320-9a1b-69ac64f40753",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "inolvidable",
              "right": "inoubliable"
            },
            {
              "left": "soñar",
              "right": "rêver"
            },
            {
              "left": "disfrutar de",
              "right": "profiter de"
            },
            {
              "left": "superar",
              "right": "dépasser"
            }
          ],
          "explanation": "✅ Quatre mots à retenir."
        },
        {
          "id": "73ba5b95-328f-4c3f-a07f-cd424440fcca",
          "type": "fill",
          "prompt": "Écris en espagnol : « inoubliable ».",
          "sentence": "Es un momento ___.",
          "answers": [
            "inolvidable"
          ],
          "explanation": "✅ **inolvidable** : in + olvidar (oublier). [[Es un momento inolvidable.|C'est un moment inoubliable.]]"
        },
        {
          "id": "aa006aa2-cb1c-4db2-9277-90288b74a61e",
          "type": "mcq",
          "prompt": "Complète : « Disfrutamos ___ los triunfos. »",
          "options": [
            "con",
            "de",
            "a"
          ],
          "answer": 1,
          "explanation": "✅ profiter de = **disfrutar de**. [[los triunfos|les victoires]]"
        },
        {
          "id": "058fb030-3bea-40d3-ac9c-8a5b3da57792",
          "type": "fill",
          "prompt": "Complète : « Le sport nous apprend à rêver. »",
          "sentence": "El deporte nos enseña a ___.",
          "answers": [
            "soñar"
          ],
          "explanation": "✅ **soñar** = rêver : un **ñ**."
        },
        {
          "id": "82cf427b-5710-4bde-82f2-1733843b13fc",
          "type": "mcq",
          "prompt": "Que veut dire **superarse** ?",
          "options": [
            "se superposer",
            "se dépasser",
            "se séparer",
            "se reposer"
          ],
          "answer": 1,
          "explanation": "✅ **superarse** = se dépasser. [[El deporte nos permite superarnos.|Le sport nous permet de nous dépasser.]]"
        },
        {
          "id": "436907df-bbf3-4792-a75b-4a7c12c8104a",
          "type": "fill",
          "prompt": "Complète : « Le sport nous permet de nous dépasser. »",
          "sentence": "El deporte nos permite ___.",
          "answers": [
            "superarnos"
          ],
          "explanation": "✅ se dépasser = **superarse** ; avec nous : **superarnos**.",
          "hint": "superar + nos"
        },
        {
          "id": "9b9a6fee-dbdb-4699-ac43-8e88395841d9",
          "type": "mcq",
          "prompt": "Traduis : « momentos inolvidables »",
          "options": [
            "des moments inoubliables",
            "des moments difficiles",
            "des moments oubliés"
          ],
          "answer": 0,
          "explanation": "✅ **inolvidable** = inoubliable."
        }
      ]
    },
    {
      "id": "valores",
      "title": "Lo que nos enseña el deporte",
      "subtitle": "+ nombre",
      "subtitleFr": "Ce que le sport nous apprend (+ nom)",
      "icon": "🏅",
      "color": "#B45309",
      "lesson": {
        "title": "[[El deporte significa…|Le sport signifie…]] + nom",
        "points": [
          "Pour dire ce qu'est le sport, + **nom** :\n- [[El deporte **significa**…|Le sport signifie…]]\n- [[El deporte **es sinónimo de**…|Le sport est synonyme de…]]\n- [[El deporte **nos enseña**…|Le sport nous apprend…]]",
          "Les valeurs :\n- [[el respeto|le respect]]\n- [[el trabajo en equipo|le travail d'équipe]]\n- [[la disciplina|la discipline]]\n- [[el esfuerzo|l'effort]]\n- [[la pasión|la passion]]\n- [[la perseverancia|la persévérance]]\n- [[la solidaridad|la solidarité]]"
        ],
        "examples": [
          "[[El deporte nos enseña el respeto.|Le sport nous apprend le respect.]]",
          "[[El deporte es sinónimo de disciplina.|Le sport est synonyme de discipline.]]"
        ]
      },
      "exercises": [
        {
          "id": "07ca76c9-20f9-4547-b017-106e3840ef68",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "el respeto",
              "right": "le respect"
            },
            {
              "left": "el esfuerzo",
              "right": "l'effort"
            },
            {
              "left": "la pasión",
              "right": "la passion"
            },
            {
              "left": "la solidaridad",
              "right": "la solidarité"
            },
            {
              "left": "el trabajo en equipo",
              "right": "le travail d'équipe"
            }
          ],
          "explanation": "✅ Les valeurs du sport."
        },
        {
          "id": "9c6a75fd-315f-439b-9d19-9f0f11631ab7",
          "type": "fill",
          "prompt": "Écris en espagnol : « la persévérance ».",
          "sentence": "El deporte nos enseña la ___.",
          "answers": [
            "perseverancia"
          ],
          "explanation": "✅ **la perseverancia** : un **c** à la fin, pas d'accent."
        },
        {
          "id": "9d3b9954-36d8-4528-9513-2424237f9736",
          "type": "mcq",
          "prompt": "Traduis : « le travail d'équipe »",
          "options": [
            "el trabajo en equipo",
            "el travajo en equipo",
            "el trabajo de equipo"
          ],
          "answer": 0,
          "explanation": "✅ le travail d'équipe = **el trabajo en equipo** (avec **en**)."
        },
        {
          "id": "157d60a2-e506-41cb-ae33-8b7d36129133",
          "type": "fill",
          "prompt": "Complète : « Le sport est synonyme de discipline. »",
          "sentence": "El deporte es ___ de disciplina.",
          "answers": [
            "sinónimo"
          ],
          "explanation": "✅ **sinónimo** : un accent sur le **ó**."
        },
        {
          "id": "a839f072-c4e6-4335-8bde-16e80a7503ae",
          "type": "fill",
          "prompt": "Complète : « Le sport nous apprend le respect. »",
          "sentence": "El deporte nos ___ el respeto.",
          "answers": [
            "enseña"
          ],
          "explanation": "✅ apprendre (à quelqu'un) = **enseñar** : nos enseña."
        },
        {
          "id": "93b78298-a9a9-41c7-bf89-5cdd935637d2",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "El",
            "deporte",
            "significa",
            "el",
            "esfuerzo",
            "."
          ],
          "translation": "Le sport signifie l'effort.",
          "explanation": "✅ **El deporte significa** + nom."
        },
        {
          "id": "a19b29ae-b8ee-4da8-8761-9531c088e654",
          "type": "sort",
          "prompt": "Range chaque mot : masculin (el) ou féminin (la) ?",
          "categories": [
            {
              "id": "el",
              "label": "el (masculin)"
            },
            {
              "id": "la",
              "label": "la (féminin)"
            }
          ],
          "items": [
            {
              "text": "respeto",
              "cat": "el"
            },
            {
              "text": "esfuerzo",
              "cat": "el"
            },
            {
              "text": "trabajo en equipo",
              "cat": "el"
            },
            {
              "text": "disciplina",
              "cat": "la"
            },
            {
              "text": "pasión",
              "cat": "la"
            },
            {
              "text": "solidaridad",
              "cat": "la"
            }
          ],
          "explanation": "✅ Les mots en **-dad** et **-ión** sont féminins : la solidaridad, la pasión."
        },
        {
          "id": "ed491f0e-700a-462c-bd00-49482838186d",
          "type": "fill",
          "prompt": "Écris en espagnol : « la solidarité ».",
          "sentence": "El deporte significa la ___.",
          "answers": [
            "solidaridad"
          ],
          "explanation": "✅ **la solidaridad** : -té devient **-dad**."
        },
        {
          "id": "52a0b503-9b28-4754-90dd-0b0e8047b722",
          "type": "fill",
          "prompt": "Complète : « Le travail d'équipe est important. »",
          "sentence": "El trabajo en equipo es ___.",
          "answers": [
            "importante"
          ],
          "explanation": "✅ important = **importante**, avec un **e** à la fin."
        }
      ]
    },
    {
      "id": "permite",
      "title": "El deporte nos permite…",
      "subtitle": "+ infinitivo",
      "subtitleFr": "Le sport nous permet de… (+ infinitif)",
      "icon": "💪",
      "color": "#BE123C",
      "lesson": {
        "title": "[[El deporte nos permite…|Le sport nous permet de…]] + infinitif",
        "points": [
          "+ **infinitif** :\n- [[El deporte **nos permite**…|Le sport nous permet de…]] (sans *de*)\n- [[El deporte **nos anima a**…|Le sport nous encourage à…]]\n- [[El deporte **nos enseña a**…|Le sport nous apprend à…]]",
          "Ce que permet le sport :\n- [[estar en buena forma|être en forme]]\n- [[ser más solidarios|être plus solidaires]]\n- [[estar unidos|être unis]]\n- [[aceptar las derrotas|accepter les défaites]]\n- [[intentarlo siempre|toujours essayer]]\n- [[compartir momentos de alegría|partager des moments de joie]]",
          "[[aportar|apporter]] : [[El deporte nos aporta alegría.|Le sport nous apporte de la joie.]]"
        ],
        "examples": [
          "[[El deporte nos enseña a compartir y a respetar a los demás.|Le sport nous apprend à partager et à respecter les autres.]]"
        ]
      },
      "exercises": [
        {
          "id": "062ed2d9-9f89-45bb-883e-418cb6162d30",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "estar en buena forma",
              "right": "être en forme"
            },
            {
              "left": "estar unidos",
              "right": "être unis"
            },
            {
              "left": "aceptar las derrotas",
              "right": "accepter les défaites"
            },
            {
              "left": "intentarlo siempre",
              "right": "toujours essayer"
            }
          ],
          "explanation": "✅ Ce que le sport nous permet."
        },
        {
          "id": "03b04156-0d85-427f-99af-870a4562147b",
          "type": "mcq",
          "prompt": "Traduis : « Le sport nous permet d'être en forme. »",
          "options": [
            "El deporte nos permite ser en forma.",
            "El deporte nos permite de estar en buena forma.",
            "El deporte nos permite estar en buena forma."
          ],
          "answer": 2,
          "explanation": "✅ **permitir** + infinitif, sans *de* ; être en forme = **estar en buena forma**."
        },
        {
          "id": "3542bcd8-7996-4303-afd7-7b33adcd14d7",
          "type": "fill",
          "prompt": "Complète : « Le sport nous encourage à accepter les défaites. »",
          "sentence": "El deporte nos anima ___ aceptar las derrotas.",
          "answers": [
            "a"
          ],
          "explanation": "✅ encourager à = **animar a** + infinitif."
        },
        {
          "id": "0b5d1e90-995a-48e6-b8df-329e4b62593b",
          "type": "fill",
          "prompt": "Complète : « être plus solidaires ».",
          "sentence": "El deporte nos permite ser más ___.",
          "answers": [
            "solidarios"
          ],
          "explanation": "✅ **ser más solidarios** : solidaire = solidario."
        },
        {
          "id": "5553ac14-b04a-4a99-85d2-3b2ce34ef62e",
          "type": "fill",
          "prompt": "Complète : « Le sport nous apporte de la joie. »",
          "sentence": "El deporte nos ___ alegría.",
          "answers": [
            "aporta"
          ],
          "explanation": "✅ apporter = **aportar** ; « de la » ne se traduit pas : nos aporta **alegría**."
        },
        {
          "id": "38fa04b3-8da4-4710-a200-f6242d504444",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "El",
            "deporte",
            "nos",
            "enseña",
            "a",
            "respetar",
            "a",
            "los",
            "demás",
            "."
          ],
          "translation": "Le sport nous apprend à respecter les autres.",
          "explanation": "✅ **enseñar a** + infinitif ; on respecte **a** los demás (personnes)."
        },
        {
          "id": "641e546d-21ea-438f-83e5-fd5229f9e8b4",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "El",
            "deporte",
            "nos",
            "permite",
            "compartir",
            "momentos",
            "de",
            "alegría",
            "."
          ],
          "translation": "Le sport nous permet de partager des moments de joie.",
          "explanation": "✅ **nos permite** + infinitif."
        },
        {
          "id": "5d707ea3-7f90-4371-b01c-97d953daa9b4",
          "type": "fill",
          "prompt": "Complète : « Le sport nous encourage à toujours essayer. »",
          "sentence": "El deporte nos anima a ___ siempre.",
          "answers": [
            "intentarlo"
          ],
          "explanation": "✅ **intentarlo siempre** : toujours essayer."
        },
        {
          "id": "6a9e19cb-1811-4b90-be48-e157f45f19bb",
          "type": "fill",
          "prompt": "Complète : « être unis ».",
          "sentence": "El deporte nos permite estar ___.",
          "answers": [
            "unidos"
          ],
          "explanation": "✅ être unis = **estar unidos**."
        }
      ]
    },
    {
      "id": "abarza",
      "title": "Alberto Abarza",
      "subtitle": "Un campeón paralímpico",
      "subtitleFr": "Un champion paralympique",
      "icon": "🏊",
      "color": "#16A34A",
      "lesson": {
        "title": "[[Conoce la historia de Alberto Abarza|Découvre l'histoire d'Alberto Abarza]]",
        "points": [
          "Alberto Abarza est un nageur chilien, champion du monde de natation paralympique.",
          "Les mots :\n- [[**una discapacidad**|un handicap]]\n- [[**la natación**|la natation]]\n- [[**un campeón paralímpico**|un champion paralympique]]\n- [[**ganar tiempo**|gagner du temps]]\n- [[**quedarse en la cama**|rester au lit]]"
        ],
        "examples": [
          "[[El deporte le permite luchar contra su discapacidad.|Le sport lui permet de lutter contre son handicap.]]"
        ]
      },
      "exercises": [
        {
          "id": "2e00d339-5e74-406a-849b-ec281e92011b",
          "type": "match",
          "prompt": "Relie chaque mot à sa traduction.",
          "pairs": [
            {
              "left": "una discapacidad",
              "right": "un handicap"
            },
            {
              "left": "la natación",
              "right": "la natation"
            },
            {
              "left": "ganar tiempo",
              "right": "gagner du temps"
            },
            {
              "left": "quedarse en la cama",
              "right": "rester au lit"
            }
          ],
          "explanation": "✅ Les mots de l'histoire d'Alberto Abarza."
        },
        {
          "id": "e89b7152-5157-492a-b7e8-9c3aecf5baaf",
          "type": "mcq",
          "prompt": "¿De dónde es Alberto Abarza ?",
          "options": [
            "de España",
            "de México",
            "de Cuba",
            "de Chile"
          ],
          "answer": 3,
          "explanation": "✅ Il est **chileno** : il vient du Chili.",
          "docId": "abarza"
        },
        {
          "id": "1fde7650-b173-4133-8718-6b0fe5c7625d",
          "type": "mcq",
          "prompt": "¿Qué deporte practica ?",
          "options": [
            "la natación",
            "el tenis",
            "el fútbol",
            "el atletismo"
          ],
          "answer": 0,
          "explanation": "✅ Il est **nadador** : il pratique la natation.",
          "docId": "abarza"
        },
        {
          "id": "57a0d4a8-0fcc-4c38-885e-86ee2695120e",
          "type": "fill",
          "prompt": "Lis le texte, puis complète.",
          "sentence": "En el agua, siente que no tiene una ___.",
          "answers": [
            "discapacidad"
          ],
          "explanation": "✅ Dans l'eau, il ne sent pas son handicap (**discapacidad**), car il ne dépend de personne.",
          "docId": "abarza"
        },
        {
          "id": "4ab20b1c-bb39-45d1-a00a-a8f3347ca7cd",
          "type": "mcq",
          "prompt": "¿Por qué se siente libre en el agua ?",
          "options": [
            "porque gana siempre",
            "porque no le gusta caminar",
            "porque no depende de nadie"
          ],
          "answer": 2,
          "explanation": "✅ « No depende de nadie » : il ne dépend de personne.",
          "docId": "abarza"
        },
        {
          "id": "034351ff-5ca2-4f7d-aac3-14577882b790",
          "type": "fill",
          "prompt": "Complète : « Il reste au lit. »",
          "sentence": "Se ___ en la cama.",
          "answers": [
            "queda"
          ],
          "explanation": "✅ quedarse → **se queda**. [[quedarse en la cama|rester au lit]]"
        },
        {
          "id": "dd2962f7-00d0-42fa-bf86-196ddf0ec686",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Alberto",
            "Abarza",
            "es",
            "un",
            "campeón",
            "paralímpico",
            "de",
            "natación",
            "."
          ],
          "translation": "Alberto Abarza est un champion paralympique de natation.",
          "explanation": "✅ **un campeón paralímpico** : masculin, comme Alberto."
        },
        {
          "id": "f1751c6b-e54d-42ae-9533-74a5f29adea8",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "El",
            "deporte",
            "le",
            "permite",
            "luchar",
            "contra",
            "su",
            "discapacidad",
            "."
          ],
          "translation": "Le sport lui permet de lutter contre son handicap.",
          "explanation": "✅ **le permite** = lui permet ; **luchar contra** = lutter contre."
        },
        {
          "id": "6672e837-c365-4939-9886-c17caf852c2e",
          "type": "fill",
          "prompt": "Complète : « gagner du temps ».",
          "sentence": "ganar ___",
          "answers": [
            "tiempo"
          ],
          "explanation": "✅ gagner du temps = **ganar tiempo** (sans article)."
        }
      ]
    },
    {
      "id": "deseos",
      "title": "Alberto y su hija",
      "subtitle": "Querer que, esperar que…",
      "subtitleFr": "Vouloir que, espérer que… + subjonctif",
      "icon": "💬",
      "color": "#4F46E5",
      "lesson": {
        "title": "[[Querer que, esperar que…|Vouloir que, espérer que…]] + subjonctif",
        "points": [
          "Pour dire ce qu'on veut ou ce qu'on espère pour quelqu'un, le verbe après **que** est au **subjonctif** :\n- [[**querer que**|vouloir que]]\n- [[**esperar que**|espérer que]]\n- [[**no querer que**|ne pas vouloir que]]\n- [[**no le importa que**|ça lui est égal que]]\n- [[**lo más importante es que**|le plus important, c'est que]]",
          "⚠️ En français, *espérer que* prend l'indicatif ; en espagnol, **esperar que** prend le subjonctif : [[Espera que su padre **gane**.|Elle espère que son père gagnera.]]",
          "Les verbes du texte au subjonctif :\n- superar → supere\n- luchar → luche\n- ganar → gane\n- compartir → comparta\n- perder → **pierda** (e → ie)\n- hacer → **haga**\n- ir → **vaya**\n- estar → **esté** (accent)\n- darse → se **dé** (accent)",
          "Le pronom passe devant le verbe : intentar**lo** → que **lo intente**."
        ],
        "examples": [
          "[[Alberto quiere que su hija **esté** orgullosa de él.|Alberto veut que sa fille soit fière de lui.]]",
          "[[Su hija no quiere que su padre **se dé** por vencido.|Sa fille ne veut pas que son père s'avoue vaincu.]]"
        ]
      },
      "exercises": [
        {
          "id": "faa976b5-dbd7-49d8-ade7-b4043a097dd6",
          "type": "match",
          "prompt": "Relie chaque structure à sa traduction.",
          "pairs": [
            {
              "left": "querer que",
              "right": "vouloir que"
            },
            {
              "left": "esperar que",
              "right": "espérer que"
            },
            {
              "left": "no querer que",
              "right": "ne pas vouloir que"
            },
            {
              "left": "no le importa que",
              "right": "ça lui est égal que"
            },
            {
              "left": "lo más importante es que",
              "right": "le plus important, c'est que"
            }
          ],
          "explanation": "✅ Après ces structures, le verbe qui suit **que** est au subjonctif."
        },
        {
          "id": "d067fbd4-8c9b-4521-9974-0422e34b7bb8",
          "type": "sort",
          "prompt": "Lis le texte. Qui veut quoi ?",
          "docId": "abarza-hija",
          "categories": [
            {
              "id": "alberto",
              "label": "Alberto quiere…"
            },
            {
              "id": "hija",
              "label": "Su hija quiere…"
            }
          ],
          "items": [
            {
              "text": "que la natación le dé fuerzas",
              "cat": "alberto"
            },
            {
              "text": "que su hija esté orgullosa de él",
              "cat": "alberto"
            },
            {
              "text": "que su hija comparta momentos de alegría con él",
              "cat": "alberto"
            },
            {
              "text": "que su padre supere las dificultades",
              "cat": "hija"
            },
            {
              "text": "que su padre gane medallas",
              "cat": "hija"
            },
            {
              "text": "que su padre vaya a competiciones internacionales",
              "cat": "hija"
            }
          ],
          "explanation": "✅ Alberto pense à la natation et à sa fille ; sa fille pense aux courses de son père."
        },
        {
          "id": "e55145bd-bbed-4b2f-9f32-b4439e2629e6",
          "type": "mcq",
          "prompt": "Para su hija, ¿qué es lo más importante?",
          "options": [
            "que su padre lo intente",
            "que su padre gane siempre",
            "que su padre no pierda nunca"
          ],
          "answer": 0,
          "explanation": "✅ « Lo más importante es intentarlo » → lo más importante es que **lo intente**.",
          "docId": "abarza-hija"
        },
        {
          "id": "9235d34f-3b8d-4351-a9c5-d22741589c6a",
          "type": "mcq",
          "prompt": "¿Qué no quiere su hija?",
          "options": [
            "que su padre se dé por vencido",
            "que su padre vaya a competiciones",
            "que su padre luche"
          ],
          "answer": 0,
          "explanation": "✅ « ¡Darse por vencido o abandonar, nunca! » → no quiere que **se dé** por vencido.",
          "docId": "abarza-hija"
        },
        {
          "id": "8601193a-8c54-4493-a144-a371967b5548",
          "type": "fill",
          "prompt": "Conjugue « ganar » au subjonctif présent.",
          "sentence": "Su hija espera que su padre ___ medallas.",
          "answers": [
            "gane"
          ],
          "explanation": "✅ ganar → **gane** : **esperar que** + subjonctif (en français : qu'il gagnera)."
        },
        {
          "id": "101ac795-9f6c-4c0f-9751-9a7e86bf1d0f",
          "type": "fill",
          "prompt": "Conjugue « ir » au subjonctif présent.",
          "sentence": "Su hija espera que su padre ___ a competiciones internacionales.",
          "answers": [
            "vaya"
          ],
          "explanation": "✅ ir → **vaya** (irrégulier)."
        },
        {
          "id": "0d9e1197-eb96-44fe-8372-a0459a4b4a18",
          "type": "fill",
          "prompt": "Conjugue « estar » au subjonctif présent.",
          "sentence": "Alberto quiere que su hija ___ orgullosa de él.",
          "answers": [
            "esté"
          ],
          "explanation": "✅ estar → **esté**, avec un accent (*está* est l'indicatif). [[estar orgulloso de|être fier de]]"
        },
        {
          "id": "e5e62dd6-04ca-4ec5-82c3-2338b04d763a",
          "type": "fill",
          "prompt": "Conjugue « perder » au subjonctif présent.",
          "sentence": "A su hija no le importa que su padre ___.",
          "answers": [
            "pierda"
          ],
          "explanation": "✅ perder → **pierda** (e → ie). [[no le importa que|ça lui est égal que]]"
        },
        {
          "id": "5965843a-b1e1-47f6-ba7f-9d9b210ff627",
          "type": "mcq",
          "prompt": "Complète : « Su hija no quiere que su padre se ___ por vencido. »",
          "options": [
            "dé",
            "da",
            "de"
          ],
          "answer": 0,
          "explanation": "✅ darse → se **dé** : subjonctif, avec un accent (*de* sans accent veut dire « de »)."
        },
        {
          "id": "7dc0be2c-c60b-4f79-b649-87989fb06e88",
          "type": "order",
          "prompt": "Remets les mots dans l'ordre.",
          "words": [
            "Lo",
            "más",
            "importante",
            "es",
            "que",
            "lo",
            "intente",
            "."
          ],
          "translation": "Le plus important, c'est qu'il essaie.",
          "explanation": "✅ intentar**lo** → que **lo intente** : le pronom passe devant le verbe."
        },
        {
          "id": "18f39944-58ae-4be4-8234-1f3f1489db1f",
          "type": "spot",
          "prompt": "Touche le verbe faux.",
          "tokens": [
            "Alberto",
            "espera",
            "que",
            "la",
            "natación",
            "le",
            "hagan",
            "sentirse",
            "como",
            "los",
            "demás",
            "."
          ],
          "wrongIndex": 6,
          "correction": "haga",
          "explanation": "✅ **la natación** est au singulier : que la natación le **haga** sentirse como los demás."
        },
        {
          "id": "d8806f9e-c7e4-42e1-915f-fd0b5bedefa4",
          "type": "question",
          "prompt": "Traduis : « Sa fille ne veut pas qu'il abandonne. »",
          "answers": [
            "Su hija no quiere que abandone.",
            "Su hija no quiere que su padre abandone.",
            "Su hija no quiere que él abandone."
          ],
          "explanation": "✅ **no querer que** + subjonctif : abandonar → **abandone**."
        }
      ]
    },
    {
      "id": "words",
      "title": "Palabras para recordar",
      "subtitle": "Palabras trampa",
      "subtitleFr": "Les mots pièges",
      "icon": "🧠",
      "color": "#14B8A6",
      "lesson": {
        "title": "[[Palabras para recordar|Les mots à retenir]]",
        "points": [
          "Des tournures qui ne se traduisent pas mot à mot :\n- réussir à = **lograr** / **conseguir** + infinitif\n- profiter de = **disfrutar de**\n- être en forme = **estar en buena forma**\n- s'avouer vaincu = **darse por vencido**",
          "Après **nos permite**, pas de *de* : nos permite **estar** unidos. Après **nos anima** et **nos enseña**, **a** : nos anima **a** aceptar.",
          "rester au lit = **quedarse en la cama** ; le travail d'équipe = **el trabajo en equipo**.",
          "Avec Alberto et sa fille :\n- être fier de = **estar orgulloso de**\n- gagner des médailles = **ganar medallas**\n- espérer que = **esperar que** + subjonctif : espera que **gane** (pas *ganará*)"
        ],
        "examples": [
          "[[El deporte nos permite estar en buena forma.|Le sport nous permet d'être en forme.]]"
        ]
      },
      "exercises": [
        {
          "id": "39befdc2-e903-423f-8936-f9194a13675e",
          "type": "question",
          "prompt": "Comment dit-on « être en forme » en espagnol ?",
          "answers": [
            "estar en buena forma"
          ],
          "explanation": "✅ **estar en buena forma** (pas *ser en forma*)."
        },
        {
          "id": "6cd79d58-aa61-406f-ae9d-b23e51dde8a0",
          "type": "question",
          "prompt": "Comment dit-on « s'avouer vaincu » en espagnol ?",
          "answers": [
            "darse por vencido",
            "darse por vencida"
          ],
          "explanation": "✅ **darse por vencido**."
        },
        {
          "id": "b8805fe8-36cb-41ae-a350-f3ed3ac637fb",
          "type": "question",
          "prompt": "Comment dit-on « profiter de » en espagnol ?",
          "answers": [
            "disfrutar de"
          ],
          "explanation": "✅ **disfrutar de**."
        },
        {
          "id": "0b972eab-211d-4868-8373-9470b33f65d1",
          "type": "question",
          "prompt": "Comment dit-on « le travail d'équipe » en espagnol ?",
          "answers": [
            "el trabajo en equipo",
            "trabajo en equipo"
          ],
          "explanation": "✅ **el trabajo en equipo**."
        },
        {
          "id": "e67def8d-cd68-4dba-ba1b-92afc88f744a",
          "type": "question",
          "prompt": "Comment dit-on « rester au lit » en espagnol ?",
          "answers": [
            "quedarse en la cama"
          ],
          "explanation": "✅ **quedarse en la cama**."
        },
        {
          "id": "d4ab0fab-9f14-41eb-85ae-03cbbbe4ffb4",
          "type": "question",
          "prompt": "Comment dit-on « inoubliable » en espagnol ?",
          "answers": [
            "inolvidable"
          ],
          "explanation": "✅ **inolvidable**."
        },
        {
          "id": "44e14261-aaf5-496c-a5cb-9a1b47e28cf7",
          "type": "question",
          "prompt": "Comment dit-on « un handicap » en espagnol ?",
          "answers": [
            "una discapacidad",
            "discapacidad"
          ],
          "explanation": "✅ **una discapacidad** (féminin)."
        },
        {
          "id": "33e87b9a-6a85-4d31-864c-f5318f791de2",
          "type": "mcq",
          "prompt": "Traduis : « Le sport nous permet d'être unis. »",
          "options": [
            "El deporte nos permite de estar unidos.",
            "El deporte nos permite ser unidos.",
            "El deporte nos permite estar unidos."
          ],
          "answer": 2,
          "explanation": "✅ **nos permite** + infinitif, sans *de* ; être unis = **estar unidos**."
        },
        {
          "id": "516ce2e0-af34-4732-92b5-0aecf313d6ce",
          "type": "mcq",
          "prompt": "Traduis : « Le sport nous encourage à accepter les défaites. »",
          "options": [
            "El deporte nos anima aceptar las derrotas.",
            "El deporte nos anima a aceptar las derrotas.",
            "El deporte nos anima de aceptar las derrotas."
          ],
          "answer": 1,
          "explanation": "✅ **animar a** + infinitif."
        },
        {
          "id": "ab240cba-3b5a-427a-89cc-6d3910bb7791",
          "type": "question",
          "prompt": "Comment dit-on « la joie » en espagnol ?",
          "answers": [
            "la alegría",
            "alegría"
          ],
          "explanation": "✅ **la alegría**, avec un accent."
        },
        {
          "id": "a6a6b452-86e9-459f-bea7-a38d113bd30b",
          "type": "question",
          "prompt": "Comment dit-on « rêver » en espagnol ?",
          "answers": [
            "soñar"
          ],
          "explanation": "✅ **soñar**, avec un ñ."
        },
        {
          "id": "84a187c8-987d-4f34-bb71-f4989bcac116",
          "type": "question",
          "prompt": "Comment dit-on « être fier de » en espagnol ?",
          "answers": [
            "estar orgulloso de",
            "estar orgullosa de"
          ],
          "explanation": "✅ **estar orgulloso de**, avec estar."
        },
        {
          "id": "2ba4b0db-6ece-4594-8cf9-05605a00ab70",
          "type": "question",
          "prompt": "Comment dit-on « gagner des médailles » en espagnol ?",
          "answers": [
            "ganar medallas"
          ],
          "explanation": "✅ **ganar medallas**, sans article."
        },
        {
          "id": "96574138-a8a0-4596-926b-caafd8c5a721",
          "type": "mcq",
          "prompt": "Traduis : « Elle espère qu'il gagnera. »",
          "options": [
            "Espera que ganará.",
            "Espera que gane.",
            "Espera que gana."
          ],
          "answer": 1,
          "explanation": "✅ **esperar que** + subjonctif : **gane** (le futur du français ne passe pas en espagnol)."
        }
      ]
    },
    {
      "id": "boss",
      "title": "Jefe final: ¡traduce!",
      "subtitle": "Translate into Spanish",
      "subtitleFr": "Le défi final : traduis en espagnol",
      "icon": "🏆",
      "color": "#CA8A04",
      "lesson": {
        "title": "[[¡Traduce!|Traduis !]]",
        "points": [
          "Avec ce que tu as appris, traduis correctement les phrases ci-dessous en espagnol. Une seule chance par phrase, et les **accents** comptent !",
          "Les structures :\n- El deporte significa / nos enseña + **nom**\n- El deporte nos permite + **infinitif**\n- El deporte nos anima **a** / nos enseña **a** + **infinitif**\n- quiere que / espera que + **subjonctif** : quiere que su hija **esté**…"
        ]
      },
      "exercises": [
        {
          "id": "6b75deb7-c2d5-4003-9cd3-9672c09ba1d8",
          "type": "question",
          "prompt": "Traduis : « Le sport nous apporte de la joie. »",
          "answers": [
            "El deporte nos aporta alegría.",
            "El deporte nos aporta la alegría."
          ],
          "explanation": "✅ aportar ; « de la » ne se traduit pas (monde 5)."
        },
        {
          "id": "660f8786-acfd-4a3b-a58d-2bee9f6142f3",
          "type": "question",
          "prompt": "Traduis : « Le sport nous apprend le respect. »",
          "answers": [
            "El deporte nos enseña el respeto."
          ],
          "explanation": "✅ enseñar + nom (monde 4)."
        },
        {
          "id": "7ec00937-fd47-4522-9403-75523e89b1bc",
          "type": "question",
          "prompt": "Traduis : « Le sport est synonyme de discipline. »",
          "answers": [
            "El deporte es sinónimo de disciplina.",
            "El deporte es sinónimo de la disciplina."
          ],
          "explanation": "✅ es sinónimo de (monde 4)."
        },
        {
          "id": "6a3219a1-d8d7-45fe-b68c-2889e01df647",
          "type": "question",
          "prompt": "Traduis : « Le sport signifie l'effort. »",
          "answers": [
            "El deporte significa el esfuerzo.",
            "El deporte significa esfuerzo."
          ],
          "explanation": "✅ significa + nom (monde 4)."
        },
        {
          "id": "c4dc4c41-dce1-4ce0-97b8-bc0686b52c44",
          "type": "question",
          "prompt": "Traduis : « Le sport nous permet de nous dépasser. »",
          "answers": [
            "El deporte nos permite superarnos."
          ],
          "explanation": "✅ superarse (monde 3)."
        },
        {
          "id": "c6b2ade5-6122-4810-93fe-ba05146a0fb9",
          "type": "question",
          "prompt": "Traduis : « Le sport nous permet d'être en forme. »",
          "answers": [
            "El deporte nos permite estar en buena forma."
          ],
          "explanation": "✅ estar en buena forma (monde 5)."
        },
        {
          "id": "381bae00-72b1-4cf9-b737-24f05ca4a415",
          "type": "question",
          "prompt": "Traduis : « Le sport nous permet d'être plus solidaires. »",
          "answers": [
            "El deporte nos permite ser más solidarios."
          ],
          "explanation": "✅ ser más solidarios (monde 5)."
        },
        {
          "id": "9964cdbd-8c31-4b37-a8a8-fa7b2c202e42",
          "type": "question",
          "prompt": "Traduis : « Le sport nous encourage à accepter les défaites. »",
          "answers": [
            "El deporte nos anima a aceptar las derrotas."
          ],
          "explanation": "✅ animar a + infinitif (monde 5)."
        },
        {
          "id": "c2fdffd2-be38-4daf-9bfe-57b48d2b6476",
          "type": "question",
          "prompt": "Traduis : « Le sport nous permet de partager des moments de joie. »",
          "answers": [
            "El deporte nos permite compartir momentos de alegría."
          ],
          "explanation": "✅ compartir (monde 5)."
        },
        {
          "id": "e4b09169-68ef-4d21-ba58-1de8ba323182",
          "type": "question",
          "prompt": "Traduis : « Le sport nous apprend à respecter les autres. »",
          "answers": [
            "El deporte nos enseña a respetar a los demás."
          ],
          "explanation": "✅ enseñar a ; a los demás (monde 5)."
        },
        {
          "id": "f7e7d18b-afc7-436e-a9cd-e1420b1b4cf5",
          "type": "question",
          "prompt": "Traduis : « Le sport nous permet de resserrer les liens. »",
          "answers": [
            "El deporte nos permite estrechar lazos."
          ],
          "explanation": "✅ estrechar lazos (monde 2)."
        },
        {
          "id": "eedf870f-b854-49a7-a2c2-d3b7337ea8ee",
          "type": "question",
          "prompt": "Traduis : « C'est un moment inoubliable. »",
          "answers": [
            "Es un momento inolvidable."
          ],
          "explanation": "✅ inolvidable (monde 3)."
        },
        {
          "id": "df76a44e-7aa2-4dd8-a3bf-9933dfdb845d",
          "type": "question",
          "prompt": "Traduis : « Le sport nous apprend à rêver. »",
          "answers": [
            "El deporte nos enseña a soñar."
          ],
          "explanation": "✅ soñar (monde 3)."
        },
        {
          "id": "743a7e2c-3ddc-4526-a20e-7e522c9187c8",
          "type": "question",
          "prompt": "Traduis : « Nous profitons des victoires. »",
          "answers": [
            "Disfrutamos de los triunfos."
          ],
          "explanation": "✅ disfrutar de (monde 3)."
        },
        {
          "id": "7f938eee-3e63-4790-bdca-067ef3dbee33",
          "type": "question",
          "prompt": "Traduis : « Nous luttons pour gagner. »",
          "answers": [
            "Luchamos por ganar."
          ],
          "explanation": "✅ luchar por (monde 1)."
        },
        {
          "id": "7ad774f4-6124-4505-abc5-86630fe750c1",
          "type": "question",
          "prompt": "Traduis : « Le sport nous encourage à toujours essayer. »",
          "answers": [
            "El deporte nos anima a intentarlo siempre."
          ],
          "explanation": "✅ intentarlo siempre (monde 5)."
        },
        {
          "id": "0678fd9a-5076-41ed-924f-945e36c0d9b7",
          "type": "question",
          "prompt": "Traduis : « Nous voulons nous améliorer. »",
          "answers": [
            "Queremos mejorar."
          ],
          "explanation": "✅ mejorar (monde 2)."
        },
        {
          "id": "34c89cd3-d183-47f6-9fb9-ab4c3a729241",
          "type": "question",
          "prompt": "Traduis : « Je ne m'avoue pas vaincu. »",
          "answers": [
            "No me doy por vencido.",
            "No me doy por vencida."
          ],
          "explanation": "✅ darse por vencido (monde 2)."
        },
        {
          "id": "dbb3d6ff-0998-473d-941f-31563ef846ee",
          "type": "question",
          "prompt": "Traduis : « Alberto Abarza est un champion paralympique de natation. »",
          "answers": [
            "Alberto Abarza es un campeón paralímpico de natación."
          ],
          "explanation": "✅ campeón paralímpico (monde 6)."
        },
        {
          "id": "99157295-c8ab-468b-9146-de9aaad8fda5",
          "type": "question",
          "prompt": "Traduis : « Le sport lui permet de lutter contre son handicap. »",
          "answers": [
            "El deporte le permite luchar contra su discapacidad."
          ],
          "explanation": "✅ le permite ; discapacidad (monde 6)."
        },
        {
          "id": "3618a47c-d6b8-4856-93eb-38c7f19ca26d",
          "type": "question",
          "prompt": "Traduis : « Il reste au lit. »",
          "answers": [
            "Se queda en la cama."
          ],
          "explanation": "✅ quedarse en la cama (monde 6)."
        },
        {
          "id": "24921ab8-7b05-40a2-98cb-370b732f434f",
          "type": "question",
          "prompt": "Traduis : « Je me rappelle ce moment. »",
          "answers": [
            "Recuerdo este momento."
          ],
          "explanation": "✅ recordar → recuerdo (monde 2)."
        },
        {
          "id": "0a7c9825-0491-4c38-9654-ff48d5715cd1",
          "type": "question",
          "prompt": "Traduis : « Le travail d'équipe est important. »",
          "answers": [
            "El trabajo en equipo es importante."
          ],
          "explanation": "✅ el trabajo en equipo (monde 4)."
        },
        {
          "id": "337b2fd1-561d-4080-8b0e-349f55f4f954",
          "type": "question",
          "prompt": "Traduis : « Le sport nous permet d'être unis. »",
          "answers": [
            "El deporte nos permite estar unidos."
          ],
          "explanation": "✅ estar unidos (monde 5)."
        },
        {
          "id": "e7d3eee6-2fc7-4e8e-8c7e-0ca1ef92271b",
          "type": "question",
          "prompt": "Traduis : « Nous partageons la joie. »",
          "answers": [
            "Compartimos la alegría."
          ],
          "explanation": "✅ compartir → compartimos (monde 2)."
        },
        {
          "id": "dc0e3730-4286-43a7-b1dd-0008a3974d39",
          "type": "question",
          "prompt": "Traduis : « Le sport nous apprend la persévérance. »",
          "answers": [
            "El deporte nos enseña la perseverancia."
          ],
          "explanation": "✅ la perseverancia (monde 4)."
        },
        {
          "id": "4a94a99e-de1f-4a12-ae14-f9635fae6c8d",
          "type": "question",
          "prompt": "Traduis : « Nous voulons revenir à ces moments. »",
          "answers": [
            "Queremos regresar a esos momentos."
          ],
          "explanation": "✅ regresar (monde 1)."
        },
        {
          "id": "be99273f-d70b-41aa-9d6f-6937b814acaf",
          "type": "question",
          "prompt": "Traduis : « Nous réussissons à gagner. »",
          "answers": [
            "Logramos ganar.",
            "Conseguimos ganar."
          ],
          "explanation": "✅ lograr + infinitif (monde 1)."
        },
        {
          "id": "227c35d2-3fd6-4af1-93db-85bd59d0ba86",
          "type": "question",
          "prompt": "Traduis : « Alberto veut que sa fille soit fière de lui. »",
          "answers": [
            "Alberto quiere que su hija esté orgullosa de él."
          ],
          "explanation": "✅ querer que + **esté** (monde 7)."
        },
        {
          "id": "e5d2ca7b-cf77-49ab-94f9-ca0543b33927",
          "type": "question",
          "prompt": "Traduis : « Sa fille espère qu'il gagnera des médailles. »",
          "answers": [
            "Su hija espera que gane medallas.",
            "Su hija espera que su padre gane medallas.",
            "Su hija espera que él gane medallas."
          ],
          "explanation": "✅ esperar que + subjonctif : **gane** (monde 7)."
        },
        {
          "id": "5b0c0a69-b5c0-41ad-8175-e2c5d405a3e9",
          "type": "question",
          "prompt": "Traduis : « Sa fille ne veut pas que son père s'avoue vaincu. »",
          "answers": [
            "Su hija no quiere que su padre se dé por vencido."
          ],
          "explanation": "✅ no querer que + **se dé** (monde 7)."
        },
        {
          "id": "37f528ed-f315-46ab-8fd6-763b4c8d65bf",
          "type": "question",
          "prompt": "Traduis : « Ça lui est égal que son père perde. »",
          "answers": [
            "No le importa que su padre pierda.",
            "A su hija no le importa que su padre pierda.",
            "A ella no le importa que su padre pierda."
          ],
          "explanation": "✅ no le importa que + **pierda** (monde 7)."
        },
        {
          "id": "7e0984a4-b13a-4950-9854-11345670c72f",
          "type": "question",
          "prompt": "Traduis : « Le plus important, c'est qu'il essaie. »",
          "answers": [
            "Lo más importante es que lo intente."
          ],
          "explanation": "✅ que **lo intente** (monde 7)."
        }
      ],
      "draw": 12
    }
  ]
});
