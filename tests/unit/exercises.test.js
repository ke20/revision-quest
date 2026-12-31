// Unit tests for the pure helpers of window.Exercises (js/exercises/: rich text, normalisation, answer checking),
// run in a fake browser (tests/unit/helpers/env.js). The DOM renderers are covered by the e2e specs.
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { load, pageScripts } = require("./helpers/env");

const X = load({ scripts: ["js/core/i18n.js", ...pageScripts("voix.html", "js/exercises/")] }).window.Exercises;

/* ---------- escaping and rich text ---------- */

test("escapeHtml: & < > \" ' are escaped; null / undefined give an empty string; numbers are stringified", () => {
  assert.strictEqual(X.escapeHtml(`<a href="x" title='y'>&</a>`), "&lt;a href=&quot;x&quot; title=&#39;y&#39;&gt;&amp;&lt;/a&gt;");
  assert.strictEqual(X.escapeHtml(null), "");
  assert.strictEqual(X.escapeHtml(undefined), "");
  assert.strictEqual(X.escapeHtml(42), "42");
  assert.strictEqual(X.escapeHtml("&amp;"), "&amp;amp;", "already escaped text is escaped again (no double meaning)");
});

test("rich: **bold**, [[word|translation]] bubbles and line breaks", () => {
  assert.strictEqual(X.rich("a **b** c **d**"), "a <strong>b</strong> c <strong>d</strong>");
  assert.strictEqual(X.rich("[[should|devrais]]"), '<span class="tr" tabindex="0" role="button" data-tr="devrais">should</span>');
  assert.strictEqual(X.rich("**[[fit in|s'intégrer]]**"),
    '<strong><span class="tr" tabindex="0" role="button" data-tr="s&#39;intégrer">fit in</span></strong>');
  assert.strictEqual(X.rich("line 1\nline 2"), "line 1<br>line 2");
  assert.strictEqual(X.rich("Des noms :\n- but\n- côte\nFin"),           'Des noms :<ul class="rich-list rich-more"><li>but</li><li>côte</li></ul>Fin', "text after a list: gap below the list");
  assert.strictEqual(X.rich("Mots :\n- but\n- **côte**\n- [[ile|terre]]\n- navigateur"),
    'Mots :<ul class="rich-list rich-cols"><li>but</li><li><strong>côte</strong></li><li><span class="tr" tabindex="0" role="button" data-tr="terre">ile</span></li><li>navigateur</li></ul>',
    "4 short items: 2 columns (markup does not count in the length)");
  assert.ok(!X.rich("- un\n- deux\n- trois\n- un élément bien plus long").includes("rich-cols"), "one long item: 1 column");
  assert.ok(!X.rich("- un\n- deux\n- trois").includes("rich-cols"), "3 items: 1 column");
  assert.ok(X.rich("- a & b & c\n- l'île\n- « oui »\n- 12345678901234").includes("rich-cols"), "an escaped character counts as one");
  assert.ok(!X.rich("- a\n- b\n- c\n- 123456789012345").includes("rich-cols"), "15 characters: too long for 2 columns");
  assert.strictEqual(X.rich(null), "");
  assert.strictEqual(X.rich("a ** b"), "a ** b", "a lone ** stays as text");
});

test("rich: the text is escaped before the markup is applied (no HTML / attribute injection)", () => {
  assert.strictEqual(X.rich("<img src=x onerror=alert(1)>"), "&lt;img src=x onerror=alert(1)&gt;");
  assert.strictEqual(X.rich("**<script>**"), "<strong>&lt;script&gt;</strong>");
  // a translation cannot close the data-tr attribute: its quotes are already &quot;
  const out = X.rich('[[x|" onmouseover="alert(1)]]');
  assert.ok(!/data-tr="[^"]*"\s+onmouseover=/.test(out), out);
  assert.ok(out.includes('data-tr="&quot; onmouseover=&quot;alert(1)"'), out);
  assert.strictEqual(X.rich("[[<b>|<i>]]"), '<span class="tr" tabindex="0" role="button" data-tr="&lt;i&gt;">&lt;b&gt;</span>');
  assert.strictEqual(X.rich("<br>\n"), "&lt;br&gt;<br>", "only real line breaks become <br>");
});

