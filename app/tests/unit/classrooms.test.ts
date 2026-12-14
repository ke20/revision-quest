import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "vitest";
import { pupils, SUBJECT_LABELS, SUBJECTS, subjectsPhrase, subjectsText } from "../../src/classrooms";

const root = resolve(import.meta.dirname, "../../..");

test("the subjects are those of the game (packs/levels-subjects.json), with its labels and in its order", () => {
  const game = JSON.parse(readFileSync(resolve(root, "packs/levels-subjects.json"), "utf8")) as { subjects: { id: string; label: string }[] };
  expect(SUBJECTS).toEqual(game.subjects.map((s) => s.id));
  expect(SUBJECTS.map((s) => SUBJECT_LABELS[s])).toEqual(game.subjects.map((s) => s.label));
});

test("the subjects are written for a list and for a sentence; null means all of them", () => {
  expect(subjectsText(null)).toBe("Toutes les matières");
  expect(subjectsText(["anglais"])).toBe("Anglais");
  expect(subjectsText(["anglais", "maths"])).toBe("Anglais et Maths");
  expect(subjectsText(["anglais", "maths", "svt"])).toBe("Anglais, Maths et SVT");
  expect(subjectsPhrase(null)).toBe("dans toutes les matières");
  expect(subjectsPhrase(["francais", "maths"])).toBe("en Français et Maths");
});

test("a number of pupils", () => {
  expect(pupils(0)).toBe("0 élève");
  expect(pupils(1)).toBe("1 élève");
  expect(pupils(12)).toBe("12 élèves");
});
