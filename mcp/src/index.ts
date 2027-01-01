#!/usr/bin/env node
// Le serveur MCP de Révision Quest, sur l'entrée et la sortie standard (stdio), ou sur HTTP avec --http (http.ts).
// Configuration :
//   RQ_API_URL     l'adresse de l'API (par défaut https://app.revisionquest.fr/api)
//   RQ_TOKEN       le jeton d'assistant créé dans l'espace parents (/suivi, « Mon compte » → « Assistant IA »)
//   RQ_MCP_PORT    avec --http : le port local (par défaut 8787)
//   RQ_MCP_SECRET  avec --http : le secret de l'adresse /mcp/<secret>, au moins 32 caractères base64url (par défaut,
//                  un nouveau à chaque lancement)
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { Api } from "./api.ts";
import { readSecret, startHttp } from "./http.ts";
import { createServer } from "./server.ts";
import { Session } from "./session.ts";

export const DEFAULT_API_URL = "https://app.revisionquest.fr/api";

const api = new Api({ url: process.env.RQ_API_URL || DEFAULT_API_URL, token: process.env.RQ_TOKEN });
if (process.argv.includes("--http")) {
  const port = Number(process.env.RQ_MCP_PORT || 8787);
  const read = readSecret(process.env);
  if ("error" in read) {
    console.error(read.error);
    process.exit(1);
  }
  const { secret } = read;
  await startHttp({ api, secret, port });
  console.error(`Serveur MCP sur http://127.0.0.1:${port}/mcp/${secret}`);
  console.error("Cette adresse donne accès aux chapitres du jeton : ne la partage pas. Derrière un tunnel (ngrok), l'adresse du connecteur est https://<domaine du tunnel>/mcp/<secret>.");
} else {
  await createServer(new Session(api)).connect(new StdioServerTransport());
}
if (!process.env.RQ_TOKEN) console.error("RQ_TOKEN manquant : le guide et le brouillon marchent, pas la lecture ni l'enregistrement des chapitres.");
