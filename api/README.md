# API Révision Quest (Symfony 8.1, PHP 8.5, FrankenPHP)

Le serveur qui synchronise la progression des enfants et permet le suivi par les parents et les enseignants. Le
contrat est dans [`../oas/`](../oas/README.md) : on le change d'abord, le code suit. Plan complet :
`specs/serveur/PLAN.md` (hors git).

> **En construction** : l'API n'est pas déployée. Le jeu publié ne l'utilise pas encore ; tout ce qui suit ne tourne
> qu'en local (Docker) et dans la CI.

## Lancer en local (Docker)

Un seul projet Compose (`revision-quest`), un seul réseau (`revision-quest`) :

| Service | Rôle | Adresse |
|---|---|---|
| `php` | FrankenPHP (Caddy + PHP) : le jeu en fichiers statiques, l'espace parents sous `/suivi` (`app/dist`, construit par `mise run up`) et l'API sous `/api` | https://app.revision-quest.localhost |
| | La vitrine (`site/`) : page statique, liens vers l'app par redirection | https://revision-quest.localhost |
| `worker` | Même image : traite la file des événements (e-mails) et les tâches de nuit, `messenger:consume async scheduler_default` | — |
| `database` | PostgreSQL 19 | interne au réseau Docker |
| `mailer` | Mailpit : attrape les e-mails envoyés en local (aucun ne part vraiment) | https://mail.revision-quest.localhost |
| `adminneo` | AdminNeo : administration de la base | https://db.revision-quest.localhost |

```bash
mise run up            # construit, démarre et affiche les adresses
open https://app.revision-quest.localhost
mise run logs          # journaux ; mise run down pour arrêter (la base est gardée dans un volume)
```

- Seuls les fichiers publiés du jeu (`index.html`, `editeur.html`, `voix.html`, `js/`, `css/`, `fonts/`, `packs/`) et
  l'espace parents construit (`app/dist`, sous `/suivi`) sont servis : jamais `specs/`, `resources/`, `api/` ni les
  `.env`. Les ports n'écoutent que sur cette machine.
- Après l'ajout d'un chapitre : `mise run catalog` (le catalogue est un fichier statique ici).
- Base : utilisateur `app`, mot de passe `POSTGRES_PASSWORD` de `.env.local` (racine), sinon `app-dev-only`.
- macOS : `up` ajoute au besoin l'autorité HTTPS de Caddy au trousseau de session (`dev:trust`).
- Linux : copier l'autorité (`docker compose cp php:/data/caddy/pki/authorities/local/root.crt .`) dans
  `/usr/local/share/ca-certificates/` puis `sudo update-ca-certificates`.
