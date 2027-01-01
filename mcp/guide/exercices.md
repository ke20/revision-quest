# Les exercices

Chaque exercice a :

- `type` : un des 7 types ci-dessous ;
- `prompt` : la consigne, une phrase (160 caractères au plus conseillé) ;
- `explanation` : affichée après la réponse, pourquoi, en 1 ou 2 phrases (300 caractères au plus conseillé), le
  mot-clé en gras ;
- `hint` (facultatif) : un indice, qui coûte 3 XP ; jamais dans le contrôle final.
- `figure` ou `table` (facultatifs) : une figure ou un tableau sous la consigne (`guide("figures")`,
  `guide("tableaux")`). `docId` (facultatif) : un document à lire (`guide("documents")`).

L'`id` est donné par le serveur (`ajouter_exercice`, `ajouter_monde`) : ne pas l'écrire.

## `mcq` — QCM

`options` : 2 à 4, toutes différentes, aucune vide. `answer` : l'index de la bonne réponse (0 pour la première). Le jeu
mélange les options à chaque affichage : aucune ne dépend de sa place (« A et B », « la réponse C »). Les mauvaises
réponses sont plausibles.

```json
{ "type": "mcq", "prompt": "En quelle année commence la Révolution française ?", "options": ["1789", "1492", "1914", "1815"], "answer": 0, "explanation": "La Révolution commence en **1789**.", "hint": "À la fin du XVIIIe siècle." }
```

**Plusieurs bonnes réponses** : `answer` devient une liste d'index, l'élève coche des cases. C'est juste seulement
si toutes les bonnes cases sont cochées et aucune autre. Il faut au moins une mauvaise option. Par défaut la consigne
annonce le nombre (« Choisis 2 réponses. ») ; `"showCount": false` affiche « Plusieurs réponses possibles » (plus
difficile ; une seule bonne réponse est alors permise : `"answer": [2]`).

```json
{ "type": "mcq", "prompt": "Qu'emporte Nina ?", "options": ["une lampe", "une corde", "un parapluie", "un sandwich"], "answer": [0, 3], "showCount": false, "explanation": "Nina emporte une **lampe** et un **sandwich**." }
```

## `sort` — trier dans des boîtes

`categories` : au moins 2, chacune avec un `id` unique et un `label`. `items` : au moins 2 (4 à 8 conseillé), chacun
avec `text` et `cat`, l'id d'une catégorie. Deux essais.

```json
{
  "type": "sort", "prompt": "Avant ou après 1789 ?",
  "categories": [{ "id": "avant", "label": "👑 Avant" }, { "id": "apres", "label": "🇫🇷 Après" }],
  "items": [{ "text": "Le roi a tous les pouvoirs", "cat": "avant" }, { "text": "La Déclaration des droits de l'homme", "cat": "apres" }],
  "explanation": "Avant 1789, le roi a **tous les pouvoirs** ; en août 1789, la **Déclaration des droits de l'homme** est votée."
}
```

## `match` — relier les paires

