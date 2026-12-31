// Import de chapitres dans l'espace adulte, sans Vue : lecture d'un texte collé ou d'un fichier (JSON, tableau JSON ou
// blocs de code de plusieurs chapitres, ou format strict window.registerPack(…) lu par PackRules.parseStrict, jamais
// exécuté), mise en forme du contenu envoyé à l'API, vérification par les règles des packs du jeu, niveau et matière
// proposés d'après le chemin, chapitre déjà connu, et fichier JSON à télécharger. Les règles (PackRules) arrivent en
// paramètre.
import type { Course, Level, Schemas } from "./api/client";
import { SUBJECTS, type Subject } from "./classrooms";
import { LEVELS } from "./levels";
import type { PackRulesLib } from "./pack-rules";

export type CourseContent = Schemas["CourseContent"];

/** Le texte lu au plus, comme un fichier de pack (PackRules.MAX_PACK_SIZE). */
export const MAX_TEXT_CHARS = 1000000;
/** Le contenu envoyé au plus, en caractères de son JSON (CourseContent::MAX_CHARS de l'API). */
export const MAX_CONTENT_CHARS = 300000;
/** Les clés d'un contenu, dans l'ordre où il est envoyé et téléchargé (les propriétés de CourseContent du contrat). */
export const CONTENT_KEYS = ["format", "lang", "meta", "documents", "worlds"] as const;
/** Les clés de la racine d'un fichier téléchargé qui ne sont pas du contenu : lues, jamais envoyées dans `content`. */
export const FILE_KEYS = ["path", "version"] as const;

/** Un chapitre lu et vérifié. `content` est null quand une erreur bloque l'envoi. */
export interface ChapterAnalysis {
  content: CourseContent | null;
  /** Le titre lu dans `meta`, même quand une erreur bloque l'envoi, ou null. */
  title: string | null;
  /** Le `path` du texte lu (gardé pour l'analyse, jamais envoyé), ou null. */
  path: string | null;
  /** La `version` du chapitre écrite dans le fichier téléchargé (la base de sa mise à jour), ou null. */
  version: number | null;
  errors: string[];
  warnings: string[];
  /** Niveau et matière lus dans `path`, s'ils sont dans les énumérations du contrat. */
  level: Level | null;
  subject: Subject | null;
  /** Exercices qui ont reçu un id (sans id, ou avec un id qui n'est pas un UUID v4). */
  addedIds: number;
  /** `format` absent du texte, ajouté à 1. */
  addedFormat: boolean;
  worlds: number;
  exercises: number;
}

/** Les clés facultatives de `meta` (CourseMeta du contrat) : à null, elles sont retirées. */
export const OPTIONAL_META_KEYS = ["color", "license", "author", "basedOn"] as const;

