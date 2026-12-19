# Révision Quest : FrankenPHP (Caddy + PHP) sert le jeu (fichiers statiques), l'espace adulte (/suivi), Symfony
# sous /api et la vitrine (site/) sur son propre domaine. Contexte de build : la racine du dépôt (voir .dockerignore). Images épinglées par empreinte, la version
# en commentaire ; une montée de version = une Pull Request.

# dunglas/frankenphp:1.14.0-php8.5-trixie
FROM dunglas/frankenphp@sha256:b8e0919047838ea32771ef573d74df9a9128de1e908a999366e26c11bc6e7ba4 AS base

WORKDIR /app

# Extensions PHP : PostgreSQL, intl (validation), opcache, zip (composer), apcu (cache)
RUN install-php-extensions pdo_pgsql intl opcache zip apcu

# composer:2.10
COPY --from=composer@sha256:2cf275428757e5435a667bfc0d038b14520ca02be2b1b70d44a05c8c19e2de48 /usr/bin/composer /usr/local/bin/composer
ENV COMPOSER_ALLOW_SUPERUSER=1

COPY api/frankenphp/Caddyfile /etc/caddy/Caddyfile

# ---------- développement : le code est monté depuis l'hôte (compose.yaml) ----------
FROM base AS dev
ENV APP_ENV=dev
RUN mv "$PHP_INI_DIR/php.ini-development" "$PHP_INI_DIR/php.ini"
COPY api/frankenphp/conf.d/app.ini "$PHP_INI_DIR/conf.d/zz-app.ini"
CMD ["frankenphp", "run", "--config", "/etc/caddy/Caddyfile", "--watch"]

# ---------- fichiers construits par Node : l'espace adulte (Vite) et le catalogue des chapitres ----------
# node:26.13.1-trixie-slim (la version de mise.toml)
FROM node@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5 AS assets
WORKDIR /src
COPY app/package.json app/package-lock.json app/
RUN npm --prefix app ci --no-audit --no-fund
COPY oas oas
COPY app app
RUN npm --prefix app run build
# packs/catalog.js n'est pas dans git : construit depuis les fichiers des packs (lus comme du texte, jamais exécutés)
COPY tools/catalog.js tools/catalog.js
COPY js/core/pack-rules.js js/core/pack-rules.js
COPY packs packs
RUN node tools/catalog.js

# ---------- production : une seule image, sans secret (tout par variables d'environnement au démarrage) ----------
FROM base AS prod
ENV APP_ENV=prod
RUN mv "$PHP_INI_DIR/php.ini-production" "$PHP_INI_DIR/php.ini"
COPY api/frankenphp/conf.d/app.ini "$PHP_INI_DIR/conf.d/zz-app.ini"

COPY api/composer.json api/composer.lock api/symfony.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --no-interaction --prefer-dist
COPY api/ ./
# pas de fichier .env en production : une variable oubliée fait échouer le démarrage au lieu de prendre une valeur de
# développement. Le cache de Symfony se prépare ici avec des valeurs factices, le temps de cette commande seulement :
# elles ne restent ni dans l'image ni dans le cache (Symfony relit les variables à l'exécution).
RUN composer config extra.runtime.disable_dotenv true \
	&& composer dump-autoload --classmap-authoritative --no-dev \
	&& APP_SECRET=build-only TRUSTED_HOSTS=build-only DEFAULT_URI=http://build-only \
		DATABASE_URL='postgresql://build-only@build-only/build-only?serverVersion=19' MAILER_DSN=null://null \
		MAILER_FROM=build-only@build-only.invalid \
		composer run-script --no-dev post-install-cmd

# les schémas du contrat, lus à chaque PUT /sync (ContractSchema : %kernel.project_dir%/../oas/schemas)
COPY oas/schemas /oas/schemas
# le jeu : exactement les fichiers publiés sur GitHub Pages, plus le catalogue construit
COPY index.html editeur.html voix.html /srv/game/
COPY js /srv/game/js
COPY css /srv/game/css
COPY fonts /srv/game/fonts
COPY packs /srv/game/packs
COPY --from=assets /src/packs/catalog.js /srv/game/packs/catalog.js
# l'espace adulte construit
COPY --from=assets /src/app/dist /srv/app
# la vitrine, servie sur son propre domaine (SITE_SERVER_NAME)
COPY site /srv/site

# utilisateur sans droits : il écrit seulement le cache de Symfony et les données de Caddy. Le port 80 s'ouvre sans
# capacité : Docker règle net.ipv4.ip_unprivileged_port_start=0 dans chaque conteneur (le proxy commun du VPS fait le
# HTTPS). La capacité de fichier que l'image de base pose sur frankenphp est retirée : avec cap_drop: [ALL] et
# no-new-privileges, le noyau refuserait de lancer le programme (« Operation not permitted »).
RUN useradd --system --uid 10001 --no-create-home app \
	&& setcap -r /usr/local/bin/frankenphp \
	&& mkdir -p /app/var /data/caddy /config/caddy \
	&& chown -R app:app /app/var /data /config
USER app
ENV SERVER_NAME=:80
CMD ["frankenphp", "run", "--config", "/etc/caddy/Caddyfile"]
