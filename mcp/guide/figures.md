# Les figures

Tout exercice peut afficher une **figure** sous sa consigne (`"figure": { … }`), et une leçon peut en montrer jusqu'à 6
(`lesson.figures`). Une figure est une description en données : le jeu dessine lui-même le dessin. Aucun SVG ni
HTML ne vient du chapitre. Le serveur vérifie les noms, les coordonnées (dans la figure, cercles compris), les points
cités et les champs inconnus.

## Une figure de géométrie

- `w`, `h` : la taille en carreaux (1 à 24). x vers la droite, y vers le **bas**, `[0, 0]` en haut à gauche.
  Garder `h` ≤ 10 (environ 0,6 × `w` pour une figure large) : une figure haute pousse les réponses hors de l'écran
  du téléphone.
- `grid` (facultatif) : `true` pour un quadrillage.
- `points` : 128 au plus ; un nom = 1 lettre puis 3 lettres, chiffres ou `'` au plus (`"A"`, `"D'"`, `"Port"`).
  `[x, y]` : une croix et le nom en haut à droite ; `[x, y, "se"]` : le nom placé `n`, `s`, `e`, `w`, `ne`, `nw`,
  `se` ou `sw` ; `[x, y, "hidden"]` : un point d'appui non dessiné (pour faire passer une droite, écrire un mot).
- `draw` : 60 tracés au plus, dessinés dans l'ordre, un tracé par élément :
  - `{ "segment": ["A", "B"], "label": "8 cm" }` : le segment [AB] (label facultatif, 16 caractères) ;
  - `{ "line": ["A", "B"] }` : la droite (AB) jusqu'aux bords (`labelAt`: `"start"` ou `"end"` pour son nom) ;
  - `{ "ray": ["A", "B"] }` : la demi-droite [AB) d'origine A ;
  - `{ "circle": ["O", "A"] }` : le cercle de centre O passant par A ;
  - `{ "rightAngle": ["A", "T", "C"] }` : le petit carré de l'angle droit en T ; `{ "angle": ["B", "A", "C"] }` :
    l'arc de l'angle en A ;
  - `{ "ticks": ["A", "M"], "n": 2 }` : codage de longueurs égales (1 à 3 traits) ;
  - `"dashed": true` : pointillés (segment, line, ray, circle, arrow) ; `"hl": true` : trait épais, couleur du monde.
- `alt` : une description pour les lecteurs d'écran, toujours remplie. `caption` (facultatif) : un titre sous la
  figure (80 caractères).
- Pour des points alignés ou des droites perpendiculaires, **calculer** les coordonnées (alignement, angle droit,
  milieu) : les vérifier à l'œil ne suffit pas.
- Solides en perspective cavalière : la face avant en vraie grandeur, les arêtes fuyantes en oblique (même décalage
  pour toutes, par exemple +2 en x et −1,5 en y), les arêtes cachées en `"dashed": true`.

```json
{
  "w": 10, "h": 6, "grid": true,
  "points": { "A": [1, 3], "B": [9, 3, "se"], "M": [5, 3, "n"] },
  "draw": [{ "segment": ["A", "B"], "label": "8 cm" }, { "ticks": ["A", "M"], "n": 1 }, { "ticks": ["M", "B"], "n": 1 }],
  "alt": "Un segment [AB] de 8 cm et son milieu M.",
  "caption": "Le segment [AB]"
}
```

## Une droite graduée (`axis`)

`{ "axis": ["O", "Z"], "from": …, "to": …, "step": … }` : des graduations de `from` à `to` tous les `step` (40 au plus ;
`to − from` multiple de `step`), les nombres écrits à la française sous les graduations, des flèches (`marks`, 6 au
plus) au-dessus, avec leur nombre ou un `label`. `every` (facultatif) : un nombre sous une graduation sur `every`
(0 : aucun). Les deux points d'appui sont `"hidden"`. Laisser environ 0,3 carreau par chiffre entre deux nombres
écrits, et 1,5 carreau de marge à gauche et à droite. Pour un nombre à trouver, `"label": "?"` (sinon la flèche
affiche la réponse). Pour des dates, prendre plutôt une frise.

```json
{
  "w": 16, "h": 3,
  "points": { "O": [1.5, 2, "hidden"], "Z": [14.5, 2, "hidden"] },
  "draw": [{ "axis": ["O", "Z"], "from": 1100, "to": 1500, "step": 100, "marks": [{ "at": 1250 }, { "at": 1400, "label": "?" }] }],
  "alt": "Une droite graduée de 1 100 à 1 500, de 100 en 100, avec une flèche sur 1 250 et une flèche « ? » sur 1 400."
}
```

## Les schémas de sciences

