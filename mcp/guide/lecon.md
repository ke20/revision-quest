# Un monde et sa leçon

Conseillé : 4 à 8 mondes par chapitre, du plus facile au plus difficile, une seule notion nouvelle par monde, de 6 à
12 exercices chacun, de types variés. Le monde suivant se débloque quand le précédent a assez d'étoiles (sur 5).
Dès 2 mondes, le dernier est le contrôle final (voir `guide("controle-final")`).

## Un monde

- `id` : un nombre, ou un texte en minuscules, chiffres et tirets (40 caractères au plus), unique dans le chapitre.
  Il ne change jamais. Avec `ajouter_monde`, sans id, le serveur en donne un.
- `title` : court. `subtitle` facultatif ; `subtitleFr` : une aide en français, utile surtout pour `en` et `es`.
- `icon` : un emoji. `color` : la couleur du monde, `"#RRGGBB"`.
- `calculator` (facultatif) : dès qu'un monde fait calculer (maths, physique-chimie, SVT), `true` (« Calculatrice
  autorisée ») ou `false` (« Sans calculatrice ») ; sans calcul, ne rien mettre. Le contrôle final suit la règle du
  contrôle de la classe. Calculatrice autorisée : ne pas écrire le calcul dans la phrase à compléter
  (« P ≈ 50 × 3,14 ≈ ___ » ne demande plus que de taper sur la calculatrice) ; l'exercice porte sur le choix du
  calcul (quelle formule, quel nombre), puis le résultat.
- `lesson` : la carte leçon, affichée avant les exercices.
- `exercises` : au moins un exercice (voir `guide("exercices")`).

## La leçon

- `title`, `points` (2 à 4 phrases courtes, 5 au plus), `examples` (1 à 3 exemples). On doit pouvoir la lire en
  30 secondes.
- `figures` (facultatif) : jusqu'à 6 figures (voir `guide("figures")`). `tables` (facultatif) : jusqu'à 3 tableaux
  (voir `guide("tableaux")`).
- Énumérations en liste à puces dès 2 éléments : une phrase qui finit par `:`, puis un élément par ligne.
- Un mot difficile s'explique avec `[[mot|explication]]`.

`modifier_lecon(monde, lecon)` remplace toute la leçon d'un monde.

```json
{
  "title": "1789 : tout change",
  "points": ["La Révolution commence en **1789**.", "Une [[constitution|texte qui fixe les règles du pays]] organise le pays."],
  "examples": ["14 juillet 1789 : prise de la Bastille."]
}
```

## Exemple de monde

À donner à `ajouter_monde`, avec ses exercices (sans id : le serveur les donne), ou sans exercices pour les ajouter
un par un avec `ajouter_exercice`.

```json
{
  "id": 1,
  "title": "Les grandes dates",
  "subtitle": "Retiens les dates clés",
  "icon": "📅",
  "color": "#B45309",
  "lesson": {
    "title": "1789 : tout change",
    "points": ["La Révolution commence en **1789**.", "Le **14 juillet 1789**, le peuple de Paris prend la Bastille."],
    "examples": ["14 juillet 1789 : prise de la Bastille."]
  },
  "exercises": [
    { "type": "mcq", "prompt": "En quelle année commence la Révolution française ?", "options": ["1789", "1492", "1914", "1815"], "answer": 0, "explanation": "La Révolution commence en **1789**.", "hint": "À la fin du XVIIIe siècle." },
    { "type": "fill", "prompt": "Complète avec la bonne date.", "sentence": "La prise de la Bastille a lieu le 14 juillet ___.", "answers": ["1789"], "explanation": "La Bastille est prise le **14 juillet 1789**." }
  ]
}
```
