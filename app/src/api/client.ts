// Client de l'API (sous /api, `servers` du contrat), typé depuis oas/ (openapi-typescript, puis openapi-fetch). Même
// domaine : le cookie de session (rq_session, HttpOnly) part tout seul.
import createClient from "openapi-fetch";
import type { components, paths } from "./schema";

export type Schemas = components["schemas"];
export type Adult = Schemas["Adult"];
export type Child = Schemas["Child"];
export type ChildCreate = Schemas["ChildCreate"];
export type ChildUpdate = Schemas["ChildUpdate"];
export type ChildProgress = Schemas["ChildProgress"];
export type WorldRecord = Schemas["WorldRecord"];
export type MistakeEvent = Schemas["MistakeEvent"];
export type Level = Schemas["Level"];
export type Avatar = Schemas["Avatar"];
export type Device = Schemas["Device"];
export type PairingCode = Schemas["PairingCode"];
export type LoginCard = Schemas["LoginCard"];
export type PendingDeletion = Schemas["PendingDeletion"];
export type AccountDeletion = Schemas["AccountDeletion"];
export type Classroom = Schemas["Classroom"];
export type ClassroomDetail = Schemas["ClassroomDetail"];
export type ChildClassroom = Schemas["ChildClassroom"];
export type PostCode = Schemas["PostCode"];
export type Course = Schemas["Course"];
export type CourseDetail = Schemas["CourseDetail"];
export type ClassroomPost = Schemas["ClassroomPost"];
export type AssistantToken = Schemas["AssistantToken"];
export type AssistantTokenCreated = Schemas["AssistantTokenCreated"];

/** Le préfixe de l'API sur le domaine du site. */
export const API_BASE = "/api";

export const api = createClient<paths>({ baseUrl: API_BASE, credentials: "same-origin", cache: "no-store" });

/** Une réponse d'erreur de l'API (Problem Details), ou une panne réseau (status 0). */
export interface ApiError {
  status: number;
  type: string;
  title: string;
  /** Champ refusé → message (400). */
  fields: Record<string, string>;
}

/** L'erreur d'une réponse openapi-fetch, ou null si elle a réussi. */
export function apiError(response: Response | undefined, error: unknown): ApiError | null {
  if (response?.ok) return null;
  const body = (error && typeof error === "object" ? error : {}) as Partial<Schemas["ValidationProblem"]>;
  const fields: Record<string, string> = {};
  for (const v of Array.isArray(body.violations) ? body.violations : []) {
    if (v && typeof v.field === "string" && typeof v.message === "string" && !(v.field in fields)) fields[v.field] = v.message;
  }
  return {
    status: response?.status ?? 0,
    type: typeof body.type === "string" ? body.type : "about:blank",
    title: typeof body.title === "string" ? body.title : "",
    fields,
  };
}

/** Le message à montrer pour une erreur inattendue. */
export function errorMessage(e: ApiError): string {
  if (e.status === 0) return "Pas de connexion. Réessayez quand le réseau revient.";
  if (e.status === 429) return "Trop de demandes. Réessayez dans quelques minutes.";
  if (e.type === "/problems/recent-login-required") return "Par sécurité, supprimer le compte demande une connexion par lien e-mail : déconnectez-vous, puis reconnectez-vous avec un nouveau lien.";
  if (e.type === "/problems/wrong-role") return "Ce compte n'a pas le rôle qu'il faut pour cela (parent ou enseignant) : voyez « Mon compte ».";
  if (e.title) return e.title;
  return "Le serveur ne répond pas comme prévu. Réessayez plus tard.";
}

/** Un appel qui échoue sur le réseau ne rejette pas : il rend une erreur de statut 0. */
export async function call<T extends { response: Response; error?: unknown; data?: unknown }>(request: Promise<T>): Promise<T | { response: undefined; error: undefined; data: undefined }> {
  try {
    return await request;
  } catch {
    return { response: undefined, error: undefined, data: undefined };
  }
}
