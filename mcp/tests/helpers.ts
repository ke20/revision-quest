// Outils des tests : un client MCP relié au serveur en mémoire (InMemoryTransport), contre la fausse API.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { Api } from "../src/api.ts";
import { createServer } from "../src/server.ts";
import { Session } from "../src/session.ts";
import { TOKEN, type FakeApi } from "./fake-api.ts";

export const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export interface Result {
  text: string;
  isError: boolean;
}

export interface Connected {
  client: Client;
  session: Session;
  call(name: string, args?: Record<string, unknown>): Promise<Result>;
  close(): Promise<void>;
}

/** Un client MCP relié à un nouveau serveur (un brouillon neuf), qui appelle la fausse API avec ce jeton. */
export async function connect(api: FakeApi, token: string | undefined = TOKEN): Promise<Connected> {
  const session = new Session(new Api({ url: api.url, token }));
  const server = createServer(session);
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair();
  const client = new Client({ name: "tests", version: "1.0.0" });
  await Promise.all([server.connect(serverSide), client.connect(clientSide)]);
  return {
    client,
    session,
    async call(name, args = {}) {
      const r = await client.callTool({ name, arguments: args });
      const content = r.content as { type: string; text: string }[];
      return { text: content.map((c) => c.text).join("\n"), isError: r.isError === true };
    },
    async close() {
      await client.close();
      await server.close();
    },
  };
}

/** Un monde ordinaire valide (leçon, couleur, icône) avec ces exercices. */
export const world = (id: number | string, exercises: unknown[] = [], title = "Les trois états"): Record<string, unknown> => ({
  id, title, icon: "🧊", color: "#0284C7",
  lesson: { title: "Solide, liquide, gazeux", points: ["L'eau existe sous trois **états**.", "La glace fond à **0 °C**."], examples: ["Un glaçon fond au soleil."] },
  exercises,
});

export const mcq = (prompt = "Dans quel état est la glace ?"): Record<string, unknown> => ({ type: "mcq", prompt, options: ["solide", "liquide", "gazeux"], answer: 0, explanation: "La glace est **solide**." });

export const question = (n: number): Record<string, unknown> => ({ type: "question", prompt: `Question ${n} : à quelle température la glace fond-elle, en °C ?`, answers: ["0", `0 °C`], explanation: "La glace fond à **0 °C** (monde 1)." });

/** Le contrôle final : n questions. */
export const finalTest = (id: number | string, n = 10): Record<string, unknown> => ({
  id, title: "Contrôle final", icon: "🏆", color: "#7C3AED",
  lesson: { title: "Le contrôle", points: ["Avec ce que tu as appris, réponds correctement aux questions ci-dessous."], examples: [] },
  exercises: Array.from({ length: n }, (_, i) => question(i + 1)),
});

export const META = { title: "Les états de l'eau", description: "Solide, liquide, gazeux : les états de l'eau.", icon: "💧" };

/** Le JSON à la fin d'une réponse de voir_brouillon ou ouvrir_chapitre. */
export function lastJson(text: string): Record<string, unknown> {
  const line = text.split("\n").reverse().find((l) => l.startsWith("{"));
  if (!line) throw new Error("pas de JSON dans : " + text);
  return JSON.parse(line) as Record<string, unknown>;
}

/** Les ids des exercices d'un contenu, monde par monde. */
export function exerciseIds(content: Record<string, unknown>): string[][] {
  return (content.worlds as { exercises: { id: string }[] }[]).map((w) => w.exercises.map((e) => e.id));
}
