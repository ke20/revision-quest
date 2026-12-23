// @ts-check
/* Révision Quest — course editor: the draft (pack being written + its id parts) and the operations of the plan
   (add, duplicate, delete, move worlds and exercises). Pure data: no DOM, no browser global (unit-tested in Node). */
import { emptyExercise, newExerciseId } from "./templates.js";
import { slugify } from "./text.js";

/** The format of a pack without the key `format`, whatever the current one (PackRules.FORMAT). */
var FORMAT_WHEN_MISSING = 1;
export var DEFAULT_COLOR = "#7C3AED";
var WORLD_COLORS = ["#7C3AED", "#2563EB", "#059669", "#D97706", "#DC2626", "#DB2777", "#0891B2", "#4F46E5"];
var WORLD_ICONS = ["🌱", "🧭", "🧩", "🚀", "🏔️", "🏆", "🌟", "🎯"];

/** Deep copy of plain data. @template T @param {T} v @returns {T} */
export function clone(v) { return JSON.parse(JSON.stringify(v)); }

/** @param {unknown} v @returns {v is Record<string, any>} */
function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }

/** A world id not used yet: the smallest number above the numeric ids (texts ids are kept as they are).
    @param {World[]} worlds @returns {number} */
export function nextWorldId(worlds) {
  var used = worlds.map(function (w) { return String(w && w.id); });
  var n = worlds.reduce(function (m, w) { return w && typeof w.id === "number" && w.id > m ? w.id : m; }, 0) + 1;
  while (used.indexOf(String(n)) !== -1) n++;
  return n;
}

/** A new world (title « Nouveau monde », colour and icon taken in turn), with an empty lesson. @param {World[]} worlds @returns {World} */
export function newWorld(worlds) {
  var i = worlds.length;
  return {
    id: nextWorldId(worlds), title: "Nouveau monde", subtitle: "", icon: WORLD_ICONS[i % WORLD_ICONS.length],
    color: WORLD_COLORS[i % WORLD_COLORS.length], lesson: { title: "", points: [""], examples: [""] }, exercises: []
  };
}

/** @param {number | undefined} format the current one (PackRules.FORMAT) @returns {EdPack} */
export function emptyPack(format) {
  return { path: "", format: format, lang: "fr", meta: { title: "", description: "", icon: "📘", color: DEFAULT_COLOR }, worlds: [newWorld([])] };
}

/** @param {number | undefined} format see emptyPack @returns {EdDraft} */
export function newDraft(format) {
  return { v: 1, pack: emptyPack(format), level: "", subject: "", slug: "", autoSlug: true, locked: false };
}

/** Nothing worth keeping: no course title or description, and every world is still as created (default title,
    empty lesson, no exercise). @param {EdDraft} d */
export function isBlank(d) {
  var m = d.pack.meta;
  /** @param {unknown} v */
  var empty = function (v) { return !String(v == null ? "" : v).trim(); };
  /** @param {unknown} list */
  var emptyList = function (list) { return !Array.isArray(list) || list.every(empty); };
  return empty(m.title) && empty(m.description) && d.pack.worlds.every(function (w) {
    var L = w && w.lesson;
    return !w || ((empty(w.title) || w.title === "Nouveau monde") && empty(w.subtitle) &&
      (!Array.isArray(w.exercises) || !w.exercises.length) &&
      (!L || typeof L !== "object" || (empty(L.title) && emptyList(L.points) && emptyList(L.examples))));
  });
}

/** pack.path = <niveau>/<matiere>/<cours> from the draft fields. @param {EdDraft} d */
export function syncPath(d) {
  d.pack.path = [d.level, d.subject, d.slug].join("/");
}

/** The course title; the id follows it until the author changes the id or downloads the file.
    @param {EdDraft} d @param {string} title */
export function setTitle(d, title) {
  d.pack.meta.title = title;
  if (d.autoSlug && !d.locked) { d.slug = slugify(title); syncPath(d); }
}