test("rich: fraction(a/b) becomes a fraction on two lines; only this syntax, inside bold or a bubble too", () => {
  const frac = (n, d) => '<span class="frac"><span class="frac-num">' + n + '</span><span class="frac-sep">/</span><span class="frac-den">' + d + "</span></span>";
  assert.strictEqual(X.rich("fraction(20/100)"), frac("20", "100"));
  assert.strictEqual(X.rich("Prends fraction( 3 / 4 ) de la tarte."), "Prends " + frac("3", "4") + " de la tarte.", "spaces around the parts dropped");
  assert.strictEqual(X.rich("fraction(2×3/5) et fraction(x/2)"), frac("2×3", "5") + " et " + frac("x", "2"));
  assert.strictEqual(X.rich("**fraction(1/2)**"), "<strong>" + frac("1", "2") + "</strong>", "a fraction in bold");
  assert.strictEqual(X.rich("fraction(**3**/4)"), frac("<strong>3</strong>", "4"), "bold inside a part");
  assert.strictEqual(X.rich("[[fraction(1/2)|la moitié]]"), '<span class="tr" tabindex="0" role="button" data-tr="la moitié">' + frac("1", "2") + "</span>");
  assert.strictEqual(X.rich("[[half|fraction(1/2)]]"), '<span class="tr" tabindex="0" role="button" data-tr="1/2">half</span>', "in a bubble: plain a/b");
  assert.strictEqual(X.rich("- fraction(1/2)\n- fraction(1/4)"), '<ul class="rich-list"><li>' + frac("1", "2") + "</li><li>" + frac("1", "4") + "</li></ul>");
  for (const t of ["20/100", "le 14/07/1789", "90 km/h", "fraction(3/)", "fraction(3/4", "fraction(/4)", "fraction( /4)", "fraction(1/2/3)", "fraction(1\n/2)", "fraction((1)/2)", "Fraction(1/2)"]) {
    assert.ok(!X.rich(t).includes('class="frac'), t);
  }
});

test("rich: a fraction cannot inject HTML (its parts are escaped first)", () => {
  const out = X.rich('fraction(<img src=x onerror=alert(1)>/"x")');
  assert.ok(!/<img/.test(out), out);
  assert.strictEqual(X.rich('fraction(a<b/"c")'), '<span class="frac"><span class="frac-num">a&lt;b</span><span class="frac-sep">/</span><span class="frac-den">&quot;c&quot;</span></span>');
  assert.strictEqual(X.rich("[[x|fraction(\" onclick=\"/2)]]"), '<span class="tr" tabindex="0" role="button" data-tr="&quot; onclick=&quot;/2">x</span>');
});

test("plain: strips **bold** and keeps the word of [[word|translation]]", () => {
  assert.strictEqual(X.plain("You **should** [[talk|parler]] to her."), "You should talk to her.");
  assert.strictEqual(X.plain(null), "");
  assert.strictEqual(X.plain("**fraction( 73 / 100 )** et 20/100"), "73/100 et 20/100");
  assert.strictEqual(X.plain("fraction(3/)"), "fraction(3/)", "a broken fraction stays as written");
});

test("normalize: case, spaces, curly apostrophes / quotes and final punctuation are ignored", () => {
  assert.strictEqual(X.normalize("  You   SHOULD  "), "you should");
  assert.strictEqual(X.normalize("don’t"), "don't");
  assert.strictEqual(X.normalize("don‘t ʼ ` ´"), "don't ' ' '");
  assert.strictEqual(X.normalize("“hi”"), '"hi"');
  assert.strictEqual(X.normalize("Really?!"), "really");
  assert.strictEqual(X.normalize("Yes ."), "yes");
  assert.strictEqual(X.normalize("a, b"), "a, b", "inner punctuation is kept");
  assert.strictEqual(X.normalize("**Bold** [[w|t]]."), "bold w");
  assert.strictEqual(X.normalize("fraction(73/100)"), X.normalize("73/100"));
});

/* ---------- answer checking ---------- */

test("fillAccepted: any accepted answer, case / spaces / apostrophes / final punctuation ignored", () => {
  const ex = { answers: ["shouldn't", "should not"] };
  for (const v of ["shouldn't", "Shouldn’t", "  should   not ", "should not."]) assert.strictEqual(X.fillAccepted(ex, v), true, v);
  for (const v of ["should", "shouldnt", "", "should not go"]) assert.strictEqual(X.fillAccepted(ex, v), false, v);
  assert.strictEqual(X.fillAccepted({}, "x"), false, "no answers → nothing accepted");
});