- `{ "area": ["A", "B", "C", "D"], "fill": "blue" }` : une zone remplie (3 à 20 points), dessinée sous tout le reste ;
  `"round": true` pour des coins arrondis (un boîtier, un objet). Couleurs : `blue` (eau), `green`, `sand`, `brown`
  (roches), `orange`, `red` (roches chaudes, magma), `grey`, `yellow`, `dark` (un appareil).
- `{ "arrow": ["A", "B"], "label": "divergence" }` : une flèche de A vers B (un mouvement).
- `{ "note": ["L"], "label": "Lithosphère" }` : un mot centré sur un point `"hidden"` (24 caractères) : le nom d'une
  couche, une légende ; `"pill": true` : une étiquette, texte blanc sur la couleur du monde (« 1 » : un rond).
- `{ "circle": ["L", "M"], "fill": "red", "light": true }` : un disque allumé ; `"light": true` sur un segment ou une
  flèche : un rayon de lumière.
- Un schéma à légender : des numéros dans les `note` (« 1 », « 2 »…), et l'exercice demande le nom de chaque numéro.
- `legend` (facultatif) : la légende sous le schéma, 8 lignes au plus (label de 40 caractères), chacune avec une clé
  parmi `fill` (une couleur de zone), `line` ou `arrow` (`"plain"`, `"hl"` ou `"dashed"`), `symbol` (1 ou 2
  caractères écrits avec `note`). Chaque symbole que le schéma n'écrit pas en toutes lettres a sa ligne, sauf celui
  que l'exercice demande de reconnaître.
- Bloc-diagramme (3D) : la face avant est une coupe ; le dessus et la face de droite sont décalés vers l'arrière du
  même décalage (par exemple +0,5 en x et −1,6 en y), dessinés avant la face avant. Une limite cachée sous une autre
  surface est en `"dashed": true`. Alterner les représentations : la leçon montre une forme (coupe ou
  bloc-diagramme), les exercices utilisent les deux.
- `"sketch": true` : le schéma dessiné comme à la main, au crayon (coupe, montage, algorigramme), selon le réglage du
  joueur. Jamais pour une figure de géométrie à mesurer ni sur une carte.

```json
{
  "w": 12, "h": 6,
  "points": { "a": [0, 2, "hidden"], "b": [12, 2, "hidden"], "c": [12, 6, "hidden"], "d": [0, 6, "hidden"], "L": [6, 4, "hidden"], "m1": [3, 5.5, "hidden"], "m2": [3, 0.5, "hidden"] },
  "draw": [
    { "area": ["a", "b", "c", "d"], "fill": "brown" },
    { "note": ["L"], "label": "Lithosphère" },
    { "arrow": ["m1", "m2"], "dashed": true }
  ],
  "legend": [{ "arrow": "dashed", "label": "remontée du magma" }],
  "alt": "Coupe : la lithosphère en marron, traversée par une flèche en pointillés qui monte vers la surface.",
  "sketch": true
}
```

## Une figure animée (`frames`)

Pour montrer un mécanisme qui se déroule (une écluse, un volcan) : une figure ordinaire avec 2 à 20 étapes. Chaque
étape a une `caption` (90 caractères) et peut déplacer des `points` (`[x, y]`, dans la figure) depuis l'étape d'avant.
Le jeu fait glisser les points en boucle. Une flèche dont les deux points se rejoignent, un cercle de rayon nul ou
une zone aplatie ne se dessinent pas : en glissant, ils grandissent ou rétrécissent. La figure de base reste un
dessin valide (pas deux points au même endroit). Plutôt dans une leçon. `alt` décrit toute l'histoire.

```json
{
  "w": 10, "h": 6,
  "points": { "A": [1, 5, "hidden"], "B": [9, 5, "hidden"], "b1": [2, 4, "hidden"], "b2": [3, 4, "hidden"] },
  "draw": [{ "segment": ["A", "B"] }, { "arrow": ["b1", "b2"], "hl": true }],
  "frames": [
    { "caption": "Le bateau arrive." },
    { "caption": "Le bateau avance jusqu'au bout du canal.", "points": { "b2": [8, 4] } }
  ],
  "alt": "Animation : une flèche, le bateau, avance le long du canal de gauche à droite."
}
```

## Une frise chronologique (`frise`)

Pour placer des dates (histoire). La figure n'a alors que `frise`, `alt` et `caption`.

- `from`, `to` : le début et la fin, des années (1788, 1816) ou des mois (5 = mai). `step`, `every` (facultatifs) :
  une graduation tous les `step`, une année écrite sur `every` (0 : aucune).
