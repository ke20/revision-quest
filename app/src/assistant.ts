// La page « Assistant IA » : ce qu'il faut coller pour brancher l'assistant IA de l'adulte sur ses chapitres. En ligne
// (claude.ai) : l'adresse du serveur MCP de Révision Quest et l'en-tête qui porte le jeton. Pour les tests sur le site
// de développement (*.localhost) : le serveur MCP du dépôt (dossier mcp/, lancé par Node) dans Claude Desktop ou Claude
// Code, avec l'adresse de l'API et le jeton.
import { API_BASE } from "./api/client";

/** Le nom du serveur MCP dans la configuration de l'assistant. */
export const MCP_SERVER_NAME = "revision-quest";

/** Le script du serveur MCP, à compléter par l'adulte avec le dossier où il a téléchargé Révision Quest. */
export const MCP_SCRIPT = "<chemin>/revision-quest/mcp/src/index.ts";

/** Au plus 5 jetons en cours par adulte (409 au-delà). */
export const MAX_ASSISTANT_TOKENS = 5;

/** Ce que la page montre à la place du jeton tant qu'aucun n'est créé. */
export const TOKEN_PLACEHOLDER = "rq_at_…";

/** L'adresse du serveur MCP en ligne de Révision Quest, sur le domaine du site. */
export function mcpServerUrl(origin: string): string {
  return origin.replace(/\/+$/, "") + "/mcp";
}

/** La valeur de l'en-tête `Authorization` qui porte le jeton d'assistant. */
export function authorizationHeader(token: string): string {
  return "Bearer " + token;
}

/** L'adresse de l'API que le serveur MCP appelle : l'origine du site et le préfixe de l'API (`RQ_API_URL`). */
export function assistantApiUrl(origin: string): string {
  return origin.replace(/\/+$/, "") + API_BASE;
}

/** Vrai pour le site de développement (`*.localhost`), servi avec un certificat local : seul à montrer la
 * configuration du serveur MCP local. */
export function isLocalHost(hostname: string): boolean {
  return hostname.endsWith(".localhost");
}

/** Les variables d'environnement du serveur MCP ; `localTls` : certificat local accepté (`*.localhost` seulement). */
function env(apiUrl: string, token: string, localTls: boolean): Record<string, string> {
  return { RQ_API_URL: apiUrl, RQ_TOKEN: token, ...(localTls ? { NODE_TLS_REJECT_UNAUTHORIZED: "0" } : {}) };
}

/** Le bloc `mcpServers` de `claude_desktop_config.json`. */
export function claudeDesktopConfig(apiUrl: string, token: string, localTls = false): string {
  const config = { mcpServers: { [MCP_SERVER_NAME]: { command: "node", args: [MCP_SCRIPT], env: env(apiUrl, token, localTls) } } };
  return JSON.stringify(config, null, 2);
}

/** La commande qui ajoute le serveur à Claude Code. */
export function claudeCodeCommand(apiUrl: string, token: string, localTls = false): string {
  const vars = Object.entries(env(apiUrl, token, localTls)).map(([name, value]) => `--env ${name}=${value}`).join(" ");
  return `claude mcp add ${MCP_SERVER_NAME} ${vars} -- node "${MCP_SCRIPT}"`;
}
