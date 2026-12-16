// @ts-check
/* Révision Quest — « Mes notes »: the grades the child's parents entered (api, getDeviceGradeBook), read-only, on a
   family device only (Grades.canShow). Read from the server each time the page opens, never kept in this browser.
   The averages, the general average and the trends come from the server; js/core/grades.js only draws them. */
import { showHome } from "./home.js";
import { deviceChildOf } from "./link.js";
import { route, setNav } from "../nav.js";
import { S } from "../state.js";
import { Sound } from "../ui/sound.js";
import { each, h, leavePack, on, show } from "../ui/ui.js";
import { E, safeColor } from "../ui/util.js";

/** Children whose grades the server refused (before 6e, no longer on this device…): no button until the next page load.
    @type {Record<string, boolean>} */
var refused = {};

/** The device child whose grades « Mes notes » shows for this player, or null when the page is not offered.
    @param {Profile} me @returns {DeviceChild | null} */
export function gradesChild(me) {
  var child = deviceChildOf(me.id);
  var device = { available: Sync.available(), paired: Sync.isPaired(), shared: Sync.isShared() };
  return child && Grades.canShow(device, child) && !refused[child.id] ? child : null;
}

/** The « Mes notes » button of the home screen (empty when the page is not offered). @param {Profile} me */
export function gradesButtonHtml(me) {
  return gradesChild(me) ? '<button class="btn btn-white" data-act="grades">📈 Mes notes</button>' : "";
}

/** The charts drawn on the screen shown, redrawn at the new width when the window changes size. @type {(() => void) | null} */
var redraw = null;
var resizeTimer = 0;
window.addEventListener("resize", function () {
  clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(function () { if (redraw) redraw(); }, 150);
});

/** @param {string} body @param {number} year 0: not known yet */
function screen(body, year) {
  return '<section class="screen grades">' +
    '<header class="screen-head"><button class="btn-icon" data-act="back" aria-label="Retour">←</button><h2>📈 Mes notes</h2>' +
    '<span class="head-right">' + (year ? E(Grades.yearLabel(year)) : "") + "</span></header>" + body + "</section>";
}

export function showGrades() {
  var me = Engine.currentProfile();
  var child = me ? gradesChild(me) : null;
  if (!child) { showHome(); return; }
  leavePack();
  route("notes");
  setNav(showHome, showGrades);
  redraw = null;
  var token = S.loadToken;
  var node = h(screen('<div class="card empty-card" aria-live="polite"><p>⏳ Je cherche tes notes…</p></div>', 0));
  on(node, "back", function () { Sound.tap(); showHome(); });
  show(node);
  var childId = child.id;
  Sync.grades(childId).then(function (res) {
    if (S.loadToken !== token) return; // the player went elsewhere
    if (res.ok) { showBook(res.book); return; }
    if (res.reason === "unavailable") { refused[childId] = true; showHome(); return; }
    if (res.reason === "locked") { showHome(); return; } // Sync asks for the code again; the button comes back after it
    var failed = h(screen('<div class="card empty-card" role="alert"><div class="result-icon">' + (res.reason === "offline" ? "📴" : "⚠️") + "</div>" +
      "<p>" + (res.reason === "offline" ? "Pas de connexion : tes notes ne peuvent pas s'afficher." : "Tes notes ne peuvent pas s'afficher pour le moment.") + "</p>" +
      '<button class="btn btn-primary" data-act="retry">↻ Réessayer</button></div>', 0));
    on(failed, "back", function () { Sound.tap(); showHome(); });
    on(failed, "retry", function () { Sound.tap(); showGrades(); });
    show(failed);
  });
}

/** The subjects of the book that have something to show: a grade or an average. @param {GradeBook} book */
function shownSubjects(book) {
  return book.subjects.filter(function (s) {
    return typeof s.yearAverage === "number" || book.grades.some(function (g) { return g.subject === s.subject; });
  });
}

