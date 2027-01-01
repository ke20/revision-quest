# Les tableaux

Une leçon peut montrer jusqu'à 3 tableaux (`lesson.tables`), et tout exercice peut en afficher un sous sa consigne
(`table`). C'est une description en données, dessinée par le jeu : aucun HTML.

- `rows` : 8 lignes au plus ; chaque ligne couvre le même nombre de colonnes (12 au plus).
- Une cellule : un texte (`"kL"`), ou `{ "text": …, "span": …, "hl": … }` : `span` = nombre de colonnes couvertes,
  `hl` = surlignée de la couleur du monde. Texte simple, 20 caractères au plus, sans `**` ni `[[...]]`.
- `head` : nombre de lignes d'en-tête (1 par défaut). `groups` (facultatif) : un trait épais toutes les `groups`
  colonnes (unités cubes : 3).
- `caption` (facultatif) : une légende sous le tableau. `alt` : une description pour les lecteurs d'écran
  (conseillée).
- Un tableau qui donne la réponse (« 1 L = ? ») ne va pas sur l'exercice : le garder pour la leçon. Afficher un
  tableau dans les exercices du monde où la méthode s'apprend, plus ensuite.
- Espace insécable dans les nombres affichés (« 1 000 »).

```json
{
  "rows": [
    [{ "text": "m³", "span": 3 }, { "text": "dm³", "span": 3, "hl": true }, { "text": "cm³", "span": 3, "hl": true }],
    ["", "", "kL", "hL", "daL", { "text": "L", "hl": true }, "dL", "cL", { "text": "mL", "hl": true }],
    ["", "", "", "", "", "", "", "", ""]
  ],
  "head": 2,
  "groups": 3,
  "caption": "1 dm³ = 1 L et 1 cm³ = 1 mL",
  "alt": "Tableau de conversion des volumes : m³, dm³ et cm³, chacun sur trois colonnes, avec les unités de capacité du kL au mL en dessous."
}
```
