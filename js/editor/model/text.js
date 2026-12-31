// @ts-check
/* Révision Quest — course editor: plain text helpers (no DOM, no browser global: unit-tested in Node). */

/** Course id from a title: lower case, no accents, digits and dashes only (packs/README.md § 0), 60 characters max.
    @param {unknown} text @param {number} [max] @returns {string} */
export function slugify(text, max) {
  var s = String(text == null ? "" : text).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return s.slice(0, max || 60).replace(/-+$/, "");
}

var LEAD = /^([«“¿¡]+)(.+)$/;
var TRAIL = /^(.+?)([.,;:!?…»”]+)$/;

/** A sentence → its labels, split like the packs do: at spaces, punctuation at the end (or « at the start) of a
    word on its own label. Apostrophes, hyphens and decimal commas stay inside the word (« l'arbre », « 0,75 »).
    @param {unknown} sentence @returns {string[]} */
export function splitWords(sentence) {
  /** @type {string[]} */
  var out = [];
  String(sentence == null ? "" : sentence).split(/\s+/).forEach(function (chunk) {
    if (!chunk) return;
    var lead = LEAD.exec(chunk);
    if (lead) { out.push(lead[1]); chunk = lead[2]; }
    var trail = TRAIL.exec(chunk);
    if (trail) out.push(trail[1], trail[2]);
    else out.push(chunk);
  });
  return out;
}

/** Labels back to a sentence the author can edit (splitWords gives the same labels back). @param {unknown} words */
export function joinWords(words) {
  return Array.isArray(words) ? words.map(String).join(" ") : "";
}

/** A short one-line excerpt (plan labels). @param {unknown} text @param {number} max */
export function excerpt(text, max) {
  var s = String(text == null ? "" : text).replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  return s.length > max ? s.slice(0, max - 1) + "…" : s;
}

/** Several blanks in a fill sentence (a fraction to complete counts as one): one answer per ___ (js/core/pack-rules.js).
    @param {unknown} sentence @returns {boolean} */
export function severalBlanks(sentence) {
  var units = 0;
  var rest = String(sentence || "").replace(/fraction\(([^()/\n]*)\/([^()/\n]*)\)/g, function (m, a, b) {
    if ((a + b).indexOf("___") < 0) return m;
    units++;
    return " ";
  });
  return units + rest.split("___").length - 1 > 1;
}

/** The answers of a fill as the pack writes them, for its sentence. In the editor « | » separates the answers accepted
    for one blank: with several blanks, an entry holding « | » becomes the list of its box (one answer alone stays a
    text); with one blank, every answer is a line of its own (a list and « | » are spread over several lines). No « | »
    is left, no answer is lost. @param {unknown} sentence @param {unknown[]} answers @returns {Array<string | string[]>} */
export function fillAnswers(sentence, answers) {
  /** @param {unknown} v @returns {string[]} */
  var split = function (v) {
    var s = String(v == null ? "" : v);
    return s.indexOf("|") < 0 ? [s] : s.split("|").map(function (x) { return x.trim(); }).filter(Boolean);
  };
  /** @param {unknown} entry @returns {string[]} */
  var spread = function (entry) {
    return (Array.isArray(entry) ? entry : [entry]).reduce(function (/** @type {string[]} */ out, v) { return out.concat(split(v)); }, []);
  };
  if (severalBlanks(sentence)) {
    return answers.map(function (entry) { var list = spread(entry); return list.length === 1 ? list[0] : list; });
  }
  return answers.reduce(function (/** @type {string[]} */ out, entry) { return out.concat(spread(entry)); }, []);
}
