// Le guide d'écriture d'un chapitre : un fichier Markdown par sujet dans mcp/guide/, plus le sommaire (sommaire.md)
// montré sans sujet.
import { readFileSync } from "node:fs";

export const TOPICS = ["format", "lecon", "exercices", "fractions", "figures", "tableaux", "documents", "controle-final"] as const;
export type Topic = (typeof TOPICS)[number];

const DIR = new URL("../guide/", import.meta.url);

/** Le texte d'un sujet du guide, ou le sommaire sans sujet. */
export function guide(topic?: Topic): string {
  return readFileSync(new URL((topic ?? "sommaire") + ".md", DIR), "utf8");
}