test("fillAccepted: a fraction to complete, the boxes typed in order with the parts written in the sentence", () => {
  const num = { sentence: "73 centièmes = fraction(___/100)", answers: ["fraction(73/100)"] };
  assert.strictEqual(X.fillAccepted(num, ["73"]), true);
  assert.strictEqual(X.fillAccepted(num, [" 73 "]), true, "spaces around a box ignored");
  assert.strictEqual(X.fillAccepted(num, ["70"]), false);
  assert.strictEqual(X.fillAccepted(num, ["73/100"]), false, "the whole fraction typed in the numerator box");
  const den = { sentence: "fraction(73/___)", answers: ["fraction(73/100)"] };
  assert.strictEqual(X.fillAccepted(den, ["100"]), true);
  assert.strictEqual(X.fillAccepted(den, ["10"]), false);
  const both = { sentence: "La moitié : fraction(___/___)", answers: ["fraction(1/2)", "fraction(2/4)"] };
  assert.strictEqual(X.fillAccepted(both, ["1", "2"]), true);
  assert.strictEqual(X.fillAccepted(both, ["2", "4"]), true, "an equal fraction listed by the author");
  assert.strictEqual(X.fillAccepted(both, ["3", "6"]), false, "an equal fraction not listed is not accepted");
  assert.strictEqual(X.fillAccepted(both, ["2", "1"]), false);
  assert.strictEqual(X.fillAccepted({ sentence: "fraction(___/2)", answers: ["fraction(x/2)"] }, ["X"]), true, "a letter, case ignored");
  assert.strictEqual(X.fillAccepted({ sentence: "Le ___ dort.", answers: ["chat"] }, ["chat"]), true, "a word blank, given as boxes");
  assert.strictEqual(X.fillAccepted({ sentence: "fraction(1/2) + fraction(1/4) = ___", answers: ["fraction(3/4)"] }, "3/4"), true, "a fraction answer typed in a word blank");
});

test("orderAccepted: the words, or one of the alternatives; case and apostrophes ignored", () => {
  const ex = {
    words: ["If", "I", "were", "you", ",", "I", "would", "say", "sorry", "."],
    alternatives: [["I", "would", "say", "sorry", "if", "I", "were", "you", "."]]
  };
  assert.strictEqual(X.orderAccepted(ex, ex.words.slice()), true);
  assert.strictEqual(X.orderAccepted(ex, ["I", "would", "say", "sorry", "if", "I", "were", "you", "."]), true, "alternative");
  assert.strictEqual(X.orderAccepted(ex, ["if", "i", "were", "you", ",", "i", "would", "say", "sorry", "."]), true, "case");
  assert.strictEqual(X.orderAccepted(ex, ["I", "were", "if", "you", ",", "I", "would", "say", "sorry", "."]), false, "wrong order");
  assert.strictEqual(X.orderAccepted(ex, ex.words.slice(0, -1)), false, "missing word");
  assert.strictEqual(X.orderAccepted({ words: ["Why", "don't", "you", "go", "?"] }, ["Why", "don’t", "you", "go", "?"]), true, "curly apostrophe");
  assert.strictEqual(X.orderAccepted({ words: ["You", "**should**", "go", "."] }, ["You", "should", "go", "."]), true, "markup in the words");
});

test("orderAccepted: punctuation signs are not interchangeable", () => {
  const ex = { words: ["If", "I", "were", "you", ",", "I", "would", "go", "."] };
  assert.strictEqual(X.orderAccepted(ex, ["If", "I", "were", "you", ".", "I", "would", "go", ","]), false, "\",\" and \".\" swapped");
  assert.strictEqual(X.orderAccepted({ words: ["Go", "?"] }, ["Go", "."]), false, "\"?\" ≠ \".\"");
  assert.strictEqual(X.orderAccepted({ words: ["Go", "home."] }, ["Go", "home"]), true, "final punctuation glued to a word is ignored");
});

test("countWords: words, contractions and numbers; punctuation alone is not a word", () => {
  assert.strictEqual(X.countWords("Dear Abby, I don't know. 2 cats!"), 7);
  assert.strictEqual(X.countWords("  "), 0);
  assert.strictEqual(X.countWords("— , . !"), 0);
  assert.strictEqual(X.countWords("Été à Noël"), 3, "accented letters");
  assert.strictEqual(X.countWords("I don’t know"), 3, "curly apostrophe (phone keyboards): one word");
});

