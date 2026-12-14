// Les classes : matières du contrat (Subject, un Record sur l'énumération oblige à le suivre), libellés et plafonds du
// serveur.
import type { Schemas } from "./api/client";

export type Subject = Schemas["Subject"];

/** Les matières du jeu (packs/levels-subjects.json), dans son ordre : tests/unit/classrooms.test.ts le vérifie. */
export const SUBJECT_LABELS: Record<Subject, string> = {
  anglais: "Anglais", espagnol: "Espagnol", francais: "Français", maths: "Maths", histoire: "Histoire",
  geographie: "Géographie", emc: "EMC", sciences: "Sciences", "physique-chimie": "Physique-chimie",
  technologie: "Technologie", svt: "SVT",
};
export const SUBJECTS = Object.keys(SUBJECT_LABELS) as Subject[];

/** Les plafonds du serveur (409 au-delà) : classes d'un enseignant, élèves d'une classe, classes d'un enfant. */
export const MAX_CLASSROOMS = 30;
export const MAX_CLASSROOM_CHILDREN = 40;
export const MAX_CHILD_CLASSROOMS = 10;

/** « Anglais, Maths et SVT » ; null : toutes les matières. */
export function subjectsText(subjects: Subject[] | null): string {
  if (subjects === null) return "Toutes les matières";
  const labels = subjects.map((s) => SUBJECT_LABELS[s]);
  return labels.length > 1 ? labels.slice(0, -1).join(", ") + " et " + labels.at(-1) : (labels[0] ?? "");
}

/** La suite d'une phrase : « en Anglais et Maths », ou « dans toutes les matières ». */
export function subjectsPhrase(subjects: Subject[] | null): string {
  return subjects === null ? "dans toutes les matières" : "en " + subjectsText(subjects);
}

/** « 1 élève », « 12 élèves ». */
export function pupils(count: number): string {
  return count + " élève" + (count > 1 ? "s" : "");
}
