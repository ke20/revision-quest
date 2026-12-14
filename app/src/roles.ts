// Le rôle du compte (Role du contrat) : un parent suit ses enfants, un enseignant ses classes, jamais les deux avec le
// même compte. L'accueil, l'en-tête et les pages permises en dépendent.
import type { Schemas } from "./api/client";

export type Role = Schemas["Role"];

export const ROLE_LABELS: Record<Role, string> = { parent: "Parent", teacher: "Enseignant" };

/** La page d'accueil d'un compte : ses enfants (parent), ses classes (enseignant), ou le choix du rôle. */
export function homeRoute(role: Role | null): "children" | "classrooms" | "role" {
  if (role === "parent") return "children";
  if (role === "teacher") return "classrooms";
  return "role";
}

/** Une page réservée à un rôle (`meta.role`) s'ouvre seulement pour ce rôle ; les autres pages, pour tous. */
export function pageAllowed(pageRole: Role | undefined, role: Role | null): boolean {
  return pageRole === undefined || pageRole === role;
}

/** Le rôle se change tant que le compte ne suit aucun enfant et n'a aucune classe (sinon 409 role-locked). */
export function roleChangeable(children: number, classrooms: number): boolean {
  return children === 0 && classrooms === 0;
}
