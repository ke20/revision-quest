// Les chapitres du jeu, lus là où le jeu les lit (/packs/catalog.js, puis /packs/<chemin>.js) : titres des chapitres
// et des mondes, énoncé d'un exercice raté. Ce sont des scripts du site (relus par Pull Request, comme pour le jeu) ;
// leur texte ne s'affiche jamais en HTML. Les chapitres des adultes (`<niveau>/<matiere>/perso-<id>`) se lisent par
// l'API (GET /courses, GET /courses/{id}), quand l'adulte les voit.
import { expectedOf, FRACTION_RE, type Expected } from "./answers";
import { api, call, type Course } from "./api/client";

export interface CatalogGroup { id: string; label: string; worldCount: number }
export interface CatalogEntry { path: string; title: string; icon?: string; worldCount?: number; groups?: CatalogGroup[] }
export interface CatalogSubject { id: string; label: string; icon: string; color: string }
/** gradeSubjects : les matières du bulletin sans chapitre dans le jeu (EPS, latin…), pour les notes. */
export interface Catalog { packs: CatalogEntry[]; subjects?: CatalogSubject[]; gradeSubjects?: CatalogSubject[] }

/** L'icône et la couleur d'une matière que le catalogue ne décrit pas (ou décrit mal). */
export const DEFAULT_SUBJECT = { icon: "📘", color: "#7C3AED" };

/** Une matière du catalogue ; une matière inconnue (cours personnel) prend son id pour libellé. */
export function subjectInfo(catalog: Catalog, id: string): CatalogSubject {
  return catalog.subjects?.find((s) => s.id === id) ?? { id, label: id, ...DEFAULT_SUBJECT };
}

/** Un chapitre (ou un groupe de chapitre) tel que l'espace adulte le montre. */
export interface Chapter { path: string; title: string; icon: string; worldCount: number | null }

export interface PackExercise { id: string; prompt: string; expected: Expected | null }
export interface PackWorld { id: string; title: string; exercises: PackExercise[] }
export interface Pack { path: string; worlds: PackWorld[] }

declare global {
  interface Window {
    CATALOG?: unknown;
    registerPack?: (data: unknown) => void;
  }
}

const str = (x: unknown): string => (typeof x === "string" ? x : typeof x === "number" ? String(x) : "");
const num = (x: unknown): number | null => (typeof x === "number" && Number.isFinite(x) ? x : null);

