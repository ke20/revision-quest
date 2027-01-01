# Écrire un chapitre de Révision Quest

Révision Quest est un jeu de révision pour les élèves du CP à la terminale. Un **chapitre** (un « pack ») couvre une
matière, un niveau et un thème : des **mondes** du plus facile au plus difficile, chacun avec sa **leçon** et ses
**exercices**, et, dès 2 mondes, un **contrôle final** (le dernier monde, appelé le boss).

## Comment travailler avec ce serveur

1. Lire ce sommaire, puis les sujets utiles (`guide("exercices")`, `guide("controle-final")`…).
2. `nouveau_chapitre(niveau, matiere, meta)` pour écrire un chapitre, ou `lister_chapitres` puis
   `ouvrir_chapitre(id)` pour en modifier un. Un seul brouillon est ouvert à la fois, en mémoire.
3. Construire le brouillon par petites opérations : `ajouter_monde` (avec ses exercices, ou vide),
   `ajouter_exercice`, `modifier_exercice`, `modifier_lecon`, `deplacer_exercice`, `ajouter_document`…
4. `valider` : les erreurs et les conseils. `voir_brouillon` : le JSON.
5. `enregistrer` : crée ou met à jour le chapitre, et rend le lien de sa page dans l'espace parents. L'adulte y
   choisit les enfants ou la classe qui le reçoivent : ce serveur ne donne jamais un chapitre et n'en supprime aucun.

## Ce que le serveur vérifie

Chaque opération est vérifiée avec les règles de l'espace parents (les règles des packs du jeu).

- **Erreur de forme** (un champ manquant ou mal écrit, un id en double, une règle du contrôle final non suivie,
  un chapitre trop gros) : l'opération est refusée, les erreurs sont renvoyées et le brouillon ne change pas.
- **Manque de contenu**, permis pendant l'écriture : un chapitre sans monde, un monde sans exercice, un contrôle
  final pas encore écrit (dès 2 mondes, le dernier a un exercice qui n'est pas une question) ou qui n'a pas encore
  ses 10 questions. Les réponses des outils les listent sous « À compléter avant d'enregistrer ».
- `enregistrer` n'accepte aucune erreur, ni de forme ni de manque.
- Un chapitre ouvert qui avait déjà des erreurs de forme : une opération est acceptée si elle n'en ajoute pas.
- Les **conseils** ne bloquent jamais : les suivre rend le chapitre meilleur.

## Les ids

- Le serveur donne un id (UUID v4) à chaque nouvel exercice. Ne jamais en inventer.
- Un id existant (monde, exercice, document) ne change jamais, même quand on corrige le contenu : les étoiles et les
  erreurs des élèves y sont attachées. Pour changer un exercice, `modifier_exercice(id, …)` garde son id.
- Un nouveau monde prend un id qui n'existe pas encore (sans id, le serveur en donne un).

## L'essentiel

- Rester fidèle au cours : pas de fait qui n'y est pas, ni d'erreur. Vocabulaire du niveau de l'élève.
- Conseillé : 4 à 8 mondes, de 6 à 12 exercices chacun, une notion par monde, types variés.
- Dès 2 mondes, le dernier est le contrôle final : de 10 à 20 exercices `question`, sans `hint`, qui ne demandent
  que ce que les autres mondes ont fait pratiquer. L'écrire en dernier : un monde ajouté ensuite sans position se
  place juste avant lui.
- Chaque exercice a `type`, `prompt` (une phrase) et `explanation` (pourquoi, en 1 ou 2 phrases).
- `**gras**`, `[[mot|explication]]`, `fraction(a/b)` pour toute fraction ; jamais de `[[...]]` dans ce qui est comparé
  à la réponse de l'élève ; pas de HTML.
- Un cours qui couvre plusieurs notions distinctes, ou qui demanderait plus de 7 mondes sans compter le contrôle
  final, donne plusieurs chapitres : un par notion ou par partie du cours.

## Sujets

- `format` : le chapitre (`format`, `lang`, `meta`, `worlds`), la mise en forme des textes, un exemple complet.
- `lecon` : un monde et sa carte leçon.
- `exercices` : les 7 types d'exercices, avec un exemple de chacun.
- `fractions` : écrire une fraction, la faire compléter, un calcul à plusieurs trous.
- `figures` : figures de géométrie, droites graduées, frises, schémas en blocs, cartes, animations.
- `tableaux` : tableaux de conversion, de numération.
- `documents` : textes à lire, cités par les exercices.
- `controle-final` : le dernier monde (boss) et la règle du miroir.