test("question: case, spaces and punctuation ignored; hyphens and accents count, except the accent of a capital the pupil typed", () => {
  const ok = (answers, value, lang = "fr") => X.questionAccepted({ answers }, value, lang);
  assert.ok(ok(["Édit de Nantes"], "  édit   de nantes !"));
  assert.ok(ok(["Édit de Nantes"], "Edit de Nantes"), "capital typed without its accent");
  assert.ok(!ok(["Édit de Nantes"], "edit de nantes"), "a missing accent on a lower-case letter is a mistake");
  assert.ok(ok(["où"], "Où") && !ok(["où"], "Ou") && !ok(["où"], "ou"), "« Ou » is the other homophone");
  assert.ok(ok(["à la brocante"], "A la brocante") && !ok(["à la brocante"], "a la brocante"));
  assert.ok(ok(["l'Édit de Nantes"], "L'Edit de Nantes"), "capital after an apostrophe");
  assert.ok(ok(["peut-être"], "Peut-être !") && !ok(["peut-être"], "peut être"), "a hyphen counts");
  assert.ok(ok(["vingt-cinq"], "vingt - cinq") && ok(["vingt-cinq"], "vingt‑cinq"), "spaces around a hyphen, phone hyphen");
  assert.ok(!ok(["deux cents"], "deux-cents") && ok(["deux cents"], "Deux Cents."));
  assert.ok(ok(["oui"], "- oui -") && ok(["−4"], "-4") && !ok(["4"], "-4"), "a dash alone is punctuation, a minus is not");
  assert.ok(ok(["1598"], "1598") && !ok(["1598"], "1589"));
  assert.ok(ok(["3,7"], "3.7") && ok(["3,7 L"], "3.7 l") && ok(["2 500"], "2500") && ok(["1 234,5"], "1234.5"), "decimal comma or point");
  assert.ok(!ok(["2 500"], "2,500") && !ok(["3,7"], "3 7") && !ok(["3,7"], "37"), "a decimal comma is not a thousands space");
  assert.ok(ok(["a b"], "a, b") && ok(["1 2"], "1, 2"), "a comma followed by a space stays punctuation");
  assert.ok(!ok(["chat"], "") && !ok(["chat"], " ! "), "an empty answer is never right");
  assert.ok(!ok(["chat"], "chats"), "spelling counts");
});

test("question: a maths expression must keep its signs; x^2 = x²; a space after a leading minus is ignored", () => {
  const ok = (answers, value) => X.questionAccepted({ answers }, value, "fr");
  assert.ok(ok(["3(x + 3)"], "3(x+3)") && ok(["3(x + 3)"], "3 × (x + 3)"), "× may be typed or not");
  assert.ok(!ok(["3(x + 3)"], "3 × x + 3") && !ok(["3(x + 3)"], "3 x 3"), "forgotten brackets");
  assert.ok(ok(["7x + 98"], "7x+98") && !ok(["7x + 98"], "7x × 98") && !ok(["7x + 98"], "7x – 98"), "+ is not × nor –");
  assert.ok(ok(["7x − 98"], "7x - 98") && ok(["7x − 98"], "7x–98") && !ok(["7x − 98"], "7x + 98"), "any minus sign");
  assert.ok(!ok(["7x + 98"], "7(x + 98)"), "a product is not a sum");
  assert.ok(!ok(["9x − 36"], "9(x − 36)") && !ok(["9x − 36"], "9(x-36)") && ok(["9x − 36"], "9x-36"), "brackets added to a difference");
  assert.ok(ok(["peut-être"], "peut - être") && ok(["1914-1918"], "1914 – 1918"), "a hyphenated word is still one word");
  assert.ok(ok(["5 + 8"], "5+8") && !ok(["5 + 8"], "5 × 8"));
  assert.ok(ok(["kg/m³"], "kg/m3") || ok(["kg/m³"], "kg/m³"), "a unit is not an expression");
  assert.ok(ok(["A appartient à (d)"], "A appartient à (d)"), "brackets around a letter are not a product");
  assert.ok(ok(["FG²"], "FG^2") && ok(["81 cm²"], "81 cm^2") && ok(["27 m³"], "27 m^3"), "^2 and ^3 typed on a phone");
  assert.ok(ok(["−15"], "- 15") && ok(["−15"], " − 15") && !ok(["15"], "- 15"), "a space after a leading minus");
  assert.ok(X.fillAccepted({ answers: ["-15"] }, "- 15") && X.fillAccepted({ answers: ["9 cm²"] }, "9 cm^2"), "fill too");
  assert.ok(ok(["x = −6"], "x=-6") && ok(["x = −6"], "x =-6") && ok(["x = −6"], "x = - 6") && !ok(["x = −6"], "x = 6"), "a minus right after =");
  assert.ok(ok(["x²"], "x ^ 2") && ok(["x²"], "x ^2"), "spaces around ^");
  assert.ok(ok(["1515 (Marignan)"], "1515 Marignan"), "a date with words in brackets is not an expression");
  assert.ok(ok(["9x − 36"], "9x－36"), "a full-width minus");
  assert.ok(!ok(["149"], "√149") && ok(["√149"], "√149") && !ok(["√149"], "149"), "√ counts");
  assert.ok(ok(["√40 ≈ 6,3"], "√ 40 ≈ 6,3"), "a space after √");
  assert.ok(ok(["9x − 36"], "9x — 36") && ok(["x < −6"], "x<-6") && ok(["−3 ; −1"], "-3;-1"), "em dash, minus after < or ;");
  assert.ok(ok(["Louis XIV (1643-1715)"], "Louis XIV 1643-1715"), "a hyphen between dates is not a minus");
  assert.ok(ok(["x²"], "x^2.") && X.fillAccepted({ answers: ["NP²"] }, "NP^2.") && !ok(["x²"], "x^2.5"), "^2 before a final point");
  assert.ok(X.fillAccepted({ answers: ["−4"] }, "-4") && X.fillAccepted({ answers: ["-4"] }, "–4") && X.fillAccepted({ answers: ["x = -4"] }, "x = −4"), "fill: any minus before a number");
  assert.ok(X.fillAccepted({ answers: ["Jean-Jacques"] }, "Jean-Jacques") && !X.fillAccepted({ answers: ["4"] }, "-4"), "fill: a hyphen in a word stays, a minus still counts");
});

