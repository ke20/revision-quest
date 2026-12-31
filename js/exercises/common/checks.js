/* Révision Quest — Answer checking (pure functions, also used by the unit tests).
   Part of window.Exercises, built by js/exercises/exercises.js (loaded last). */
// @ts-check
(/** @param {ExercisesParts} X */ function (X) {
  "use strict";

  var plain = X.plain, normalize = X.normalize, powers = X.powers, fillParts = X.fillParts, fillUnits = X.fillUnits,
    fillBoxCount = X.fillBoxCount, fillCompleted = X.fillCompleted, answerFraction = X.answerFraction;

  /** fill with several blanks (2 or more): answers has one entry per ___, a text or a list of accepted texts.
      @param {FillExercise} ex */
  function multiFill(ex) { return fillUnits(ex.sentence) > 1; }
  /** The accepted texts of an entry of answers. @param {string | string[]} entry @returns {string[]} */
  function accepted(entry) { return Array.isArray(entry) ? entry : [entry]; }

  /** fill: the answer typed in the boxes, in their order. A fraction to complete gives "num/den": the parts written in
      the sentence with the typed ones. Several blanks: the sentence completed with the typed boxes, as plain text
      (fractions written a/b). @param {FillExercise} ex @param {string[]} typed @returns {string} */
  function fillValue(ex, typed) {
    if (multiFill(ex)) return plain(fillCompleted(ex.sentence, typed));
    var frac = fillParts(ex.sentence).filter(function (p) { return "num" in p; })[0], k = 0;
    if (!frac || !("num" in frac)) return String(typed[0] || "");
    /** @param {string | null} part */
    var take = function (part) { return part != null ? part : String(typed[k++] || "").trim(); };
    var num = take(frac.num);
    return num + "/" + take(frac.den);
  }

  /** Whole numbers only (digits): the box gets a number keypad on phones. @param {string[]} list */
  function digitsOnly(list) { return list.length > 0 && list.every(function (a) { return /^\d+$/.test(String(a).trim()); }); }

  /** For each box to type, in reading order: do all its expected answers hold only digits (a number keypad on phones)?
      A fill (a fraction to complete: the part of each answer fraction(a/b); several blanks: the answers of the box), or a
      question whose answers are all fraction(a/b) (numerator, denominator). A word blank: false.
      @param {FillExercise | QuestionExercise} ex @returns {boolean[]} */
  function numericBoxes(ex) {
    var answers = ex.answers || [];
    /** @param {"num" | "den"} k */
    var fracPart = function (k) {
      return digitsOnly(answers.map(function (a) { var f = answerFraction(a); return f ? f[k] : ""; }));
    };
    if (ex.type === "question") return [fracPart("num"), fracPart("den")];
    var fill = /** @type {FillExercise} */ (ex);
    if (multiFill(fill)) return fill.answers.map(function (entry) { return digitsOnly(accepted(entry)); });
    /** @type {boolean[]} */
    var out = [];
    fillParts(fill.sentence).forEach(function (p) {
      if ("blank" in p) out.push(false);
      else if ("num" in p) {
        if (p.num == null) out.push(fracPart("num"));
        if (p.den == null) out.push(fracPart("den"));
      }
    });
    return out;
  }

  /** fill with several blanks: is each box right? (case, spaces, apostrophes and final punctuation ignored)
      @param {FillExercise} ex @param {string[]} typed @returns {boolean[]} */
  function fillBoxes(ex, typed) {
    return (ex.answers || []).map(function (entry, i) {
      var val = normalize(String(typed[i] == null ? "" : typed[i]));
      return accepted(entry).some(function (a) { return normalize(String(a)) === val; });
    });
  }

  /** The sentence completed with the first accepted answer of each box (several blanks), fractions kept fraction(a/b).
      @param {FillExercise} ex @returns {string} */
  function fillSolution(ex) {
    return fillCompleted(ex.sentence, (ex.answers || []).map(function (entry) { return String(accepted(entry)[0]); }));
  }

  /** fill: is the typed value one of the accepted answers (case, spaces, apostrophes and final punctuation ignored)?
      value: the text typed, or the boxes typed in order (fillValue). An answer fraction(a/b) is compared as "a/b".
      Several blanks: every box right (value: the boxes typed in order).
      @param {FillExercise} ex @param {string | string[]} value */
  function fillAccepted(ex, value) {
    if (multiFill(ex)) {
      var typed = Array.isArray(value) ? value : [value], boxes = fillBoxes(ex, typed), count = fillBoxCount(ex.sentence);
      return boxes.length === count && typed.length === count && boxes.every(Boolean);
    }
    var val = normalize(Array.isArray(value) ? fillValue(ex, value) : value);
    return (ex.answers || []).some(function (a) { return normalize(String(a)) === val; });
  }
  /** order: does the sequence of chosen words match ex.words or one of ex.alternatives?
      @param {OrderExercise} ex @param {string[]} words */
  function orderAccepted(ex, words) {
    // same word (case, apostrophes ignored); a punctuation-only token ("," "." "?") must be the very same sign
    // (normalize() strips final punctuation, so "," and "." would both become "")
    /** @param {string} a @param {string} b */
    function sameToken(a, b) {
      var na = normalize(a), nb = normalize(b);
      return na || nb ? na === nb : String(a).trim() === String(b).trim();
    }
    /** @param {string[]} a @param {string[]} b */
    function sameSeq(a, b) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) if (!sameToken(a[i], b[i])) return false;
      return true;
    }
    return [ex.words].concat(ex.alternatives || []).some(function (seq) { return sameSeq(words, seq.map(plain)); });
  }
  /** Words of a text; "don't" and "don’t" (curly apostrophe, typed by phone keyboards) both count as one word.
      @param {string} s */
  function countWords(s) {
    var m = String(s).replace(/[’‘ʼ`´]/g, "'").match(/[A-Za-zÀ-ÿ0-9']+/g);
    return m ? m.length : 0;
  }

  /* question: right or wrong, compared with every accepted answer. Ignored: case, spaces, punctuation, hyphens, and a
     missing accent on a capital letter typed by the pupil (« Ou » = « où », « A la maison » = « à la maison »; « Où »
     typed with its accent is right too). English (lang "en"): short and long forms are the same answer
     (I'm = I am, don't = do not, can't = cannot = can not, he's = he is, 's got = has got…). Other accents count. */
  /** @type {Array<[RegExp, string]>} */
  var EN_FORMS = [
    [/\bcan't\b|\bcannot\b/g, "can not"], [/\bwon't\b/g, "will not"], [/\bshan't\b/g, "shall not"],
    [/\b([a-z]+)n't\b/g, "$1 not"], [/\blet's\b/g, "let us"],
    [/\b([a-z]+)'s got\b/g, "$1 has got"],
    [/\b(he|she|it|that|what|where|who|there|here|how|when|why)'s\b/g, "$1 is"],
    [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ve\b/g, " have"], [/'ll\b/g, " will"]
  ];
  /** Punctuation out, spaces collapsed. Kept: a decimal comma or point between two digits (3,7 = 3.7, but 2,500 is
      not 2 500); hyphens inside a word (« vingt-cinq » is not « vingt cinq »; spaces
      around them ignored); a minus sign before a number (−36 is not 36); numbers written with spaces between
      thousands are joined (3 000 = 3000); √ is kept (√149 is not 149); a minus between two terms is a hyphen, whatever its sign and spaces
      (7x − 98 = 7x - 98 = 7x–98); a slash between two numbers is kept, spaces around it ignored (3/4 is not 3 4 nor 34;
      ½ is 1/2 once NFKC-normalized). @param {string} t */
  function words(t) {
    return t.replace(/#/g, " ").replace(/(\d)[^\S\n]*[/⁄][^\S\n]*(?=\d)/g, "$1⁄").replace(/^\s*[-−–]\s+(?=\d)/, "−").replace(/([=<>≤≥])\s*[-−–—]\s*(?=\d)/g, "$1 −").replace(/(\d)[,.](?=\d)/g, "$1#").replace(/[‐‑]/g, "-").replace(/(^|[\s(=<>≤≥;:])[-−–—](?=\d)/g, "$1−")
      .replace(/([a-z0-9²³)])\s*[−–—]\s*(?=[a-z0-9(])/gi, "$1-")
      .replace(/[^a-zA-Z0-9À-ÖØ-öø-ÿŒœÆæ'\s−#√⁄-]/g, " ").replace(/(^|\s)'|'(\s|$)/g, " ")
      .replace(/\s*-+\s*/g, "-").replace(/(^|\s)-+|-+(?=\s|$)/g, "$1").replace(/\s+/g, " ").trim()
      .replace(/√ /g, "√").replace(/(\d) (?=\d{3}(?!\d))/g, "$1");
  }
  /** The comparable form of an answer (lower case, accents kept). @param {string} s @param {string} [lang] */
  function answerKey(s, lang) {
    var t = powers(plain(s)).normalize("NFKC").replace(/[’‘ʼ`´]/g, "'").toLowerCase();
    if (lang === "en") {
      t = t.replace(/(\d),(?=\d{3}(?!\d))/g, "$1"); // English thousands: 1,000 = 1000
      EN_FORMS.forEach(function (r) { t = t.replace(r[0], r[1]); });
    }
    return words(t);
  }
  /** A maths expression (a sum, an equality, k(…), (…)×…): its signs must match, not only its numbers and letters.
      words() drops + × = ( ), so without this « 3 × x + 3 » would pass for « 3(x + 3) » and « 7x – 98 » for « 7x + 98 ». */
  var EXPR = /[+=]|\d\s*\(\s*[\dx-z(−-]|\)\s*[×*\d(]|[\w²)]\s*−\s*[\w(]|[\w²)]\s+[-–]\s+[\w(]/; // a minus between two terms too (9x − 36), not a hyphen (1643-1715)
  /** The signs of an expression, in order (× ignored: 3(x+6) = 3×(x+6)). @param {string} s */
  function signs(s) { return powers(plain(String(s))).normalize("NFKC").replace(/[-‐‑–—]/g, "−").replace(/[^()+=−]/g, ""); }
  /** @param {string} c */
  function bare(c) { return c.normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  /** Is the typed answer one of the accepted answers? @param {QuestionExercise} ex @param {string} value @param {string} [lang] */
  function questionAccepted(ex, value, lang) {
    var v = answerKey(value, lang);
    if (!v) return false;
    // the same text without the lower-casing, letter for letter, to know which letters were typed as capitals
    // (not in English, where the short forms change the text; accents rarely matter there)
    var raw = lang === "en" ? "" : words(plain(value).normalize("NFKC").replace(/[’‘ʼ`´]/g, "'"));
    var aligned = raw.length === v.length;
    return (ex.answers || []).some(function (a) {
      if (EXPR.test(plain(a)) && signs(a) !== signs(value)) return false;
      var want = answerKey(a, lang);
      if (want === v) return true;
      if (!aligned || want.length !== v.length) return false;
      for (var i = 0; i < v.length; i++) {
        if (want[i] === v[i]) continue;
        // a capital typed without its accent: « Ou » is not « où », but « A la » is « à la », « L'Edit » is « l'édit »
        var capital = raw[i] !== raw[i].toLowerCase();
        if (!capital || v[i] !== bare(v[i]) || bare(want[i]) !== v[i]) return false;
      }
      return true;
    });
  }

  /** answer = [indexes]: tick boxes; right only when exactly the right boxes are ticked (no half point).
      showCount false: "several answers possible" instead of "choose N answers" (and N may be 1). */
  /** @param {McqExercise} ex @param {number[]} picked */
  function mcqMultiAccepted(ex, picked) {
    var want = /** @type {number[]} */ (ex.answer).slice().sort(), got = picked.slice().sort();
    return want.length === got.length && want.every(function (v, i) { return v === got[i]; });
  }

  X.fillValue = fillValue;
  X.multiFill = multiFill;
  X.numericBoxes = numericBoxes;
  X.fillBoxes = fillBoxes;
  X.fillSolution = fillSolution;
  X.fillAccepted = fillAccepted;
  X.orderAccepted = orderAccepted;
  X.countWords = countWords;
  X.answerKey = answerKey;
  X.questionAccepted = questionAccepted;
  X.mcqMultiAccepted = mcqMultiAccepted;
})(window.ExercisesParts = window.ExercisesParts || /** @type {ExercisesParts} */ ({}));