/** The exercise with a new id, first in the exercise (a copy, or an exercise that had none). @param {any} e @returns {any} */
function withNewId(e) {
  /** @type {Record<string, unknown>} */
  var out = { id: newExerciseId() };
  Object.keys(e).forEach(function (k) { if (k !== "id") out[k] = e[k]; });
  return out;
}

/** Any data (an opened file, a stored draft) → a pack the forms can show. What is not understood is kept as it is
    (the checks report it); only the containers the forms need are created. An exercise without id gets one (an id is
    never changed once given: players' detailed mistakes point to it). @param {any} raw @returns {EdPack} */
export function normalizePack(raw) {
  var p = isObj(raw) ? raw : {};
  if (!isObj(p.meta)) p.meta = {};
  ["title", "description", "icon"].forEach(function (k) { if (typeof p.meta[k] !== "string") p.meta[k] = ""; });
  if (typeof p.path !== "string") p.path = "";
  if (p.format === undefined) p.format = FORMAT_WHEN_MISSING;
  if (typeof p.lang !== "string") p.lang = "fr";
  if (!Array.isArray(p.worlds)) p.worlds = [];
  p.worlds = p.worlds.map(/** @param {any} w */ function (w) {
    var world = isObj(w) ? w : {};
    if (!Array.isArray(world.exercises)) world.exercises = [];
    world.exercises = world.exercises.map(/** @param {any} e */ function (e) {
      if (!isObj(e)) return withNewId({ type: "" });
      return e.id == null ? withNewId(e) : e;
    });
    return world;
  });
  return /** @type {EdPack} */ (p);
}

/** A draft around a pack read from a file or copied from an official chapter. Its id parts come from its path;
    a pack that already has a full id keeps it (locked): changing it would lose the players' progress.
    @param {any} raw @returns {EdDraft} */
export function draftFromPack(raw) {
  var pack = normalizePack(raw);
  var seg = String(pack.path).split("/");
  var full = /^[a-z0-9-]{1,30}\/[a-z0-9-]{1,30}\/[a-z0-9-]{1,60}$/.test(pack.path);
  var d = /** @type {EdDraft} */ ({
    v: 1, pack: pack, level: seg[0] || "", subject: seg[1] || "", slug: slugify(seg.slice(2).join("-")),
    autoSlug: !full, locked: full
  });
  syncPath(d);
  return d;
}

/** A draft read back from localStorage (any shape) → a usable draft, or null. @param {any} raw @returns {EdDraft | null} */
export function restoreDraft(raw) {
  if (!isObj(raw) || raw.v !== 1 || !isObj(raw.pack)) return null;
  /** @param {unknown} v */
  var str = function (v) { return typeof v === "string" ? v : ""; };
  var d = /** @type {EdDraft} */ ({
    v: 1, pack: normalizePack(raw.pack), level: str(raw.level), subject: str(raw.subject), slug: slugify(str(raw.slug)),
    autoSlug: raw.autoSlug !== false, locked: raw.locked === true
  });
  syncPath(d);
  return d;
}

/* ---------- plan operations (return the index of the node to select) ---------- */

/** Move list[i] by d (-1 up, +1 down). Returns its new index (the same one at an end).
    @param {unknown[]} list @param {number} i @param {number} d */
export function move(list, i, d) {
  var j = i + d;
  if (i < 0 || i >= list.length || j < 0 || j >= list.length) return i;
  var x = list[i];
  list[i] = list[j];
  list[j] = x;
  return j;
}

/** Drag and drop in the plan: list[from] goes to the place before list[at] (at = list.length: at the end).
    Returns its new index. @param {unknown[]} list @param {number} from @param {number} at */
export function moveTo(list, from, at) {
  if (from < 0 || from >= list.length || at < 0 || at > list.length) return from;
  var x = list.splice(from, 1)[0];
  var to = at > from ? at - 1 : at;
  list.splice(to, 0, x);
  return to;
}