test("question: English short and long forms are the same answer", () => {
  const ok = (answers, value) => X.questionAccepted({ answers }, value, "en");
  assert.ok(ok(["I am not tall."], "I'm not tall"));
  assert.ok(ok(["She doesn't like spinach."], "she does not like spinach"));
  assert.ok(ok(["It isn't difficult."], "It's not difficult."));
  assert.ok(ok(["I can't swim."], "I cannot swim") && ok(["I can't swim."], "I can not swim"));
  assert.ok(ok(["I have got a cat."], "I’ve got a cat"), "curly apostrophe (phone keyboards)");
  assert.ok(ok(["My sister has got blonde hair."], "My sister's got blonde hair"));
  assert.ok(!ok(["She doesn't like spinach."], "She doesn't likes spinach"));
  assert.ok(!ok(["It isn't difficult."], "its not difficult"), "its is not it's");
  assert.ok(!ok(["Tom's book"], "Tom is book"), "a possessive 's stays a possessive");
  assert.strictEqual(X.answerKey("I'm 12, aren't I?", "en"), "i am 12 are not i");
  assert.ok(ok(["1,000 people"], "1000 people") && ok(["2.5 km"], "2,5 km"), "English: 1,000 is a thousand, the point is a decimal");
});

/* ---------- speech: choice of the device voice (field `listen`) ---------- */

test("pickVoice: only local voices of the pack language, exact region first, then default, then any", () => {
  const v = (name, lang, localService = true, def = false) => ({ name, lang, localService, default: def });
  const online = v("Google français", "fr-FR", false);
  const ca = v("Amélie", "fr-CA");
  const fr = v("Thomas", "fr_FR");
  const en = v("Daniel", "en-GB");
  const us = v("Samantha", "en-US", true, true);
  assert.strictEqual(X.pickVoice([online, ca, fr, en], "fr").name, "Thomas", "fr-FR (also written fr_FR) wins");
  assert.strictEqual(X.pickVoice([online, ca, en], "fr").name, "Amélie", "another French region if no fr-FR");
  assert.strictEqual(X.pickVoice([online, en], "fr"), null, "an online voice is never used (the text would leave the device)");
  assert.strictEqual(X.pickVoice([us, en, fr], "en").name, "Daniel", "English pack: en-GB first");
  assert.strictEqual(X.pickVoice([v("Alex", "en-US"), us], "en").name, "Samantha", "then the default voice");
  assert.strictEqual(X.pickVoice([v("Frank", "fr")], "fr").name, "Frank", "a bare language tag matches");
  assert.strictEqual(X.pickVoice([v("Fritz", "fy-NL")], "fr"), null, "fy is not fr");
  assert.strictEqual(X.pickVoice([], "fr"), null);
  assert.strictEqual(X.pickVoice(null, "fr"), null);
});