/** @param {GradeBook} book */
function showBook(book) {
  var subjects = shownSubjects(book);
  var running = lastRunning(book.overall);
  var body = !subjects.length
    ? '<div class="card empty-card"><div class="result-icon">📒</div><h3>Pas encore de notes</h3>' +
      "<p>Tes parents n'ont pas encore ajouté de notes. Quand ils le feront, tu verras ici comment elles évoluent.</p></div>"
    : '<p class="screen-help">Les notes ajoutées par tes parents, toutes ramenées sur 20. Touche un point pour voir le détail.</p>' +
      (running ? overallCard(running) : "") + subjects.map(function (s, i) { return subjectCard(s, i, book.periods.kind); }).join("");
  var node = h(screen(body, book.year));
  on(node, "back", function () { Sound.tap(); showHome(); });
  show(node);
  redraw = function () {
    if (!document.body.contains(node)) { redraw = null; return; }
    drawCharts(node, book, subjects);
  };
  redraw();
}

/** The last month of the year with a general average, or null. @param {GradeMonth[]} overall @returns {GradeMonth | null} */
function lastRunning(overall) {
  for (var i = overall.length - 1; i >= 0; i--) if (typeof overall[i].runningAverage === "number") return overall[i];
  return null;
}

/** @param {GradeMonth} m */
function overallCard(m) {
  var where = Grades.classWords(m.runningComparableAverage, m.runningClassAverage); // on the same grades as the class
  return '<div class="card grades-card" style="--c:#7C3AED">' +
    '<div class="grades-head"><h3>🎯 Ma moyenne générale</h3>' +
      '<p class="grades-big"><b>' + Grades.num(/** @type {number} */ (m.runningAverage)) + "</b><small>/20</small></p></div>" +
    whereHtml(where, m.runningComparableAverage, m.runningClassAverage, false) +
    '<div class="grades-plot" data-chart="overall"></div>' +
    '<p class="grades-tip" aria-live="polite">Depuis septembre, chaque matière compte autant.</p>' +
    '<ul class="grades-legend"><li><span class="key-running" aria-hidden="true"></span>Moi, depuis septembre</li>' +
      '<li><span class="key-month" aria-hidden="true"></span>Moi, chaque mois</li>' +
      (typeof m.runningClassAverage === "number" ? '<li><span class="key-class" aria-hidden="true"></span>La classe</li>' : "") + "</ul>" +
  "</div>";
}

/** The place against the class, with the two numbers it compares: the child's average on the grades that have a class
    average, or the report card's, and the class's.
    @param {{ cls: string, text: string } | null} where @param {number | null} mine @param {number | null} theirs
    @param {boolean} fromReport */
function whereHtml(where, mine, theirs, fromReport) {
  if (!where || typeof mine !== "number" || typeof theirs !== "number") return "";
  return '<p class="grades-where ' + where.cls + '">' + E(where.text) + "</p>" +
    '<p class="grades-compared">' + (fromReport ? "Sur le bulletin" : "Sur les devoirs notés aussi pour la classe") +
      " : toi " + Grades.num(mine) + ", la classe " + Grades.num(theirs) + ".</p>";
}

/** @param {GradeSubjectSummary} s @param {number} i @param {GradePeriodKind} kind */
function subjectCard(s, i, kind) {
  var info = Packs.gradeSubject(s.subject) || { id: s.subject, label: s.subject, icon: "📘", color: "#7C4DFF" };
  var trend = Grades.trendWords(s.trend);
  var last = Grades.lastWithClass(s);
  var where = last ? Grades.classWords(last.comparableAverage, last.classAverage) : null; // on the same grades as the class
  var periods = s.periods.filter(function (p) { return typeof p.average === "number"; }).map(function (p) {
    return '<span class="grades-period"><b>' + E(Grades.periodName(kind, p.period)) + "</b> " +
      Grades.num(/** @type {number} */ (p.average)) + (p.source === "report" ? ' <small>(bulletin)</small>' : "") + "</span>";
  }).join("");
  return '<div class="card grades-card" style="--c:' + safeColor(info.color) + '">' +
    '<div class="grades-head"><h3><span aria-hidden="true">' + E(info.icon) + "</span> " + E(info.label) + "</h3>" +
      (typeof s.yearAverage === "number" ? '<p class="grades-big"><b>' + Grades.num(s.yearAverage) + "</b><small>/20</small></p>" : "") + "</div>" +
    (trend ? '<p class="grades-trend ' + trend.cls + '"><span aria-hidden="true">' + trend.icon + "</span> " + E(trend.text) + "</p>"
      : '<p class="grades-trend none">Encore quelques notes et tu verras si ça monte ou si ça baisse.</p>') +
    (last ? whereHtml(where, last.comparableAverage, last.classAverage, last.source === "report") : "") +
    '<div class="grades-plot" data-chart="subject" data-i="' + i + '"></div>' +
    '<p class="grades-tip" aria-live="polite">Touche un point pour voir la note.</p>' +
    (periods ? '<p class="grades-periods">' + periods + "</p>" : "") +
  "</div>";
}

