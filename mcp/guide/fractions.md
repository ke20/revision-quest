# Les fractions

## Écrire une fraction

`fraction(a/b)` affiche une fraction comme dans un cahier : le numérateur au-dessus, une barre, le dénominateur en
dessous (`"Léa mange fraction(3/4) de la tarte."`).

- Toute fraction d'un texte s'écrit ainsi : leçon, exemple, consigne, option, explication, indice. Jamais `3/4` nu.
- Numérateur et dénominateur : courts, non vides, sans `/` ni parenthèses (`fraction(3/4)`, `fraction(x/2)`,
  `fraction(2×3/5)`) ; les espaces autour sont ignorés. Un `fraction(` mal formé est refusé.
- Une date (`14/07`) ou une unité (`km/h`) reste écrite telle quelle.

## Faire écrire une fraction

Ne jamais faire taper « 73/100 » dans un trou `___` simple. Deux façons :

**Dans un `fill`** : le trou est dans la fraction, `fraction(___/100)`, `fraction(73/___)` ou `fraction(___/___)`
(l'élève remplit le numérateur, le dénominateur ou les deux, dans des cases empilées). Un seul trou par phrase.
Chaque réponse acceptée s'écrit `fraction(a/b)`, avec les nombres déjà écrits dans la phrase ; une fraction égale
(`fraction(146/200)`) n'est acceptée que si elle est dans `answers`.

```json
{ "type": "fill", "prompt": "Écris la fraction qui correspond.", "sentence": "73 centièmes = fraction(___/100)", "answers": ["fraction(73/100)"], "explanation": "73 centièmes, c'est 73 parts sur 100 : fraction(73/100)." }
```

**Dans une `question`** (le contrôle final peut en demander) : si **toutes** les réponses de `answers` sont
`fraction(a/b)` seules, sans `multiline`, l'élève remplit deux cases empilées, numérateur et dénominateur. Une
fraction égale n'est acceptée que si elle est dans `answers`.

```json
{ "type": "question", "prompt": "Écris 73 centièmes sous forme de fraction.", "answers": ["fraction(73/100)"], "explanation": "73 centièmes, c'est 73 parts sur 100 : fraction(73/100) (monde 1)." }
```

Une réponse qui mêle fraction et texte (`"fraction(3/4) de litre"`) garde la case de texte : l'élève tape « 3/4 de
litre ». Mélanger des réponses `fraction(a/b)` seules et d'autres (`"0,75"`) garde aussi la case de texte (le serveur
le signale en conseil). Dans une réponse tapée, la barre entre deux nombres compte : « 3/4 » n'est ni « 3 4 » ni
« 34 ».

## Un calcul en plusieurs étapes : plusieurs trous

Pour écrire un calcul étape par étape comme dans un cahier (mettre au même dénominateur, puis additionner), un `fill`
peut avoir 2 à 6 `___`, seuls ou dans des fractions, plutôt que plusieurs exercices qui redonnent chacun l'étape
d'avant.

- `answers` a alors **une entrée par `___`**, dans l'ordre de lecture : un texte (la réponse de cette case) ou une
  liste des réponses acceptées pour cette case (`["5", "cinq"]`).
- Une case attend un nombre ou un mot, jamais `fraction(…)` : la fraction est écrite dans la phrase.
- Jamais de « | » dans une réponse : les réponses acceptées d'une case forment une liste.
- C'est juste quand toutes les cases sont justes ; après un essai faux, les cases justes restent en vert et les
  fausses en rouge. Après deux erreurs, la phrase complétée s'affiche.
- Avec un seul trou, `answers` reste la liste des réponses acceptées.

```json
{ "type": "fill", "prompt": "Mets au même dénominateur, puis additionne.", "sentence": "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)", "answers": ["3", "2", "5"], "explanation": "Le dénominateur commun est 12 : fraction(3/12) + fraction(2/12) = fraction(5/12)." }
```

```json
{ "type": "fill", "prompt": "Mets au même dénominateur, puis additionne.", "sentence": "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)", "answers": ["3", "2", ["5", "cinq"]], "explanation": "fraction(3/12) + fraction(2/12) = fraction(5/12)." }
```