/** Le catalogue brut (window.CATALOG) vérifié champ par champ. */
export function readCatalog(raw: unknown): Catalog {
  const packs = raw && typeof raw === "object" && Array.isArray((raw as { packs?: unknown }).packs) ? (raw as { packs: unknown[] }).packs : [];
  const list = (key: "subjects" | "gradeSubjects"): unknown[] => {
    const value = raw && typeof raw === "object" ? (raw as Record<string, unknown>)[key] : undefined;
    return Array.isArray(value) ? value : [];
  };
  const subjects = (items: unknown[]): CatalogSubject[] => items.flatMap((x): CatalogSubject[] => {
    const r = x && typeof x === "object" ? (x as Record<string, unknown>) : {};
    // une couleur venue d'un fichier ne passe que si c'est bien une couleur (#RRGGBB)
    return str(r.id) ? [{ id: str(r.id), label: str(r.label) || str(r.id), icon: str(r.icon) || DEFAULT_SUBJECT.icon, color: /^#[0-9A-Fa-f]{6}$/.test(str(r.color)) ? str(r.color) : DEFAULT_SUBJECT.color }] : [];
  });
  return {
    subjects: subjects(list("subjects")),
    gradeSubjects: subjects(list("gradeSubjects")),
    packs: packs.flatMap((p): CatalogEntry[] => {
      if (!p || typeof p !== "object") return [];
      const e = p as Record<string, unknown>;
      if (!str(e.path) || !str(e.title)) return [];
      const groups = Array.isArray(e.groups)
        ? e.groups.flatMap((g): CatalogGroup[] => {
          const r = g && typeof g === "object" ? (g as Record<string, unknown>) : {};
          return str(r.id) ? [{ id: str(r.id), label: str(r.label) || str(r.id), worldCount: num(r.worldCount) ?? 0 }] : [];
        })
        : undefined;
      return [{ path: str(e.path), title: str(e.title), icon: str(e.icon) || undefined, worldCount: num(e.worldCount) ?? undefined, groups }];
    }),
  };
}

/** Le chapitre d'un chemin de pack : un chapitre, ou le groupe d'un chapitre par groupes (`<chapitre>/<groupe>`). */
export function chapterOf(catalog: Catalog, path: string): Chapter {
  const direct = catalog.packs.find((p) => p.path === path);
  if (direct) return { path, title: direct.title, icon: direct.icon ?? "📘", worldCount: direct.worldCount ?? null };
  const cut = path.lastIndexOf("/");
  const parent = catalog.packs.find((p) => p.path === path.slice(0, cut));
  const group = parent?.groups?.find((g) => g.id === path.slice(cut + 1));
  if (parent && group) return { path, title: parent.title + " · " + group.label, icon: parent.icon ?? "📘", worldCount: group.worldCount };
  // un chapitre d'adulte que cet adulte ne voit pas (ou supprimé) : sans son chemin, qui ne dit rien
  if (courseIdOf(path)) return { path, title: "Chapitre donné par un adulte", icon: "🎁", worldCount: null };
  // un chapitre retiré du catalogue, ou un cours personnel (« Mes cours ») : seulement son chemin
  return { path, title: path, icon: "📘", worldCount: null };
}

const COURSE_PATH = /^[a-z0-9-]{1,30}\/[a-z0-9-]{1,30}\/perso-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/;

/** L'id du chapitre d'un adulte d'après son chemin dans le jeu (`<niveau>/<matiere>/perso-<id>`), ou null. */
export function courseIdOf(path: string): string | null {
  return COURSE_PATH.exec(path)?.[1] ?? null;
}

/** Le catalogue avec les chapitres des adultes que l'adulte voit (titre, icône) : leur progression est nommée. */
export function withCourses(catalog: Catalog, courses: Pick<Course, "path" | "title" | "icon">[]): Catalog {
  const known = new Set(catalog.packs.map((p) => p.path));
  const added = courses.filter((c) => courseIdOf(c.path) && !known.has(c.path)).map((c): CatalogEntry => ({ path: c.path, title: c.title, icon: c.icon || "🎁" }));
  return { ...catalog, packs: [...catalog.packs, ...added] };
}

/** Le texte d'un pack sans sa mise en forme (js/core/pack-rules.js) : **gras** → gras, [[mot|traduction]] → mot
    (traduction), comme l'infobulle du jeu, fraction(a/b) → a/b. */
export function packMarkup(text: string): string {
  return text.replace(FRACTION_RE, "$1/$2").replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, "$1 ($2)").replace(/\*\*(.+?)\*\*/g, "$1");
}

/** Le texte d'un fragment HTML d'un pack (gras, retours à la ligne…), sans balise. */
export function plainText(html: string): string {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return (doc.body.textContent ?? "").replace(/\s+/g, " ").trim();
}

/** Un pack brut (registerPack) réduit à ce que l'espace adulte montre. */
export function readPack(raw: unknown): Pack | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!str(r.path) || !Array.isArray(r.worlds)) return null;
  return {
    path: str(r.path),
    worlds: r.worlds.flatMap((w): PackWorld[] => {
      const x = w && typeof w === "object" ? (w as Record<string, unknown>) : {};
      if (!str(x.id)) return [];
      const exercises = Array.isArray(x.exercises)
        ? x.exercises.flatMap((e): PackExercise[] => {
          const y = e && typeof e === "object" ? (e as Record<string, unknown>) : {};
          // un texte à trous (fill) : la consigne seule (« Complète. ») ne dit pas quel exercice c'était
          const prompt = [str(y.prompt), str(y.sentence)].filter(Boolean).join(" ");
          return str(y.id) ? [{ id: str(y.id), prompt: plainText(packMarkup(prompt)), expected: expectedOf(y) }] : [];
        })
        : [];
      return [{ id: str(x.id), title: plainText(packMarkup(str(x.title))), exercises }];
    }),
  };
}

/** Un script du site (CSP script-src 'self'), retiré de la page une fois lu. */
export function script(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => { s.remove(); resolve(); };
    s.onerror = () => { s.remove(); reject(new Error("not loaded: " + src)); };
    document.head.appendChild(s);
  });
}

let catalog: Promise<Catalog> | null = null;
/** Les chapitres des adultes (GET /courses) sont relus au plus une fois par COURSES_TTL_MS, d'une page à l'autre. */
const COURSES_TTL_MS = 30_000;
let courseList: { at: number; list: Promise<Course[]> } | null = null;

