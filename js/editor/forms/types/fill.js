// @ts-check
/* Révision Quest — course editor: fill (a sentence with one ___ or one fraction to complete and its accepted answers, or
   several blanks with one answer per ___; optional dictation). */
import { button } from "../../dom.js";
import { edited } from "../../state.js";
import { rows, rowText, text } from "../fields.js";

/** Several blanks in the sentence (a fraction to complete counts as one): one answer per ___ (js/core/pack-rules.js).
    @param {unknown} sentence */
function severalBlanks(sentence) {
  var units = 0;
  var rest = String(sentence || "").replace(/fraction\(([^()/\n]*)\/([^()/\n]*)\)/g, function (m, a, b) {
    if ((a + b).indexOf("___") < 0) return m;
    units++;
    return " ";
  });
  return units + rest.split("___").length - 1 > 1;
}

/** @param {HTMLElement} root @param {any} ex */
export function fillForm(root, ex) {
  if (!Array.isArray(ex.answers)) ex.answers = [""];
  var sentence = text(root, { label: "Phrase avec un trou ___", f: "sentence", value: ex.sentence, check: "^sentence|trou",
    help: "Un trou, écrit avec trois tirets bas : ___. Une fraction à compléter : fraction(___/100), fraction(73/___) ou fraction(___/___), avec des réponses écrites fraction(73/100). Un calcul en plusieurs étapes : plusieurs trous (6 au plus), une réponse par trou.", placeholder: "La prise de la Bastille a lieu le 14 juillet ___.",
    onInput: function (v) { ex.sentence = v; edited(); } });
  /** @type {HTMLElement} */ (sentence.parentElement).appendChild(button("btn btn-ghost btn-small", "Insérer le trou ___", function () {
    var at = sentence.selectionStart == null ? sentence.value.length : sentence.selectionStart;
    var end = sentence.selectionEnd == null ? at : sentence.selectionEnd;
    sentence.value = sentence.value.slice(0, at) + "___" + sentence.value.slice(end);
    ex.sentence = sentence.value;
    sentence.focus();
    sentence.setSelectionRange(at + 3, at + 3);
    edited();
  }));
  // several blanks: one line per ___, in order; the answers accepted for one blank separated by « | »
  rows(root, { label: "Réponses acceptées", f: "answers", list: ex.answers, min: 1, max: 15, addLabel: "＋ Ajouter une réponse",
    check: "^answers", help: "Majuscules, espaces et apostrophes ne comptent pas ; les accents comptent. Plusieurs trous : une ligne par trou, dans l'ordre, et plusieurs réponses pour un même trou séparées par « | » (5 | cinq).",
    add: function () { return ""; }, onChange: edited,
    row: function (r, item, i) {
      var shown = Array.isArray(item) ? item.join(" | ") : item;
      rowText(r, "answers." + i, shown, function (v) {
        var list = v.split("|").map(function (x) { return x.trim(); }).filter(Boolean);
        ex.answers[i] = severalBlanks(ex.sentence) && list.length > 1 ? list : v;
        edited();
      }, "Réponse " + (i + 1));
    } });
  text(root, { label: "Écoute et écris (facultatif) : texte lu à voix haute", f: "listen", value: ex.listen, maxLength: 300, check: "^listen",
    help: "Lu par une voix de l'appareil, dans la langue du cours. Ne pas écrire ce mot dans la phrase ; un indice aide si la voix est mal comprise.",
    onInput: function (v) { ex.listen = v; edited(); } });
}
