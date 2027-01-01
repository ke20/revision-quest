# Révision Quest : le serveur MCP en ligne (--http --public), pour un assistant qui se branche par une adresse web avec
# le jeton d'assistant de l'adulte dans l'en-tête Authorization. Contexte de build : la racine du dépôt
# (docker build -f mcp/Dockerfile .), car le serveur lit js/core/pack-rules.js et packs/levels-subjects.json ; fichiers
# pris : mcp/Dockerfile.dockerignore. Une seule instance : les brouillons vivent en mémoire.

# node:26.13.1-trixie-slim (la version de mise.toml), la même que api/Dockerfile
FROM node@sha256:abe7e5a82b61a8ef67b315b85497c9e65173387ccf2f4a029248184b8e020be5

ENV NODE_ENV=production RQ_MCP_HOST=0.0.0.0 RQ_MCP_PORT=8787
WORKDIR /app/mcp

COPY mcp/package.json mcp/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund && npm cache clean --force

# les règles des packs du jeu et les niveaux et matières, lus par src/rules.ts (../../js, ../../packs)
COPY js/core/pack-rules.js /app/js/core/pack-rules.js
COPY packs/levels-subjects.json /app/packs/levels-subjects.json
COPY mcp/src ./src
COPY mcp/guide ./guide

USER node
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.RQ_MCP_PORT || 8787) + '/health').then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"
CMD ["node", "src/index.ts", "--http", "--public"]