/** An exercise dropped in the plan, in its world or in another one: worlds[w].exercises[e] goes before
    worlds[w2].exercises[at] (at = its length: at the end). Returns where it is now.
    @param {EdPack} pack @param {number} w @param {number} e @param {number} w2 @param {number} at @returns {{ w: number, e: number }} */
export function moveExercise(pack, w, e, w2, at) {
  var from = pack.worlds[w], into = pack.worlds[w2];
  if (!from || !into || e < 0 || e >= from.exercises.length || at < 0 || at > into.exercises.length) return { w: w, e: e };
  if (w === w2) return { w: w, e: moveTo(from.exercises, e, at) };
  var x = from.exercises.splice(e, 1)[0];
  into.exercises.splice(at, 0, x);
  return { w: w2, e: at };
}

/** @param {EdPack} pack */
export function addWorld(pack) {
  pack.worlds.push(newWorld(pack.worlds));
  return pack.worlds.length - 1;
}

/** A copy right after the world, with a new id. @param {EdPack} pack @param {number} i */
export function duplicateWorld(pack, i) {
  var copy = clone(pack.worlds[i]);
  copy.id = nextWorldId(pack.worlds);
  copy.exercises = copy.exercises.map(withNewId); // a copy is another exercise: never the id of the original
  copy.title = String(copy.title || "") + " (copie)";
  pack.worlds.splice(i + 1, 0, copy);
  return i + 1;
}

/** Returns the index to select after it (the previous world, or -1 when none is left). @param {EdPack} pack @param {number} i */
export function deleteWorld(pack, i) {
  pack.worlds.splice(i, 1);
  return Math.min(i, pack.worlds.length - 1);
}

/** @param {World} world @param {string} type */
export function addExercise(world, type) {
  world.exercises.push(emptyExercise(type));
  return world.exercises.length - 1;
}

/** @param {World} world @param {number} i */
export function duplicateExercise(world, i) {
  world.exercises.splice(i + 1, 0, withNewId(clone(world.exercises[i])));
  return i + 1;
}

/** @param {World} world @param {number} i */
export function deleteExercise(world, i) {
  world.exercises.splice(i, 1);
  return Math.min(i, world.exercises.length - 1);
}

/* ---------- texts to read (documents) ---------- */

/** The texts to read of the pack: documents, or letters (old name) in an opened file; documents is created when
    there are none. @param {EdPack} pack @returns {PackDocument[]} */
export function docsOf(pack) {
  if (Array.isArray(pack.documents)) return pack.documents;
  if (Array.isArray(pack.letters)) return pack.letters;
  pack.documents = [];
  return pack.documents;
}

/** Exercises that show the document with this id (docId, or letterId: the old name). @param {EdPack} pack @param {unknown} id */
export function docUses(pack, id) {
  var n = 0;
  pack.worlds.forEach(function (w) {
    w.exercises.forEach(function (e) { if (e.docId === id || /** @type {any} */ (e).letterId === id) n++; });
  });
  return n;
}

/** A new empty text to read, with an id not used yet (« texte-1 », « texte-2 »…). Returns its index. @param {EdPack} pack */
export function addDocument(pack) {
  var docs = docsOf(pack);
  var used = docs.map(function (d) { return String(d && d.id); });
  var n = docs.length + 1;
  while (used.indexOf("texte-" + n) !== -1) n++;
  docs.push({ id: "texte-" + n, title: "", from: "", text: "" });
  return docs.length - 1;
}

/** Deletes a text to read; the exercises that showed it no longer show any text. Returns the index to select after it
    (the previous text, or -1 when none is left). @param {EdPack} pack @param {number} i */
export function deleteDocument(pack, i) {
  var docs = docsOf(pack);
  var id = docs[i] && docs[i].id;
  docs.splice(i, 1);
  pack.worlds.forEach(function (w) {
    w.exercises.forEach(function (e) {
      if (e.docId === id) delete e.docId;
      if (/** @type {any} */ (e).letterId === id) delete /** @type {any} */ (e).letterId;
    });
  });
  return Math.min(i, docs.length - 1);
}
