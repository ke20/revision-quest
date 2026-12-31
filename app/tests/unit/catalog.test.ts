import { expect, test } from "vitest";
import { chapterOf, courseIdOf, exerciseOf, inPackOrder, packMarkup, readCatalog, withCourses, worldTitle, type Pack } from "../../src/catalog";

const catalog = readCatalog({
  packs: [
    { path: "5e/maths/fractions", title: "Les fractions", icon: "🍕", worldCount: 6 },
    { path: "cm2/francais/dictee", title: "Dictée", icon: "🗿", groups: [{ id: "g1", label: "Groupe 1", worldCount: 5 }, { label: "sans id" }] },
    { title: "sans chemin" },
    "pas un objet",
  ],
});

test("the catalogue keeps only valid entries", () => {
  expect(catalog.packs.map((p) => p.path)).toEqual(["5e/maths/fractions", "cm2/francais/dictee"]);
  expect(catalog.packs[1]?.groups).toEqual([{ id: "g1", label: "Groupe 1", worldCount: 5 }]);
  expect(readCatalog(undefined)).toEqual({ subjects: [], gradeSubjects: [], packs: [] });
  expect(readCatalog({ subjects: [{ id: "svt", label: "SVT", icon: "🌱", color: "red" }], packs: [] }).subjects).toEqual([{ id: "svt", label: "SVT", icon: "🌱", color: "#7C3AED" }]);
  expect(readCatalog({ gradeSubjects: [{ id: "eps", label: "EPS", icon: "🏃", color: "#EA580C" }, { label: "sans id" }], packs: [] }).gradeSubjects).toEqual([{ id: "eps", label: "EPS", icon: "🏃", color: "#EA580C" }]);
});

test("a chapter, the group of a chapter by groups, or only its path", () => {
  expect(chapterOf(catalog, "5e/maths/fractions")).toEqual({ path: "5e/maths/fractions", title: "Les fractions", icon: "🍕", worldCount: 6 });
  expect(chapterOf(catalog, "cm2/francais/dictee/g1")).toEqual({ path: "cm2/francais/dictee/g1", title: "Dictée · Groupe 1", icon: "🗿", worldCount: 5 });
  expect(chapterOf(catalog, "5e/maths/mon-cours").title).toBe("5e/maths/mon-cours");
});

test("an exercise and a world of a pack", () => {
  const pack: Pack = { path: "5e/maths/fractions", worlds: [{ id: "1", title: "Simplifier", exercises: [{ id: "e1", prompt: "Simplifie 6/8", expected: { kind: "text", texts: ["3/4"] } }] }] };
  expect(exerciseOf(pack, "e1")).toEqual({ world: "Simplifier", prompt: "Simplifie 6/8", expected: { kind: "text", texts: ["3/4"] } });
  expect(exerciseOf(pack, "e2")).toBeNull();
  expect(exerciseOf(null, "e1")).toBeNull();
  expect([worldTitle(pack, "1"), worldTitle(pack, "9"), worldTitle(null, "boss")]).toEqual(["Simplifier", "Monde 9", "Monde boss"]);
});

test("worlds in the order of the pack, unknown ones last", () => {
  const pack: Pack = { path: "p", worlds: [{ id: "intro", title: "", exercises: [] }, { id: "boss", title: "", exercises: [] }] };
  const worlds = [{ world: "boss" }, { world: "old" }, { world: "intro" }];
  expect(inPackOrder(worlds, pack).map((w) => w.world)).toEqual(["intro", "boss", "old"]);
  expect(inPackOrder(worlds, null)).toBe(worlds);
});

test("the markup of a pack is removed: bold, and a word with its translation", () => {
  expect(packMarkup("Dans 2 064 539, quel est le **nombre de milliers** ?")).toBe("Dans 2 064 539, quel est le nombre de milliers ?");
  expect(packMarkup('"Vosotros ____ mucho." Verbe : [[comer|manger]].')).toBe('"Vosotros ____ mucho." Verbe : comer (manger).');
  expect(packMarkup("Rien à changer.")).toBe("Rien à changer.");
});

test("a chapter given by an adult is named by its title when the adult sees it, never by its path otherwise", () => {
  const id = "1c3e5a7b-2d4f-4a6b-8c9d-0e1f2a3b4c5d";
  const path = "cm2/francais/perso-" + id;
  expect(courseIdOf(path)).toBe(id);
  expect(courseIdOf("cm2/francais/perso-abc")).toBeNull();
  expect(courseIdOf("5e/maths/fractions")).toBeNull();

  const named = withCourses(catalog, [{ path, title: "Les mots du jardin", icon: "🌱" }, { path: "5e/maths/fractions", title: "Copie", icon: "x" }]);
  expect(chapterOf(named, path)).toEqual({ path, title: "Les mots du jardin", icon: "🌱", worldCount: null });
  expect(chapterOf(named, "5e/maths/fractions").title).toBe("Les fractions");
  expect(catalog.packs).toHaveLength(2);
  expect(chapterOf(catalog, path)).toEqual({ path, title: "Chapitre donné par un adulte", icon: "🎁", worldCount: null });
});