/** Les chapitres que l'adulte voit ; un échec n'est pas gardé. */
function loadCourses(): Promise<Course[]> {
  if (courseList && Date.now() - courseList.at < COURSES_TTL_MS) return courseList.list;
  const entry = { at: Date.now(), list: Promise.resolve<Course[]>([]) };
  entry.list = call(api.GET("/courses")).then(({ data }) => {
    if (!data && courseList === entry) courseList = null;
    return data ?? [];
  });
  courseList = entry;
  return entry.list;
}

/** Le catalogue, chargé une fois (vide si le fichier manque), avec les chapitres des adultes. */
export function loadCatalog(): Promise<Catalog> {
  catalog ??= script("/packs/catalog.js").then(() => readCatalog(window.CATALOG), () => ({ packs: [] }));
  return Promise.all([catalog, loadCourses()]).then(([c, list]) => withCourses(c, list));
}

const PATH = /^[a-z0-9-]{1,30}\/[a-z0-9-]{1,30}\/[a-z0-9-]{1,60}(\/[a-z0-9-]{1,30})?$/;
const packs = new Map<string, Promise<Pack | null>>();
const waiting = new Map<string, (pack: Pack | null) => void>();

/** Le contenu d'un chapitre d'adulte, lu par l'API ; null si l'adulte ne le voit pas. */
function loadCourse(path: string, courseId: string): Promise<Pack | null> {
  return call(api.GET("/courses/{courseId}", { params: { path: { courseId } } }))
    .then(({ data }) => (data ? readPack({ path, worlds: data.content.worlds }) : null));
}

/** Un chapitre d'adulte changé ou supprimé (PUT, DELETE) : son contenu et la liste des chapitres sont relus à la
    prochaine demande. */
export function forgetCourse(courseId: string): void {
  courseList = null;
  for (const path of packs.keys()) if (courseIdOf(path) === courseId) packs.delete(path);
}

/** Un pack du catalogue ou un chapitre d'adulte, chargé une fois ; null s'il manque (cours personnel, chapitre retiré).
    Un chapitre d'adulte qui n'a pas pu être lu est redemandé à l'appel suivant. */
export function loadPack(path: string): Promise<Pack | null> {
  if (!PATH.test(path)) return Promise.resolve(null);
  const known = packs.get(path);
  if (known) return known;
  const courseId = courseIdOf(path);
  if (courseId) {
    const course: Promise<Pack | null> = loadCourse(path, courseId).then((pack) => {
      if (!pack && packs.get(path) === course) packs.delete(path);
      return pack;
    });
    packs.set(path, course);
    return course;
  }
  window.registerPack = (data: unknown) => {
    const pack = readPack(data);
    const done = pack ? waiting.get(pack.path) : undefined;
    if (pack && done) { waiting.delete(pack.path); done(pack); }
  };
  const loading = new Promise<Pack | null>((resolve) => {
    waiting.set(path, resolve);
    script("/packs/" + path + ".js").then(
      () => { if (waiting.get(path) === resolve) { waiting.delete(path); resolve(null); } },
      () => { waiting.delete(path); resolve(null); },
    );
  });
  packs.set(path, loading);
  return loading;
}

/** L'énoncé d'un exercice d'un pack, sa bonne réponse et le titre de son monde. */
export function exerciseOf(pack: Pack | null, id: string): { world: string; prompt: string; expected: Expected | null } | null {
  for (const w of pack?.worlds ?? []) {
    const e = w.exercises.find((x) => x.id === id);
    if (e) return { world: w.title, prompt: e.prompt, expected: e.expected };
  }
  return null;
}

/** Les mondes dans l'ordre du pack (ceux qu'il ne connaît pas à la fin, dans leur ordre). */
export function inPackOrder<T extends { world: string }>(worlds: T[], pack: Pack | null): T[] {
  if (!pack) return worlds;
  const at = new Map(pack.worlds.map((w, i) => [w.id, i]));
  return [...worlds].sort((a, b) => (at.get(a.world) ?? Infinity) - (at.get(b.world) ?? Infinity));
}

/** Le titre d'un monde d'un pack (son id, s'il n'est pas trouvé). */
export function worldTitle(pack: Pack | null, id: string): string {
  return pack?.worlds.find((w) => w.id === id)?.title || "Monde " + id;
}
