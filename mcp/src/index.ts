#!/usr/bin/env node
// Le serveur MCP de Révision Quest : sur l'entrée et la sortie standard (stdio), sur HTTP derrière un tunnel local avec
// --http (http.ts, adresse à secret), ou en ligne avec --http --public (public.ts, jeton dans l'en-tête de chaque
// requête). Configuration :
//   RQ_API_URL          l'adresse de l'API (par défaut https://app.revisionquest.fr/api)
//   RQ_APP_URL          l'adresse publique de l'espace parents pour les liens des chapitres (par défaut, l'origine de
//                       RQ_API_URL ; utile quand le serveur appelle l'API par une adresse interne)
//   RQ_TOKEN            stdio et --http : le jeton d'assistant créé dans l'espace parents (/suivi, « Mon compte » →
//                       « Assistant IA ») ; inutile avec --public
//   RQ_MCP_PORT         avec --http : le port (par défaut 8787)
//   RQ_MCP_HOST         avec --http --public : l'adresse d'écoute (par défaut 127.0.0.1 ; 0.0.0.0 dans un conteneur)
//   RQ_MCP_TRUST_PROXY  avec --http --public : 1 derrière le proxy de l'hébergement (IP du client dans X-Forwarded-For)
//   RQ_MCP_SECRET       avec --http seul : le secret de l'adresse /mcp/<secret>, au moins 32 caractères base64url
//                       (par défaut, un nouveau à chaque lancement)
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Api } from "./api.ts";
import { readSecret, startHttp } from "./http.ts";
import { startPublic } from "./public.ts";
import { createServer } from "./server.ts";
import { Session } from "./session.ts";

export const DEFAULT_API_URL = "https://app.revisionquest.fr/api";

const apiUrl = process.env.RQ_API_URL || DEFAULT_API_URL;
const appUrl = process.env.RQ_APP_URL || undefined;
const port = Number(process.env.RQ_MCP_PORT || 8787);
if (process.argv.includes("--http") && process.argv.includes("--public")) {
  const host = process.env.RQ_MCP_HOST || "127.0.0.1";
  await startPublic({ apiUrl, appUrl, port, host, trustProxy: process.env.RQ_MCP_TRUST_PROXY === "1" });
  console.error(`Serveur MCP en ligne sur http://${host}:${port}/mcp (sonde : /health), API ${apiUrl}.`);
} else if (process.argv.includes("--http")) {
  const read = readSecret(process.env);
  if ("error" in read) {
    console.error(read.error);
    process.exit(1);
  }
  const { secret } = read;
  await startHttp({ api: new Api({ url: apiUrl, appUrl, token: process.env.RQ_TOKEN }), secret, port });
  console.error(`Serveur MCP sur http://127.0.0.1:${port}/mcp/${secret}`);
  console.error("Cette adresse donne accès aux chapitres du jeton : ne la partage pas. Derrière un tunnel (ngrok), l'adresse du connecteur est https://<domaine du tunnel>/mcp/<secret>.");
  if (!process.env.RQ_TOKEN) console.error("RQ_TOKEN manquant : le guide et le brouillon marchent, pas la lecture ni l'enregistrement des chapitres.");
} else {
  await createServer(new Session(new Api({ url: apiUrl, appUrl, token: process.env.RQ_TOKEN }))).connect(new StdioServerTransport());
  if (!process.env.RQ_TOKEN) console.error("RQ_TOKEN manquant : le guide et le brouillon marchent, pas la lecture ni l'enregistrement des chapitres.");
}
