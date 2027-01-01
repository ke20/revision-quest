// Le serveur MCP : les outils, leurs descriptions en français et leurs paramètres (zod). Le travail est fait par
// Session (session.ts) ; ce fichier relie chaque outil à son opération.
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { CallToolResult } from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import { guide, TOPICS } from "./guide.ts";
import { LEVELS, SUBJECTS } from "./rules.ts";
import type { Reply, Session } from "./session.ts";

export const INSTRUCTIONS = `Ce serveur écrit et modifie les chapitres de révision de l'adulte dans Révision Quest (jeu éducatif, du CP à la terminale).
Avant d'écrire, lis guide() (le sommaire et l'essentiel), puis le sujet utile (guide("exercices"), guide("controle-final")…).
Un seul brouillon à la fois, en mémoire : nouveau_chapitre ou ouvrir_chapitre, puis les opérations (ajouter_monde, ajouter_exercice…), chacune vérifiée. Une opération qui rendrait le brouillon invalide est refusée et le brouillon ne change pas ; ce qui manque encore (mondes, exercices, contrôle final) est permis jusqu'à enregistrer.
enregistrer crée ou met à jour le chapitre et rend le lien de sa page dans l'espace parents : l'adulte y choisit à qui le donner. Ce serveur ne donne jamais un chapitre et n'en supprime aucun.`;

const reply = (r: Reply): CallToolResult => ({ content: [{ type: "text", text: r.text }], ...(r.ok ? {} : { isError: true }) });

const object = (what: string) => z.record(z.string(), z.unknown()).describe(what);
const id = z.union([z.string(), z.number()]);
const position = z.number().int().min(0).optional().describe("Place dans la liste : 0 = en premier. Sans position : à la fin.");