test("pickVoice: premium, then enhanced voices first; Apple novelty voices (Eddy, Grandma…) only as a last resort", () => {
  const v = (name, lang, voiceURI = "", def = false) => ({ name, lang, voiceURI, localService: true, default: def });
  const eddy = v("Eddy (Français (France))", "fr-FR", "com.apple.eloquence.fr-FR.Eddy", true);
  const grandma = v("Grandma (Français (France))", "fr-FR", "com.apple.eloquence.fr-FR.Grandma");
  const thomas = v("Thomas", "fr-FR", "com.apple.voice.compact.fr-FR.Thomas");
  const thomasPlus = v("Thomas (Améliorée)", "fr-FR", "com.apple.voice.enhanced.fr-FR.Thomas");
  const audrey = v("Audrey (Premium)", "fr-FR", "com.apple.voice.premium.fr-FR.Audrey");
  const amelie = v("Amélie (Premium)", "fr-CA", "com.apple.voice.premium.fr-CA.Amelie");
  assert.strictEqual(X.pickVoice([eddy, grandma, thomas], "fr").name, "Thomas", "a normal voice beats the default novelty voice");
  assert.strictEqual(X.pickVoice([eddy, thomas, thomasPlus], "fr").name, "Thomas (Améliorée)", "enhanced beats compact");
  assert.strictEqual(X.pickVoice([eddy, thomasPlus, audrey], "fr").name, "Audrey (Premium)", "premium first");
  assert.strictEqual(X.pickVoice([thomasPlus, amelie], "fr").name, "Amélie (Premium)", "quality before the region");
  assert.strictEqual(X.pickVoice([amelie, audrey], "fr").name, "Audrey (Premium)", "same quality: fr-FR first");
  assert.strictEqual(X.pickVoice([grandma, eddy], "fr").name, "Eddy (Français (France))", "only novelty voices: still a voice (default)");
  // the real Chrome list on a Mac without extra voices: voiceURI = name, Amélie (fr-CA) is the default
  const chrome = ["Amélie|fr-CA", "Eddy (français (France))|fr-FR", "Flo (français (France))|fr-FR", "Jacques|fr-FR", "Thomas|fr-FR"]
    .map((x, i) => { const [name, lang] = x.split("|"); return { name, lang, voiceURI: name, localService: true, default: i === 0 }; });
  assert.strictEqual(X.pickVoice(chrome, "fr").name, "Thomas", "Thomas rather than Jacques, Amélie (fr-CA) or Eddy");
  assert.strictEqual(X.pickVoice(chrome, "fr", ["Thomas|Thomas"]).name, "Jacques", "a silent voice is excluded by its key");
});

test("mcqMultiAccepted: right only with exactly the right boxes, in any order", () => {
  const ex = { answer: [0, 2] };
  assert.strictEqual(X.mcqMultiAccepted(ex, [2, 0]), true);
  assert.strictEqual(X.mcqMultiAccepted(ex, [0]), false, "one missing");
  assert.strictEqual(X.mcqMultiAccepted(ex, [0, 1, 2]), false, "one too many");
  assert.strictEqual(X.mcqMultiAccepted({ answer: [3] }, [3]), true);
});

test("findDocument: docId on any exercise, letterId and letters still read", () => {
  const data = { documents: [{ id: "t1", text: "x" }] };
  assert.strictEqual(X.findDocument(data, { type: "mcq", docId: "t1" }).id, "t1");
  assert.strictEqual(X.findDocument(data, { type: "mcq", docId: "t2" }), null);
  assert.strictEqual(X.findDocument({ letters: [{ id: 3, text: "y" }] }, { letterId: 3 }).id, 3);
  assert.strictEqual(X.findDocument(null, { docId: "t1" }), null);
});

test("rich: in a language pack (en / es), a French \"(…)\" gloss is wrapped small; never in a fr pack, never inside [[…]]", () => {
  const env = load({ scripts: ["js/core/i18n.js", ...pageScripts("voix.html", "js/exercises/")] }).window;
  const Y = env.Exercises;
  assert.strictEqual(Y.rich("You should talk. (Tu devrais parler.)"), "You should talk. (Tu devrais parler.)", "fr pack: unchanged");
  env.I18N.setLang("es");
  assert.strictEqual(Y.rich("Yo **hablo** español. (Je parle espagnol.)"),
    'Yo <strong>hablo</strong> español. <span class="tr-fr">(Je parle espagnol.)</span>');
  assert.strictEqual(Y.rich("**Why don't you ask? (Pourquoi tu ne demandes pas ?)**"),
    '<strong>Why don&#39;t you ask? <span class="tr-fr">(Pourquoi tu ne demandes pas ?)</span></strong>', "inside bold: still wrapped (CSS makes it plain)");
  assert.strictEqual(Y.rich("[[upset|bouleversé(e) (triste)]]"),
    '<span class="tr" tabindex="0" role="button" data-tr="bouleversé(e) (triste)">upset</span>', "bubble text untouched");
  assert.strictEqual(Y.rich("bouleversé(e) (−3)"), "bouleversé(e) (−3)", "short or letter-less groups untouched");
  assert.strictEqual(Y.rich("My friend is bullied. (Mon ami(e) est harcelé(e).)"),
    'My friend is bullied. <span class="tr-fr">(Mon ami(e) est harcelé(e).)</span>', "a gloss holding (e) is wrapped whole");
  env.I18N.setLang("en");
  assert.match(Y.rich("Hi! (Salut !)"), /<span class="tr-fr">\(Salut !\)<\/span>/);
});

