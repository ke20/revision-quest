/* Révision Quest — Fill renderer (word to type, optionally heard).
   Part of window.Exercises, built by js/exercises/exercises.js (loaded last). */
// @ts-check
(/** @param {ExercisesParts} X */ function (X) {
  "use strict";

  var T = X.T, escapeHtml = X.escapeHtml, rich = X.rich, plain = X.plain, answerText = X.answerText, fractionBlank = X.fractionBlank, fillValue = X.fillValue,
    fillAccepted = X.fillAccepted, el = X.el, frame = X.frame, lockAll = X.lockAll, revealBox = X.revealBox, listenBar = X.listenBar,
    typingBox = X.typingBox, fractionBoxes = X.fractionBoxes, chainBoxes = X.chainBoxes;

  /* ---------- FILL ---------- */

  /** A sentence with one blank: a word to type (___), or a fraction to complete (fraction(___/100), fraction(73/___),
      fraction(___/___)), drawn on two lines with a box for each part to type.
      @param {FillExercise} ex @param {HTMLElement} container @param {ExDone} done @param {ExRenderOpts} opts
      @returns {ExerciseController} */
  function renderFill(ex, container, done, opts) {
    var f = frame(ex, container, opts);
    var blank = fractionBlank(ex.sentence);
    var p = el("div", "fill-sentence");
    /** @type {HTMLInputElement[]} */
    var inputs = [];
    if (blank) {
      var boxes = fractionBoxes(blank.num, blank.den);
      inputs = boxes.inputs;
      p.appendChild(el("span", "", rich(blank.before)));
      p.appendChild(boxes.root);
      p.appendChild(el("span", "", rich(blank.after)));
    } else {
      var parts = String(ex.sentence).split("___");
      var input = typingBox("fill-input", T("yourAnswer"));
      input.placeholder = "…";
      inputs = [input];
      p.appendChild(el("span", "", rich(parts[0] || "")));
      p.appendChild(input);
      p.appendChild(el("span", "", rich(parts.slice(1).join("___"))));
    }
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
    var chain = chainBoxes(inputs, opts.onReady, function () { api.check(); }, blank ? 3 : 5);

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
          inputs.forEach(function (i) { i.classList.add("correct", "pop"); });
          lockAll(f.root);
          done({ correct: true, attempts: attempts, given: firstWrong || undefined });
          return;
        }
        if (attempts === 1) {
          inputs.forEach(function (i) { i.classList.add("wrong", "shake"); });
          setTimeout(function () { inputs.forEach(function (i) { i.classList.remove("shake"); }); }, 500);
          opts.onRetry(T("fillRetry"));
          inputs[0].select();
          return;
        }
        finished = true;
        inputs.forEach(function (i) { i.classList.add("wrong"); });
        lockAll(f.root);
        // a fraction answer is shown on two lines, and sent as "a/b"
        var shown = blank ? rich(ex.answers[0]) : escapeHtml(plain(ex.answers[0]));
        f.body.appendChild(revealBox('<div class="reveal-label">' + T("fillAnswer") + '</div><div class="reveal-text">' + shown + "</div>", "ko"));
        done({ correct: false, attempts: attempts, answerText: answerText(ex.answers[0]), given: firstWrong });
      }
    };
    return api;
  }

  X.renderFill = renderFill;
})(window.ExercisesParts = window.ExercisesParts || /** @type {ExercisesParts} */ ({}));
