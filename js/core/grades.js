/* Révision Quest — the grades of a child, as « Mes notes » shows them (js/app/screens/grades.js): who sees the page,
   the words of a trend and of the place against the class, and the geometry of the charts (scale 0 to 20, like the
   parents' page in app/src/grades.ts). The server computes every average (oas/schemas/grade.yaml): nothing is
   computed again here. */
// @ts-check
(function () {
  "use strict";

  /** Grades start in 6e (catalogue order of the level). */
  var MIN_LEVEL_ORDER = 6;
  /** Gap with the class average, on /20, under which the child is « dans la moyenne de la classe ». */
  var CLASS_MARGIN = 0.5;
  var MONTHS = ["janv", "févr", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"];
  var MONTHS_LONG = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

  /** « Mes notes » is shown on a family device (paired, not a shared post nor a class post), for a child linked to it,
      unlocked, in 6e or above. @param {{ available: boolean, paired: boolean, shared: boolean }} device
      @param {DeviceChild | null} child @returns {boolean} */
  function canShow(device, child) {
    if (!device.available || !device.paired || device.shared || !child || !child.unlocked || child.classroomId) return false;
    var level = window.Packs ? window.Packs.level(child.level) : null;
    return !!level && level.order >= MIN_LEVEL_ORDER;
  }

  /** 14.5 → « 14,5 », 11.25 → « 11,25 », 13 → « 13 ». @param {number} n @returns {string} */
  function num(n) {
    return String(Math.round(n * 100) / 100).replace(".", ",");
  }

  /** The trend of a subject in a child's words; null before 4 grades. @param {GradeTrend} trend
      @returns {{ icon: string, text: string, cls: "up" | "down" | "flat" } | null} */
  function trendWords(trend) {
    if (trend === "up") return { icon: "📈", text: "Ça monte, bravo !", cls: "up" };
    if (trend === "down") return { icon: "📉", text: "Ça baisse un peu : on s'accroche 💪", cls: "down" };
    if (trend === "stable") return { icon: "➡️", text: "Stable", cls: "flat" };
    return null;
  }

  /** Where an average sits against the class average (both on /20); null without both.
      @param {number | null} mine @param {number | null} cls @returns {{ text: string, cls: "above" | "level" | "below" } | null} */
  function classWords(mine, cls) {
    if (typeof mine !== "number" || typeof cls !== "number") return null;
    if (mine - cls >= CLASS_MARGIN) return { text: "Au-dessus de la moyenne de la classe 👏", cls: "above" };
    if (cls - mine >= CLASS_MARGIN) return { text: "Un peu en dessous de la moyenne de la classe : chaque note compte 💪", cls: "below" };
    return { text: "Dans la moyenne de la classe", cls: "level" };
  }

  /** The last period of a subject with a class average and the child's average on the same grades
      (comparableAverage), or null. @param {GradeSubjectSummary} s @returns {GradeSubjectPeriod | null} */
  function lastWithClass(s) {
    for (var i = s.periods.length - 1; i >= 0; i--) {
      var p = s.periods[i];
      if (typeof p.comparableAverage === "number" && typeof p.classAverage === "number") return p;
    }
    return null;
  }

  /** « T2 », « S1 », « Année ». @param {GradePeriodKind} kind @param {number} n @returns {string} */
  function periodName(kind, n) {
    if (kind === "trimester") return "T" + n;
    if (kind === "semester") return "S" + n;
    return "Année";
  }

  /** « 2026-2027 ». @param {number} year @returns {string} */
  function yearLabel(year) { return year + "-" + (year + 1); }

  /** « 2026-10 » → « octobre 2026 ». @param {string} month @returns {string} */
  function monthLong(month) {
    var m = /^(\d{4})-(\d{2})$/.exec(month);
    return m ? MONTHS_LONG[+m[2] - 1] + " " + m[1] : month;
  }

  /** « 2026-10-14 » → « 14 octobre ». @param {string} day @returns {string} */
  function dayLong(day) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
    return m ? +m[3] + " " + MONTHS_LONG[+m[2] - 1] : day;
  }

  /** A grade on its scale brought to /20. @param {number} value @param {number} outOf @returns {number} */
  function onTwenty(value, outOf) { return outOf > 0 ? value * 20 / outOf : 0; }

  /** Days since 1970 of a YYYY-MM-DD day. @param {string} day @returns {number} */
  function dayNumber(day) { return Date.parse(day + "T00:00:00Z") / 86400000; }

  /** YYYY-MM of the month i of a school year (0 = September). @param {number} year @param {number} i @returns {string} */
  function schoolMonth(year, i) { return new Date(Date.UTC(year, 8 + i, 1)).toISOString().slice(0, 7); }

  /** The path of a line through its points; a null point cuts the line. @param {Array<{ x: number, y: number } | null>} points
      @returns {string} */
  function path(points) {
    var out = "", open = false;
    points.forEach(function (p) {
      if (!p) { open = false; return; }
      out += (out ? " " : "") + (open ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1);
      open = true;
    });
    return out;
  }

  /** The plot area and the 0–20 scale shared by the charts. @param {number} width @param {number} height
      @returns {{ plot: GradeChartPlot, y: (v: number) => number, yTicks: Array<{ y: number, label: string }> }} */
  function frame(width, height) {
    var plot = { left: 30, right: width - 10, top: 22, bottom: height - 24 };
    /** @param {number} v */
    var y = function (v) { return plot.bottom - Math.min(20, Math.max(0, v)) / 20 * (plot.bottom - plot.top); };
    return { plot: plot, y: y, yTicks: [0, 5, 10, 15, 20].map(function (v) { return { y: y(v), label: String(v) }; }) };
  }

  /** The grades of a subject over the school year, at this width: from 1 September to the end of the last period (or
      the last grade, when later), 0 to 20. @param {GradeEntry[]} grades @param {GradePeriods} periods
      @param {number} year @param {number} width @param {number} [height] @returns {SubjectChart} */
  function subjectChart(grades, periods, year, width, height) {
    var f = frame(width, height || 190), plot = f.plot;
    var first = dayNumber(year + "-09-01");
    var lastEnd = periods.ends.length ? periods.ends[periods.ends.length - 1] : (year + 1) + "-06-30";
    var last = Math.max.apply(null, [dayNumber(lastEnd)].concat(grades.map(function (g) { return dayNumber(g.date); })));
    /** @param {string} day */
    var x = function (day) { return plot.left + (dayNumber(day) - first) / Math.max(1, last - first) * (plot.right - plot.left); };
    /** @type {Array<{ x: number, label: string }>} */
    var months = [];
    for (var i = 0; i < 12; i++) {
      var month = schoolMonth(year, i);
      if (dayNumber(month + "-01") > last) break;
      months.push({ x: x(month + "-01"), label: MONTHS[+month.slice(5) - 1] });
    }
    // one month name out of two when they lack room (phone)
    var step = months.length > 1 && (plot.right - plot.left) / months.length < 34 ? 2 : 1;
    var count = periods.kind === "trimester" ? 3 : periods.kind === "semester" ? 2 : 1;
    var edges = [plot.left].concat(periods.ends.slice(0, count - 1).map(x), [plot.right]);
    /** @type {Array<{ x1: number, x2: number, label: string }>} */
    var bands = [];
    for (var p = 0; p < count; p++) bands.push({ x1: edges[p], x2: Math.max(edges[p], edges[p + 1]), label: count > 1 ? periodName(periods.kind, p + 1) : "" });
    var sorted = grades.slice().sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    var points = sorted.map(function (g) { return { x: x(g.date), y: f.y(onTwenty(g.value, g.outOf)), grade: g }; });
    var classPoints = sorted.filter(function (g) { return typeof g.classAverage === "number"; })
      .map(function (g) { return { x: x(g.date), y: f.y(onTwenty(/** @type {number} */ (g.classAverage), g.outOf)), grade: g }; });
    return {
      width: width, height: height || 190, plot: plot, yTicks: f.yTicks,
      months: months.filter(function (m, k) { return k % step === 0; }),
      bands: bands, points: points, classPoints: classPoints, line: path(points), classLine: path(classPoints)
    };
  }

  /** The general average month by month over the school year, at this width: one column per month from September to
      June (July and August only when they have an average). @param {GradeMonth[]} overall @param {number} year
      @param {number} width @param {number} [height] @returns {OverallChart} */
  function overallChart(overall, year, width, height) {
    var f = frame(width, height || 190), plot = f.plot;
    /** @type {Record<string, GradeMonth>} */
    var byMonth = {};
    overall.forEach(function (m) { byMonth[m.month] = m; });
    var lastMonth = overall.length ? overall[overall.length - 1].month : "";
    /** @type {string[]} */
    var months = [];
    for (var i = 0; i < 12; i++) {
      var month = schoolMonth(year, i);
      if (i >= 10 && month > lastMonth) break;
      months.push(month);
    }
    var band = (plot.right - plot.left) / months.length;
    var step = band < 34 ? 2 : 1;
    var columns = months.map(function (month, k) {
      return {
        x1: plot.left + k * band, x2: plot.left + (k + 1) * band, x: plot.left + (k + 0.5) * band,
        label: k % step === 0 ? MONTHS[+month.slice(5) - 1] : "", month: month,
        data: Object.prototype.hasOwnProperty.call(byMonth, month) ? byMonth[month] : null
      };
    });
    /** @param {(m: GradeMonth) => number | null} pick */
    var at = function (pick) {
      return columns.map(function (c) {
        var v = c.data ? pick(c.data) : null;
        return typeof v === "number" ? { x: c.x, y: f.y(v) } : null;
      });
    };
    var dots = /** @type {Array<{ x: number, y: number }>} */ (at(function (m) { return m.average; }).filter(Boolean));
    return {
      width: width, height: height || 190, plot: plot, yTicks: f.yTicks, columns: columns, points: dots,
      monthLine: path(at(function (m) { return m.average; })),
      runningLine: path(at(function (m) { return m.runningAverage; })),
      runningClassLine: path(at(function (m) { return m.runningClassAverage; })),
      y: f.y
    };
  }

  /** @type {GradesApi} */
  var Grades = {
    MIN_LEVEL_ORDER: MIN_LEVEL_ORDER,
    canShow: canShow,
    num: num,
    trendWords: trendWords,
    classWords: classWords,
    lastWithClass: lastWithClass,
    periodName: periodName,
    yearLabel: yearLabel,
    monthLong: monthLong,
    dayLong: dayLong,
    onTwenty: onTwenty,
    subjectChart: subjectChart,
    overallChart: overallChart
  };
  window.Grades = Grades;
})();