test("rich: lines starting with \"- \" become a bullet list; other line breaks stay <br>", () => {
  assert.strictEqual(X.rich("Intro :\n- **a**\n- b"), 'Intro :<ul class="rich-list"><li><strong>a</strong></li><li>b</li></ul>');
  assert.strictEqual(X.rich("a\nb"), "a<br>b");
  assert.strictEqual(X.rich("- a\n- b\nfin"), '<ul class="rich-list rich-more"><li>a</li><li>b</li></ul>fin');
  assert.strictEqual(X.rich("a -b\nc - d"), "a -b<br>c - d", "a dash inside a line is not a bullet");
});

test("rich: lines \"1. \", \"2. \"… become numbered steps; a \"- \" line under a step is a list inside it", () => {
  assert.strictEqual(X.rich("Ordre :\n1. le **mot**\n2. le sujet"),
    'Ordre :<ol class="rich-list rich-steps"><li><span class="rich-num">1.</span>le <strong>mot</strong></li><li><span class="rich-num">2.</span>le sujet</li></ol>');
  assert.strictEqual(X.rich("1. Regarde :\n- un lieu\n- une raison\n2) Choisis.\nFin"),
    '<ol class="rich-list rich-steps rich-more"><li><span class="rich-num">1.</span>Regarde :<ul class="rich-list"><li>un lieu</li><li>une raison</li></ul></li>' +
    '<li><span class="rich-num">2)</span>Choisis.</li></ol>Fin', "bullets nest in the step; text after: gap below");
  assert.strictEqual(X.rich("2. Trouve le pronom :\n- yo\n- tú"), '2. Trouve le pronom :<ul class="rich-list"><li>yo</li><li>tú</li></ul>',
    "a lone step stays as written, its bullets stay a list");
  assert.strictEqual(X.rich("1. segment · 2. milieu"), "1. segment · 2. milieu", "steps inside one line: untouched");
  assert.strictEqual(X.rich("En 1789.\n2024 fut"), "En 1789.<br>2024 fut", "a year is not a step");
});

test("question: answers all fraction(a/b) are typed in two boxes; num/den compared like a typed a/b", () => {
  assert.strictEqual(JSON.stringify(X.answerFraction(" fraction( 73 / 100 ) ")), JSON.stringify({ num: "73", den: "100" }));
  for (const a of ["73/100", "fraction(3/4) de litre", "fraction(3/)", "", null]) assert.strictEqual(X.answerFraction(a), null, String(a));
  const ok = (answers, value) => X.questionAccepted({ answers }, value, "fr");
  for (const v of ["3/4", " 3 / 4 ", "3⁄4", "¾"]) assert.strictEqual(ok(["fraction(3/4)"], v), true, v);
  for (const v of ["34", "3 4", "4/3", "3/40", "30/4"]) assert.strictEqual(ok(["fraction(3/4)"], v), false, v);
  assert.strictEqual(ok(["fraction(3/4)", "fraction(6/8)"], "6/8"), true, "an equal fraction listed by the author");
  assert.strictEqual(ok(["fraction(3/4)"], "6/8"), false, "not listed: not accepted");
  assert.strictEqual(ok(["fraction(x/2)"], "X/2"), true, "a letter, case ignored");
  // mixed answers: a fraction in a sentence, typed in the text box
  assert.strictEqual(ok(["fraction(3/4) de litre"], "3/4 de litre"), true);
  assert.strictEqual(ok(["fraction(3/4) de litre"], "3 de litre"), false);
  assert.strictEqual(ok(["fraction(1/2) + fraction(1/4) = fraction(3/4)"], "1/2 + 1/4 = 3/4"), true, "signs of an expression with fractions");
  assert.strictEqual(ok(["fraction(1/2) + fraction(1/4) = fraction(3/4)"], "1/2 - 1/4 = 3/4"), false);
  // a slash between two words still reads as a space, as before (units)
  assert.strictEqual(ok(["1 g/cm³"], "1 g/cm³"), true);
  assert.strictEqual(ok(["kg/m³"], "kg m³"), true);
});