/** @param {HTMLElement} node @param {GradeBook} book @param {GradeSubjectSummary[]} subjects */
function drawCharts(node, book, subjects) {
  each(node, '[data-chart="overall"]', /** @param {HTMLElement} el */ function (el) {
    var chart = Grades.overallChart(book.overall, book.year, Math.max(260, el.clientWidth));
    el.innerHTML = overallSvg(chart);
    var tip = tipOf(el);
    each(el, ".grades-month", /** @param {HTMLElement} col */ function (col) {
      var c = chart.columns[+(col.getAttribute("data-i") || 0)];
      col.addEventListener("focus", function () { tip.textContent = monthText(c.month, /** @type {GradeMonth} */ (c.data)); });
      col.addEventListener("mouseenter", function () { tip.textContent = monthText(c.month, /** @type {GradeMonth} */ (c.data)); });
      col.addEventListener("click", function () { tip.textContent = monthText(c.month, /** @type {GradeMonth} */ (c.data)); });
    });
  });
  each(node, '[data-chart="subject"]', /** @param {HTMLElement} el */ function (el) {
    var s = subjects[+(el.getAttribute("data-i") || 0)];
    var info = Packs.gradeSubject(s.subject);
    var grades = book.grades.filter(function (g) { return g.subject === s.subject; });
    var chart = Grades.subjectChart(grades, book.periods, book.year, Math.max(260, el.clientWidth));
    el.innerHTML = subjectSvg(chart, safeColor(info ? info.color : ""), info ? info.label : s.subject);
    var tip = tipOf(el);
    each(el, ".grades-point", /** @param {HTMLElement} pt */ function (pt) {
      var g = chart.points[+(pt.getAttribute("data-i") || 0)].grade;
      /** @param {Event} e */
      var shown = function (e) {
        tip.textContent = gradeText(g);
        each(el, ".grades-point.on", /** @param {HTMLElement} x */ function (x) { x.classList.remove("on"); });
        pt.classList.add("on");
        if (e.type === "click") Sound.tap();
      };
      pt.addEventListener("focus", shown);
      pt.addEventListener("mouseenter", shown);
      pt.addEventListener("click", shown);
    });
  });
}

/** The tip line under a chart. @param {HTMLElement} plot @returns {HTMLElement} */
function tipOf(plot) {
  return /** @type {HTMLElement} */ (/** @type {HTMLElement} */ (plot.parentNode).querySelector(".grades-tip"));
}

/** @param {GradeEntry} g */
function gradeText(g) {
  var mark = Grades.num(g.value) + "/" + Grades.num(g.outOf);
  return (g.label || "Devoir") + " · " + Grades.dayLong(g.date) + " : " + mark +
    (g.outOf !== 20 ? " (" + Grades.num(Grades.onTwenty(g.value, g.outOf)) + "/20)" : "") +
    (typeof g.classAverage === "number" ? ", classe " + Grades.num(g.classAverage) + "/" + Grades.num(g.outOf) : "");
}

/** @param {string} month @param {GradeMonth} m */
function monthText(month, m) {
  var name = Grades.monthLong(month);
  var parts = [typeof m.average === "number" ? "ce mois-ci " + Grades.num(m.average) : "pas de note ce mois-ci"];
  if (typeof m.runningAverage === "number") parts.push("depuis septembre " + Grades.num(m.runningAverage) + (typeof m.runningClassAverage === "number" ? " (classe " + Grades.num(m.runningClassAverage) + ")" : ""));
  return name.charAt(0).toUpperCase() + name.slice(1) + " : " + parts.join(", ");
}

/** The grid, the 0–20 labels and the month names of a chart. @param {{ plot: GradeChartPlot, yTicks: Array<{ y: number, label: string }>, height: number }} c
    @param {Array<{ x: number, label: string }>} months @param {"start" | "middle"} anchor */
