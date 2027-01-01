# Les documents

Des textes à lire (lettres, sources, extraits), dans `documents`, cités par les exercices. 100 documents au plus.

- Un document : `id` (un nombre ou un texte, unique dans le chapitre ; il ne change pas), `text` (obligatoire),
  `title` (l'en-tête, « 📬 Le serment du Jeu de paume ») ou, à défaut, `from` (l'en-tête est fabriqué avec lui).
- Tout exercice affiche un document avec `"docId"`. Plusieurs questions peuvent porter sur le même texte.
- Texte court (1 à 3 phrases) : il s'affiche au-dessus de la question.
- Texte long : `"screen": true`. Avant la première question sur ce texte, l'élève le lit seul à l'écran, puis
  touche « Répondre aux questions ». Chaque question propose ensuite « 📖 Retour au texte ». Les questions d'un même
  texte se suivent. Le serveur le conseille au-delà de 450 caractères.
- Mise en forme comme ailleurs : `**gras**`, `[[mot|explication]]`, `"\n"` pour un retour à la ligne.

Outils : `ajouter_document` (sans id, le serveur en donne un), `modifier_document`, `supprimer_document` (refusé tant
qu'un exercice le cite).

```json
{ "id": "serment", "title": "Le serment du Jeu de paume", "text": "Les **députés** du tiers état jurent de ne pas se séparer avant d'avoir donné une [[constitution|texte qui fixe les règles du pays]] à la France." }
```

Un exercice qui cite ce document :

```json
{ "type": "mcq", "prompt": "Que jurent les députés ?", "docId": "serment", "options": ["de donner une constitution à la France", "d'obéir au roi", "de rentrer chez eux"], "answer": 0, "explanation": "Ils jurent de ne pas se séparer avant d'avoir donné une **constitution** à la France." }
```
