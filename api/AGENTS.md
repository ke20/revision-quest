# AGENTS.md (api/)

API Symfony 8.1, PHP 8.5, FrankenPHP, PostgreSQL. Lancer et présenter : `README.md`. Le contrat est dans `../oas/` :
le modifier d'abord, puis écrire le code qui le respecte.

## Commandes

Tout tourne dans Docker, par mise (depuis la racine du dépôt) :

- `mise run up` démarre ; `mise run api:qa` lance style, Rector, lint de la configuration, PHPStan, deptrac,
  audit des dépendances, migrations sur une base neuve comparées aux entités, puis PHPUnit (comme la CI).
- `mise run api:console -- <commande>` ; `mise run api:composer -- <commande>` (`cs` corrige le style, `rector`
  applique Rector, `test:db` prépare la base de test).
- Schéma de base : modifier les entités, puis `mise run api:console -- doctrine:migrations:diff`, relire la migration
  et lui écrire une description. Elle suit les règles de déploiement ci-dessous.
- PunPHP est à l'essai (`mise run api:pun`, job CI informatif) : `pun.toml` reste équivalent à
  `.php-cs-fixer.dist.php`, `rector.php` et `phpstan.dist.neon`. Une règle changée dans l'un d'eux se reporte dans
  `pun.toml` (`vendor/bin/pun migrate --dry-run` montre l'écart). Les outils d'origine décident ; Pun ne corrige
  jamais rien (`pun check` sans `--fix`).
- Nouvelle capacité : `mise run api:composer -- require <paquet>` et laisser la recette Flex écrire la configuration.

## Déploiement sans interruption

Pendant un déploiement, l'ancienne et la nouvelle version tournent ensemble : serveurs, workers, onglets du jeu
restés ouverts plusieurs jours. Les migrations passent avant le nouveau code, et un retour arrière remet l'ancien
code sur le nouveau schéma. Chaque changement reste donc compatible avec la version précédente, dans les deux sens.
Un changement qui casse cette compatibilité se découpe en plusieurs déploiements : ajouter le nouveau, basculer,
puis retirer l'ancien une fois plus utilisé.

Ordre d'un déploiement : migrations, puis serveur, puis jeu ; chaque étape seulement si la précédente a réussi. Le
serveur est donc à jour avant le client qui utilise un changement (il refuse les champs inconnus : 400).

**Endpoints** (le contrat `../oas/` change dans la même Pull Request) :

- Ajouter : un endpoint, un champ de réponse, un champ de requête facultatif (avec une valeur par défaut).
- Renommer ou retirer un champ ou un endpoint : ajouter le nouveau, faire passer le jeu dessus, retirer l'ancien
  plus tard.
- Un champ de requête devient obligatoire, ou un format change : même découpage.
- Une valeur ajoutée à une énumération de réponse : le client précédent doit déjà savoir l'ignorer.

**Messages des workers** (Messenger) : un message envoyé par une version peut être lu par l'autre.

- La classe du message est un contrat : nom et espace de noms fixes (ils sont dans le message sérialisé).
- Ajouter une propriété seulement avec une valeur par défaut ; ni renommer ni retirer. La valeur par défaut part
  dans un déploiement suivant, quand chaque envoi remplit la propriété et que la file ne contient plus d'ancien
  message.
- Un autre changement crée un nouveau message. Le handler de l'ancien reste jusqu'à ce que la file soit vide.

**Contenu des chapitres** (`CourseContent`) : sa clé `format` dit dans quel format il est écrit. Quand l'augmenter, et
en combien de déploiements : « Faire évoluer le format » dans `../packs/AGENTS.md`.

**Migrations** :

- Schéma seulement : tables, colonnes, index, contraintes. Jamais de données (ni `INSERT`, ni `UPDATE` de
  rattrapage). Les données de dev viennent de `mise run api:seed` (`app:dev:seed`).
- Colonne ajoutée : `NULL` permis ou valeur par défaut. `NOT NULL` vient plus tard, une fois toutes les lignes
  remplies.
- Colonne ou table renommée, type changé : ajouter la nouvelle, écrire dans les deux, recopier l'existant, lire la
  nouvelle, puis supprimer l'ancienne dans un déploiement suivant.
- Colonne ou table supprimée : d'abord le code qui ne s'en sert plus (mapping Doctrine retiré), puis la migration
  dans un déploiement suivant.
- Index : toujours `CREATE INDEX CONCURRENTLY` et `DROP INDEX CONCURRENTLY`, pour ne pas bloquer les écritures sur
  la table. `diff` ne les génère pas : les ajouter à la main. PostgreSQL les refuse dans une transaction : la
  migration déclare `isTransactional(): bool { return false; }`. Si la migration échoue, PostgreSQL garde l'index
  marqué `INVALID` : le supprimer avant de relancer.
- Clé étrangère ou contrainte `CHECK` sur une table existante : `NOT VALID`, puis `VALIDATE CONSTRAINT` dans une
  autre requête.

## Architecture

`Domain/` (entités, objets valeur, repositories), `Application/` (cas d'usage, bus, ports), `Infrastructure/`
(HTTP, Doctrine, sécurité). deptrac garde les dépendances entre couches ; seules `symfony/uid` et `symfony/clock`
sont permises dans le domaine et l'application, plus les attributs et les collections de Doctrine dans le domaine.

- **Un dossier par cas d'usage** : `Application/Command/<Contexte>/<CasDUsage>/{…Input, …Handler, …Output}.php`, de
  même sous `Query/` (contextes : `Account`, `Classroom`, `Course`, `Device`, `Family`, `Grade`, `Health`, `Maintenance`, `Progress`, `Sync`). L'Input déclare son
  Output en générique PHPStan (`@implements CommandInput<RecordLoginOutput>`). Le handler implémente `CommandHandler`
  ou `QueryHandler`.
- **Outputs** : en types simples ; un Output de commande peut rendre l'id créé (`CreateChildOutput`), un secret montré
  une seule fois (`CreateLoginCardOutput`) ou le résultat d'un essai compté (`UnlockDeviceChildOutput`), sinon il est
  vide. Un essai faux (code faux) n'est pas une exception : l'exception annulerait la transaction et l'essai compté.
  Un Output partagé par plusieurs cas d'usage est à la racine du contexte (`Query/Family/ChildOutput.php`).
- **Noms** : suffixe `Trait` pour un trait (`TimestampsTrait`), comme Symfony ; pas de suffixe `Interface` ni de
  préfixe `Abstract` (`AdultRepository`, `EntityId`).
- **Signatures typées** : des interfaces (au besoin marqueurs) et des génériques à la place de `object`. `mixed`
  reste pour des données externes sans type (YAML lu dans `tests/Contract/OpenApiContract.php`).
- **Objets valeur** : une classe d'id par entité (`AdultId`), `Email` ; les Inputs les portent. Doctrine les convertit par un type (`Infrastructure/Doctrine/Type`), nommé dans l'attribut
  (`type: 'adult_id'`), qui relit par `fromDatabase()`, sans revalider. Les objets valeur restent à côté de leur entité.
- **Validation d'un champ** : un objet valeur implémente `StringValue` (message en français dans `fromString()`) ; le
  Payload le vérifie par `#[ValueObject(Pseudo::class)]`. PATCH : propriétés non initialisées (absent = inchangé, null
  refusé).
- **Services applicatifs** : une logique partagée par plusieurs cas d'usage (`Application/Service`, par exemple
  `DeviceLocator`, `ChildPinVerifier`).
- **Événements** : une conséquence qui ne doit pas annuler la commande (un e-mail) est un événement du domaine
  (`Domain/<Contexte>/Event`, `DomainEvent`), publié par `EventBus` dans la file `async` (table de la base, écrite
  dans la transaction de la commande) et traité par le worker dans un `EventHandler`
  (`Application/EventHandler/<Contexte>/`). L'événement porte des valeurs simples (ids, textes) ; le handler relit
  l'état, qui a pu changer depuis. La classe d'un événement est un contrat de message. Un lien ou une adresse du site
  dans un e-mail vient de `framework.router.default_uri`, jamais de la requête. Tests : `tests/MessageWorker.php`
  traite la file après chaque requête (`ApiTestCase`) ou commande (`IntegrationTestCase::commandBus()`).
- **Commandes exclusives** : un Input qui ne doit jamais tourner deux fois en même temps pour la même ressource
  (essais comptés, code à usage unique) implémente `ExclusiveInput` ; `ExclusiveInputMiddleware` prend son verrou
  (`lockKey()`, sans secret en clair) avant la transaction.
- **Parents d'un enfant** : une commande qui change ses parents ou sa suppression le charge par
  `ChildRepository::lockForGuardian()` (ou `lockByGuardian()` pour tous les enfants d'un adulte, `lock()` quand
  l'adulte n'est pas encore parent, comme une invitation acceptée) : la ligne est verrouillée (`SELECT … FOR UPDATE`)
  puis relue, pour qu'un enfant ne reste jamais sans parent ni au-delà de `Child::MAX_GUARDIANS`.
- **Rôle du compte** : parent ou enseignant, jamais les deux (`Adult::requireRole()` vérifie la politique de
  confidentialité, puis le rôle). Une commande qui dépend du rôle ou d'un plafond de l'adulte (créer un enfant ou une
  classe, accepter une invitation, choisir le rôle) prend `AdultLock::key()` pour `lockKey()` : le rôle ne change pas
  pendant qu'elle tourne.
- **Repository Doctrine** : implémente le port du domaine et étend `Infrastructure/Doctrine/Repository/DoctrineRepository`
  (`@extends DoctrineRepository<Child>`) ; l'entité est nommée dans `entityClass()`. `get…()` lève l'exception « non
  trouvé » du domaine, `find…()` rend null.
- **Identifiants en UUID v4**, comme dans le contrat : la classe d'id étend `Domain/Shared/EntityId`, son type
  Doctrine étend `EntityIdType`. Une table de liaison prend pour clé ses deux colonnes (`child_guardian`).
- **Chaque table a `created_at` et `updated_at`** : l'entité utilise `TimestampsTrait`, porte
  `#[ORM\HasLifecycleCallbacks]` (vérifié par une règle PHPStan, `tests/PHPStan/`) et appelle `stampCreation()` dans
  son constructeur ; Doctrine avance `updated_at` à chaque modification enregistrée. Une modification d'une collection
  (côté inverse) appelle `stampUpdate()`.
- **L'entité crée son id et ses dates** : `ChildId::generate()` et `Clock::get()->now()` dans le constructeur, qui ne
  les reçoit jamais en paramètre. Exception : un id créé par le jeu pour qu'un envoi rejoué ne crée pas de doublon
  (`ChildEvent`).
- **Exceptions du domaine** : dans `Domain/<Contexte>/Exception/`, suffixe `Exception`, constructeur nommé
  (`AdultNotFoundException::withId()`). Les bus les relancent telles quelles ; celles que le contrat prévoit
  deviennent leur réponse dans `ProblemExceptionListener::domainProblem()` (un enfant invisible : 404, comme inconnu).
  Un type d'erreur propre à l'API est un cas de `ProblemType` (statut, titre, détail), décrit dans `oas/`.
- **Action** : une classe invocable par endpoint dans `Infrastructure/Http/<Tag OpenAPI>/<OperationId>/` avec son
  Payload (`Children/CreateChild/{CreateChildAction, CreateChildPayload}.php`), `#[Route]` sous `/api`. La mise en
  JSON partagée reste dans `<Tag OpenAPI>/` (`ChildJson`). Un id de route arrive typé (`ChildId $childId`, par
  `EntityIdValueResolver`). Le corps JSON passe par `#[JsonPayload]` dans un Payload validé ; l'Action envoie un Input
  sur le bus et met l'Output en JSON. Les erreurs sortent en Problem Details (`Infrastructure/Http/Problem`).
- Rector (`deadCode`) supprime un paramètre d'Action qui sert seulement à valider le corps : il est exclu pour
  `src/Infrastructure/Http`, garder cette exclusion.

## Tests

- Domaine (entités, objets valeur) : tests unitaires, `tests/Unit/Domain/`. Dates figées par
  `ClockSensitiveTrait::mockTime()`.
- Cas d'usage : tests d'intégration, `tests/Integration/<Contexte>/`, qui étendent `IntegrationTestCase`. Passer par le
  vrai bus, avec Doctrine et PostgreSQL, puis relire en base après `$entityManager->clear()`.
- Action : tests fonctionnels HTTP, `tests/Functional/<Tag OpenAPI>/`, par `ApiTestCase::call()`, qui vérifie la réponse
  contre `oas/` (statut, Content-Type, schéma). Chaque statut prévu par le contrat a son test.
- Chaque test tourne dans une transaction annulée (dama/doctrine-test-bundle).
