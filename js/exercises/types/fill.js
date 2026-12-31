/* Révision Quest — Fill renderer (word to type, optionally heard; a fraction to complete; several blanks).
   Part of window.Exercises, built by js/exercises/exercises.js (loaded last). */
// @ts-check
(/** @param {ExercisesParts} X */ function (X) {
  "use strict";

  var T = X.T, escapeHtml = X.escapeHtml, rich = X.rich, plain = X.plain, answerText = X.answerText, fillValue = X.fillValue,
    fillAccepted = X.fillAccepted, el = X.el, frame = X.frame, lockAll = X.lockAll, revealBox = X.revealBox, listenBar = X.listenBar,
    typingBox = X.typingBox, fractionBoxes = X.fractionBoxes, chainBoxes = X.chainBoxes, fillParts = X.fillParts, multiFill = X.multiFill,
    fillBoxes = X.fillBoxes, fillSolution = X.fillSolution, numericBoxes = X.numericBoxes;

  /* ---------- FILL ---------- */

  /** A sentence with blanks: one word to type (___), or one fraction to complete (fraction(___/100), fraction(73/___),
      fraction(___/___)), drawn on two lines with a box for each part to type. With several blanks (a calculation written
      step by step), every ___ is a box with its own answer: right only when every box is right.
      @param {FillExercise} ex @param {HTMLElement} container @param {ExDone} done @param {ExRenderOpts} opts
      @returns {ExerciseController} */
  function renderFill(ex, container, done, opts) {
    var f = frame(ex, container, opts);
    var multi = multiFill(ex), numeric = numericBoxes(ex), fraction = false;
    var p = el("div", "fill-sentence" + (multi ? " fill-multi" : ""));
    /** @type {HTMLInputElement[]} */
    var inputs = [];
    var parts = fillParts(ex.sentence);
    if (!parts.some(function (part) { return !("text" in part); })) parts.push({ blank: true }); // no blank written: one at the end
    parts.forEach(function (part) {
      if ("text" in part) p.appendChild(el("span", "", rich(part.text)));
      else if ("blank" in part) {
        // one word to type, or one box of several (numbered for screen readers)
        var box = typingBox("fill-input", multi ? T("blankN", inputs.length + 1) : T("yourAnswer"));
        box.placeholder = multi ? "?" : "…";
        if (multi && numeric[inputs.length]) box.setAttribute("inputmode", "numeric");
        inputs.push(box);
        p.appendChild(box);
      } else {
        var fb = fractionBoxes(part.num, part.den, numeric.slice(inputs.length));
        inputs = inputs.concat(fb.inputs);
        p.appendChild(fb.root);
        fraction = true;
      }
    });
    // several blanks: a box changed after a check is neither right nor wrong any more
    if (multi) inputs.forEach(function (i) { i.addEventListener("input", function () { i.classList.remove("correct", "wrong"); }); });
    f.body.appendChild(p);
    var attempts = 0, finished = false;
    if (typeof ex.listen === "string" && ex.listen.trim()) {
      listenBar(ex, f.head, function () {
        if (finished) return;
        finished = true;
        lockAll(f.root);
        done({ correct: false, attempts: 1, skipped: true, noVoice: true }); // neutral: no XP, no heart
      });
    }

    var values = function () { return inputs.map(function (i) { return i.value; }); };
    var chain = chainBoxes(inputs, opts.onReady, function () { api.check(); }, fraction || multi ? 3 : 5);
    /** Several blanks: each box marked right or wrong; the wrong ones shake. @param {boolean[]} rights */
    var mark = function (rights) {
      inputs.forEach(function (i, k) {
        i.classList.remove("correct", "wrong");
        i.classList.add(rights[k] ? "correct" : "wrong");
        if (!rights[k]) i.classList.add("shake");
      });
      setTimeout(function () { inputs.forEach(function (i) { i.classList.remove("shake"); }); }, 500);
    };
    /** The right answer, as shown after two wrong tries and as written in the correction bar. */
    var solution = function () {
      var first = /** @type {string} */ (ex.answers[0]);
      if (multi) { var full = fillSolution(ex); return { html: rich(full), text: answerText(full) }; }
      // a fraction answer is shown on two lines
      return { html: fraction ? rich(first) : escapeHtml(plain(first)), text: answerText(first) };
    };

    /** The first wrong answer typed (a mistake even when the 2nd try is right). */
    var firstWrong = "";
    var api = {
      check: function () {
        if (finished || !chain.filled()) return;
        attempts++;
        var typed = values();
        var ok = fillAccepted(ex, typed);
        if (!ok && attempts === 1) firstWrong = fillValue(ex, typed).trim();
        if (ok) {
          finished = true;
          inputs.forEach(function (i) { i.classList.remove("wrong"); i.classList.add("correct", "pop"); });
          lockAll(f.root);
          done({ correct: true, attempts: attempts, given: firstWrong || undefined });
          return;
        }
        var rights = multi ? fillBoxes(ex, typed) : inputs.map(function () { return false; });
        if (attempts === 1) {
          if (multi) mark(rights);
          else {
            inputs.forEach(function (i) { i.classList.add("wrong", "shake"); });
            setTimeout(function () { inputs.forEach(function (i) { i.classList.remove("shake"); }); }, 500);
          }
          opts.onRetry(T("fillRetry"));
          // the first wrong box, ready to be typed again (the right ones stay filled)
          var again = inputs[Math.max(0, rights.indexOf(false))];
          again.focus();
          again.select();
          return;
        }
        finished = true;
        if (multi) mark(rights);
        else inputs.forEach(function (i) { i.classList.add("wrong"); });
        lockAll(f.root);
        var sol = solution();
        f.body.appendChild(revealBox('<div class="reveal-label">' + T("fillAnswer") + '</div><div class="reveal-text">' + sol.html + "</div>", "ko"));
        done({ correct: false, attempts: attempts, answerText: sol.text, given: firstWrong });
      }
    };
    return api;
  }

  X.renderFill = renderFill;
})(window.ExercisesParts = window.ExercisesParts || /** @type {ExercisesParts} */ ({}));