`pairs` : au moins 2 (3 à 6 conseillé, sinon c'est long sur téléphone), chacune avec `left` et `right` ; pas deux
`left` ni deux `right` identiques. Pas de `[[...]]`. Une erreur tolérée.

```json
{
  "type": "match", "prompt": "Relie chaque mot à sa définition.",
  "pairs": [{ "left": "monarchie", "right": "un roi gouverne" }, { "left": "république", "right": "le peuple choisit ses dirigeants" }],
  "explanation": "En **monarchie**, un roi gouverne ; en **république**, le peuple choisit ses dirigeants."
}
```

## `order` — remettre dans l'ordre

`words` : au moins 2 étiquettes, dans le bon ordre, la ponctuation à part. `distractors` (facultatif) : des étiquettes
en trop. `alternatives` (facultatif) : d'autres ordres justes, qui n'utilisent que des étiquettes de `words` ou de
`distractors` (majuscules indifférentes). `translation` : la phrase reformulée ou traduite, affichée après la réponse (conseillée). Sert aussi pour une frise
(une étiquette = un événement).

```json
{
  "type": "order", "prompt": "Remets les mots dans l'ordre.",
  "words": ["La", "Bastille", "est", "prise", "le", "14", "juillet", "1789", "."],
  "distractors": ["sont"],
  "alternatives": [["Le", "14", "juillet", "1789", "la", "Bastille", "est", "prise", "."]],
  "translation": "Le 14 juillet 1789, le peuple de Paris prend la Bastille.",
  "explanation": "La Bastille est prise le **14 juillet 1789**."
}
```

## `fill` — texte à trou

`sentence` avec un `___`. `answers` : toutes les réponses acceptées (majuscules, espaces et apostrophes ’/' ignorés ;
les **accents comptent**). Deux essais.

```json
{ "type": "fill", "prompt": "Complète avec la bonne date.", "sentence": "La prise de la Bastille a lieu le 14 juillet ___.", "answers": ["1789"], "explanation": "La Bastille est prise le **14 juillet 1789**.", "hint": "Même année que le début de la Révolution." }
```

Une fraction à compléter, ou plusieurs trous pour un calcul étape par étape : voir `guide("fractions")`.

**Écouter et écrire (`listen`)** : le texte de `listen` est lu par la voix de l'appareil (dictée de mots,
compréhension orale), dans la langue du chapitre. Texte simple (ni `**` ni `[[...]]`), 300 caractères au plus ; le
mot entendu n'est pas écrit dans la phrase ; un `hint` de sens est conseillé (si la voix est mal comprise). Sans voix
sur l'appareil, l'élève peut passer l'exercice. `listen` n'existe que sur `fill`.

```json
{ "type": "fill", "prompt": "Écoute et écris le mot.", "listen": "dehors", "sentence": "Il joue ___.", "answers": ["dehors"], "hint": "Le contraire de « dedans ».", "explanation": "**dehors** : un **s** muet à la fin." }
```

## `spot` — trouver l'erreur

`tokens` : les mots de la phrase, la ponctuation à part. `wrongIndex` : la place du mot faux (0 pour le premier).
`correction` : le mot juste. La phrase contient exactement une erreur, et devient entièrement juste une fois le mot
corrigé.

```json
{ "type": "spot", "prompt": "Touche le mot faux.", "tokens": ["Louis", "XIV", "est", "guillotiné", "en", "1793", "."], "wrongIndex": 1, "correction": "XVI", "explanation": "C'est **Louis XVI** qui est guillotiné en 1793." }
```

## `question` — réponse tapée

`answers` : de 1 à 15 réponses acceptées, toutes différentes, texte simple. Un seul essai : après une erreur, la
première réponse s'affiche. `multiline: true` (facultatif) : une grande case, pour une réponse longue.

- Langues : une phrase en français à traduire, avec seulement le vocabulaire et les tournures du chapitre ; lister
  les traductions justes. Autres matières : une question à réponse courte et précise (une date, un nom, un nombre,
  un mot).
- Ne comptent pas : majuscules, espaces, ponctuation, et l'accent d'une majuscule tapée par l'élève (« A la maison »
  = « à la maison »). Comptent : les autres accents, les traits d'union (« peut être » n'est pas « peut-être »), la
  barre entre deux nombres (« 14/07/1789 » n'est pas « 14 07 1789 » : lister les autres écritures d'une date), le
  signe moins (−4 n'est pas 4). « 3 000 » = « 3000 », « 3,7 » = « 3.7 », « cm³ » = « cm3 ». Pour un nombre en
  lettres, lister l'orthographe traditionnelle et la rectifiée si les deux sont admises.
- Expressions de maths (une réponse avec `+`, `=`, `k(…)`, ou un moins « − » entre deux termes) : signes et
  parenthèses comptent, « × » reste facultatif ; lister chaque écriture admise. Écrire le moins avec « − » (U+2212).
- Chapitres `en` : formes courtes et longues équivalentes, inutile de les lister (I'm = I am, don't = do not,
  can't = cannot, he's = he is…). « I'd » n'est pas automatique.
- Une réponse fraction : voir `guide("fractions")`.

```json
{ "type": "question", "prompt": "Traduis : « Elle a 12 ans. »", "answers": ["She is 12.", "She is twelve.", "She is 12 years old.", "She is twelve years old."], "explanation": "L'âge se dit avec **be**." }
```

```json
{ "type": "question", "prompt": "En quelle année la Bastille est-elle prise ?", "answers": ["1789", "en 1789"], "explanation": "La Bastille est prise le **14 juillet 1789**." }
```
