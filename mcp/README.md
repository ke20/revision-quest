# Serveur MCP de Révision Quest

Un serveur [MCP](https://modelcontextprotocol.io) qui branche un assistant IA sur le compte d'un adulte de Révision
Quest : en ligne (`--http --public`, un connecteur de claude.ai avec le jeton dans l'en-tête, rien à installer), en
stdio (Claude Desktop, Claude Code, tout client MCP local), ou sur HTTP derrière un tunnel local (`--http`). L'assistant lit les règles d'écriture d'un
chapitre, crée ou modifie un chapitre par petites opérations vérifiées, puis l'enregistre.

Il ne donne jamais un chapitre et n'en supprime aucun : l'adulte choisit les enfants ou la classe dans l'espace
parents. Il ne voit aucune donnée d'enfant.

## Installer

Node.js 22.18 ou plus récent (le dépôt épingle Node 26 dans `mise.toml`). Le serveur est du TypeScript lancé
directement par Node, sans compilation. Il lit les règles des packs du jeu (`js/core/pack-rules.js`) et
`packs/levels-subjects.json` dans le dépôt : il se lance depuis une copie complète du dépôt.

```bash
git clone https://github.com/ke20/revision-quest.git
cd revision-quest/mcp
npm ci                  # ou : mise run mcp:install
```

## Créer un jeton

Dans l'espace parents (`/suivi`), « Mon compte » → « Assistant IA » : donner un nom au jeton (« claude.ai »), puis
copier ce que la page montre une seule fois : la valeur d'en-tête `Bearer rq_at_…` pour le connecteur en ligne, ou la
configuration de Claude Desktop ou de Claude Code. Le jeton commence par `rq_at_`, dure 90 jours et se révoque sur la
même page. Il permet seulement de lister, lire, créer et modifier les chapitres de l'adulte.

## Configuration

| Variable | Rôle | Par défaut |
|---|---|---|
| `RQ_TOKEN` | le jeton d'assistant | aucun : sans jeton, le guide et le brouillon marchent, pas la lecture ni l'enregistrement |
| `RQ_API_URL` | l'adresse de l'API | `https://app.revisionquest.fr/api` |
| `RQ_APP_URL` | l'adresse publique de l'espace parents, pour les liens des chapitres | l'origine de `RQ_API_URL` |

`RQ_API_URL` est l'origine du site suivie de `/api` (en développement : l'origine de `/suivi` + `/api`). Le lien
rendu par `enregistrer` est la page du chapitre dans l'espace parents, sur l'origine de `RQ_APP_URL`, sinon de
`RQ_API_URL` (`https://app.revisionquest.fr/suivi/chapitres/<id>`).

Le jeton n'ouvre que quatre routes : lister, lire, créer et modifier les chapitres (toute autre route répond 401). Un
chapitre créé par l'assistant n'est donné à personne (`recipients` vides), et les réponses ne montrent aucun
destinataire.

## Brancher Claude Desktop

Dans `claude_desktop_config.json` (Réglages → Développeur → Modifier la configuration), avec le chemin absolu du
dépôt :

```json
{
  "mcpServers": {
    "revision-quest": {
      "command": "node",
      "args": ["/chemin/vers/revision-quest/mcp/src/index.ts"],
      "env": { "RQ_API_URL": "https://app.revisionquest.fr/api", "RQ_TOKEN": "rq_at_…" }
    }
  }
}
```

Puis relancer Claude Desktop. La page « Assistant IA » de l'espace parents donne ce bloc, rempli avec le jeton.

## Brancher Claude Code

```bash
claude mcp add revision-quest --env RQ_API_URL=https://app.revisionquest.fr/api --env RQ_TOKEN=rq_at_… -- node "/chemin/vers/revision-quest/mcp/src/index.ts"
```

## En ligne (connecteur claude.ai)

### Pour l'adulte

Rien à installer. Dans claude.ai, Réglages → Connecteurs → « Ajouter un connecteur personnalisé » :

- URL : `https://app.revisionquest.fr/mcp`
- méthode de connexion : « Aucune connexion » ;
- en-tête : `Authorization` = `Bearer rq_at_…` (la valeur donnée par /suivi, « Mon compte » → « Assistant IA »).

Le jeton est envoyé à chaque requête ; le révoquer dans /suivi coupe l'accès.

### Pour l'hébergeur

`node src/index.ts --http --public`, ou l'image `ghcr.io/<owner>/revision-quest-mcp:sha-<commit>` (`mcp/Dockerfile`,
construite par la CI comme celle de l'API, poussée depuis `main`). Le serveur tourne dans le réseau interne, derrière
le proxy de l'hébergement : son port n'est pas publié sur toutes les interfaces.

```sh
docker build -f mcp/Dockerfile -t revision-quest-mcp .     # depuis la racine du dépôt
# sur le réseau du proxy et de l'API (aucun port publié), ou -p 127.0.0.1:8787:8787 pour un proxy sur la machine
docker run --network <réseau du proxy> -e RQ_API_URL=http://app.revisionquest.fr/api -e RQ_APP_URL=https://app.revisionquest.fr -e RQ_MCP_TRUST_PROXY=1 revision-quest-mcp
```

| Variable | Rôle | Par défaut |
|---|---|---|
| `RQ_API_URL` | l'adresse **interne** de l'API, sous un nom d'hôte que l'API accepte (`TRUSTED_HOSTS`) : par exemple `http://app.revisionquest.fr/api`, ce nom étant un alias du conteneur de l'API sur le réseau interne | `https://app.revisionquest.fr/api` |
| `RQ_APP_URL` | l'adresse publique des liens de chapitres (`https://app.revisionquest.fr`), quand `RQ_API_URL` est interne | l'origine de `RQ_API_URL` |
| `RQ_MCP_HOST` | l'adresse d'écoute | `127.0.0.1` (`0.0.0.0` dans l'image) |
| `RQ_MCP_PORT` | le port | `8787` |
| `RQ_MCP_TRUST_PROXY` | `1` seulement si le conteneur n'est joignable que par le proxy : l'IP du client est alors le dernier élément de `X-Forwarded-For` | l'adresse de la connexion |

Aucun `RQ_TOKEN` : chaque requête porte le jeton de l'adulte.

- **Une seule instance** : les brouillons vivent en mémoire, dans la session MCP.
- `RQ_API_URL` vise l'API par le réseau interne, pas par son adresse publique : le proxy public remplacerait le
  `X-Forwarded-For` du serveur MCP, et l'API compterait tous les échecs sur l'IP du serveur MCP.
- `RQ_MCP_TRUST_PROXY=1` sur un conteneur joignable directement laisserait un client choisir son IP : le port ne
  s'ouvre qu'au proxy.
- Le proxy envoie `/mcp` et `/mcp/health` au conteneur (`/health` et `/mcp/health` répondent `{"status":"ok"}`, la
  sonde de l'image utilise `/health`).
- Le serveur transmet l'IP du client à l'API en `X-Forwarded-For` : ajouter le conteneur MCP à `TRUSTED_PROXIES` de
  l'API pour que ses limites par IP visent le client.
- Sans en-tête ou avec un jeton mal formé : 401 + `WWW-Authenticate: Bearer`, sans appeler l'API. Une nouvelle
  session vérifie le jeton auprès de l'API (`GET /courses`) : un jeton inconnu, expiré ou révoqué n'en ouvre pas.
- Une session (son brouillon) est liée à l'empreinte SHA-256 du jeton qui l'a ouverte : un autre jeton reçoit 404.
  Fermée après 2 h sans usage ; 5 sessions au plus par jeton et 500 en tout (la moins récemment utilisée est fermée).
- Une session inconnue (un redéploiement les perd toutes) ou d'un autre jeton reçoit 404 avant la lecture du corps :
  le connecteur se reconnecte.
- Limites : 120 requêtes par minute et par jeton ; 30 jetons refusés (401 : absent, mal formé ou refusé par l'API) par
  minute et par IP, puis 429 (`Retry-After`) pour les requêtes de cette IP, sans lire le corps ni appeler l'API ; un
  jeton qui a une session vivante (déjà validé par l'API) passe quand même, pour qu'un faux jeton ne coupe pas les
  autres utilisateurs d'une IP partagée. Les 404 ne comptent pas (les connecteurs de claude.ai partagent les IP d'Anthropic). Une IPv6 compte par préfixe /64,
  une IPv4 mappée (`::ffff:a.b.c.d`) comme l'IPv4, comme l'API ; l'IP entière est transmise à l'API.
- Corps de 64 Ko au plus sans session ouverte (l'initialisation), 4 Mo dans une session. Aucun jeton dans les
  journaux ni dans les messages.
- API indisponible à l'ouverture d'une session : 503 (ni « jeton refusé », ni refus compté) ; un 429 de l'API est
  relayé.

## Sur HTTP, derrière un tunnel (claude.ai)

Un connecteur personnalisé de claude.ai se branche sur une adresse web. `--http` lance le serveur sur HTTP (transport
Streamable HTTP), sur `127.0.0.1` :

```sh
RQ_API_URL=… RQ_TOKEN=rq_at_… node src/index.ts --http
```

- `RQ_MCP_PORT` : le port (8787 par défaut).
- `RQ_MCP_SECRET` : le secret de l'adresse, au moins 32 caractères base64url (lettres, chiffres, `-` et `_`) ; sans
  lui, un nouveau secret est tiré à chaque lancement. Un secret plus court ou avec d'autres caractères arrête le
  serveur avec un message. Pour en générer un :
  `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`.
- L'adresse affichée, `http://127.0.0.1:8787/mcp/<secret>`, est la seule qui répond (404 ailleurs). Au-delà de 30
  requêtes sur une mauvaise adresse en une minute, une IP reçoit 429 (en-tête `Retry-After`, en secondes) tant que la
  minute glissante est pleine ; la bonne adresse passe toujours. L'IP est le dernier élément de `X-Forwarded-For`
  pour une connexion locale (celui qu'ajoute le tunnel ; ceux d'avant viennent du client), sinon l'adresse de la
  connexion ; 10 000 IP au plus sont suivies, en mémoire.
- Chaque session MCP a son brouillon ; 20 sessions au plus, celle qui a servi il y a le plus longtemps est fermée
  au-delà.
- Un tunnel (`ngrok http 8787`) la rend joignable : le connecteur se règle sur `https://<domaine du tunnel>/mcp/<secret>`,
  sans authentification.

Le connecteur ne s'authentifie pas : le serveur agit avec `RQ_TOKEN`, et quiconque a l'adresse complète agit sur les
chapitres de ce jeton. C'est un mode d'essai : arrêter le tunnel coupe l'accès, révoquer le jeton dans /suivi aussi.

## Exemples de demandes

- « Voici mon cours sur les fractions (CM2, maths). Écris un chapitre Révision Quest, puis enregistre-le. »
- « Liste mes chapitres, ouvre « Les états de l'eau » et ajoute trois exercices sur la vaporisation dans le monde 2. »
- « Dans mon chapitre d'anglais, corrige l'explication de l'exercice sur *be hungry* et enregistre. »
- « Ajoute un texte à lire sur le serment du Jeu de paume et deux questions dessus. »

## Les outils

| Outil | Rôle |
|---|---|
| `guide(sujet?)` | les règles et des exemples : `format`, `lecon`, `exercices`, `fractions`, `figures`, `tableaux`, `documents`, `controle-final` ; sans sujet, le sommaire |
| `lister_chapitres` | les chapitres que l'adulte voit : id, titre, chemin, version, modifiable ou non |
| `ouvrir_chapitre(id)` | charge un chapitre dans le brouillon et renvoie son JSON |
| `nouveau_chapitre(niveau, matiere, meta, langue?)` | un brouillon vide au chemin `<niveau>/<matiere>/perso-<uuid>` |
| `modifier_meta`, `ajouter_monde`, `modifier_monde`, `supprimer_monde`, `modifier_lecon` | le chapitre et ses mondes |
| `ajouter_exercice`, `modifier_exercice`, `supprimer_exercice`, `deplacer_exercice` | les exercices |
| `ajouter_document`, `modifier_document`, `supprimer_document` | les textes à lire |
| `remplacer_brouillon(chapitre)` | tout le contenu, en dernier recours |
| `valider`, `voir_brouillon(monde?)` | les erreurs et conseils, le JSON |
| `enregistrer` | crée (`POST /courses`, donné à personne) ou met à jour (`PUT /courses/{id}` avec `baseVersion`), rend le lien /suivi |
| `abandonner` | oublie le brouillon |

### Le brouillon et la validation

- Un seul brouillon, en mémoire dans le serveur (un brouillon par session MCP en mode `--http`). Un autre ne s'ouvre
  pas tant que le brouillon a des modifications non enregistrées : `enregistrer` ou `abandonner` d'abord. Un chapitre
  ouvert en lecture seule n'a jamais de modification à enregistrer.
- Pendant un enregistrement, un second `enregistrer` et toute opération qui modifie le brouillon sont refusés :
  attendre la réponse.
- Chaque opération travaille sur une copie du brouillon, vérifiée avec les mêmes contrôles que l'import de l'espace
  parents (`app/src/chapter-import.ts`, reproduits dans `src/rules.ts`) : format, langue, `meta`, règles des packs,
  100 documents et 300 000 caractères au plus, plus le caractère nul que l'API refuse.
- **Erreur de forme** : l'opération est refusée, les erreurs sont renvoyées, le brouillon ne change pas.
- **Manque de contenu**, permis jusqu'à `enregistrer` : un chapitre sans monde, un monde sans exercice, un contrôle
  final pas encore écrit (dès 2 mondes, le dernier a un exercice qui n'est pas une question) ou qui a moins de 10
  questions (ou moins que `draw`).
- Un chapitre ouvert qui avait déjà des erreurs de forme : une opération est acceptée si elle n'en ajoute pas.
- `enregistrer` n'accepte aucune erreur. Un 409 (chapitre modifié ailleurs depuis son ouverture) n'enregistre rien :
  le brouillon reste, et il faut rouvrir le chapitre (`abandonner`, `ouvrir_chapitre`) pour refaire les changements
  sur la version actuelle.
- Ids : un nouvel exercice reçoit un UUID v4 du serveur ; un id existant ne change jamais. Dans
  `remplacer_brouillon`, un exercice sans id reprend celui du brouillon s'il a le même monde, le même type et la même
  consigne.
- Sans position, un monde s'ajoute à la fin, ou juste avant le contrôle final quand le dernier monde est fait de
  questions.

## Développer

```bash
mise run mcp:qa         # ESLint, tsc --noEmit, node --test
npm start               # le serveur en stdio (dans mcp/)
```

- `src/index.ts` : lancement en stdio, sur HTTP avec `--http` (`src/http.ts`, adresse à secret), ou en ligne avec
  `--http --public` (`src/public.ts`, jeton en en-tête). `src/server.ts` : les outils.
  `src/session.ts` : le brouillon et les opérations. `src/rules.ts` : les règles des packs et les contrôles de
  l'import. `src/api.ts` : les appels à l'API. `src/guide.ts` et `guide/*.md` : le guide.
- Syntaxe TypeScript effaçable seulement (`erasableSyntaxOnly`), imports avec l'extension `.ts`.
- Tests (`tests/`) : chaque outil par le protocole contre une fausse API (`tests/fake-api.ts`), chaque exemple JSON
  du guide contre `pack-rules.js`, `normalize`, les contrôles et les constantes comparés à ceux de
  `app/src/chapter-import.ts` (importé par le test) et au contrat, un passage de bout en bout en stdio avec le client
  du SDK MCP, le mode `--http` (adresse secrète, sessions, `tests/http.test.ts`) et le mode en ligne (jeton en
  en-tête, sessions, limites, IP, `tests/public.test.ts`).
