import { afterEach, beforeEach, expect, test, vi } from "vitest";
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
  expect(packMarkup("**fraction(3/4)** de 20/100 = fraction(___/100)")).toBe("3/4 de 20/100 = ___/100");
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

// Ce que le module garde des chapitres des adultes lus par l'API : la liste (GET /courses) quelques secondes, le contenu
// d'un chapitre jusqu'à ce qu'il change ; un échec n'est jamais gardé.

const server = vi.hoisted(() => ({
  calls: [] as string[],
  /** La réponse d'une route ("GET /courses") : des données, ou null (échec). */
  answer: ((): unknown => null) as (key: string) => unknown,
}));

vi.mock("../../src/api/client", () => ({
  api: {
    GET: (path: string, opts?: { params?: { path?: { courseId?: string } } }) => {
      const key = "GET " + path.replace("{courseId}", opts?.params?.path?.courseId ?? "");
      server.calls.push(key);
      return key;
    },
  },
  call: (key: string) => Promise.resolve({ data: server.answer(key) ?? undefined }),
}));

const ID = "1c3e5a7b-2d4f-4a6b-8c9d-0e1f2a3b4c5d";
const PATH = "cm2/francais/perso-" + ID;
const course = (title: string) => ({ id: ID, path: PATH, title, icon: "🌱" });

beforeEach(() => {
  vi.resetModules();
  vi.useFakeTimers();
  server.calls = [];
});
afterEach(() => { vi.useRealTimers(); });

test("the content of an adult's chapter: a failure is asked again, forgetCourse reads it again", async () => {
  const { forgetCourse, loadPack } = await import("../../src/catalog");
  let ok = false;
  server.answer = (key) => (key === "GET /courses/" + ID && ok ? { content: { worlds: [] } } : null);

  expect(await loadPack(PATH)).toBeNull();
  ok = true;
  expect(await loadPack(PATH)).toEqual({ path: PATH, worlds: [] });
  expect(await loadPack(PATH)).toEqual({ path: PATH, worlds: [] });
  expect(server.calls).toEqual(["GET /courses/" + ID, "GET /courses/" + ID]);

  forgetCourse(ID);
  await loadPack(PATH);
  expect(server.calls).toHaveLength(3);
});

test("the list of the adult's chapters: kept a few seconds between pages, a failure not kept, forgetCourse reads it again", async () => {
  const { chapterOf, forgetCourse, loadCatalog } = await import("../../src/catalog");
  let title: string | null = null;
  server.answer = (key) => (key === "GET /courses" && title ? [course(title)] : null);
  const lists = () => server.calls.filter((k) => k === "GET /courses").length;

  expect(chapterOf(await loadCatalog(), PATH).title).toBe("Chapitre donné par un adulte");
  title = "Les mots du jardin";
  expect(chapterOf(await loadCatalog(), PATH).title).toBe("Les mots du jardin");
  expect(lists()).toBe(2);

  title = "Les mots du potager";
  expect(chapterOf(await loadCatalog(), PATH).title).toBe("Les mots du jardin");
  expect(lists()).toBe(2);
  vi.advanceTimersByTime(31_000);
  expect(chapterOf(await loadCatalog(), PATH).title).toBe("Les mots du potager");
  expect(lists()).toBe(3);

  title = "Les mots de la ferme";
  forgetCourse(ID);
  expect(chapterOf(await loadCatalog(), PATH).title).toBe("Les mots de la ferme");
  expect(lists()).toBe(4);
});
