// La page « Assistant IA » : la configuration à coller pour brancher le serveur MCP de Révision Quest (dossier mcp/ du
// dépôt, lancé par Node) sur Claude Desktop ou Claude Code, avec l'adresse de l'API et le jeton d'assistant.
import { API_BASE } from "./api/client";

/** Le nom du serveur MCP dans la configuration de l'assistant. */
export const MCP_SERVER_NAME = "revision-quest";

/** Le script du serveur MCP, à compléter par l'adulte avec le dossier où il a téléchargé Révision Quest. */
export const MCP_SCRIPT = "<chemin>/revision-quest/mcp/src/index.ts";

/** Au plus 5 jetons en cours par adulte (409 au-delà). */
export const MAX_ASSISTANT_TOKENS = 5;

/** L'adresse de l'API que le serveur MCP appelle : l'origine du site et le préfixe de l'API (`RQ_API_URL`). */
export function assistantApiUrl(origin: string): string {
  return origin.replace(/\/+$/, "") + API_BASE;
}

/** Le bloc `mcpServers` de `claude_desktop_config.json`. */
export function claudeDesktopConfig(apiUrl: string, token: string): string {
  const config = { mcpServers: { [MCP_SERVER_NAME]: { command: "node", args: [MCP_SCRIPT], env: { RQ_API_URL: apiUrl, RQ_TOKEN: token } } } };
  return JSON.stringify(config, null, 2);
}

/** La commande qui ajoute le serveur à Claude Code. */
export function claudeCodeCommand(apiUrl: string, token: string): string {
  return `claude mcp add ${MCP_SERVER_NAME} --env RQ_API_URL=${apiUrl} --env RQ_TOKEN=${token} -- node "${MCP_SCRIPT}"`;
}