/** L'analyse d'un texte qui n'a pas pu être lu : cette seule erreur, rien à envoyer. */
export const failedAnalysis = (error: string): ChapterAnalysis => ({ content: null, title: null, path: null, version: null, errors: [error], warnings: [], level: null, subject: null, addedIds: 0, addedFormat: false, worlds: 0, exercises: 0 });

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Le début d'un texte qui est déjà un chapitre, sans bloc de code autour : objet ou tableau JSON, format strict. */
const STARTS_AS_CHAPTER = /^(\{|\[|\/\*|window\.registerPack)/;

/** Le texte sans le bloc de code markdown d'une réponse de LLM (```json … ```), même entouré de phrases. */
export function stripFence(text: string): string {
  const t = text.trim();
  const whole = t.match(/^```[^\n]*\n([\s\S]*?)\n?[ \t]*```$/);
  if (whole) return (whole[1] ?? "").trim();
  if (STARTS_AS_CHAPTER.test(t)) return t;
  const inner = t.match(/```[^\n]*\n([\s\S]*?)\n[ \t]*```/);
  return inner ? (inner[1] ?? "").trim() : t;
}

/** Les blocs de code markdown d'une réponse de LLM, dans l'ordre. */
function fences(text: string): string[] {
  return [...text.matchAll(/```[^\n]*\n([\s\S]*?)\n[ \t]*```/g)].map((m) => (m[1] ?? "").trim());
}

/** Un lien `#cours=` ou le contenu d'un fichier `.cours` du jeu (code compressé). */
export function isGameCode(text: string): boolean {
  const t = text.trim();
  return /#cours=/.test(t) || /^[ck]\.[A-Za-z0-9_-]+\.[a-z0-9]{1,16}$/.test(t);
}

export const GAME_CODE_REFUSED = "Les liens « #cours= » et les fichiers .cours du jeu ne s'importent pas encore ici. Collez le texte JSON du chapitre, ou choisissez son fichier .json ou .js.";

const EMPTY_TEXT = "Le texte est vide : collez le chapitre écrit par l'IA, ou choisissez son fichier.";

/** Les chapitres d'un même import au plus. */
export const MAX_CHAPTERS = 5;

/** Un chapitre lu : son objet, ou l'erreur qui empêche de le lire. */
export type ReadChapter = { pack: Record<string, unknown> } | { error: string };

/** Un texte sans bloc de code → ses chapitres : un objet JSON, un tableau JSON d'objets, ou le format strict. */
function readBlock(t: string, rules: PackRulesLib): { packs: Record<string, unknown>[] } | { error: string } {
  if (!t) return { error: EMPTY_TEXT };
  if (t.startsWith("{") || t.startsWith("[")) {
    let data: unknown;
    try {
      data = JSON.parse(t);
    } catch (e) {
      const [open, close] = t.startsWith("[") ? ["[", "]"] : ["{", "}"];
      return { error: `Le texte n'est pas du JSON valide (${(e as Error).message}). Vérifiez qu'il est complet, du « ${open} » du début au « ${close} » de la fin.` };
    }
    if (isObject(data)) return { packs: [data] };
    if (Array.isArray(data) && data.length && data.every(isObject)) return { packs: data };
    return { error: "Ce texte n'est pas un chapitre : un tableau JSON contient des chapitres, chacun entre { et }." };
  }
  if (/^(\/\*|window\.registerPack)/.test(t)) {
    try {
      const data = rules.parseStrict(t);
      return isObject(data) ? { packs: [data] } : { error: "Le fichier doit contenir un objet { … }." };
    } catch (e) {
      return { error: "Fichier de chapitre illisible : " + (e as Error).message + "." };
    }
  }
  return { error: "Ce texte n'est pas un chapitre : collez le JSON (il commence par « { ») ou le fichier .js du chapitre." };
}

/** Le texte → ses chapitres, dans l'ordre : un objet JSON, un tableau JSON de chapitres, ou plusieurs blocs de code
    successifs (un ou plusieurs chapitres chacun ; un bloc illisible donne son erreur à sa place). Une erreur qui
    empêche de lire tout le texte : `error`. */
export function readChapters(text: string, rules: PackRulesLib): { chapters: ReadChapter[] } | { error: string } {
  if (text.length > MAX_TEXT_CHARS) return { error: `Le texte est trop long (${text.length.toLocaleString("fr-FR")} caractères, ${MAX_TEXT_CHARS.toLocaleString("fr-FR")} au plus).` };
  if (isGameCode(text)) return { error: GAME_CODE_REFUSED };
  const t = (text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text).trim();
  const blocks = STARTS_AS_CHAPTER.test(t) ? [] : fences(t);
  if (blocks.length < 2) {
    const read = readBlock(stripFence(t), rules);
    return "error" in read ? read : { chapters: read.packs.map((pack) => ({ pack })) };
  }
  return {
    chapters: blocks.flatMap((b, i): ReadChapter[] => {
      const read = readBlock(b, rules);
      return "error" in read ? [{ error: `Bloc de code ${i + 1} : ${read.error}` }] : read.packs.map((pack) => ({ pack }));
    }),
  };
}

/** Le texte d'un seul chapitre → l'objet du pack, ou un message d'erreur. */
export function readText(text: string, rules: PackRulesLib): ReadChapter {
  const read = readChapters(text, rules);
  if ("error" in read) return read;
  if (read.chapters.length > 1) return { error: `Ce texte contient ${read.chapters.length} chapitres : collez-en un seul.` };
  return read.chapters[0] ?? { error: EMPTY_TEXT };
}

/** Le contenu à envoyer : `format` (1 s'il manque), `documents` (ou `letters`, son ancien nom), un id à chaque exercice
    qui n'en a pas ou dont l'id n'est pas un UUID v4 (jamais enregistré : aucune progression n'y est attachée), `path`
    et `version` retirés (FILE_KEYS), clés dans l'ordre de CONTENT_KEYS. Les autres clés de la racine sont retirées (le
    contrat les refuse), comme les champs facultatifs à null (`documents`, `letters`, OPTIONAL_META_KEYS : le contrat
    refuse null), listés dans `nulls` ; une clé obligatoire à null reste, pour l'erreur des règles des packs. */
export function normalize(pack: Record<string, unknown>, uuidRe: RegExp, uuid: () => string = () => crypto.randomUUID()): { content: Record<string, unknown>; addedIds: number; replacedIds: number; addedFormat: boolean; dropped: string[]; nulls: string[] } {
  let addedIds = 0, replacedIds = 0;
  const worlds = Array.isArray(pack.worlds)
    ? pack.worlds.map((w) => {
      if (!isObject(w) || !Array.isArray(w.exercises)) return w;
      return {
        ...w,
        exercises: w.exercises.map((e) => {
          if (!isObject(e) || (typeof e.id === "string" && uuidRe.test(e.id))) return e;
          addedIds++;
          if (e.id != null) replacedIds++;
          // l'id en premier, comme dans les packs du dépôt
          const { id: _old, ...rest } = e;
          void _old;
          return { id: uuid(), ...rest };
        }),
      };
    })
    : pack.worlds;
  const addedFormat = pack.format === undefined;
  const nulls: string[] = [];
  let meta = pack.meta;
  if (isObject(pack.meta)) {
    const kept: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(pack.meta)) {
      if (v === null && (OPTIONAL_META_KEYS as readonly string[]).includes(k)) nulls.push("meta." + k);
      else kept[k] = v;
    }
    meta = kept;
  }
  const content: Record<string, unknown> = { format: addedFormat ? 1 : pack.format, lang: pack.lang, meta };
  const renamed = pack.documents == null && pack.letters != null;
  if (pack.documents != null) content.documents = pack.documents;
  else if (renamed) content.documents = pack.letters;
  if (pack.documents === null) nulls.push("documents");
  if (pack.letters === null) nulls.push("letters");
  content.worlds = worlds;
  const dropped = Object.keys(pack).filter((k) => !(FILE_KEYS as readonly string[]).includes(k) && !(CONTENT_KEYS as readonly string[]).includes(k) && !((renamed || pack.letters === null) && k === "letters"));
  return { content, addedIds, replacedIds, addedFormat, dropped, nulls };
}

/** Niveau et matière d'un chemin `<niveau>/<matiere>/<cours>`, s'ils sont dans les énumérations du contrat. */
export function levelAndSubject(path: string | null, rules: PackRulesLib): { level: Level | null; subject: Subject | null } {
  const m = path ? rules.PATH_RE.exec(path) : null;
  const level = LEVELS.find((l) => l === m?.[1]) ?? null;
  const subject = SUBJECTS.find((s) => s === m?.[2]) ?? null;
  return { level: level && subject ? level : null, subject: level && subject ? subject : null };
}

/** Le texte d'un chapitre lu, mis en forme et vérifié par les règles des packs. */
export function analyze(text: string, rules: PackRulesLib, uuid?: () => string): ChapterAnalysis {
  const read = readText(text, rules);
  return "error" in read ? failedAnalysis(read.error) : analyzePack(read.pack, rules, uuid);
}

/** Le texte d'un ou plusieurs chapitres (readChapters) : chacun lu, mis en forme et vérifié par les règles des packs.
    Un texte illisible ou de plus de MAX_CHAPTERS chapitres : une seule analyse, en échec. Un chapitre dont le `path`
    est celui d'un chapitre précédent du texte est en erreur. */
export function analyzeAll(text: string, rules: PackRulesLib, uuid?: () => string): ChapterAnalysis[] {
  const read = readChapters(text, rules);
  if ("error" in read) return [failedAnalysis(read.error)];
  const n = read.chapters.length;
  if (n > MAX_CHAPTERS) return [failedAnalysis(`Ce texte contient ${n} chapitres : ${MAX_CHAPTERS} au plus par import. Importez les autres ensuite, ou demandez à l'IA d'en regrouper.`)];
  const first = new Map<string, number>();
  return read.chapters.map((chapter, i) => {
    if ("error" in chapter) return failedAnalysis(chapter.error);
    const a = analyzePack(chapter.pack, rules, uuid);
    if (a.path === null) return a;
    const before = first.get(a.path);
    if (before === undefined) {
      first.set(a.path, i);
      return a;
    }
    return { ...a, content: null, errors: [`même « path » que le chapitre ${before + 1} (${a.path}) : chaque chapitre a le sien`, ...a.errors] };
  });
}

/** Un chapitre lu, mis en forme et vérifié par les règles des packs. */
export function analyzePack(pack: Record<string, unknown>, rules: PackRulesLib, uuid?: () => string): ChapterAnalysis {
  const path = typeof pack.path === "string" ? pack.path : null;
  const version = Number.isInteger(pack.version) && (pack.version as number) >= 1 ? (pack.version as number) : null;
  const { content, addedIds, replacedIds, addedFormat, dropped, nulls } = normalize(pack, rules.UUID_RE, uuid);
  const errors: string[] = [];
  const warnings: string[] = dropped.map((k) => `clé « ${k} » inconnue, retirée (seulement ${CONTENT_KEYS.join(", ")})`);
  for (const k of nulls) warnings.push(`clé « ${k} » vide (null), retirée`);
  if (pack.version !== undefined && version === null) warnings.push("clé « version » ignorée : ce n'est pas un nombre entier positif (gardez celle du fichier téléchargé)");
  if (replacedIds) warnings.push(replacedIds > 1 ? `${replacedIds} ids d'exercice remplacés (un id d'exercice est un UUID v4, ajouté à l'import)` : "1 id d'exercice remplacé (un id d'exercice est un UUID v4, ajouté à l'import)");
  const err = (m: string) => { errors.push(m); };
  const warn = (m: string) => { warnings.push(m); };
  rules.checkFormat(content.format, err);
  rules.checkLang(content.lang, err);
  rules.validateMeta(content.meta, err);
  rules.validateContent(content, err, warn);
  if (Array.isArray(content.documents) && content.documents.length > 100) err("100 documents au plus");
  const size = JSON.stringify(content).length;
  if (size > MAX_CONTENT_CHARS) err(`chapitre trop gros (${size.toLocaleString("fr-FR")} caractères, ${MAX_CONTENT_CHARS.toLocaleString("fr-FR")} au plus)`);
  const worlds = Array.isArray(content.worlds) ? content.worlds : [];
  const exercises = worlds.reduce((n: number, w) => n + (isObject(w) && Array.isArray(w.exercises) ? w.exercises.length : 0), 0);
  return {
    content: errors.length ? null : (content as unknown as CourseContent),
    title: isObject(pack.meta) && typeof pack.meta.title === "string" && pack.meta.title.trim() ? pack.meta.title : null,
    path,
    version,
    errors,
    warnings,
    ...levelAndSubject(path, rules),
    addedIds,
    addedFormat,
    worlds: worlds.length,
    exercises,
  };
}

/** Une mise à jour depuis un texte sans `version` : la base est la version affichée, pas celle du téléchargement. */
export const NO_VERSION_WARNING = "Ce texte n'a pas de « version » : si un autre adulte a modifié le chapitre depuis votre téléchargement, ses changements seront remplacés. Repartez du fichier téléchargé pour l'éviter.";

/** Le chapitre de la liste dont le chemin est `path` (`<niveau>/<matiere>/perso-<id>`), ou null. */
export function knownCourse<T extends Pick<Course, "path">>(path: string | null, courses: T[]): T | null {
  return path ? courses.find((c) => c.path === path) ?? null : null;
}

/** « Les fractions — 5e » → « les-fractions-5e » (60 caractères au plus). */
export function slug(title: string): string {
  const s = title.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");
  return s || "chapitre";
}

/** Le fichier à télécharger : le chapitre en JSON indenté, avec son chemin et sa version (`path`, `version`, `format`,
    `lang`, `meta`, `documents`, `worlds`), lisible par une IA qui le modifie. Réimporté, `version` sert de base à la
    mise à jour : les changements faits par un autre adulte depuis le téléchargement donnent un conflit. */
export function download(course: Pick<Schemas["CourseDetail"], "path" | "version" | "content">): { name: string; text: string } {
  const c = course.content;
  const data: Record<string, unknown> = { path: course.path, version: course.version, format: c.format, lang: c.lang, meta: c.meta };
  if (c.documents !== undefined) data.documents = c.documents;
  data.worlds = c.worlds;
  return { name: slug(c.meta.title) + ".json", text: JSON.stringify(data, null, 2) + "\n" };
}

/** Les mondes d'un contenu, pour le résumé d'un chapitre : titre, nombre d'exercices, boss (dernier monde, dès 2). */
export function worldsSummary(content: CourseContent): { id: string; title: string; exercises: number; boss: boolean }[] {
  return content.worlds.map((w, i, all) => ({ id: String(w.id), title: w.title, exercises: w.exercises.length, boss: all.length >= 2 && i === all.length - 1 }));
}