export function createServer(session: Session, version = "0.1.0"): McpServer {
  const server = new McpServer({ name: "revision-quest", version }, { instructions: INSTRUCTIONS });
  const readOnly = { readOnlyHint: true, openWorldHint: false };
  const local = { readOnlyHint: false, destructiveHint: false, openWorldHint: false };

  server.registerTool("guide", {
    title: "Guide d'écriture d'un chapitre",
    description: `Les règles pour écrire un chapitre de Révision Quest, avec des exemples JSON valides. Sans sujet : le sommaire et l'essentiel. Sujets : ${TOPICS.join(", ")}.`,
    inputSchema: { sujet: z.enum(TOPICS).optional().describe("Le sujet à lire ; sans sujet, le sommaire.") },
    annotations: readOnly,
  }, ({ sujet }) => ({ content: [{ type: "text", text: guide(sujet) }] }));

  server.registerTool("lister_chapitres", {
    title: "Lister les chapitres",
    description: "Les chapitres que l'adulte voit, du plus récent au plus ancien : id, titre, chemin, version, modifiable ou en lecture seule.",
    inputSchema: {},
    annotations: { readOnlyHint: true, openWorldHint: true },
  }, async () => reply(await session.listCourses()));

  server.registerTool("ouvrir_chapitre", {
    title: "Ouvrir un chapitre",
    description: "Charge un chapitre existant dans le brouillon (un seul brouillon à la fois) et renvoie son contenu JSON, avec l'id de chaque monde, exercice et document.",
    inputSchema: { id: z.string().describe("L'id du chapitre (lister_chapitres).") },
    annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: true },
  }, async ({ id }) => reply(await session.openCourse(id)));

  server.registerTool("nouveau_chapitre", {
    title: "Commencer un nouveau chapitre",
    description: "Commence un brouillon vide au chemin <niveau>/<matiere>/perso-<uuid>. Niveau et matière ne changent plus ensuite. Langue par défaut : en pour anglais, es pour espagnol, fr sinon.",
    inputSchema: {
      niveau: z.enum(LEVELS as [string, ...string[]]).describe("Le niveau scolaire."),
      matiere: z.enum(SUBJECTS as [string, ...string[]]).describe("La matière."),
      meta: object("Les informations du catalogue : title (80 caractères au plus), description (240 au plus), icon (un emoji), color facultative (#RRGGBB). Texte simple, ni ** ni [[...]]."),
      langue: z.enum(["fr", "en", "es"]).optional().describe("La langue des boutons du jeu (lang)."),
    },
    annotations: local,
  }, ({ niveau, matiere, meta, langue }) => reply(session.newCourse(niveau, matiere, meta, langue)));

  server.registerTool("modifier_meta", {
    title: "Modifier les informations du chapitre",
    description: "Change des champs de meta (title, description, icon, color, author…) ; un champ à null est retiré. langue change lang.",
    inputSchema: {
      champs: object("Les champs de meta à changer.").optional(),
      langue: z.enum(["fr", "en", "es"]).optional(),
    },
    annotations: local,
  }, ({ champs, langue }) => reply(session.editMeta(champs, langue)));

  server.registerTool("ajouter_monde", {
    title: "Ajouter un monde",
    description: "Ajoute un monde : title, icon, color, lesson, et ses exercises (facultatifs, ajoutables ensuite). Sans id, le serveur en donne un. Chaque exercice reçoit un id du serveur. Sans position : à la fin, ou juste avant le contrôle final s'il est déjà écrit (dernier monde fait de questions).",
    inputSchema: { monde: object("Le monde (voir guide(\"lecon\") et guide(\"exercices\")."), position },
    annotations: local,
  }, ({ monde, position }) => reply(session.addWorld(monde, position)));

  server.registerTool("modifier_monde", {
    title: "Modifier un monde",
    description: "Change des champs d'un monde (title, icon, color, calculator, draw, lesson…) ; un champ à null est retiré. Ni son id ni ses exercices (outils des exercices).",
    inputSchema: { id: id.describe("L'id du monde."), champs: object("Les champs à changer.") },
    annotations: local,
  }, ({ id, champs }) => reply(session.editWorld(id, champs)));

  server.registerTool("supprimer_monde", {
    title: "Supprimer un monde",
    description: "Retire un monde et ses exercices du brouillon.",
    inputSchema: { id: id.describe("L'id du monde.") },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  }, ({ id }) => reply(session.deleteWorld(id)));

  server.registerTool("modifier_lecon", {
    title: "Remplacer la leçon d'un monde",
    description: "Remplace la carte leçon d'un monde : title, points (2 à 4 phrases courtes), examples (1 à 3), figures et tables facultatives.",
    inputSchema: { monde: id.describe("L'id du monde."), lecon: object("La leçon (voir guide(\"lecon\"))." ) },
    annotations: local,
  }, ({ monde, lecon }) => reply(session.editLesson(monde, lecon)));

  server.registerTool("ajouter_exercice", {
    title: "Ajouter un exercice",
    description: "Ajoute un exercice à un monde ; le serveur lui donne son id (UUID v4). 7 types : mcq, sort, match, order, fill, spot, question (voir guide(\"exercices\")).",
    inputSchema: { monde: id.describe("L'id du monde."), exercice: object("L'exercice, sans id."), position },
    annotations: local,
  }, ({ monde, exercice, position }) => reply(session.addExercise(monde, exercice, position)));

  server.registerTool("modifier_exercice", {
    title: "Remplacer un exercice",
    description: "Remplace tout le contenu d'un exercice (type compris) ; son id ne change pas.",
    inputSchema: { id: z.string().describe("L'id de l'exercice."), exercice: object("L'exercice complet.") },
    annotations: local,
  }, ({ id, exercice }) => reply(session.editExercise(id, exercice)));

  server.registerTool("supprimer_exercice", {
    title: "Supprimer un exercice",
    description: "Retire un exercice du brouillon.",
    inputSchema: { id: z.string().describe("L'id de l'exercice.") },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  }, ({ id }) => reply(session.deleteExercise(id)));

  server.registerTool("deplacer_exercice", {
    title: "Déplacer un exercice",
    description: "Déplace un exercice dans un monde (le même ou un autre), à la position donnée ; son id ne change pas.",
    inputSchema: { id: z.string().describe("L'id de l'exercice."), monde: id.describe("L'id du monde d'arrivée."), position },
    annotations: local,
  }, ({ id, monde, position }) => reply(session.moveExercise(id, monde, position)));

  server.registerTool("ajouter_document", {
    title: "Ajouter un document",
    description: "Ajoute un texte à lire : id (sans id, le serveur en donne un), title, text, screen (true pour un texte long). Un exercice l'affiche avec \"docId\".",
    inputSchema: { document: object("Le document (voir guide(\"documents\"))."), position },
    annotations: local,
  }, ({ document, position }) => reply(session.addDocument(document, position)));

  server.registerTool("modifier_document", {
    title: "Modifier un document",
    description: "Change des champs d'un document (title, from, text, screen) ; un champ à null est retiré. Son id ne change pas.",
    inputSchema: { id: id.describe("L'id du document."), champs: object("Les champs à changer.") },
    annotations: local,
  }, ({ id, champs }) => reply(session.editDocument(id, champs)));

  server.registerTool("supprimer_document", {
    title: "Supprimer un document",
    description: "Retire un document ; refusé tant qu'un exercice le cite (docId).",
    inputSchema: { id: id.describe("L'id du document.") },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  }, ({ id }) => reply(session.deleteDocument(id)));

  server.registerTool("remplacer_brouillon", {
    title: "Remplacer tout le brouillon",
    description: "Remplace tout le contenu du brouillon (format, lang, meta, documents, worlds), en dernier recours : préférez les opérations ciblées. Gardez l'id de chaque monde, exercice et document existant. Un exercice sans id reprend celui du brouillon s'il a le même monde, le même type et la même consigne, sinon il en reçoit un nouveau.",
    inputSchema: { chapitre: object("Le contenu complet du chapitre.") },
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  }, ({ chapitre }) => reply(session.replace(chapitre)));

  server.registerTool("valider", {
    title: "Valider le brouillon",
    description: "Toutes les erreurs et tous les conseils du brouillon, avec les règles de l'espace parents.",
    inputSchema: {},
    annotations: readOnly,
  }, () => reply(session.validate()));

  server.registerTool("voir_brouillon", {
    title: "Voir le brouillon",
    description: "Le JSON du brouillon, ou d'un seul de ses mondes.",
    inputSchema: { monde: id.optional().describe("L'id d'un monde, pour ne voir que lui.") },
    annotations: readOnly,
  }, ({ monde }) => reply(session.show(monde)));

  server.registerTool("enregistrer", {
    title: "Enregistrer le chapitre",
    description: "Valide le brouillon, puis crée le chapitre ou le met à jour dans Révision Quest. Rend le lien de sa page dans l'espace parents, où l'adulte choisit à qui le donner. Le brouillon reste ouvert pour d'autres changements.",
    inputSchema: {},
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  }, async () => reply(await session.save()));

  server.registerTool("abandonner", {
    title: "Abandonner le brouillon",
    description: "Oublie le brouillon et ses modifications non enregistrées. Rien n'est changé dans Révision Quest.",
    inputSchema: {},
    annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  }, () => reply(session.forget()));

  return server;
}