function axes(c, months, anchor) {
  return c.yTicks.map(function (t) {
    return '<line class="grades-grid" x1="' + c.plot.left + '" x2="' + c.plot.right + '" y1="' + t.y.toFixed(1) + '" y2="' + t.y.toFixed(1) + '"/>' +
      '<text class="grades-axis" x="' + (c.plot.left - 6) + '" y="' + (t.y + 4).toFixed(1) + '" text-anchor="end">' + t.label + "</text>";
  }).join("") + months.map(function (m) {
    return m.label ? '<text class="grades-axis" x="' + m.x.toFixed(1) + '" y="' + (c.height - 6) + '" text-anchor="' + anchor + '">' + E(m.label) + "</text>" : "";
  }).join("");
}

/** @param {OverallChart} c */
function overallSvg(c) {
  var cols = c.columns.map(function (col, i) {
    return col.data ? '<rect class="grades-month" data-i="' + i + '" x="' + col.x1.toFixed(1) + '" y="' + c.plot.top + '" width="' + (col.x2 - col.x1).toFixed(1) +
      '" height="' + (c.plot.bottom - c.plot.top) + '" tabindex="0" role="img" aria-label="' + E(monthText(col.month, col.data)) + '"/>' : "";
  }).join("");
  return '<svg class="grades-svg" viewBox="0 0 ' + c.width + " " + c.height + '" width="' + c.width + '" height="' + c.height +
    '" role="group" aria-label="Ma moyenne générale, mois par mois, sur 20">' +
    '<g aria-hidden="true">' + axes(c, c.columns, "middle") +
      (c.runningClassLine ? '<path class="grades-class-line" d="' + c.runningClassLine + '"/>' : "") +
      (c.monthLine ? '<path class="grades-month-line" d="' + c.monthLine + '"/>' : "") +
      (c.runningLine ? '<path class="grades-running-line" d="' + c.runningLine + '"/>' : "") +
      c.points.map(function (p) { return '<circle class="grades-month-dot" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5"/>'; }).join("") +
    "</g>" + cols + "</svg>";
}

/** @param {SubjectChart} c @param {string} color @param {string} label */
function subjectSvg(c, color, label) {
  var bands = c.bands.map(function (b, i) {
    return '<rect class="grades-band' + (i % 2 ? " odd" : "") + '" x="' + b.x1.toFixed(1) + '" y="' + c.plot.top + '" width="' + Math.max(0, b.x2 - b.x1).toFixed(1) +
      '" height="' + (c.plot.bottom - c.plot.top) + '"/>' +
      (b.label ? '<text class="grades-band-label" x="' + ((b.x1 + b.x2) / 2).toFixed(1) + '" y="' + (c.plot.top - 7) + '" text-anchor="middle">' + E(b.label) + "</text>" : "");
  }).join("");
  var marks = c.classPoints.map(function (p) {
    return '<rect class="grades-class-mark" x="' + (p.x - 3.5).toFixed(1) + '" y="' + (p.y - 3.5).toFixed(1) + '" width="7" height="7"/>';
  }).join("");
  var points = c.points.map(function (p, i) {
    return '<g class="grades-point" data-i="' + i + '" tabindex="0" role="img" aria-label="' + E(gradeText(p.grade)) + '">' +
      '<circle class="grades-hit" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="12"/>' +
      '<circle class="grades-dot" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="' + color + '"/></g>';
  }).join("");
  return '<svg class="grades-svg" viewBox="0 0 ' + c.width + " " + c.height + '" width="' + c.width + '" height="' + c.height +
    '" role="group" aria-label="' + E("Mes notes de " + label + " sur l'année, sur 20") + '">' +
    '<g aria-hidden="true">' + bands + axes(c, c.months, "start") +
      (c.classPoints.length > 1 ? '<path class="grades-class-line" d="' + c.classLine + '"/>' : "") + marks +
      (c.points.length > 1 ? '<path class="grades-line" d="' + c.line + '" stroke="' + color + '"/>' : "") +
    "</g>" + points + "</svg>" +
    '<ul class="grades-legend"><li><span class="key-dot" style="background:' + color + '" aria-hidden="true"></span>Mes notes</li>' +
      (c.classPoints.length ? '<li><span class="key-class" aria-hidden="true"></span>Moyenne de la classe</li>' : "") + "</ul>";
}
