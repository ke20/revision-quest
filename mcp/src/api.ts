// Les appels à l'API de Révision Quest avec le jeton d'assistant de l'adulte (`Authorization: Bearer`, schéma
// assistantToken du contrat) : les quatre routes des chapitres (oas/paths/courses.yaml) ouvertes à ce jeton, toute
// autre route répond 401. Les destinataires (`children`, `classrooms`) sont vides pour un jeton : ni lus ni montrés.
// Chaque refus devient une ApiError au message en français, prêt à montrer à l'assistant.
import type { Content } from "./rules.ts";

/** Un chapitre vu par l'adulte (Course du contrat, les champs dont le serveur se sert). */
export interface Course {
  id: string;
  path: string;
  level: string;
  subject: string;
  title: string;
  icon: string;
  version: number;
  updatedAt: string;
  editable: boolean;
}

/** Un chapitre et son contenu (CourseDetail). */
export interface CourseDetail extends Course {
  content: Content;
}

/** Une erreur au format Problem Details (RFC 9457), avec les champs refusés d'un 400. */
interface Problem {
  type?: string;
  title?: string;
  detail?: string;
  violations?: { field: string; message: string }[];
  current?: CourseDetail;
}

export class ApiError extends Error {
  readonly status: number;
  readonly problem: Problem | null;
  constructor(status: number, message: string, problem: Problem | null = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.problem = problem;
  }
}

export const TOKEN_REFUSED = "Jeton refusé (absent, expiré ou révoqué). Créez un jeton dans l'espace parents (/suivi, « Mon compte » → « Assistant IA »), puis mettez-le dans la variable RQ_TOKEN de la configuration du serveur MCP et relancez l'assistant.";
export const NO_TOKEN = "RQ_TOKEN manquant : créez un jeton dans l'espace parents (/suivi, « Mon compte » → « Assistant IA »), puis mettez-le dans la variable RQ_TOKEN de la configuration du serveur MCP et relancez l'assistant.";

/** Le message d'un jeton refusé par l'API en mode public : le jeton vient de l'en-tête du connecteur. */
export const HEADER_TOKEN_REFUSED = "Jeton refusé : recréez-en un dans /suivi, Mon compte → Assistant IA, et mettez-le dans l'en-tête Authorization du connecteur (Authorization: Bearer rq_at_…).";

export interface ApiOptions {
  /** L'adresse de l'API, par exemple https://app.revisionquest.fr/api. */
  url: string;
  token: string | undefined;
  fetch?: typeof fetch;
  /** L'IP du client à transmettre en X-Forwarded-For (mode public). */
  forwardedFor?: () => string | undefined;
  /** Le message d'un 401 de l'API (TOKEN_REFUSED par défaut). */
  tokenRefused?: string;
  /** L'adresse publique de l'espace parents pour les liens (RQ_APP_URL) ; par défaut, l'origine de url. */
  appUrl?: string;
}

export class Api {
  readonly url: string;
  private readonly token: string | undefined;
  private readonly fetcher: typeof fetch;
  private readonly forwardedFor: (() => string | undefined) | undefined;
  private readonly tokenRefused: string;
  private readonly appUrl: string;

  constructor(options: ApiOptions) {
    this.url = options.url.replace(/\/+$/, "");
    this.token = options.token?.trim() || undefined;
    this.fetcher = options.fetch ?? fetch;
    this.forwardedFor = options.forwardedFor;
    this.tokenRefused = options.tokenRefused ?? TOKEN_REFUSED;
    this.appUrl = options.appUrl?.trim() || this.url;
  }

  /** La page d'un chapitre dans l'espace parents : l'origine de RQ_APP_URL (sinon de RQ_API_URL), puis
      /suivi/chapitres/<id>. */
  courseLink(id: string): string {
    return new URL("/suivi/chapitres/" + encodeURIComponent(id), this.appUrl).href;
  }

  listCourses(): Promise<Course[]> {
    return this.call<Course[]>("GET", "/courses");
  }

  getCourse(id: string): Promise<CourseDetail> {
    return this.call<CourseDetail>("GET", "/courses/" + encodeURIComponent(id));
  }

  /** Un nouveau chapitre, donné à personne (recipients vides, obligatoires, 400 sinon avec un jeton) : l'adulte
      choisit ses destinataires dans /suivi. */
  createCourse(level: string, subject: string, content: Content): Promise<CourseDetail> {
    return this.call<CourseDetail>("POST", "/courses", { level, subject, content, recipients: { childIds: [], classroomIds: [] } });
  }

  updateCourse(id: string, baseVersion: number, content: Content): Promise<CourseDetail> {
    return this.call<CourseDetail>("PUT", "/courses/" + encodeURIComponent(id), { baseVersion, content });
  }

  private async call<T>(method: string, path: string, body?: unknown): Promise<T> {
    if (!this.token) throw new ApiError(401, NO_TOKEN);
    const headers: Record<string, string> = { Accept: "application/json", Authorization: "Bearer " + this.token };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    const ip = this.forwardedFor?.();
    if (ip) headers["X-Forwarded-For"] = ip;
    let res: Response;
    try {
      res = await this.fetcher(this.url + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
    } catch (e) {
      throw new ApiError(0, `Révision Quest ne répond pas (${this.url}) : ${(e as Error).message}. Vérifiez la connexion et la variable RQ_API_URL.`);
    }
    const text = await res.text();
    let data: unknown;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = null;
    }
    if (res.ok) return data as T;
    throw refusal(res.status, data && typeof data === "object" ? (data as Problem) : null, this.tokenRefused);
  }
}

/** Le refus de l'API → une ApiError au message en français. */
function refusal(status: number, problem: Problem | null, tokenRefused: string): ApiError {
  const said = [problem?.title, problem?.detail].filter((s) => typeof s === "string" && s).join(" ");
  switch (status) {
    case 401:
      return new ApiError(status, tokenRefused, problem);
    case 400: {
      const fields = (problem?.violations ?? []).map((v) => `- ${v.field} : ${v.message}`);
      return new ApiError(status, ["Révision Quest refuse le chapitre." + (said ? " " + said : ""), ...fields].join("\n"), problem);
    }
    case 403:
      return new ApiError(status, "Révision Quest refuse : " + (said || "ce compte ne peut pas faire cette action.") + " L'adulte règle cela dans l'espace parents (/suivi).", problem);
    case 404:
      return new ApiError(status, "Chapitre introuvable : il a été supprimé, ou ce compte ne le voit pas. lister_chapitres donne les chapitres de l'adulte.", problem);
    case 409:
      return new ApiError(status, said || "Conflit : le chapitre a changé.", problem);
    case 429:
      return new ApiError(status, "Trop de modifications en peu de temps (60 par heure au plus) : réessayez plus tard." + (said ? " " + said : ""), problem);
    default:
      return new ApiError(status, `Révision Quest répond ${status}.` + (said ? " " + said : ""), problem);
  }
}
