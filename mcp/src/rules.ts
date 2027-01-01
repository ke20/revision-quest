// Les règles des packs du jeu (js/core/pack-rules.js, CommonJS) chargées telles quelles, et la vérification d'un
// contenu de chapitre faite par l'import de /suivi (analyzePack et normalize de app/src/chapter-import.ts, reproduits
// ici : ces fonctions TypeScript importent des modules sans extension que Node ne résout pas). Les constantes
// communes sont comparées à celles de /suivi par tests/sync.test.ts.
import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

/** Un message d'erreur (bloquant) ou de conseil. */
export type Report = (message: string) => void;

/** La partie de PackRules dont le serveur se sert. */
export interface PackRulesLib {
  FORMAT: number;
  PATH_RE: RegExp;
  WORLD_ID_RE: RegExp;
  UUID_RE: RegExp;
  TYPES: string[];
  BOSS_MIN: number;
  BOSS_MAX: number;
  checkPath(path: unknown, err: Report): boolean;
  checkFormat(format: unknown, err: Report): void;
  checkLang(lang: unknown, err: Report): void;
  validateMeta(meta: unknown, err: Report): boolean;
  validateContent(pack: unknown, err: Report, warn: Report, opts?: { requireIds?: boolean }): unknown;
}

const require = createRequire(import.meta.url);
export const rules = require("../../js/core/pack-rules.js") as PackRulesLib;

interface LevelsSubjects {
  levels: { id: string; label: string }[];
  subjects: { id: string; label: string }[];
}
const catalog = JSON.parse(readFileSync(new URL("../../packs/levels-subjects.json", import.meta.url), "utf8")) as LevelsSubjects;
/** Les niveaux et les matières des chapitres (packs/levels-subjects.json, les énumérations du contrat). */
export const LEVELS: string[] = catalog.levels.map((l) => l.id);
export const SUBJECTS: string[] = catalog.subjects.map((s) => s.id);

/** Le contenu envoyé au plus, en caractères de son JSON (MAX_CONTENT_CHARS de /suivi, CourseContent::MAX_CHARS de l'API). */
export const MAX_CONTENT_CHARS = 300000;
/** Les documents d'un chapitre au plus (maxItems du contrat). */
export const MAX_DOCUMENTS = 100;
/** Les clés d'un contenu, dans l'ordre où il est envoyé (CONTENT_KEYS de /suivi). */
export const CONTENT_KEYS = ["format", "lang", "meta", "documents", "worlds"] as const;
/** Les clés de la racine d'un fichier téléchargé qui ne sont pas du contenu (FILE_KEYS de /suivi). */
export const FILE_KEYS = ["path", "version"] as const;
/** Les clés facultatives de `meta` : à null, elles sont retirées (OPTIONAL_META_KEYS de /suivi). */
export const OPTIONAL_META_KEYS = ["color", "license", "author", "basedOn"] as const;

export type Json = Record<string, unknown>;
export const isObject = (v: unknown): v is Json => !!v && typeof v === "object" && !Array.isArray(v);

/** Le contenu d'un chapitre, tel que l'API le reçoit. */
export interface Content {
  format: number;
  lang: unknown;
  meta: unknown;
  documents?: unknown[];
  worlds: unknown[];
}

/** Un contenu mis en forme comme à l'import de /suivi (`normalize`) : `format` (1 s'il manque), `documents` (ou
    `letters`, son ancien nom), un id à chaque exercice qui n'en a pas ou dont l'id n'est pas un UUID v4, `path` et
    `version` retirés, clés dans l'ordre de CONTENT_KEYS, autres clés de la racine et champs facultatifs à null retirés.
    `reuse` propose un id pour un exercice sans id (celui qu'il avait dans le brouillon), pris seulement s'il est libre. */
export function normalize(pack: Json, uuid: () => string = randomUUID, reuse?: (world: unknown, exercise: Json) => string | null): { content: Content; addedIds: number; replacedIds: number; reusedIds: number; addedFormat: boolean; dropped: string[]; nulls: string[] } {
  let addedIds = 0, replacedIds = 0, reusedIds = 0;
  const taken = new Set<string>();
  if (Array.isArray(pack.worlds)) {
    for (const w of pack.worlds) {
      if (!isObject(w) || !Array.isArray(w.exercises)) continue;
      for (const e of w.exercises) if (isObject(e) && typeof e.id === "string" && rules.UUID_RE.test(e.id)) taken.add(e.id);
    }
  }
  const worlds = Array.isArray(pack.worlds)
    ? pack.worlds.map((w) => {
      if (!isObject(w) || !Array.isArray(w.exercises)) return w;
      return {
        ...w,
        exercises: w.exercises.map((e) => {
          if (!isObject(e) || (typeof e.id === "string" && rules.UUID_RE.test(e.id))) return e;
          const { id: old, ...rest } = e;
          const again = old == null && reuse ? reuse(w.id, rest) : null;
          let id: string;
          if (again && !taken.has(again)) {
            reusedIds++;
            id = again;
          } else {
            addedIds++;
            if (old != null) replacedIds++;
            id = uuid();
          }
          taken.add(id);
          // l'id en premier, comme dans les packs du dépôt
          return { id, ...rest };
        }),
      };
    })
    : pack.worlds;
  const addedFormat = pack.format === undefined;
  const nulls: string[] = [];
  let meta = pack.meta;
  if (isObject(pack.meta)) {
    const kept: Json = {};
    for (const [k, v] of Object.entries(pack.meta)) {
      if (v === null && (OPTIONAL_META_KEYS as readonly string[]).includes(k)) nulls.push("meta." + k);
      else kept[k] = v;
    }
    meta = kept;
  }
  const content: Json = { format: addedFormat ? rules.FORMAT : pack.format, lang: pack.lang, meta };
  const renamed = pack.documents == null && pack.letters != null;
  if (pack.documents != null) content.documents = pack.documents;
  else if (renamed) content.documents = pack.letters;
  if (pack.documents === null) nulls.push("documents");
  if (pack.letters === null) nulls.push("letters");
  content.worlds = worlds;
  const dropped = Object.keys(pack).filter((k) => !(FILE_KEYS as readonly string[]).includes(k) && !(CONTENT_KEYS as readonly string[]).includes(k) && !((renamed || pack.letters === null) && k === "letters"));
  return { content: content as unknown as Content, addedIds, replacedIds, reusedIds, addedFormat, dropped, nulls };
}

