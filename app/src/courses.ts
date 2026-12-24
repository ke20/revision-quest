// Les chapitres des adultes, vus dans la liste et sur leur page : destinataires, classes qui ont la matière, messages
// des erreurs propres aux chapitres.
import type { ApiError, Classroom, Course } from "./api/client";
import type { Subject } from "./classrooms";

/** Le plafond du serveur : chapitres écrits par un adulte (409 too-many-courses au-delà). */
export const MAX_COURSES = 100;

/** « Léo, Zoé et CM2 B » ; « Personne » sans destinataire visible. */
export function recipientsText(course: Pick<Course, "children" | "classrooms">): string {
  const names = [...course.classrooms.map((c) => c.name), ...course.children.map((c) => c.name)];
  if (!names.length) return "Personne";
  return names.length > 1 ? names.slice(0, -1).join(", ") + " et " + names.at(-1) : (names[0] ?? "");
}

/** Une classe qui a cette matière (null : toutes les matières). */
export function hasSubject(classroom: Pick<Classroom, "subjects">, subject: Subject): boolean {
  return classroom.subjects === null || classroom.subjects.includes(subject);
}

/** Le message d'une erreur à l'envoi d'un chapitre (création, mise à jour, destinataires), ou null pour une autre. */
export function courseErrorText(e: ApiError): string | null {
  if (e.type === "/problems/too-many-courses") return `Vous avez déjà écrit ${MAX_COURSES} chapitres : c'est le maximum par compte. Supprimez-en un pour en ajouter un autre.`;
  if (e.status === 403) return "Vous ne pouvez pas modifier ce chapitre : il vous a été donné par un enseignant.";
  return null;
}
