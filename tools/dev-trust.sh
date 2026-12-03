#!/usr/bin/env bash
# Révision Quest — local server: trust the local HTTPS authority of Caddy in the macOS login keychain, if needed.
set -euo pipefail

if [ "$(uname -s)" != "Darwin" ]; then
  echo "Autorité HTTPS de Caddy : ajout automatique sur macOS seulement, voir api/README.md."
  exit 0
fi

root=/data/caddy/pki/authorities/local/root.crt

# wait for Caddy to create its authority
for _ in $(seq 30); do
  docker compose exec -T php test -f "$root" && break
  sleep 1
done

crt="$(mktemp -t caddy-root)"
trap 'rm -f "$crt"' EXIT
docker compose exec -T php cat "$root" > "$crt"

# trust for TLS only (-p ssl), not for code signing or S/MIME
if security verify-cert -q -p ssl -c "$crt" > /dev/null 2>&1; then
  echo "Autorité HTTPS de Caddy : déjà de confiance."
  exit 0
fi

echo "Autorité HTTPS de Caddy : ajout au trousseau de session (macOS demande de confirmer)."
security add-trusted-cert -r trustRoot -p ssl -k "$HOME/Library/Keychains/login.keychain-db" "$crt"
