/* Révision Quest — Question renderer: a question (or a sentence to translate) and a typed answer, right or wrong in
   one try (Exercises.questionAccepted). multiline: a box of several lines for a long answer. Answers all written
   fraction(a/b): two boxes, numerator over denominator.
   Part of window.Exercises, built by js/exercises/exercises.js (loaded last). */
// @ts-check
(/** @param {ExercisesParts} X */ function (X) {
  "use strict";

  var T = X.T, escapeHtml = X.escapeHtml, rich = X.rich, plain = X.plain, answerText = X.answerText, questionAccepted = X.questionAccepted, el = X.el,
    frame = X.frame, lockAll = X.lockAll, revealBox = X.revealBox, answerFraction = X.answerFraction, typedFractions = X.typedFractions,
    fractionBoxes = X.fractionBoxes, chainBoxes = X.chainBoxes, numericBoxes = X.numericBoxes;

  /** Every accepted answer is fraction(a/b) alone (and the box is a single line): the answer is typed in two boxes,
      numerator over denominator. @param {QuestionExercise} ex */
  function fractionAnswer(ex) {
    var list = ex.answers || [];
    return !ex.multiline && list.length > 0 && list.every(function (a) { return !!answerFraction(a); });
  }

  /** The right answer as shown after a wrong one: a fraction drawn on two lines. @param {string} a */
  function shownAnswer(a) { return /fraction\(/.test(a) ? rich(a) : escapeHtml(plain(a)); }

  /** @param {QuestionExercise} ex @param {HTMLElement} container @param {ExDone} done @param {ExRenderOpts} opts
      @returns {ExerciseController} */
  function renderQuestion(ex, container, done, opts) {
    var f = frame(ex, container, opts);
    var lang = (opts.data && opts.data.lang) || undefined;
    var finished = false;
    /** @type {() => string} the typed answer */
    var typed;
    /** @type {HTMLElement[]} the boxes, marked right or wrong */
    var marked;
    if (fractionAnswer(ex)) {
      var boxes = fractionBoxes(null, null, numericBoxes(ex)), wrap = el("div", "question-frac");
      wrap.appendChild(boxes.root);
      f.body.appendChild(wrap);
      var chain = chainBoxes(boxes.inputs, opts.onReady, function () { api.check(); }, 3);
      typed = function () { return chain.filled() ? boxes.inputs[0].value.trim() + "/" + boxes.inputs[1].value.trim() : ""; };
      marked = boxes.inputs;
    } else {
      var input = /** @type {HTMLInputElement | HTMLTextAreaElement} */ (ex.multiline ? el("textarea", "question-input multi") : el("input", "question-input"));
      if (input instanceof HTMLInputElement) input.type = "text";
      else input.rows = 3;
      input.maxLength = ex.multiline ? 2000 : 300; // an answer is short; also bounds the cost of comparing it
      input.autocomplete = "off";
      input.setAttribute("autocapitalize", "off");
      input.setAttribute("autocorrect", "off");
      input.spellcheck = false;
      input.setAttribute("aria-label", T("yourAnswer"));
      input.placeholder = T("answerPlaceholder");
      f.body.appendChild(input);
      // a fraction typed "3/4" is drawn on two lines under the box (a visual help only, single line box)
      var preview = ex.multiline ? null : el("div", "question-preview");
      if (preview) { preview.setAttribute("aria-hidden", "true"); f.body.appendChild(preview); }
      input.addEventListener("input", function () {
        opts.onReady(input.value.trim().length > 0);
        if (preview) preview.innerHTML = typedFractions(input.value);
      });
      /** @type {HTMLElement} */ (input).addEventListener("keydown", function (e) {
        if (e.key === "Enter" && (!ex.multiline || e.ctrlKey || e.metaKey)) { e.preventDefault(); if (input.value.trim()) api.check(); }
      });
      opts.onReady(false);
      setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) { /* */ } }, 50);
      typed = function () { return input.value.trim(); };
      marked = [input];
    }

    var api = {
      check: function () {
        var value = typed();
        if (finished || !value) return;
        finished = true;
        var ok = questionAccepted(ex, value, lang);
        marked.forEach(function (b) { b.classList.add(ok ? "correct" : "wrong", ok ? "pop" : "shake"); });
        lockAll(f.root);
        if (ok) { done({ correct: true, attempts: 1 }); return; }
        f.body.appendChild(revealBox('<div class="reveal-label">' + T("fillAnswer") + '</div><div class="reveal-text">' + shownAnswer(ex.answers[0]) + "</div>", "ko"));
        done({ correct: false, attempts: 1, answerText: answerText(ex.answers[0]), given: value });
      }
    };
    return api;
  }

  X.renderQuestion = renderQuestion;
})(window.ExercisesParts = window.ExercisesParts || /** @type {ExercisesParts} */ ({}));