/** Le résultat de la vérification d'un contenu. `missing` : les erreurs de manque de contenu (tolérées pendant
    l'écriture), `errors` : les autres (erreurs de forme, refusées tout de suite). */
export interface Check {
  errors: string[];
  missing: string[];
  warnings: string[];
}

/* Les erreurs de manque de contenu : un chapitre sans monde, un monde sans exercice, un contrôle final (boss) qui n'a
   pas encore assez de questions ou pas encore écrit (FINAL_TEST_MISSING). Messages de js/core/pack-rules.js (validateContent), reconnus ici. */
const MISSING = [
  /^worlds doit être un tableau non vide$/,
  /^monde \d+ : exercises doit être un tableau non vide$/,
];
const BOSS_COUNT = /^monde \d+ \(boss\) : (\d+) exercices, il en faut \d+ à \d+/;
const BOSS_POOL = /^monde \d+ \(boss\) : \d+ questions dans la réserve, il en faut au moins draw/;

/** L'erreur d'un chapitre de 2 mondes ou plus dont le dernier monde n'est pas encore le contrôle final. */
export const FINAL_TEST_MISSING = "contrôle final manquant : dès 2 mondes, le dernier monde est le contrôle final, de 10 à 20 exercices question sans hint (ajoute-le en dernier)";

/** Un chapitre de 2 mondes ou plus dont le dernier monde a un exercice qui n'est pas une question : ce monde est un
    monde ordinaire, le contrôle final n'est pas encore écrit. */
export function withoutFinalTest(content: Content): boolean {
  const last = content.worlds.length >= 2 ? content.worlds[content.worlds.length - 1] : null;
  return isObject(last) && Array.isArray(last.exercises) && last.exercises.some((e) => isObject(e) && e.type !== "question");
}

/** Un chapitre de 2 mondes ou plus dont le dernier monde est un contrôle final commencé : des questions seulement, au
    moins une. Un monde ajouté sans position se place alors juste avant lui. */
export function hasFinalTest(content: Content): boolean {
  const last = content.worlds.length >= 2 ? content.worlds[content.worlds.length - 1] : null;
  return isObject(last) && Array.isArray(last.exercises) && last.exercises.length > 0 && last.exercises.every((e) => isObject(e) && e.type === "question");
}

/** Une erreur de manque de contenu : ajouter des mondes, des exercices ou des questions la fait disparaître. */
export function isMissing(message: string): boolean {
  if (message === FINAL_TEST_MISSING) return true;
  if (MISSING.some((re) => re.test(message)) || BOSS_POOL.test(message)) return true;
  const boss = BOSS_COUNT.exec(message);
  return !!boss && Number(boss[1]) < rules.BOSS_MIN;
}

/** Une valeur qui contient le caractère nul, dans un texte ou une clé. */
function hasNul(v: unknown): boolean {
  if (typeof v === "string") return v.includes("\0");
  if (Array.isArray(v)) return v.some(hasNul);
  if (isObject(v)) return Object.entries(v).some(([k, x]) => k.includes("\0") || hasNul(x));
  return false;
}

/** Les contrôles de l'import de /suivi (analyzePack) sur un contenu déjà mis en forme : format, langue, meta, règles
    des packs (sans exiger d'id), 100 documents au plus, 300 000 caractères au plus, plus le caractère nul que l'API
    refuse (400). */
export function check(content: Content): Check {
  let all: string[] = [];
  let warnings: string[] = [];
  const err = (m: string) => { all.push(m); };
  const warn = (m: string) => { warnings.push(m); };
  rules.checkFormat(content.format, err);
  rules.checkLang(content.lang, err);
  rules.validateMeta(content.meta, err);
  rules.validateContent(content, err, warn);
  if (Array.isArray(content.documents) && content.documents.length > MAX_DOCUMENTS) err(`${MAX_DOCUMENTS} documents au plus`);
  const text = JSON.stringify(content);
  if (text.length > MAX_CONTENT_CHARS) err(`chapitre trop gros (${text.length.toLocaleString("fr-FR")} caractères, ${MAX_CONTENT_CHARS.toLocaleString("fr-FR")} au plus)`);
  if (hasNul(content)) err("caractère nul (\\u0000) interdit dans un chapitre");
  if (withoutFinalTest(content)) {
    // le dernier monde a d'autres exercices que des questions : c'est un monde ordinaire, le contrôle final manque
    const boss = `monde ${content.worlds.length} (boss)`;
    all = all.filter((m) => !m.startsWith(boss)).concat(FINAL_TEST_MISSING);
    warnings = warnings.filter((m) => !m.startsWith(boss));
  }
  return { errors: all.filter((m) => !isMissing(m)), missing: all.filter(isMissing), warnings };
}

/** Le chemin d'un nouveau chapitre : `<niveau>/<matiere>/perso-<uuid>` (le serveur fixe le définitif à la création). */
export const newPath = (level: string, subject: string, uuid: () => string = randomUUID): string => `${level}/${subject}/perso-${uuid()}`;
