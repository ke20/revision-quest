/* Révision Quest — Shuffling, element helper and the common exercise frame (prompt, text to read, figure, hint).
   Part of window.Exercises, built by js/exercises/exercises.js (loaded last). */
// @ts-check
(/** @param {ExercisesParts} X */ function (X) {
  "use strict";

  var T = X.T, rich = X.rich;

  /** @template T @param {T[]} arr @returns {T[]} */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  /** Shuffle, trying to avoid returning the original order.
      @template T @param {T[]} arr @param {(a: T[], b: T[]) => boolean} same @returns {T[]} */
  function shuffleDifferent(arr, same) {
    var a = shuffle(arr);
    for (var k = 0; k < 6 && arr.length > 1 && same(a, arr); k++) a = shuffle(arr);
    return a;
  }

  /**
   * @template {keyof HTMLElementTagNameMap} K
   * @param {K} tag @param {string | null} [cls] @param {string | null} [html] @returns {HTMLElementTagNameMap[K]}
   */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  /* ---------- common frame ---------- */

  /**
   * Builds the common frame (prompt + hint) and returns helpers.
   * opts: { onReady(enabled, label), onRetry(message), onHint() -> bool, onAnswered? }
   * @param {Exercise} ex @param {HTMLElement} container @param {ExRenderOpts} opts
   */
  function frame(ex, container, opts) {
    container.innerHTML = "";
    var root = el("div", "ex ex-" + ex.type);
    var head = el("div", "ex-head");
    // A text to read (docId): a short text sits above the question; a long one (doc.screen) was read on its own
    // screen first, so here only a button opens it again.
    var doc = X.findDocument(opts.data, ex);
    if (doc && !doc.screen) head.appendChild(X.docCard(doc, "read-card read-inline"));
    head.appendChild(el("h2", "ex-prompt", rich(ex.prompt)));
    if (doc && doc.screen) {
      var back = el("button", "btn-reread", T("backToText"));
      back.type = "button";
      back.addEventListener("click", function () { X.openText(/** @type {PackDocument} */ (doc)); });
      head.appendChild(back);
    }
    if (ex.figure && window.Figures) {
      try { head.appendChild(window.Figures.build(ex.figure)); } catch (e) { console.error("Figure failed", e); }
    }
    if (ex.table && window.Figures) {
      try { head.appendChild(window.Figures.buildTable(ex.table)); } catch (e) { console.error("Table failed", e); }
    }
    root.appendChild(head);
    var body = el("div", "ex-body");
    root.appendChild(body);
    var hintBox = /** @type {HTMLElement | null} */ (null);
    if (ex.hint) {
      var hb = el("button", "btn-hint", T("hint"));
      hb.type = "button";
      hb.addEventListener("click", function () {
        if (hintBox) return;
        if (opts.onHint) opts.onHint();
        hintBox = el("div", "hint-box pop", "💡 " + rich(/** @type {string} */ (ex.hint)));
        hb.replaceWith(hintBox);
      });
      head.appendChild(hb);
    }
    container.appendChild(root);
    return { root: root, body: body, head: head };
  }

  /** @param {HTMLElement} root */
  function lockAll(root) {
    root.classList.add("answered");
    // the listen and re-read buttons stay usable: hearing the word or reading the text again helps with the correction
    var b = /** @type {NodeListOf<HTMLButtonElement | HTMLInputElement | HTMLTextAreaElement>} */ (
      root.querySelectorAll("button:not(.btn-hint):not(.btn-listen):not(.btn-reread), input, textarea"));
    for (var i = 0; i < b.length; i++) b[i].disabled = true;
  }

  /* ---------- typing boxes ---------- */

  /** A box to type a short answer in (no capitals, no autocorrect). @param {string} cls @param {string} label
      @returns {HTMLInputElement} */
  function typingBox(cls, label) {
    var input = el("input", cls);
    input.type = "text";
    input.maxLength = 300; // an answer is short; also bounds the cost of comparing it
    input.autocomplete = "off";
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("autocorrect", "off");
    input.spellcheck = false;
    input.setAttribute("aria-label", label);
    return input;
  }

  /** A fraction on two lines (numerator, bar, denominator), with a box for each part to type (null) and the parts
      already written as text. numeric: for each box, in order, whether it takes whole numbers only (a number keypad).
      @param {string | null} num @param {string | null} den @param {boolean[]} numeric
      @returns {{ root: HTMLSpanElement, inputs: HTMLInputElement[] }} */
  function fractionBoxes(num, den, numeric) {
    var root = el("span", "frac frac-fill");
    /** @type {HTMLInputElement[]} */
    var inputs = [];
    /** @param {string | null} known @param {string} cls @param {string} label */
    var part = function (known, cls, label) {
      var cell = el("span", cls);
      if (known == null) {
        var input = typingBox("fill-input fill-part", label);
        input.placeholder = "?";
        if (numeric[inputs.length]) input.setAttribute("inputmode", "numeric"); // every expected answer: digits only
        cell.appendChild(input);
        inputs.push(input);
      } else cell.innerHTML = rich(known);
      root.appendChild(cell);
    };
    part(num, "frac-num", T("numerator"));
    root.appendChild(el("span", "frac-sep", "/"));
    part(den, "frac-den", T("denominator"));
    return { root: root, inputs: inputs };
  }

  /** Boxes answered together: ready when every box is filled; Enter goes to the next empty box, and answers once all
      are filled. Each box grows with its text (minWidth: in ch).
      @param {HTMLInputElement[]} inputs @param {(ready: boolean) => void} onReady @param {() => void} answer
      @param {number} minWidth */
  function chainBoxes(inputs, onReady, answer, minWidth) {
    var filled = function () { return inputs.every(function (i) { return i.value.trim().length > 0; }); };
    /** @param {HTMLInputElement} input */
    var size = function (input) { input.style.width = Math.max(minWidth, input.value.length + 2) + "ch"; };
    inputs.forEach(function (input, k) {
      input.addEventListener("input", function () { size(input); onReady(filled()); });
      input.addEventListener("keydown", function (/** @type {KeyboardEvent} */ e) {
        if (e.key !== "Enter") return;
        e.preventDefault();
        if (filled()) { answer(); return; }
        var order = inputs.slice(k + 1).concat(inputs.slice(0, k + 1)); // the next empty box, then from the first
        var next = order.filter(function (i) { return !i.value.trim(); })[0];
        if (next && next !== input) next.focus();
      });
      size(input);
    });
    onReady(false);
    setTimeout(function () { try { inputs[0].focus({ preventScroll: true }); } catch (e) { /* */ } }, 50);
    return { filled: filled };
  }

  /** @param {string} html @param {string} [cls] */
  function revealBox(html, cls) {
    return el("div", "reveal pop " + (cls || ""), html);
  }

  X.shuffle = shuffle;
  X.shuffleDifferent = shuffleDifferent;
  X.el = el;
  X.frame = frame;
  X.lockAll = lockAll;
  X.revealBox = revealBox;
  X.typingBox = typingBox;
  X.fractionBoxes = fractionBoxes;
  X.chainBoxes = chainBoxes;
})(window.ExercisesParts = window.ExercisesParts || /** @type {ExercisesParts} */ ({}));
