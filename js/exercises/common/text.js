/* Révision Quest — UI texts (T) and rich text: escaping, fraction(a/b), **bold**, [[word|translation]], French glosses, lists,
   normalisation.
   Part of window.Exercises, built by js/exercises/exercises.js (loaded last). */
// @ts-check
(/** @param {ExercisesParts} X */ function (X) {
  "use strict";

  /** @param {string} key @param {...unknown} args values passed to the text's function @returns {string} */
  function T(key, ...args) {
    if (window.I18N) return window.I18N.t(key, ...args);
    return key;
  }

  /* ---------- helpers ---------- */

  /** @param {unknown} s @returns {string} */
  function escapeHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* Language packs (en / es): a French translation "(…)" written after a sentence is shown smaller and not bold,
     so the language being learnt stands out. [[word|translation]] is skipped (its bubble text may hold "(e)"),
     and so are short groups like "(e)" or "(s)" on their own. */
  var FR_GLOSS = /\[\[[^\]]*\]\]|\(((?:[^()]|\([^()]*\)){3,})\)/g; // one level of nesting: "(Mon ami(e) est là.)"
  function isLanguagePack() {
    var l = window.I18N && window.I18N.lang ? window.I18N.lang() : "fr";
    return l === "en" || l === "es";
  }

  /* fraction(a/b): a fraction written on two lines (numerator, bar, denominator). Each part is short, not blank, without
     "/", "(", ")" nor a line break; spaces around it are dropped. A bare "20/100" stays as written. Same syntax as
     js/core/pack-rules.js (FRACTION). */
  var FRAC_PART = "[^\\s/()]+(?:[^\\S\\n]+[^\\s/()]+)*"; // words separated by spaces
  var SP = "[^\\S\\n]*"; // spaces, not a line break
  var FRACTION = new RegExp("fraction\\(" + SP + "(" + FRAC_PART + ")" + SP + "/" + SP + "(" + FRAC_PART + ")" + SP + "\\)", "g");
  // a fraction already turned into HTML by rich(), before the other markup is applied (its parts hold no tag yet)
  var FRAC_HTML = /<span class="frac"><span class="frac-num">([^<]*)<\/span><span class="frac-sep">\/<\/span><span class="frac-den">([^<]*)<\/span><\/span>/g;

  /** The HTML of a fraction (num and den: escaped text). The "/" is hidden on screen, read by
      screen readers and kept when the text is copied. @param {string} num @param {string} den @returns {string} */
  function fracHtml(num, den) {
    return '<span class="frac"><span class="frac-num">' + num + '</span><span class="frac-sep">/</span><span class="frac-den">' + den + "</span></span>";
  }

  /** An answer written fraction(a/b) and nothing else → { num, den }; else null. @param {unknown} answer
      @returns {{ num: string, den: string } | null} */
  function answerFraction(answer) {
    var m = new RegExp("^\\s*" + FRACTION.source + "\\s*$").exec(String(answer == null ? "" : answer));
    return m ? { num: m[1], den: m[2] } : null;
  }

  /** A typed text with its whole-number fractions "a/b" drawn on two lines (escaped), or "" when it has none. A date
      (14/07/1789) is left as typed. Only a visual help under a text box. @param {string} text @returns {string} */
  function typedFractions(text) {
    var found = false;
    var s = escapeHtml(text).replace(/(^|[^\d/])(\d+)[^\S\n]*\/[^\S\n]*(\d+)(?![\d/])/g, function (_, before, num, den) {
      found = true;
      return before + fracHtml(num, den);
    });
    return found ? s : "";
  }

  /** The fraction with a blank (___ as its numerator, its denominator or both) of a fill sentence, or null.
      num / den: the part written in the sentence, or null for a blank to type.
      @param {string} sentence @returns {FractionBlank | null} */
  function fractionBlank(sentence) {
    var s = String(sentence == null ? "" : sentence), re = new RegExp(FRACTION.source, "g"), m;
    while ((m = re.exec(s))) {
      if (m[1] === "___" || m[2] === "___") {
        return { before: s.slice(0, m.index), after: s.slice(m.index + m[0].length), num: m[1] === "___" ? null : m[1], den: m[2] === "___" ? null : m[2] };
      }
    }
    return null;
  }

  /** The parts of a fill sentence, in reading order: text, a word blank ({ blank: true }), or a fraction with blank
      parts ({ num, den }, null for a part to type). A fraction without a blank stays in the text.
      @param {string} sentence @returns {FillPart[]} */
  function fillParts(sentence) {
    var s = String(sentence == null ? "" : sentence), re = new RegExp(FRACTION.source, "g"), last = 0, m;
    /** @type {FillPart[]} */
    var out = [];
    /** @param {string} t */
    var text = function (t) {
      t.split("___").forEach(function (piece, i) {
        if (i) out.push({ blank: true });
        if (piece) out.push({ text: piece });
      });
    };
    while ((m = re.exec(s))) {
      if (m[1] !== "___" && m[2] !== "___") continue;
      text(s.slice(last, m.index));
      out.push({ num: m[1] === "___" ? null : m[1], den: m[2] === "___" ? null : m[2] });
      last = m.index + m[0].length;
    }
    text(s.slice(last));
    return out;
  }

  /** Number of blanks of a fill sentence: 1 for a single ___ or a single fraction to complete (its answers are whole
      answers), else every ___ is a box with its own answer. @param {string} sentence @returns {number} */
  function fillUnits(sentence) {
    return fillParts(sentence).filter(function (p) { return !("text" in p); }).length;
  }

  /** A fill sentence with its boxes filled in reading order (values[i] for the i-th ___), fractions kept fraction(a/b).
      @param {string} sentence @param {string[]} values @returns {string} */
  function fillCompleted(sentence, values) {
    var k = 0;
    var take = function () { var v = values[k++]; return String(v == null ? "" : v).trim(); };
    return fillParts(sentence).map(function (p) {
      if ("text" in p) return p.text;
      if ("blank" in p) return take();
      var num = p.num == null ? take() : p.num;
      return "fraction(" + num + "/" + (p.den == null ? take() : p.den) + ")";
    }).join("");
  }

  /** Escape, then fraction(a/b), **bold** and [[word|translation]] (and, in language packs, the French "(…)" glosses).
      @param {string} text @returns {string} */
  function rich(text) {
    var s = escapeHtml(text).replace(FRACTION, function (_, num, den) { return fracHtml(num, den); });
    if (isLanguagePack()) {
      s = s.replace(FR_GLOSS, function (m, inner) {
        return inner && /[A-Za-zÀ-ÿ]/.test(inner) ? '<span class="tr-fr">(' + inner + ")</span>" : m;
      });
    }
    s = s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, function (_, word, tr) {
      tr = tr.replace(FRAC_HTML, "$1/$2"); // the bubble shows plain text: a fraction there reads "a/b"
      return '<span class="tr" tabindex="0" role="button" data-tr="' + tr + '">' + word + "</span>";
    });
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    return lines(s);
  }

  var COLS_MIN_ITEMS = 4, COLS_MAX_CHARS = 14, BULLET = /^\s*- (.*)$/, STEP = /^\s*(\d{1,2}[.)]) (.*)$/;
  /** @typedef {{ mark: string, text: string, items: string[] }} RichStep */
  /** @typedef {{ text?: string, items?: string[], steps?: RichStep[] }} RichBlock */
  /** Line breaks → <br>; consecutive lines starting with "- " → a bullet list (to air out several examples).
      A list of 4 short items or more (words, units) goes on 2 columns, filled top to bottom. A list followed by more
      text gets a gap below it (rich-more), so the next line does not read as one more item.
      Consecutive lines starting with "1. ", "2. "… → numbered steps (from 2 steps; a lone "1. …" line stays as written).
      A "- " line under a step is a bullet list inside that step.
      @param {string} s @returns {string} */
  function lines(s) {
    /** @param {string} it */
    function textLength(it) { // visible characters only: tags skipped, an entity (&amp;) counts as one; only measures
      var n = 0, inTag = false, inEntity = false;
      for (var i = 0; i < it.length; i++) {
        var c = it.charAt(i);
        if (inTag) { if (c === ">") inTag = false; continue; }
        if (inEntity) { if (c === ";") inEntity = false; continue; }
        if (c === "<") { inTag = true; continue; }
        if (c === "&") { inEntity = true; n++; continue; }
        n++;
      }
      return n;
    }
    /** @param {string[]} items @param {boolean} more */
    function bullets(items, more) {
      var cols = items.length >= COLS_MIN_ITEMS && items.every(function (it) { return textLength(it) <= COLS_MAX_CHARS; });
      return '<ul class="rich-list' + (cols ? " rich-cols" : "") + (more ? " rich-more" : "") + '">' + items.map(function (it) { return "<li>" + it + "</li>"; }).join("") + "</ul>";
    }
    /** @param {RichStep[]} steps @param {boolean} more */
    function numbered(steps, more) {
      return '<ol class="rich-list rich-steps' + (more ? " rich-more" : "") + '">' + steps.map(function (st) {
        return '<li><span class="rich-num">' + st.mark + "</span>" + st.text + (st.items.length ? bullets(st.items, false) : "") + "</li>";
      }).join("") + "</ol>";
    }
    var blocks = /** @type {RichBlock[]} */ ([]);
    s.split("\n").forEach(function (line) {
      var last = blocks[blocks.length - 1], b = BULLET.exec(line), n = STEP.exec(line);
      if (b && last && last.steps) last.steps[last.steps.length - 1].items.push(b[1]);
      else if (b && last && last.items) last.items.push(b[1]);
      else if (b) blocks.push({ items: [b[1]] });
      else if (n && last && last.steps) last.steps.push({ mark: n[1], text: n[2], items: [] });
      else if (n) blocks.push({ steps: [{ mark: n[1], text: n[2], items: [] }] });
      else blocks.push({ text: line });
    });
    blocks = blocks.reduce(function (acc, bl) { // a lone step: its line as written, then its bullets
      if (bl.steps && bl.steps.length < 2) {
        var st = bl.steps[0];
        acc.push({ text: st.mark + " " + st.text });
        if (st.items.length) acc.push({ items: st.items });
      } else acc.push(bl);
      return acc;
    }, /** @type {RichBlock[]} */ ([]));
    var out = "";
    blocks.forEach(function (bl, i) {
      var prev = blocks[i - 1], next = blocks[i + 1], more = !!next && next.text != null;
      if (bl.text != null) out += (prev && prev.text != null ? "<br>" : "") + bl.text;
      else if (bl.steps) out += numbered(bl.steps, more);
      else out += bullets(bl.items || [], more);
    });
    return out;
  }

  /** An answer for the correction bar (answerText, shown with rich()): [[word|translation]] and ** removed, fraction(a/b)
      kept so it is drawn as a fraction. @param {unknown} text @returns {string} */
  function answerText(text) {
    return String(text == null ? "" : text)
      .replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1")
      .replace(/\*\*(.+?)\*\*/g, "$1");
  }

  /** Plain text version (strip markup) — used for comparisons. @param {string} text @returns {string} */
  function plain(text) {
    return String(text == null ? "" : text)
      .replace(FRACTION, "$1/$2")
      .replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1")
      .replace(/\*\*(.+?)\*\*/g, "$1");
  }

  /** "x^2" typed on a phone keyboard = "x²" (and ^3 = ³). @param {string} s */
  function powers(s) { return s.replace(/\s*\^\s*2(?!\d|[.,]\d)/g, "²").replace(/\s*\^\s*3(?!\d|[.,]\d)/g, "³"); }

  /** @param {string} s @returns {string} */
  function normalize(s) {
    return powers(plain(s)).toLowerCase()
      .replace(/(^|[\s(=<>≤≥;:])[-−–—]\s*(?=\d)/g, "$1-") // a minus before a number, any dash, with or without a space: "− 15" = "-15"
      .replace(/[’‘ʼ`´]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\s*([.!?,;:])+$/g, "")
      .trim();
  }

  X.T = T;
  X.escapeHtml = escapeHtml;
  X.rich = rich;
  X.fractionBlank = fractionBlank;
  X.fillParts = fillParts;
  X.fillUnits = fillUnits;
  X.fillCompleted = fillCompleted;
  X.answerFraction = answerFraction;
  X.typedFractions = typedFractions;
  X.plain = plain;
  X.answerText = answerText;
  X.normalize = normalize;
  X.powers = powers;
})(window.ExercisesParts = window.ExercisesParts || /** @type {ExercisesParts} */ ({}));