- `periods` (8 au plus) : la bande colorée, chaque période `{ from, to, label }` (24 caractères), `fill` facultatif.
  Le nom tient dans sa case (mois abrégés : « juil. », « sept. »).
- `events` (8 au plus) : un repère au-dessus de la bande, `{ at, date, text }` (`date` 20 caractères, `text` 60) ;
  `at` est une année ou un mois décimal (le 14 juillet : 7,42). `"hl": true` : une date à retenir (3 au plus).
  `"label": "?"` : un repère à trouver, qui porte sa `date` (on demande l'événement) ou son `text` (on demande la
  date), jamais les deux.
- Sans `periods`, la bande est rayée à chaque graduation.

```json
{
  "frise": {
    "from": 5, "to": 11,
    "step": 1, "every": 4,
    "periods": [{ "from": 5, "to": 6, "label": "mai" }, { "from": 6, "to": 7, "label": "juin", "fill": "blue" }],
    "events": [
      { "at": 5.13, "date": "5 mai", "text": "ouverture des États généraux" },
      { "at": 8.1, "date": "4 août", "text": "abolition des privilèges", "hl": true },
      { "at": 7.42, "label": "?", "date": "14 juillet 1789" }
    ]
  },
  "alt": "Frise de mai à octobre 1789 : 1. 5 mai, ouverture des États généraux ; 2. 4 août, abolition des privilèges ; « ? » le 14 juillet 1789.",
  "caption": "1789, de mai à octobre"
}
```

## Un schéma en blocs (`chain`)

Des blocs l'un sous l'autre, reliés par des flèches (chaîne d'énergie, chaîne d'information, étapes d'un procédé).
La figure n'a que `chain`, `alt` et `caption`.

- `blocks` : 2 à 6 blocs, chacun `{ label, detail, icon }` : `label` court (24 caractères au plus), `detail` 36
  caractères, `icon` un emoji. Un nom à trouver : `"label": "?"`, sans `icon` (ce serait un indice).
- `parts` : 2 ou 3 noms côte à côte (16 caractères) au bas d'un bloc, à la place de `detail`.
- `links` (facultatif) : une liaison par intervalle, `down` (flèche vers le bas) et `up` (vers le haut), chacune `true`
  ou le mot écrit à côté (16 caractères) ; un mot de 1 ou 2 caractères s'écrit dans une pastille.

```json
{
  "chain": {
    "blocks": [
      { "label": "Alimenter", "detail": "batterie, prise", "icon": "🔋" },
      { "label": "?", "detail": "relais" },
      { "label": "Convertir", "detail": "moteur, lampe, vérin", "icon": "🔄" }
    ]
  },
  "alt": "La chaîne d'énergie : alimenter (batterie, prise), « ? » (relais), convertir (moteur, lampe, vérin).",
  "caption": "La chaîne d'énergie"
}
```

```json
{
  "chain": {
    "blocks": [{ "label": "Partie commande", "icon": "🧠" }, { "label": "Partie opérative", "parts": ["Actionneur", "Capteur"], "icon": "⚙️" }],
    "links": [{ "down": "ordre", "up": "compte rendu" }]
  },
  "alt": "La partie commande envoie un ordre à l'actionneur ; le capteur renvoie un compte rendu à la partie commande."
}
```

## Une carte du monde (`map`)

Quand la position compte (séismes et volcans, flux de migrants, commerce triangulaire). `"map": "world"`, `view`
facultatif (`[lonMin, latMin, lonMax, latMax]`, sans view : le monde entier), `w` la largeur ; la hauteur se
calcule (ni `h` ni `grid`). Les points s'écrivent `[longitude, latitude]` en degrés : est et nord positifs, ouest et
sud négatifs (Paris : `[2.35, 48.85]`). Tous les tracés marchent sur une carte. Monde en `w: 24` → 9,7 carreaux de
haut ; au-delà de 10, réduire `w`. Les petites îles manquent (Petites Antilles, La Réunion…) : les placer avec un
point ou une `note`. Pas de `frames` ni de `sketch` sur une carte.

```json
{
  "map": "world",
  "view": [-110, -40, 30, 70],
  "w": 12,
  "points": { "Isl": [-19, 64.5, "hidden"], "Mex": [-99.1, 19.4, "s"], "Sen": [-15, 14.5, "hidden"], "Esp": [-3.7, 40.4, "hidden"] },
  "draw": [{ "note": ["Isl"], "label": "✱" }, { "arrow": ["Sen", "Esp"], "hl": true }],
  "legend": [{ "symbol": "✱", "label": "séisme" }, { "arrow": "hl", "label": "flux de migrants" }],
  "alt": "Atlantique : un séisme en Islande, un flux de migrants du Sénégal vers l'Espagne."
}
```