- `mise run dev` (serveur Node, sans API) reste disponible pour le jeu seul.
- Comptes d'exemple : `mise run api:seed` (re)crée un enseignant (`enseignante@example.org`, deux classes), un parent
  (`maman@example.org`, deux enfants avec code, appareil et un mois de progression, plus Lou en CP, code en images,
  sans classe ni partie) et un deuxième parent
  (`papa@example.org`), plus d'autres familles (`nadia@`, `omar@`, `ines@example.org`) dont les enfants remplissent
  les classes (rattachés avant leurs parties, sauf un depuis 10 jours ; un qui n'a pas encore joué), et un poste de
  classe qui porte les deux classes (Jade y est bloquée), des notes pour Maëlle (4e, page « Notes » de `/suivi` et
  « Mes notes » du jeu sur un appareil relié à Maëlle), puis affiche les codes, un lien de connexion par compte
  principal, un code de poste par classe (10 min, une seule fois) et une carte de connexion par enfant de `maman@`
  (code à taper dans le jeu, lien du QR code) ; `mise run api:seed -- --links` donne seulement de nouveaux liens,
  codes de poste et cartes. Jamais en production.

## Image de production

Une seule image (`api/Dockerfile`, cible `prod`, contexte de build à la racine du dépôt) : le jeu, l'espace adulte
construit et l'API. La CI la construit à chaque Pull Request et la pousse sur GHCR depuis `main`
(`ghcr.io/<propriétaire>/revision-quest:sha-<commit>` et `:main`) ; le déploiement vit dans le dépôt d'infra privé.

```sh
docker build -f api/Dockerfile --target prod -t revision-quest .
docker run --env-file prod.env -p 8080:80 revision-quest   # puis : bin/console doctrine:migrations:migrate
```

- Aucun secret ni fichier `.env` dans l'image : une variable manquante fait échouer le démarrage. À fournir :
  `APP_SECRET`, `DATABASE_URL`, `MAILER_DSN`, `MAILER_FROM` (adresse d'expédition des e-mails), `TRUSTED_HOSTS`
  (expression régulière du domaine), `DEFAULT_URI` (adresse publique, pour les liens écrits hors d'une requête) ;
  `TRUSTED_PROXIES` vaut `private_ranges` par défaut.
- Le conteneur sert du HTTP sur le port 80 (`SERVER_NAME=:80`), sous un utilisateur sans droits : le proxy commun du VPS
  fait le HTTPS et transmet `X-Forwarded-Proto` (cookies `Secure`).

## Architecture

Hexagonale simple : `src/Domain/` (le métier), `src/Application/` (un dossier par cas d'usage, appelé par un bus de
commandes ou de requêtes), `src/Infrastructure/` (HTTP, Doctrine, sécurité). Une Action par endpoint, sous `/api`.
Les erreurs sortent en Problem Details (RFC 9457).

## Connexion des adultes (en construction)

- `POST /api/auth/link` envoie un lien (`login_link` de Symfony, 10 min) ; toujours `202`, compte ou pas. Limites
  de débit par IP (10 / 15 min) et par e-mail (3 / 15 min, clé = empreinte de l'e-mail).
- Le lien ouvre la session (`rq_session`) et crée le compte à la première connexion. Usage unique : signé avec le
  nombre de connexions, et gardé en cache une fois utilisé (`max_uses: 1`).
- Le worker envoie l'e-mail (file `async`, réessayée 4 fois en 2 h 30 environ : 1, 5, 25 puis 125 min ; ensuite
  gardée 30 jours dans `failed` : `messenger:failed:show`, `messenger:failed:retry`). Le lien est
  construit sur l'adresse publique du site (`framework.router.default_uri`, variable `DEFAULT_URI` en production).
- **Rester connecté 30 jours** (case décochée par défaut) : le lien porte `rememberMe=true` et pose le cookie
  `rq_remember` (`remember_me` de Symfony). Sans session, il en rouvre une et le jeton est renouvelé ; 30 jours sans
  visite l'arrêtent. Table `persistent_login` : empreintes (HMAC avec `APP_SECRET`) de la série et du jeton,
  supprimées à la déconnexion de l'appareil ou avec le compte. Une reconnexion par ce cookie compte comme une visite
  pour les comptes inactifs. Supprimer le compte demande une connexion par lien (403 `/problems/recent-login-required`).
- Une requête qui modifie (POST, PUT, PATCH, DELETE) doit porter l'en-tête `Origin` du site (contre le CSRF).
- **Jeton d'assistant** (`POST /api/me/assistant-tokens`) : l'assistant IA de l'adulte l'envoie dans
  `Authorization: Bearer rq_at_…`. Pare-feu `assistant` (security.yaml), sans état : aucun cookie lu ni posé, pas
  d'en-tête `Origin` demandé. Accepté seulement sur `listCourses`, `createCourse`, `getCourse` et `updateCourse`
  (`AssistantTokenAuthenticator::ROUTES`), 401 ailleurs ; réponses sans destinataires. Table `assistant_token` :
  empreinte SHA-256 du jeton, 90 jours, 5 en cours par adulte, dernier usage noté au plus une fois par heure ;
  supprimés à la révocation, avec le compte, ou par la purge de nuit une fois expirés.
  Limites de débit : 300 lectures (`listCourses`, `getCourse`) par 15 minutes et par jeton ; essais ratés (jeton mal
  formé, inconnu, expiré ou révoqué) 30 par 15 minutes et par IP, comptés seulement sur échec : au-delà, un essai raté
  reçoit 429 à la place de 401 (un jeton mal formé n'est plus cherché en base) et un jeton valide passe toujours.
- En local, les e-mails arrivent dans Mailpit : https://mail.revision-quest.localhost

## Tâches de nuit

`src/Infrastructure/Scheduler/MaintenanceSchedule.php`, heure de Paris, lancées par le worker ; chacune est une
commande console qui se lance aussi à la main (`mise run api:console -- <commande>`) :

- 02:45 `app:accounts:delete-inactive` : comptes sans connexion depuis 2 ans, avertis par e-mail 30 jours puis 7 jours
  avant (une connexion remet à zéro), supprimés après le second avertissement (jamais moins de 7 jours après) ;
- 03:00 `app:children:delete-expired` : enfants dont la demande de suppression a dépassé le délai d'opposition, une
  transaction par enfant ;
- 03:15 `app:purge-expired` : invitations et codes échus, enfants absents depuis 30 jours d'un poste partagé (sauf
  ceux reliés par leur classe), appareils sans enfant ni classe depuis un jour, enfants sans parent, connexions gardées sans visite depuis 30 jours,
  messages en échec (`failed`) depuis 30 jours, jetons d'assistant expirés ;
- 03:30 `cache:pool:prune` : entrées échues des caches (limites de débit, liens utilisés et état des tâches dans
  la table `cache_items` de PostgreSQL ; schémas du contrat en fichiers).

`mise run api:console -- debug:scheduler` montre les prochains passages.

## Appareils des enfants (en construction)

- **Code de l'enfant** : choisi avec un parent, le même à la maison et à l'école. Selon le niveau : 2 images au CP,
  3 au CE1, 4 à 6 chiffres du CE2 au CM2, lettres et chiffres ensuite.
- **Relier un appareil** : avec un code de parent (8 caractères, 10 min, une seule fois), ou avec la carte de
  connexion de l'enfant (QR code, ou code de 8 caractères à taper) et son code. 5 codes faux de suite avec la carte la
  désactivent et préviennent les parents par e-mail.
- **Appareil familial** (par défaut) : une seule famille. **Poste partagé** (école, CDI) : plusieurs familles.
- **Code demandé** sur un poste partagé, sur un appareil familial à plusieurs enfants, et une fois pour un enfant resté
  seul après le départ d'un autre. Un enfant déverrouillé à la fois, pour 10 min ; 5 codes faux de suite retirent son
  profil de l'appareil.
- Un parent qui retire un appareil le délie de ses enfants seulement.
- Clés, codes et cartes sont gardés en empreinte (HMAC avec `APP_SECRET`) : changer `APP_SECRET` oblige à relier de
  nouveau les appareils et à refaire les cartes, et déconnecte les adultes restés connectés (`rq_remember`).

## Contribuer

```bash
mise run api:qa        # style, Rector, lint, PHPStan, deptrac, audit, schéma et PHPUnit : la CI lance la même chose
mise run api:composer -- cs        # corrige le style ;  -- rector  applique Rector
mise run api:console -- debug:router
```

Chaque réponse testée est vérifiée contre le contrat `oas/`. Règles de code et de tests : [`AGENTS.md`](AGENTS.md).