test("typedFractions: a typed a/b drawn as a fraction (escaped), a date or a text without a/b gives nothing", () => {
  const frac = (n, d) => '<span class="frac"><span class="frac-num">' + n + '</span><span class="frac-sep">/</span><span class="frac-den">' + d + "</span></span>";
  assert.strictEqual(X.typedFractions("3/4 de litre"), frac("3", "4") + " de litre");
  assert.strictEqual(X.typedFractions("<b> 1 / 2"), "&lt;b&gt; " + frac("1", "2"));
  for (const t of ["", "trois quarts", "14/07/1789", "km/h", "3/", "x/2"]) assert.strictEqual(X.typedFractions(t), "", t);
});

test("fill with several blanks: one answer per ___ (a text or a list), each box checked, the sentence completed", () => {
  const sentence = "fraction(1/4) + fraction(1/6) = fraction(___/12) + fraction(___/12) = fraction(___/12)";
  const ex = { sentence, answers: ["3", ["2", "deux"], ["5"]] };
  assert.strictEqual(X.fillAccepted(ex, ["3", "2", "5"]), true);
  assert.strictEqual(X.fillAccepted(ex, [" 3 ", "DEUX", "5"]), true, "any accepted answer of a box, case and spaces ignored");
  assert.strictEqual(X.fillAccepted(ex, ["3", "3", "5"]), false);
  assert.strictEqual(X.fillAccepted(ex, ["3", "2"]), false, "a box missing");
  assert.strictEqual(X.fillAccepted(ex, "3"), false, "a single text is not the boxes");
  assert.strictEqual(JSON.stringify(X.fillBoxes(ex, ["3", "4", "5"])), "[true,false,true]", "each box right or wrong");
  assert.strictEqual(X.fillSolution(ex), "fraction(1/4) + fraction(1/6) = fraction(3/12) + fraction(2/12) = fraction(5/12)");
  assert.strictEqual(X.fillValue(ex, ["3", "4", "5"]), "1/4 + 1/6 = 3/12 + 4/12 = 5/12", "the given answer: the completed sentence, fractions a/b");
  const word = { sentence: "Le ___ mange la ___.", answers: ["chat", ["souris", "sourit"]] };
  assert.strictEqual(X.fillAccepted(word, ["Chat", "souris."]), true);
  assert.strictEqual(X.fillAccepted(word, ["chien", "souris"]), false);
  // one blank: the answers stay whole answers (unchanged format)
  assert.strictEqual(X.fillAccepted({ sentence: "Le ___ dort.", answers: ["chat", "matou"] }, "matou"), true);
  assert.strictEqual(X.fillAccepted({ sentence: "fraction(___/___)", answers: ["fraction(1/2)"] }, ["1", "2"]), true);
});

test("numericBoxes: a number keypad only for a box whose expected answers all are digits", () => {
  const nb = (ex) => JSON.stringify(X.numericBoxes(ex));
  assert.strictEqual(nb({ type: "question", answers: ["fraction(3/4)", "fraction(6/8)"] }), "[true,true]");
  assert.strictEqual(nb({ type: "question", answers: ["fraction(-3/4)"] }), "[false,true]", "a minus sign: text keyboard for the numerator");
  assert.strictEqual(nb({ type: "question", answers: ["fraction(x/2)"] }), "[false,true]", "a letter");
  assert.strictEqual(nb({ type: "question", answers: ["fraction(2,5/10)"] }), "[false,true]", "a decimal comma");
  assert.strictEqual(nb({ type: "question", answers: ["fraction(3/4)", "fraction(3/x)"] }), "[true,false]", "every answer counts");
  assert.strictEqual(nb({ type: "fill", sentence: "fraction(___/100)", answers: ["fraction(73/100)"] }), "[true]");
  assert.strictEqual(nb({ type: "fill", sentence: "fraction(___/___)", answers: ["fraction(-1/2)"] }), "[false,true]");
  assert.strictEqual(nb({ type: "fill", sentence: "fraction(1/4) = fraction(___/12) = ___", answers: ["3", ["0,25", "0.25"]] }), "[true,false]", "several blanks: the answers of each box");
  assert.strictEqual(nb({ type: "fill", sentence: "Le ___ dort.", answers: ["12"] }), "[false]", "a word blank keeps the text keyboard");
});
