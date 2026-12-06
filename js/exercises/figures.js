/* Révision Quest — geometry figures drawn from pack data (no SVG or HTML comes from a pack).
   A figure is plain data: points + a list of things to draw (segment, line, ray, circle, right angle, angle,
   equal-length ticks, number line, arrow, note, area). Segments, lines, rays, circles and arrows can be dashed (hidden
   edges of a solid, construction lines). An arrow shows a movement; a note writes a word at a point (a layer of a
   cross-section, a legend); an area fills a polygon with a colour of FILLS, behind everything else.
   A legend (list under the drawing) explains the symbols: a colour, a line, an arrow or a sign, each with its words.
   A map figure (map: "world") draws the sea and the land (js/exercises/world-map.js) under everything else; its points
   are [longitude, latitude] in degrees, projected by mapFrame(), and `view` crops the world.
   A frise figure (frise: {…}) is a timeline instead of points: a coloured band, numbered pins above it for the events,
   graduations and years under it, and the list of the events under the drawing (friseLayout).
   An animated figure (frames: [{ caption, points }]) moves its points from frame to frame, in a loop (animate).
   A course diagram (a figure with sketch: true, a frise, a chain) is drawn by hand with a pencil when the player's
   setting asks for it (setStyle, "classic" by default): wobbly thin lines, coloured-pencil hatching (sketchShapes),
   always the same for the same figure. Each item of `draw` takes its strokes from its own seed (its rank and its
   kind), so an arrow that appears in an animation leaves the rest of the drawing still. Never a map.
   A chain figure (chain: { blocks }) draws blocks one under the other, linked by arrows (chaîne d'énergie…): each
   block has a coloured head with its name (the word to know) and, under it, its examples in small (chainLayout).
   layout(fig) is pure (unit-tested) and turns the data into shapes; build(fig) turns the shapes into a <figure><svg>.
   Bad data never throws: unknown items, unknown points and non-finite numbers are skipped.
   Format: see packs/README.md § « Les figures ». Exposes window.Figures. */
// @ts-check
/** @typedef {number[]} FigVec A 2D vector or point [x, y]. */
/** @typedef {{ x: number, y: number, dir: string, hidden: boolean }} FigPoint A point read from a figure. */
/**
 * A shape to draw. Only in a sketch figure: `seed`, the seed of its pencil strokes (from the item of `draw` it comes
 * from), and `outline`, the polygon that a path fills (to hatch it and draw its outline by hand).
 * @typedef {({ kind: "line", x1: number, y1: number, x2: number, y2: number, cls: string }
 *   | { kind: "poly", points: FigVec[], cls: string }
 *   | { kind: "path", d: string, cls: string }
 *   | { kind: "circle", cx: number, cy: number, r: number, cls: string }
 *   | { kind: "text", x: number, y: number, text: string, anchor: string, cls: string }) & { seed?: number, outline?: FigVec[] }} FigShape
 */
/** @typedef {{ key: string, value: string, label: string }} FigLegend One legend line: key fill | line | arrow | symbol. */
/** @typedef {{ label: string, date: string, text: string, key: boolean, ask: boolean }} FigEvent One event of a frise, listed under it (key: a date to remember, ask: « ? »). */
/** @typedef {{ w: number, h: number, pad: number, grid: boolean, alt: string, caption: string, shapes: FigShape[], legend: FigLegend[], events: FigEvent[], sketch?: boolean }} FigLayout */
/** @typedef {{ map: string, view: number[], w: number, h: number, project: (lon: number, lat: number) => FigVec }} FigMap The frame of a map figure. */
/** @typedef {{ text: string, span: number, hl: boolean, th: boolean, col: number, groupStart: boolean }} FigCell A laid-out table cell. */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var PAD = 0.8;            // margin around the drawing area (labels can go there)
  var MAX_SIZE = 24, MAX_POINTS = 128, MAX_ITEMS = 60;
  /** @type {Record<string, FigVec>} */
  var DIRS = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0], ne: [0.75, -0.75], nw: [-0.75, -0.75], se: [0.75, 0.75], sw: [-0.75, 0.75] };
  var KINDS = ["segment", "line", "ray", "circle", "rightAngle", "angle", "ticks", "axis", "arrow", "note", "area"];
  var FILLS = ["blue", "green", "sand", "brown", "orange", "red", "grey", "yellow", "dark"];
  var MAX_AREA_POINTS = 20;
  var MAX_AXIS_TICKS = 40, MAX_AXIS_MARKS = 6;
  var MAX_UNIT_PX = 48;
  var MAX_LEGEND = 8, LEGEND_KEYS = ["fill", "line", "arrow", "symbol"], LEGEND_STYLES = ["plain", "hl", "dashed"];
  // maps: the land data goes from Cape Horn (56° S) to the north of Greenland (84° N), Antarctica left out
  var MAPS = ["world"], WORLD_VIEW = [-180, -58, 180, 84];
  // the player's style of course diagrams (setting "figureStyle"): "classic" (neat, the default) or "sketch" (by hand)
  var style = "classic";
  /** @param {unknown} s "sketch", anything else = "classic" */
  function setStyle(s) { style = s === "sketch" ? "sketch" : "classic"; }

  /** Legend lines of a figure, checked: { key, value, label }; bad lines are skipped. @param {unknown} src @returns {FigLegend[]} */
  function readLegend(src) {
    var out = /** @type {FigLegend[]} */ ([]);
    (Array.isArray(src) ? src.slice(0, MAX_LEGEND) : []).forEach(function (it) {
      if (!it || typeof it !== "object") return;
      var label = text(it.label, 40), key = LEGEND_KEYS.filter(function (k) { return it[k] != null; });
      if (!label || key.length !== 1) return;
      var v = it[key[0]];
      if (key[0] === "fill" && FILLS.indexOf(v) < 0) return;
      if ((key[0] === "line" || key[0] === "arrow") && LEGEND_STYLES.indexOf(v) < 0) return;
      if (key[0] === "symbol" && !(typeof v === "string" && v.length >= 1 && v.length <= 2)) return;
      out.push({ key: key[0], value: String(v), label: label });
    });
    return out;
  }

  /** A number written the French way: thin groups of 3 digits, decimal comma ("1 250", "0,5"). @param {number} n */
  function frNumber(n) {
    var neg = n < 0, s = String(round(Math.abs(n))).split("."), int = s[0];
    if (int.length > 3) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
    return (neg ? "\u2212" : "") + int + (s[1] ? "," + s[1] : "");
  }

  /** @param {unknown} v @param {number} min @param {number} max @param {number} def @returns {number} */
  function num(v, min, max, def) {
    var n = Number(v);
    if (typeof v !== "number" || !isFinite(n)) return def;
    return Math.max(min, Math.min(max, n));
  }
  /** @param {number} n */
  function round(n) { return Math.round(n * 1000) / 1000; }

  /**
   * A polygon with rounded corners, as an SVG path: each corner is cut at r from it (at most a third of its sides)
   * and joined by a curve through the corner.
   * @param {FigVec[]} pts @param {number} r @returns {string}
   */
  function roundedPath(pts, r) {
    var n = pts.length, d = "";
    pts.forEach(function (p, i) {
      var prev = pts[(i + n - 1) % n], next = pts[(i + 1) % n];
      var lp = Math.hypot(prev[0] - p[0], prev[1] - p[1]), ln = Math.hypot(next[0] - p[0], next[1] - p[1]);
      var k = Math.min(r, lp / 3, ln / 3);
      var a = lp ? add(p, mul(sub(prev, p), k / lp)) : p, b = ln ? add(p, mul(sub(next, p), k / ln)) : p;
      d += (i ? "L" : "M") + round(a[0]) + " " + round(a[1]) + "Q" + round(p[0]) + " " + round(p[1]) + " " + round(b[0]) + " " + round(b[1]);
    });
    return d + "Z";
  }

  /**
   * The polygon of roundedPath (each corner curve in 4 pieces), to hatch it and draw its outline by hand. `r`: one
   * radius, or one per corner (0: a sharp corner).
   * @param {FigVec[]} pts @param {number | number[]} r @returns {FigVec[]}
   */
  function roundedPoints(pts, r) {
    var n = pts.length, out = /** @type {FigVec[]} */ ([]);
    pts.forEach(function (p, i) {
      var prev = pts[(i + n - 1) % n], next = pts[(i + 1) % n];
      var lp = Math.hypot(prev[0] - p[0], prev[1] - p[1]), ln = Math.hypot(next[0] - p[0], next[1] - p[1]);
      var k = Math.min(typeof r === "number" ? r : r[i] || 0, lp / 3, ln / 3);
      if (!(k > 0)) { out.push(p); return; }
      var a = add(p, mul(sub(prev, p), k / lp)), b = add(p, mul(sub(next, p), k / ln));
      for (var t = 0; t <= 4; t++) { // the quadratic curve a → b with p as control point
        var u = t / 4, ka = (1 - u) * (1 - u), kp = 2 * u * (1 - u), kb = u * u;
        out.push([round(ka * a[0] + kp * p[0] + kb * b[0]), round(ka * a[1] + kp * p[1] + kb * b[1])]);
      }
    });
    return out;
  }

  /** Points on an arc of centre c, radius r, from angle a0 to a1 (radians, y down), in n pieces.
      @param {FigVec} c @param {number} r @param {number} a0 @param {number} a1 @param {number} n @returns {FigVec[]} */
  function arcPoints(c, r, a0, a1, n) {
    var out = /** @type {FigVec[]} */ ([]);
    for (var k = 0; k <= n; k++) {
      var a = a0 + (a1 - a0) * k / n;
      out.push([round(c[0] + r * Math.cos(a)), round(c[1] + r * Math.sin(a))]);
    }
    return out;
  }
  /** @param {FigVec} a @param {FigVec} b @returns {FigVec} */
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  /** @param {FigVec} a @param {FigVec} b @returns {FigVec} */
  function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  /** @param {FigVec} a @param {number} k @returns {FigVec} */
  function mul(a, k) { return [a[0] * k, a[1] * k]; }
  /** @param {FigVec} v @returns {FigVec | null} null for a zero vector */
  function unit(v) { var l = Math.sqrt(v[0] * v[0] + v[1] * v[1]); return l ? [v[0] / l, v[1] / l] : null; }
  /** @param {unknown} s @param {number} max */
  function text(s, max) { return typeof s === "string" ? s.slice(0, max) : ""; }

  /**
   * Points of a figure: { name: {x, y, dir, hidden} }; names are short texts ("A", "J", "D'").
   * On a map, [lon, lat] goes through project() first.
   * @param {Figure} fig @param {number} w @param {number} h @param {((lon: number, lat: number) => FigVec) | null} project
   * @returns {Record<string, FigPoint>}
   */
  function readPoints(fig, w, h, project) {
    var out = /** @type {Record<string, FigPoint>} */ ({}), src = fig && fig.points, count = 0;
    if (!src || typeof src !== "object" || Array.isArray(src)) return out;
    Object.keys(src).forEach(function (name) {
      // src is an object (checked above); p[2] (dir) may be missing: DIRS[undefined] is just falsy.
      var p = /** @type {[number, number, string]} */ (/** @type {Record<string, FigurePoint>} */ (src)[name]);
      if (count >= MAX_POINTS || !Array.isArray(p) || typeof p[0] !== "number" || typeof p[1] !== "number") return;
      if (!isFinite(p[0]) || !isFinite(p[1]) || name.length > 4) return;
      count++;
      var xy = project ? project(p[0], p[1]) : [p[0], p[1]];
      out[name] = { x: num(xy[0], 0, w, 0), y: num(xy[1], 0, h, 0), dir: DIRS[p[2]] ? p[2] : "ne", hidden: p[2] === "hidden" };
    });
    return out;
  }

  /* ---------- maps (figure.map) ---------- */

  /** A crop window [lonMin, latMin, lonMax, latMax] in degrees, inside the world, min < max. @param {unknown} v @returns {boolean} */
  function goodView(v) {
    return Array.isArray(v) && v.length === 4 && v.every(function (x) { return typeof x === "number" && isFinite(x); }) &&
      v[0] >= -180 && v[2] <= 180 && v[1] >= -90 && v[3] <= 90 && v[0] < v[2] && v[1] < v[3];
  }

  /**
   * The frame of a map figure, or null when fig is not a map. Equirectangular projection with true shapes along the
   * middle parallel of the view: 1° of longitude is cos(middle latitude) times as long as 1° of latitude. The width w
   * is given, the height h follows from the view (kept within 1 to 24 units: the validator refuses other sizes).
   * project(lon, lat) gives [x, y] in grid units, [0, 0] at the top left corner (lonMin, latMax).
   * @param {Figure} fig @returns {FigMap | null}
   */
  function mapFrame(fig) {
    if (!fig || typeof fig !== "object" || MAPS.indexOf(/** @type {string} */ (fig.map)) < 0) return null;
    var v = goodView(fig.view) ? /** @type {number[]} */ (fig.view).slice() : WORLD_VIEW.slice();
    var w = num(fig.w, 1, MAX_SIZE, MAX_SIZE);
    var h = round(num(w * (v[3] - v[1]) / ((v[2] - v[0]) * Math.cos((v[1] + v[3]) / 2 * Math.PI / 180)), 1, MAX_SIZE, MAX_SIZE));
    return { map: String(fig.map), view: v, w: w, h: h, project: function (lon, lat) {
      return [(lon - v[0]) / (v[2] - v[0]) * w, (v[3] - lat) / (v[3] - v[1]) * h];
    } };
  }

  /**
   * Part of a polygon inside the box [0, w] × [0, h] (Sutherland–Hodgman); [] when it is all outside.
   * @param {FigVec[]} pts @param {number} w @param {number} h @returns {FigVec[]}
   */
  function clipPolygon(pts, w, h) {
    // each side of the box: [axis, sign, limit]; a point is inside when sign × (p[axis] − limit) ≤ 0
    [[0, -1, 0], [0, 1, w], [1, -1, 0], [1, 1, h]].forEach(function (side) {
      var ax = side[0], s = side[1], lim = side[2], out = /** @type {FigVec[]} */ ([]);
      pts.forEach(function (a, i) {
        var b = pts[(i + 1) % pts.length], inA = s * (a[ax] - lim) <= 0, inB = s * (b[ax] - lim) <= 0;
        if (inA) out.push(a);
        if (inA !== inB) out.push(add(a, mul(sub(b, a), (lim - a[ax]) / (b[ax] - a[ax]))));
      });
      pts = out;
    });
    return pts;
  }

  /**
   * The land seen in a map frame, as one SVG path: a closed outline per continent or island, cut at the frame.
   * Empty when the land data (js/exercises/world-map.js) is not loaded.
   * @param {FigMap} m @returns {string}
   */
  function landPath(m) {
    var data = window.WorldMap, land = data && Array.isArray(data.land) ? data.land : [], d = "";
    /** @param {number} n */
    function r2(n) { return Math.round(n * 100) / 100; }
    land.forEach(function (ring) {
      if (!Array.isArray(ring)) return;
      var pts = /** @type {FigVec[]} */ ([]);
      for (var i = 0; i + 1 < ring.length; i += 2) pts.push(m.project(ring[i] / 10, ring[i + 1] / 10)); // tenths of a degree
      pts = clipPolygon(pts, m.w, m.h);
      if (pts.length >= 3) d += "M" + pts.map(function (p) { return r2(p[0]) + " " + r2(p[1]); }).join("L") + "Z";
    });
    return d;
  }

  /**
   * Part of the line P + t·(Q − P) inside the box [0, w] × [0, h] (Liang–Barsky), for t ≥ tMin.
   * @param {FigVec} P @param {FigVec} Q @param {number} w @param {number} h @param {number} tMin
   * @returns {FigVec[] | null}
   */
  function clip(P, Q, w, h, tMin) {
    var d = sub(Q, P), lo = tMin, hi = Infinity;
    var checks = [[-d[0], P[0]], [d[0], w - P[0]], [-d[1], P[1]], [d[1], h - P[1]]];
    for (var i = 0; i < 4; i++) {
      var p = checks[i][0], q = checks[i][1];
      if (p === 0) { if (q < 0) return null; continue; }
      var r = q / p;
      if (p < 0) lo = Math.max(lo, r); else hi = Math.min(hi, r);
    }
    if (lo >= hi || hi === Infinity) return null; // lo == hi: the line only touches a corner, nothing to draw
    return [add(P, mul(d, lo)), add(P, mul(d, hi))];
  }

  /* ---------- frises (figure.frise): a timeline ---------- */

  // The band goes from x = FRISE_X0 to FRISE_X1, then a tip points to the future; the right margin stays free for the
  // 🔍 button (about 2 units at 390 px). Pins (round, numbered) stand on rows above the band, periods colour the band,
  // graduations hang under it with their years. 14 units wide: about 23 px per unit on a phone.
  var FRISE_W = 14, FRISE_X0 = 0.3, FRISE_TIP = 0.6, FRISE_X1 = FRISE_W - 2 - FRISE_TIP, FRISE_BAND_H = 1;
  var PIN_R = 0.42, KEY_R = 0.54, PIN_GAP = 1.1, PIN_ROW_H = 1.05, PIN_STEM = 0.45, MAX_PIN_ROWS = 3;
  var MAX_FRISE_TICKS = 40, MAX_PERIODS = 8, MAX_EVENTS = 8;
  // text widths, in grid units per character and per unit of font size (a little wide on purpose)
  var CHAR_W = 0.56, PERIOD_FONT = 0.5;

  /** A year: no group space ("1789"), a minus sign before year 0, a decimal comma. @param {number} n */
  function yearText(n) { return (n < 0 ? "−" : "") + String(round(Math.abs(n))).replace(".", ","); }

  /**
   * Rows of pins: in time order, each pin takes the lowest row where it stays PIN_GAP away from the last pin of that
   * row (3 rows at most; past that, the row whose last pin is the furthest). Returns the row of each x, in input order.
   * @param {number[]} xs @returns {number[]}
   */
  function pinRows(xs) {
    var last = /** @type {number[]} */ ([]), rows = xs.map(function () { return 0; });
    xs.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (p) {
      var r = 0;
      while (r < last.length && p[0] - last[r] < PIN_GAP) r++;
      if (r >= MAX_PIN_ROWS) r = last.indexOf(Math.min.apply(null, last));
      last[r] = p[0];
      rows[p[1]] = r;
    });
    return rows;
  }

  /**
   * Layout of a frise: a band from `from` to `to` (years, or months…), coloured by `periods` (name inside) or, without
   * periods, striped every graduation; graduations every `step` with a year under every `every`-th; `events` as
   * numbered pins above the band ("?" for a date to find), listed with their date and text under the drawing.
   * @param {Figure} fig @param {Record<string, unknown>} f fig.frise, unvalidated @returns {FigLayout}
   */
  function friseLayout(fig, f) {
    var shapes = /** @type {FigShape[]} */ ([]), events = /** @type {FigEvent[]} */ ([]);
    var out = { w: FRISE_W, h: 2, pad: 0.5, grid: false, alt: text(fig.alt, 300), caption: text(fig.caption, 80), shapes: shapes, legend: [], events: events };
    var from = f.from, to = f.to;
    if (typeof from !== "number" || typeof to !== "number" || !isFinite(from) || !isFinite(to) || !(to > from)) return out;
    var t0 = from, t1 = to;
    /** @param {number} t */
    function X(t) { return round(FRISE_X0 + (FRISE_X1 - FRISE_X0) * (t - t0) / (t1 - t0)); }
    /** @param {unknown} t @returns {t is number} */
    function inside(t) { return typeof t === "number" && isFinite(t) && t >= t0 && t <= t1; }

    // a date to remember (hl) has a bigger pin with a golden ring; a date to find (« ? ») is bright pink
    var evs = /** @type {{ x: number, label: string, key: boolean, ask: boolean, date: string, text: string }[]} */ ([]);
    var auto = 0; // pins without a label are numbered 1, 2… (a « ? » takes no number)
    (Array.isArray(f.events) ? f.events.slice(0, MAX_EVENTS) : []).forEach(function (e) {
      if (!e || typeof e !== "object" || !inside(e.at)) return;
      var label = typeof e.label === "string" && e.label ? e.label.slice(0, 2) : String(++auto), ask = label === "?";
      evs.push({ x: X(e.at), label: label, key: e.hl === true && !ask, ask: ask, date: text(e.date, 20), text: text(e.text, 60) });
    });
    var rows = pinRows(evs.map(function (e) { return e.x; }));
    var nRows = evs.length ? Math.max.apply(null, rows) + 1 : 0;
    /** @param {number} r */
    function pinY(r) { return round(0.1 + PIN_R + (nRows - 1 - r) * PIN_ROW_H); }
    var top = nRows ? round(pinY(0) + PIN_R + PIN_STEM) : 0.1, bot = round(top + FRISE_BAND_H), mid = round(top + FRISE_BAND_H / 2);
    var rc = 0.25, x0 = FRISE_X0, sketch = style === "sketch";
    /** A cell of the band from x a to x b, rounded on the left when it starts the band. @param {number} a @param {number} b @param {string} cls */
    function cell(a, b, cls) {
      var d = a <= x0 ? "M" + x0 + " " + round(top + rc) + "Q" + x0 + " " + top + " " + round(x0 + rc) + " " + top + "H" + b + "V" + bot + "H" + round(x0 + rc) + "Q" + x0 + " " + bot + " " + x0 + " " + round(bot - rc) + "Z"
        : "M" + a + " " + top + "H" + b + "V" + bot + "H" + a + "Z";
      var c = /** @type {FigShape} */ ({ kind: "path", d: d, cls: cls });
      if (sketch) c.outline = roundedPoints([[a, top], [b, top], [b, bot], [a, bot]], a <= x0 ? [rc, 0, 0, rc] : 0);
      shapes.push(c);
    }
    var tipX = round(FRISE_X1 + FRISE_TIP);
    var band = /** @type {FigShape} */ ({ kind: "path", cls: "fig-band", d: "M" + x0 + " " + round(top + rc) + "Q" + x0 + " " + top + " " + round(x0 + rc) + " " + top +
      "H" + FRISE_X1 + "L" + tipX + " " + mid + "L" + FRISE_X1 + " " + bot + "H" + round(x0 + rc) + "Q" + x0 + " " + bot + " " + x0 + " " + round(bot - rc) + "Z" });
    if (sketch) band.outline = roundedPoints([[x0, top], [FRISE_X1, top], [tipX, mid], [FRISE_X1, bot], [x0, bot]], [rc, 0, 0, 0, rc]);
    shapes.push(band);

    // graduations: every `step` from `from` to `to`, when they fit
    var step = f.step, ticks = /** @type {number[]} */ ([]);
    if (typeof step === "number" && step > 0 && isFinite(step)) {
      var count = Math.round((t1 - t0) / step);
      if (count >= 1 && count <= MAX_FRISE_TICKS) for (var k = 0; k <= count; k++) ticks.push(t0 + k * step);
    }
    var every = f.every == null ? 1 : Math.round(num(f.every, 0, MAX_FRISE_TICKS, 1));

    var periods = (Array.isArray(f.periods) ? f.periods.slice(0, MAX_PERIODS) : []).filter(function (p) {
      return p && typeof p === "object" && inside(p.from) && inside(p.to) && p.to > p.from;
    });
    var labels = /** @type {FigShape[]} */ ([]);
    if (periods.length) {
      // one size for all the names: the small one as soon as a name does not fit in its period
      var small = periods.some(function (p) { return text(p.label, 24).length * CHAR_W * PERIOD_FONT + 0.2 > X(p.to) - X(p.from); });
      periods.forEach(function (p, i) {
        var a = X(p.from), b = X(p.to), fill = FILLS.indexOf(p.fill) >= 0 ? "fig-fill-" + p.fill : i % 2 ? "fig-band-b" : "fig-band-a";
        cell(a, b, "fig-band-cell " + fill);
        if (a > x0) shapes.push({ kind: "line", x1: a, y1: top, x2: a, y2: bot, cls: "fig-band-sep" });
        if (b < FRISE_X1) shapes.push({ kind: "line", x1: b, y1: top, x2: b, y2: bot, cls: "fig-band-sep" });
        var name = text(p.label, 24);
        if (!name) return;
        labels.push({ kind: "text", x: round((a + b) / 2), y: round(mid + (small ? 0.14 : 0.18)), text: name, anchor: "middle", cls: "fig-period" + (small ? " fig-period-small" : "") });
      });
    } else if (ticks.length > 1) { // no periods: stripes between graduations, to read a date at a glance
      for (var s = 0; s + 1 < ticks.length; s++) cell(X(ticks[s]), X(ticks[s + 1]), "fig-band-cell " + (s % 2 ? "fig-band-b" : "fig-band-a"));
    }
    ticks.forEach(function (v, i) { // a written year has a longer graduation
      var x = X(v), named = every > 0 && i % every === 0;
      shapes.push({ kind: "line", x1: x, y1: bot, x2: x, y2: round(bot + (named ? 0.3 : 0.16)), cls: "fig-frise-tick" });
      if (named) labels.push({ kind: "text", x: x, y: round(bot + 0.82), text: yearText(v), anchor: "middle", cls: "fig-label fig-small" });
    });
    evs.forEach(function (e, i) {
      var y = pinY(rows[i]), r = e.key ? KEY_R : PIN_R, kind = e.ask ? " fig-pin-ask" : e.key ? " fig-pin-key" : "";
      shapes.push({ kind: "line", x1: e.x, y1: round(y + r), x2: e.x, y2: top, cls: "fig-stem" + kind });
      shapes.push({ kind: "circle", cx: e.x, cy: top, r: 0.1, cls: "fig-stem-dot" + kind });
      if (e.key) shapes.push({ kind: "circle", cx: e.x, cy: y, r: round(KEY_R + 0.12), cls: "fig-pin-halo" });
      shapes.push({ kind: "circle", cx: e.x, cy: y, r: r, cls: "fig-pin" + kind });
      labels.push({ kind: "text", x: e.x, y: round(y + (e.key ? 0.21 : 0.18)), text: e.label, anchor: "middle", cls: "fig-pin-text" + (e.key ? " fig-pin-text-key" : "") });
      if (e.date || e.text) events.push({ label: e.label, date: e.date, text: e.text, key: e.key, ask: e.ask });
    });
    out.shapes = shapes.concat(labels);
    out.h = round(ticks.length ? bot + (every ? 1.05 : 0.4) : bot + 0.1);
    return out;
  }

  /* ---------- chains (figure.chain): blocks linked by arrows ---------- */

  // Blocks of 9 units centred in 12: the right margin stays free for the 🔍 button. A block is a coloured head
  // (name, icon) over a light body: its examples (small, grey) or its parts side by side (names to know); a « ? »
  // block has a pink head. Between two blocks, an arrow down, or two arrows (down on the left, up on the right), each
  // with an optional word beside it, or a number in a round badge.
  var CHAIN_W = 12, CHAIN_X0 = 1.5, CHAIN_X1 = 10.5, CHAIN_HEAD = 0.95, CHAIN_BODY = 0.9, CHAIN_GAP = 0.85, CHAIN_GAP2 = 1.05, CHAIN_R = 0.35;
  var MAX_BLOCKS = 6, MAX_PARTS = 3;

  /** An arrow of a link: true, or the word (or number) written beside it. @param {unknown} v @returns {string | null} */
  function linkArrow(v) { return v === true ? "" : typeof v === "string" && v ? v.slice(0, 16) : null; }

  /**
   * Layout of a chain: blocks from top to bottom, the links between them (links[i] joins block i and block i + 1:
   * { down, up }; without links, one arrow down).
   * @param {Figure} fig @param {Record<string, unknown>} c fig.chain, unvalidated @returns {FigLayout}
   */
  function chainLayout(fig, c) {
    var shapes = /** @type {FigShape[]} */ ([]), labels = /** @type {FigShape[]} */ ([]);
    var x0 = CHAIN_X0, x1 = CHAIN_X1, r = CHAIN_R, mid = round((x0 + x1) / 2), y = 0.1, sketch = style === "sketch";
    var blocks = (Array.isArray(c.blocks) ? c.blocks.slice(0, MAX_BLOCKS) : []).filter(function (b) {
      return b && typeof b === "object" && typeof b.label === "string" && b.label;
    });
    var links = Array.isArray(c.links) ? c.links : [];
    /** Arrow at x from y a to y b (b < a: up), its word beside it on the side `side` (-1 left, 1 right).
        @param {number} x @param {number} a @param {number} b @param {string} word @param {number} side */
    function arrow(x, a, b, word, side) {
      var dir = b > a ? 1 : -1, tip = round(b - dir * 0.04), base = round(tip - dir * 0.32);
      shapes.push({ kind: "line", x1: x, y1: round(a + dir * 0.04), x2: x, y2: base, cls: "fig-chain-arrow" });
      shapes.push({ kind: "poly", points: [[round(x - 0.26), base], [x, tip], [round(x + 0.26), base]], cls: "fig-chain-tip" });
      if (!word) return;
      var ym = round((a + b) / 2);
      if (word.length <= 2) { // a number: a round badge, like the pins of a frise
        var cx = round(x + side * 0.55);
        shapes.push({ kind: "circle", cx: cx, cy: ym, r: 0.27, cls: "fig-chain-badge" });
        labels.push({ kind: "text", x: cx, y: round(ym + 0.12), text: word, anchor: "middle", cls: "fig-chain-badge-text" });
      } else labels.push({ kind: "text", x: round(x + side * 0.28), y: round(ym + 0.15), text: word, anchor: side < 0 ? "end" : "start", cls: "fig-chain-link" });
    }
    blocks.forEach(function (b, i) {
      var name = text(b.label, 24), detail = text(b.detail, 36), icon = text(b.icon, 4), ask = name === "?";
      var parts = /** @type {string[]} */ ((Array.isArray(b.parts) ? b.parts.slice(0, MAX_PARTS) : []).filter(/** @param {unknown} t */ function (t) { return typeof t === "string" && t; }));
      var body = parts.length > 0 || !!detail;
      var yh = round(y + CHAIN_HEAD), yb = round(y + CHAIN_HEAD + (body ? CHAIN_BODY : 0));
      // head: rounded on top (and at the bottom too when there is no body)
      var head = /** @type {FigShape} */ ({ kind: "path", cls: "fig-chain-head" + (ask ? " fig-chain-ask" : ""), d: "M" + x0 + " " + round(y + r) + "Q" + x0 + " " + y + " " + round(x0 + r) + " " + y +
        "H" + round(x1 - r) + "Q" + x1 + " " + y + " " + x1 + " " + round(y + r) +
        (body ? "V" + yh + "H" + x0 : "V" + round(yh - r) + "Q" + x1 + " " + yh + " " + round(x1 - r) + " " + yh + "H" + round(x0 + r) + "Q" + x0 + " " + yh + " " + x0 + " " + round(yh - r)) + "Z" });
      if (sketch) head.outline = roundedPoints([[x0, y], [x1, y], [x1, yh], [x0, yh]], body ? [r, r, 0, 0] : r);
      shapes.push(head);
      if (body) {
        var foot = /** @type {FigShape} */ ({ kind: "path", cls: "fig-chain-body", d: "M" + x0 + " " + yh + "H" + x1 + "V" + round(yb - r) + "Q" + x1 + " " + yb + " " + round(x1 - r) + " " + yb +
          "H" + round(x0 + r) + "Q" + x0 + " " + yb + " " + x0 + " " + round(yb - r) + "Z" });
        if (sketch) foot.outline = roundedPoints([[x0, yh], [x1, yh], [x1, yb], [x0, yb]], [0, 0, r, r]);
        shapes.push(foot);
        var ty = round(yh + CHAIN_BODY / 2 + 0.16);
        if (parts.length) {
          var cw = (x1 - x0) / parts.length;
          parts.forEach(/** @param {string} t @param {number} k */ function (t, k) {
            if (k) shapes.push({ kind: "line", x1: round(x0 + k * cw), y1: round(yh + 0.12), x2: round(x0 + k * cw), y2: round(yb - 0.12), cls: "fig-chain-sep" });
            labels.push({ kind: "text", x: round(x0 + (k + 0.5) * cw), y: ty, text: t.slice(0, 16), anchor: "middle", cls: "fig-chain-part" });
          });
        } else labels.push({ kind: "text", x: mid, y: ty, text: detail, anchor: "middle", cls: "fig-chain-detail" });
      }
      // a long name moves right, off the icon (0.6 × 0.56 unit per character)
      var half = name.length * 0.6 * 0.56 / 2, lx = icon && !ask ? Math.max(mid, round(x0 + 1 + half)) : mid;
      labels.push({ kind: "text", x: lx, y: round(y + CHAIN_HEAD / 2 + 0.22), text: name, anchor: "middle", cls: "fig-chain-label" });
      if (icon && !ask) labels.push({ kind: "text", x: round(x0 + 0.6), y: round(y + CHAIN_HEAD / 2 + 0.21), text: icon, anchor: "middle", cls: "fig-chain-icon" });
      y = yb;
      if (i < blocks.length - 1) {
        var l = links[i] && typeof links[i] === "object" ? links[i] : { down: true };
        var down = linkArrow(l.down), up = linkArrow(l.up), gap = down !== null && up !== null ? CHAIN_GAP2 : CHAIN_GAP;
        if (down !== null && up !== null) { // two ways: down on the left, up on the right (under the halves of a block), words outside
          arrow(round(x0 + (x1 - x0) / 4), y, round(y + gap), down, -1);
          arrow(round(x1 - (x1 - x0) / 4), round(y + gap), y, up, 1);
        } else if (down !== null) arrow(mid, y, round(y + gap), down, 1);
        else if (up !== null) arrow(mid, round(y + gap), y, up, 1);
        y = round(y + gap);
      }
    });
    return { w: CHAIN_W, h: round(Math.max(1, y + 0.1)), pad: 0.4, grid: false, alt: text(fig.alt, 300), caption: text(fig.caption, 80),
      shapes: shapes.concat(labels), legend: [], events: [] };
  }

  /* ---------- sketch style (figure.sketch: true): drawn by hand with a pencil ---------- */

  /** Pseudo-random numbers from a seed (mulberry32): the same figure always gets the same hand-drawn lines.
      @param {number} seed @returns {() => number} from 0 to 1 */
  function seeded(seed) {
    return function () {
      seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  /** A seed from a text (FNV-1a): an item of `draw` gets its strokes from its rank and its kind.
      @param {string} s @returns {number} */
  function hashSeed(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h | 0;
  }

  /** A line as drawn by hand: ends a little off, a slight bow, `passes` strokes on top of each other.
      @param {FigVec} a @param {FigVec} b @param {() => number} rnd @param {number} passes @returns {string} path data */
  function roughLine(a, b, rnd, passes) {
    var len = Math.hypot(b[0] - a[0], b[1] - a[1]), d = "";
    if (!len) return "";
    var n = [(a[1] - b[1]) / len, (b[0] - a[0]) / len], j = Math.min(0.05, len * 0.03), bow = Math.min(0.07, len * 0.015);
    /** @param {number} k */
    function off(k) { return (rnd() * 2 - 1) * k; }
    for (var p = 0; p < passes; p++) {
      var a1 = [a[0] + off(j), a[1] + off(j)], b1 = [b[0] + off(j), b[1] + off(j)], m = off(bow);
      var c = [(a1[0] + b1[0]) / 2 + n[0] * m, (a1[1] + b1[1]) / 2 + n[1] * m];
      d += "M" + round(a1[0]) + " " + round(a1[1]) + "Q" + round(c[0]) + " " + round(c[1]) + " " + round(b1[0]) + " " + round(b1[1]);
    }
    return d;
  }

  /** The outline of a coloured area, by hand. Sides are drawn one by one, a straight wobbly stroke each; points that
      follow a curve (an oval, the corner of a rounded box, a disc, a pill: 8 points or more, the outline turns by less
      than 50° at each, its sides around a point short, 1.5 units at most, and of about the same length) are joined by
      a smooth curve that never goes past them; the long sides of a layer stay straight, on the lines drawn over them. `passes` light strokes; a small shape wobbles less.
      @param {FigVec[]} pts @param {() => number} rnd @param {number} passes @returns {string} path data */
  function roughOutline(pts, rnd, passes) {
    var n = pts.length, d = "";
    var sharp = pts.map(function (p, i) {
      var u = sub(p, pts[(i + n - 1) % n]), v = sub(pts[(i + 1) % n], p), a = unit(u), b = unit(v);
      if (n < 8 || !a || !b) return true;
      var lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1]);
      return a[0] * b[0] + a[1] * b[1] < 0.64 || Math.max(lu, lv) > Math.min(1.5, 3 * Math.min(lu, lv)); // cos 50°
    });
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var span = Math.max(Math.max.apply(null, xs) - Math.min.apply(null, xs), Math.max.apply(null, ys) - Math.min.apply(null, ys));
    var jit = Math.min(0.06, span * 0.06);
    /** A smooth curve through the points (closed: back to the first one), each point a little off; at each point the
        curve goes along the line from the point before to the point after, its control points a third of a side away.
        @param {FigVec[]} src @param {boolean} closed */
    function curve(src, closed) {
      var out = "";
      for (var pass = 0; pass < passes; pass++) {
        var q = src.map(function (p) { return [p[0] + (rnd() - 0.5) * jit, p[1] + (rnd() - 0.5) * jit]; }), m = q.length;
        var t = q.map(function (p, k) {
          var prev = closed || k > 0 ? q[(k + m - 1) % m] : p, next = closed || k < m - 1 ? q[(k + 1) % m] : p;
          return unit(sub(next, prev)) || [0, 0];
        });
        out += "M" + round(q[0][0]) + " " + round(q[0][1]);
        for (var k = 0; k < (closed ? m : m - 1); k++) {
          var p1 = q[k], p2 = q[(k + 1) % m], t1 = t[k], t2 = t[(k + 1) % m], l = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 3;
          out += "C" + round(p1[0] + t1[0] * l) + " " + round(p1[1] + t1[1] * l) + " " + round(p2[0] - t2[0] * l) + " " + round(p2[1] - t2[1] * l) +
            " " + round(p2[0]) + " " + round(p2[1]);
        }
      }
      return out;
    }
    var first = sharp.indexOf(true);
    if (first < 0) return curve(pts, true);
    // from one sharp corner to the next: one side (a straight stroke) or several (a curve)
    for (var i = 0; i < n;) {
      var run = [pts[(first + i) % n]];
      do { i++; run.push(pts[(first + i) % n]); } while (i < n && !sharp[(first + i) % n]);
      d += run.length === 2 ? roughLine(run[0], run[1], rnd, passes) : curve(run, false);
    }
    return d;
  }

  /** Coloured-pencil hatching of a polygon: parallel strokes at −40°, `gap` apart, each one a little uneven.
      @param {FigVec[]} pts @param {() => number} rnd @param {number} gap @returns {string} path data */
  function hatch(pts, rnd, gap) {
    var ang = -40 * Math.PI / 180, co = Math.cos(ang), si = Math.sin(ang), d = "";
    // turn the polygon so that the strokes are horizontal, cut each line y = k with its edges, turn back
    var r = pts.map(function (p) { return [p[0] * co + p[1] * si, -p[0] * si + p[1] * co]; });
    var ys = r.map(function (p) { return p[1]; }), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    for (var y = y0 + gap / 2; y < y1; y += gap) {
      var xs = /** @type {number[]} */ ([]);
      r.forEach(function (p, i) {
        var q = r[(i + 1) % r.length];
        if ((p[1] <= y) !== (q[1] <= y)) xs.push(p[0] + (y - p[1]) * (q[0] - p[0]) / (q[1] - p[1]));
      });
      xs.sort(function (u, v) { return u - v; });
      for (var k = 0; k + 1 < xs.length; k += 2) {
        var u0 = xs[k] + 0.04 + rnd() * 0.06, u1 = xs[k + 1] - 0.04 - rnd() * 0.06;
        if (u1 - u0 < 0.08) continue;
        var yy = y + (rnd() - 0.5) * 0.04;
        var A = [u0 * co - yy * si, u0 * si + yy * co], B = [u1 * co - (yy + (rnd() - 0.5) * 0.05) * si, u1 * si + (yy + (rnd() - 0.5) * 0.05) * co];
        d += "M" + round(A[0]) + " " + round(A[1]) + "L" + round(B[0]) + " " + round(B[1]);
      }
    }
    return d;
  }

  /**
   * The shapes of a figure, redrawn by hand. A line wobbles (two thin pencil strokes, one when dashed), a circle too.
   * A coloured surface (area, disc that is not lit, head of a chain block, cell of a frise) becomes a light wash under
   * coloured-pencil hatching, with a pencil outline (no need to draw its sides). A label (pill), a lit disc or a badge
   * keeps its colour, outlined in pencil; the pins of a frise stay as they are. An arrow head becomes two strokes.
   * Texts, halos and glows are kept. Each shape draws from its own seed (`seed`, given by layout to the shapes of an
   * item of `draw`), or else from its place in the list (a frise, a chain).
   * @param {FigShape[]} shapes @returns {FigShape[]}
   */
  function sketchShapes(shapes) {
    var out = /** @type {FigShape[]} */ ([]);
    shapes.forEach(function (s, i) {
      var rnd = seeded(s.seed != null ? s.seed : hashSeed("shape " + i)), cls = " " + s.cls + " ";
      var fill = (s.cls.match(/fig-fill-(\w+)/) || ["", ""])[1], gap = fill === "dark" ? 0.18 : 0.3; // a device stays dark
      /** @param {string} c */
      function has(c) { return cls.indexOf(" " + c + " ") >= 0; }
      /** @param {FigVec[]} pts */
      function outline(pts) { out.push({ kind: "path", d: roughOutline(pts, rnd, 2), cls: "fig-stroke fig-rough" }); }
      /** A wash of the shape, hatching in colour `hue` (none: "") `gap` apart, an outline unless `bare`.
          @param {FigShape} wash @param {FigVec[]} pts @param {string} hue @param {number} gap @param {boolean} bare */
      function colour(wash, pts, hue, gap, bare) {
        out.push(wash);
        if (hue) out.push({ kind: "path", d: hatch(pts, rnd, gap), cls: "fig-hatch fig-hatch-" + hue });
        if (!bare) outline(pts);
      }
      if (s.kind === "line") {
        if (has("fig-light-glow")) out.push(s);
        else out.push({ kind: "path", d: roughLine([s.x1, s.y1], [s.x2, s.y2], rnd, has("fig-dashed") ? 1 : 2), cls: s.cls + " fig-rough" });
      } else if (s.kind === "poly" && has("fig-area")) {
        colour({ kind: "poly", points: s.points, cls: s.cls + " fig-wash" }, s.points, fill || "grey", gap, false);
      } else if (s.kind === "poly" && (has("fig-arrow") || has("fig-chain-tip")) && s.points.length === 3) {
        var p = s.points, keep = ["fig-hl", "fig-light", "fig-chain-tip"].filter(has).map(function (c) { return " " + c; }).join("");
        out.push({ kind: "path", d: roughLine(p[0], p[1], rnd, 1) + roughLine(p[1], p[2], rnd, 1), cls: "fig-stroke fig-rough fig-rough-head" + keep });
      } else if (s.kind === "path" && s.outline) {
        var wash = /** @type {FigShape} */ ({ kind: "path", d: s.d, cls: s.cls + " fig-wash" }), pts = s.outline;
        if (has("fig-area")) colour(wash, pts, fill || "grey", gap, false);
        else if (has("fig-chain-head")) colour(wash, pts, has("fig-chain-ask") ? "ask" : "world", 0.24, false);
        else if (has("fig-band-cell")) colour(wash, pts, fill || (has("fig-band-b") ? "world" : ""), 0.24, true);
        else { out.push({ kind: "path", d: s.d, cls: s.cls }); outline(pts); } // a pill, the body of a block, the band of a frise
      } else if (s.kind === "circle") {
        var ring = arcPoints([s.cx, s.cy], s.r, 0, 2 * Math.PI, 16).slice(1);
        if (has("fig-circle")) out.push({ kind: "path", d: roughOutline(ring, rnd, has("fig-dashed") ? 1 : 2), cls: s.cls + " fig-rough" });
        else if (has("fig-disc") && !has("fig-lit")) {
          // a small marker (a valve): its colour kept under the hatching, or it would hardly show
          colour({ kind: "circle", cx: s.cx, cy: s.cy, r: s.r, cls: s.cls + (s.r < 0.5 ? "" : " fig-wash") }, ring, fill, Math.max(0.1, Math.min(0.3, s.r * 0.5)), false);
        } else if (has("fig-disc") || has("fig-chain-badge")) { out.push({ kind: "circle", cx: s.cx, cy: s.cy, r: s.r, cls: s.cls }); outline(ring); }
        else out.push(s);
      } else out.push(s);
    });
    return out;
  }

  /** A frise or a chain, drawn by hand in the sketch style. @param {FigLayout} L @returns {FigLayout} */
  function sketched(L) {
    if (style !== "sketch") return L;
    L.sketch = true;
    L.shapes = sketchShapes(L.shapes);
    return L;
  }

  /**
   * Pure layout: fig → { w, h, pad, grid, alt, caption, shapes: [ {kind:"line", x1, y1, x2, y2, cls}
   *   | {kind:"poly", points:[[x,y]…], cls} | {kind:"path", d, cls} | {kind:"text", x, y, text, anchor, cls} ] }.
   * @param {Figure} fig unvalidated pack data, every field is checked
   * @returns {FigLayout}
   */
  function layout(fig) {
    fig = fig && typeof fig === "object" ? fig : /** @type {Figure} */ ({});
    if (fig.frise && typeof fig.frise === "object" && !Array.isArray(fig.frise)) return sketched(friseLayout(fig, /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (fig.frise))));
    if (fig.chain && typeof fig.chain === "object" && !Array.isArray(fig.chain)) return sketched(chainLayout(fig, /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (fig.chain))));
    var m = mapFrame(fig), sketch = fig.sketch === true && !m && style === "sketch";
    var w = m ? m.w : num(fig.w, 1, MAX_SIZE, 10), h = m ? m.h : num(fig.h, 1, MAX_SIZE, 6);
    var pts = readPoints(fig, w, h, m && m.project);
    var shapes = /** @type {FigShape[]} */ ([]), marks = /** @type {FigShape[]} */ ([]), labels = /** @type {FigShape[]} */ ([]);
    var fills = /** @type {FigShape[]} */ ([]); // areas, drawn first
    var base = /** @type {FigShape[]} */ ([]); // a map: sea, land and frame, under everything the pack draws
    if (m) {
      var frame = "M0 0H" + w + "V" + h + "H0Z", land = landPath(m);
      base.push({ kind: "path", d: frame, cls: "fig-sea" });
      if (land) base.push({ kind: "path", d: land, cls: "fig-land" });
      base.push({ kind: "path", d: frame, cls: "fig-map-frame" });
    }
    /** @param {unknown} name @returns {FigVec | null} */
    function P(name) { var p = typeof name === "string" && Object.prototype.hasOwnProperty.call(pts, name) ? pts[name] : null; return p && [p.x, p.y]; }
    /** @param {FigVec} a @param {FigVec} b @param {string} cls */
    function seg(a, b, cls) { shapes.push({ kind: "line", x1: round(a[0]), y1: round(a[1]), x2: round(b[0]), y2: round(b[1]), cls: cls }); }
    /** @param {FigVec} at @param {string} s @param {string} anchor @param {string} cls */
    function label(at, s, anchor, cls) { if (s) labels.push({ kind: "text", x: round(at[0]), y: round(at[1]), text: s, anchor: anchor || "middle", cls: cls }); }

    (Array.isArray(fig.draw) ? fig.draw.slice(0, MAX_ITEMS) : []).forEach(function (it, rank) {
      if (!it || typeof it !== "object") return;
      var kind = KINDS.filter(function (k) { return Array.isArray(it[k]); })[0];
      if (!kind) return;
      var lists = [fills, shapes, marks, labels], before = lists.map(function (l) { return l.length; });
      drawItem(it, kind);
      // sketch: the pencil strokes of an item come from its rank and its kind only, so an arrow that appears in an
      // animation (or a figure that gets one more item at the end) leaves the rest of the drawing still
      if (sketch) lists.forEach(function (l, k) {
        for (var j = before[k]; j < l.length; j++) l[j].seed = hashSeed(rank + " " + kind + " " + k + " " + (j - before[k]));
      });
    });

    /** Draws one item of `draw` (its kind found): areas in fills, strokes in shapes, marks, words in labels.
        @param {Record<string, unknown>} it @param {string} kind */
    function drawItem(it, kind) {
      // it[kind] is an array (checked by the caller); null refs are rejected on the next line.
      var refs = /** @type {FigVec[]} */ (/** @type {unknown[]} */ (it[kind]).map(P));
      if (refs.some(function (r) { return !r; })) return;
      var cls = (it.hl ? " fig-hl" : "") + (it.dashed === true && (kind === "segment" || kind === "line" || kind === "ray" || kind === "circle" || kind === "arrow") ? " fig-dashed" : "");
      var A = refs[0], B = refs[1], C = refs[2];
      var lab = text(it.label, kind === "note" ? 24 : 16);
      if ((kind === "segment" || kind === "line" || kind === "ray" || kind === "circle" || kind === "ticks" || kind === "axis" || kind === "arrow") && (refs.length !== 2 || !unit(sub(B, A)))) return;
      if (kind === "note" && refs.length !== 1) return;
      if (kind === "area") { // a filled polygon (a layer of a cross-section), no stroke
        if (refs.length < 3 || refs.length > MAX_AREA_POINTS) return;
        var fill = FILLS.indexOf(/** @type {string} */ (it.fill)) >= 0 ? it.fill : "grey";
        // a flat polygon (no surface: a door folded away in an animation) draws nothing, not even its outline
        var surf = refs.reduce(function (acc, p, k) { var q = refs[(k + 1) % refs.length]; return acc + p[0] * q[1] - q[0] * p[1]; }, 0);
        if (Math.abs(surf) < 1e-6) return;
        if (it.round === true) { // a device, a box
          var box = /** @type {FigShape} */ ({ kind: "path", d: roundedPath(refs, 0.3), cls: "fig-area fig-round fig-fill-" + fill });
          if (sketch) box.outline = roundedPoints(refs, 0.3);
          fills.push(box);
        } else fills.push({ kind: "poly", points: refs.map(function (p) { return [round(p[0]), round(p[1])]; }), cls: "fig-area fig-fill-" + fill });
        return;
      }
      if ((kind === "rightAngle" || kind === "angle") && (refs.length !== 3 || !unit(sub(A, B)) || !unit(sub(C, B)))) return;

      if (kind === "circle") { // circle of centre A through B; with a fill, a disc (a lens), lit with light: true
        var dx = B[0] - A[0], dy = B[1] - A[1], rad = round(Math.sqrt(dx * dx + dy * dy)), disc = FILLS.indexOf(/** @type {string} */ (it.fill)) >= 0;
        if (disc && it.light === true) shapes.push({ kind: "circle", cx: round(A[0]), cy: round(A[1]), r: round(rad + 0.16), cls: "fig-light-halo" });
        shapes.push({ kind: "circle", cx: round(A[0]), cy: round(A[1]), r: rad, cls: disc ? "fig-disc fig-fill-" + it.fill + (it.light === true ? " fig-lit" : "") : "fig-stroke fig-circle" + cls });
      } else if (kind === "note" && it.pill === true) { // a label in a pill of the world colour, white letters
        // round ends (a circle for one character): straight top and bottom, two half circles
        var ph = 0.78, rr = ph / 2, pw = round(Math.max(ph, lab.length * 0.5 * 0.56 + 0.5)), px = round(A[0] - pw / 2), py = round(A[1] - rr);
        var pill = /** @type {FigShape} */ ({ kind: "path", cls: "fig-pill", d: "M" + round(px + rr) + " " + py + "H" + round(px + pw - rr) + "A" + rr + " " + rr + " 0 0 1 " + round(px + pw - rr) + " " + round(py + ph) +
          "H" + round(px + rr) + "A" + rr + " " + rr + " 0 0 1 " + round(px + rr) + " " + py + "Z" });
        if (sketch) pill.outline = arcPoints([px + pw - rr, A[1]], rr, -Math.PI / 2, Math.PI / 2, 6).concat(arcPoints([px + rr, A[1]], rr, Math.PI / 2, 3 * Math.PI / 2, 6));
        marks.push(pill);
        label([A[0], A[1] + 0.17], lab, "middle", "fig-pill-text");
      } else if (kind === "note") { // a word centred on the point (hidden point: no cross)
        label([A[0], A[1] + 0.2], lab, "middle", "fig-label" + (it.hl ? " fig-name" : ""));
      } else if (kind === "arrow") { // shaft from A, filled head at B; label above the middle, like a segment
        var ad = /** @type {FigVec} */ (unit(sub(B, A))), an = [ad[1], -ad[0]], base = sub(B, mul(ad, 0.38));
        if (it.light === true) seg(A, B, "fig-light-glow"); // a ray of light: a glow under a bright line
        seg(A, base, "fig-stroke" + cls + (it.light === true ? " fig-light" : ""));
        marks.push({ kind: "poly", points: [add(base, mul(an, 0.22)), B, sub(base, mul(an, 0.22))].map(function (p) { return [round(p[0]), round(p[1])]; }),
          cls: "fig-arrow" + (it.light === true ? " fig-light" : it.hl ? " fig-hl" : "") });
        if (an[1] > 0) an = mul(an, -1);
        label(add(mul(add(A, B), 0.5), mul(an, 0.45 + Math.abs(an[0]) * lab.length * 0.14)), lab, "middle", "fig-label fig-small");
      } else if (kind === "segment") {
        if (it.light === true) seg(A, B, "fig-light-glow");
        seg(A, B, "fig-stroke" + cls + (it.light === true ? " fig-light" : ""));
        // Normal of a non-zero A→B (checked above): never null.
        var n = /** @type {FigVec} */ (unit([B[1] - A[1], A[0] - B[0]]));
        if (n[1] > 0) n = mul(n, -1); // label above the segment
        // A steep segment gets its label further away: half the text width (≈ 0.14 square per character) on the side.
        label(add(mul(add(A, B), 0.5), mul(n, 0.45 + Math.abs(n[0]) * lab.length * 0.14)), lab, "middle", "fig-label fig-small");
      } else if (kind === "line" || kind === "ray") {
        var c = clip(A, B, w, h, kind === "ray" ? 0 : -Infinity);
        if (!c) return;
        seg(c[0], c[1], "fig-stroke" + cls);
        var dir = /** @type {FigVec} */ (unit(sub(c[1], c[0]))) /* c[0] ≠ c[1]: clip() returns null when lo >= hi */, end = it.labelAt === "start" ? c[0] : c[1];
        var inward = it.labelAt === "start" ? dir : mul(dir, -1);
        var nn = [dir[1], -dir[0]];
        if (nn[1] > 0) nn = mul(nn, -1);
        label(add(add(end, mul(inward, 0.7)), mul(nn, 0.45)), lab, "middle", "fig-label fig-name");
      } else if (kind === "rightAngle") {
        // A ≠ B and C ≠ B (checked above): unit() is never null here and in "angle".
        var u = mul(/** @type {FigVec} */ (unit(sub(A, B))), 0.42), v = mul(/** @type {FigVec} */ (unit(sub(C, B))), 0.42);
        marks.push({ kind: "poly", points: [add(B, u), add(add(B, u), v), add(B, v)].map(function (p) { return [round(p[0]), round(p[1])]; }), cls: "fig-mark" + cls });
      } else if (kind === "angle") {
        var r = 0.6, ua = /** @type {FigVec} */ (unit(sub(A, B))), uc = /** @type {FigVec} */ (unit(sub(C, B)));
        var s0 = add(B, mul(ua, r)), s1 = add(B, mul(uc, r));
        var sweep = ua[0] * uc[1] - ua[1] * uc[0] > 0 ? 1 : 0;
        marks.push({ kind: "path", d: "M" + round(s0[0]) + " " + round(s0[1]) + " A" + r + " " + r + " 0 0 " + sweep + " " + round(s1[0]) + " " + round(s1[1]), cls: "fig-arc" + cls });
      } else if (kind === "ticks") {
        // A ≠ B (checked above), and normal + 0.45·d is never zero: no null.
        var count = Math.round(num(it.n, 1, 3, 1)), d = /** @type {FigVec} */ (unit(sub(B, A))), mid = mul(add(A, B), 0.5);
        var slant = /** @type {FigVec} */ (unit(add([d[1], -d[0]], mul(d, 0.45))));
        for (var k = 0; k < count; k++) {
          var cc = add(mid, mul(d, (k - (count - 1) / 2) * 0.18));
          marks.push({ kind: "line", x1: round(cc[0] - slant[0] * 0.24), y1: round(cc[1] - slant[1] * 0.24), x2: round(cc[0] + slant[0] * 0.24), y2: round(cc[1] + slant[1] * 0.24), cls: "fig-tick" + cls });
        }
      } else if (kind === "axis") {
        axis(A, B, it, cls);
      }
    }

    /** Number line from A to B: graduations from `from` to `to` every `step`, numbers under every `every`-th
        graduation, and up to 6 arrows pointing at a value from above (label above the arrow, "?" to find).
        @param {FigVec} A @param {FigVec} B @param {Record<string, unknown>} it @param {string} cls */
    function axis(A, B, it, cls) {
      var from = Number(it.from), to = Number(it.to), step = Number(it.step);
      if (typeof it.from !== "number" || typeof it.to !== "number" || typeof it.step !== "number") return;
      if (!isFinite(from) || !isFinite(to) || !(step > 0) || to <= from) return;
      var count = Math.round((to - from) / step);
      if (count < 1 || count > MAX_AXIS_TICKS) return;
      var every = it.every == null ? 1 : Math.round(num(it.every, 0, MAX_AXIS_TICKS, 1));
      var d = /** @type {FigVec} */ (unit(sub(B, A))), up = [d[1], -d[0]];
      if (up[1] > 0) up = mul(up, -1);
      var down = mul(up, -1);
      /** @param {number} v @returns {FigVec} */
      function at(v) { return add(A, mul(sub(B, A), (v - from) / (to - from))); }
      var end = add(B, mul(d, 0.5));
      seg(A, end, "fig-stroke" + cls);
      marks.push({ kind: "poly", points: [add(end, add(mul(d, -0.3), mul(up, 0.18))), end, add(end, add(mul(d, -0.3), mul(down, 0.18)))]
        .map(function (p) { return [round(p[0]), round(p[1])]; }), cls: "fig-axis-tip" });
      for (var k = 0; k <= count; k++) {
        var v = from + k * step, p = at(v);
        seg(add(p, mul(up, 0.22)), add(p, mul(down, 0.22)), "fig-stroke");
        if (every && k % every === 0) label(add(p, mul(down, 0.85)), frNumber(v), "middle", "fig-label fig-small");
      }
      (Array.isArray(it.marks) ? it.marks.slice(0, MAX_AXIS_MARKS) : []).forEach(function (m) {
        if (!m || typeof m !== "object" || typeof m.at !== "number" || !isFinite(m.at) || m.at < from || m.at > to) return;
        var p = at(m.at), tip = add(p, mul(up, 0.3)), tail = add(p, mul(up, 1.15)), mc = m.hl === false ? "" : " fig-hl";
        seg(tail, tip, "fig-stroke" + mc);
        marks.push({ kind: "poly", points: [add(tip, add(mul(up, 0.25), mul(d, -0.15))), tip, add(tip, add(mul(up, 0.25), mul(d, 0.15)))]
          .map(function (q) { return [round(q[0]), round(q[1])]; }), cls: "fig-arrow" + mc });
        label(add(p, mul(up, 1.4)), m.label == null ? frNumber(m.at) : text(m.label, 16), "middle", "fig-label");
      });
    }

    Object.keys(pts).forEach(function (name) {
      var p = pts[name];
      if (p.hidden) return;
      var s = 0.16, cross = /** @type {FigShape[]} */ ([
        { kind: "line", x1: round(p.x - s), y1: round(p.y - s), x2: round(p.x + s), y2: round(p.y + s), cls: "fig-point" },
        { kind: "line", x1: round(p.x - s), y1: round(p.y + s), x2: round(p.x + s), y2: round(p.y - s), cls: "fig-point" }]);
      if (sketch) cross.forEach(function (c, k) { c.seed = hashSeed("point " + name + " " + k); });
      shapes.push(cross[0], cross[1]);
      var o = DIRS[p.dir];
      label([p.x + o[0] * 0.5, p.y + o[1] * 0.5 + 0.2], name, o[0] > 0.1 ? "start" : o[0] < -0.1 ? "end" : "middle", "fig-label");
    });

    return {
      sketch: sketch,
      w: w, h: h, pad: PAD, grid: fig.grid === true && !m,
      alt: text(fig.alt, 300), caption: text(fig.caption, 80),
      shapes: sketch ? sketchShapes(base.concat(fills, shapes, marks, labels)) : base.concat(fills, shapes, marks, labels),
      legend: readLegend(fig.legend), events: []
    };
  }

  /* ---------- animated figures (figure.frames) ---------- */

  // An animated figure loops through its frames: it holds a frame, then the points glide to the next one.
  var MAX_FRAMES = 20, FRAME_HOLD = 1700, FRAME_MOVE = 1300;

  /**
   * The states of an animated figure: frame k = the points of frame k − 1 (frame 0: the figure's points) moved by
   * frames[k].points ({ name: [x, y] }; a name the figure does not have is skipped), and its caption.
   * Fewer than 2 frames: [] (not animated).
   * @param {Figure} fig @returns {{ points: Record<string, FigurePoint>, caption: string }[]}
   */
  function frameStates(fig) {
    var frames = fig && Array.isArray(fig.frames) ? fig.frames.slice(0, MAX_FRAMES) : [];
    var base = fig && fig.points && typeof fig.points === "object" && !Array.isArray(fig.points) ? fig.points : null;
    if (frames.length < 2 || !base || fig.map != null || fig.frise != null || fig.chain != null) return [];
    var cur = /** @type {Record<string, FigurePoint>} */ ({}), from = /** @type {Record<string, FigurePoint>} */ (base);
    Object.keys(from).forEach(function (n) { cur[n] = from[n]; });
    return frames.map(/** @param {FigureFrame} fr */ function (fr) {
      var next = /** @type {Record<string, FigurePoint>} */ ({});
      Object.keys(cur).forEach(function (n) { next[n] = cur[n]; });
      var moved = fr && typeof fr === "object" && fr.points && typeof fr.points === "object" ? /** @type {Record<string, unknown>} */ (fr.points) : {};
      Object.keys(moved).forEach(function (n) {
        var p = moved[n], old = next[n];
        if (!old || !Array.isArray(p) || typeof p[0] !== "number" || typeof p[1] !== "number" || !isFinite(p[0]) || !isFinite(p[1])) return;
        next[n] = /** @type {FigurePoint} */ (old.length > 2 ? [p[0], p[1], old[2]] : [p[0], p[1]]);
      });
      cur = next;
      return { points: next, caption: text(fr && fr.caption, 90) };
    });
  }

  /** Points between two states, t from 0 (a) to 1 (b). @param {Record<string, FigurePoint>} a @param {Record<string, FigurePoint>} b @param {number} t */
  function lerpPoints(a, b, t) {
    var out = /** @type {Record<string, FigurePoint>} */ ({});
    Object.keys(a).forEach(function (n) {
      var p = a[n], q = b[n] || p, x = round(p[0] + (q[0] - p[0]) * t), y = round(p[1] + (q[1] - p[1]) * t);
      out[n] = /** @type {FigurePoint} */ (p.length > 2 ? [x, y, p[2]] : [x, y]);
    });
    return out;
  }

  /** The figure with other points (and no frames). @param {Figure} fig @param {Record<string, FigurePoint>} pts @returns {Figure} */
  function withPoints(fig, pts) {
    var f = /** @type {Record<string, unknown>} */ ({});
    Object.keys(fig).forEach(function (k) { if (k !== "frames") f[k] = /** @type {Record<string, unknown>} */ (/** @type {unknown} */ (fig))[k]; });
    f.points = pts;
    return /** @type {Figure} */ (/** @type {unknown} */ (f));
  }

  /** Draws the shapes of a layout into an <svg>, in place of what it had.
      @param {SVGSVGElement} svg @param {FigLayout} L @param {Document} doc */
  function paint(svg, L, doc) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    /** @param {string} tag @param {Record<string, string | number>} attrs */
    function node(tag, attrs) {
      var e = doc.createElementNS(NS, tag);
      // setAttribute turns numbers into strings.
      Object.keys(attrs).forEach(function (k) { e.setAttribute(k, /** @type {string} */ (attrs[k])); });
      svg.appendChild(e);
      return e;
    }
    if (L.grid) {
      for (var x = 0; x <= L.w; x++) node("line", { x1: x, y1: 0, x2: x, y2: L.h, "class": "fig-grid" });
      for (var y = 0; y <= L.h; y++) node("line", { x1: 0, y1: y, x2: L.w, y2: y, "class": "fig-grid" });
    }
    L.shapes.forEach(function (s) {
      if (s.kind === "line") node("line", { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2, "class": s.cls });
      else if (s.kind === "poly") node("polyline", { points: s.points.map(function (p) { return p.join(","); }).join(" "), "class": s.cls });
      else if (s.kind === "path") node("path", { d: s.d, "class": s.cls });
      else if (s.kind === "circle") node("circle", { cx: s.cx, cy: s.cy, r: s.r, "class": s.cls });
      else if (s.kind === "text") node("text", { x: s.x, y: s.y, "text-anchor": s.anchor, "class": s.cls }).textContent = s.text;
    });
  }

  /**
   * Plays an animated figure in `svg` from state `start`: each state is held, then the points glide to the next one,
   * in a loop; `step` shows the caption of the state reached (the action that leads to it). Stops for good once the
   * svg has left the page.
   * @param {SVGSVGElement} svg @param {Figure} fig @param {{ points: Record<string, FigurePoint>, caption: string }[]} states
   * @param {HTMLElement} step @param {number} start @param {boolean} play
   * @returns {{ toggle: () => boolean, index: () => number, playing: () => boolean }}
   */
  function animate(svg, fig, states, step, start, play) {
    var win = svg.ownerDocument.defaultView, n = states.length, i = start % n, t0 = -1, shown = -1, seen = false, born = Date.now(), raf = 0;
    var move = FRAME_MOVE;
    /** @param {number} k */
    function show(k) {
      if (shown === k) return;
      shown = k;
      step.textContent = "";
      var num = svg.ownerDocument.createElement("span");
      num.className = "fig-step-num";
      num.textContent = (k + 1) + "/" + n;
      step.appendChild(num);
      step.appendChild(svg.ownerDocument.createTextNode(" " + states[k].caption));
    }
    /** @param {Record<string, FigurePoint>} pts */
    function draw(pts) { paint(svg, layout(withPoints(fig, pts)), svg.ownerDocument); }
    /** @param {number} now */
    function tick(now) {
      raf = 0;
      if (svg.isConnected) seen = true;
      else if (seen || Date.now() - born > 10000) return; // gone (or never shown): stop
      if (!play) return;
      if (t0 < 0) t0 = now;
      var el = now - t0, next = (i + 1) % n;
      if (el >= FRAME_HOLD + move) { i = next; t0 = now; draw(states[i].points); show(i); }
      else if (el >= FRAME_HOLD) { show(next); if (move) draw(lerpPoints(states[i].points, states[next].points, ease((el - FRAME_HOLD) / move))); }
      raf = win ? win.requestAnimationFrame(tick) : 0;
    }
    /** @param {number} t */
    function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
    draw(states[i].points);
    show(i);
    if (play && win) raf = win.requestAnimationFrame(tick);
    return {
      toggle: function () {
        play = !play;
        if (play && win && !raf) { t0 = -1; raf = win.requestAnimationFrame(tick); }
        return play;
      },
      index: function () { return i; },
      playing: function () { return play; }
    };
  }

  /**
   * <figure class="fig"><svg role="img" aria-label="…">…</svg><figcaption>…</figcaption></figure> (DOM only, no innerHTML).
   * An animated figure (frames) also has a ⏸ / ▶ button and the caption of its current step.
   * @param {Figure} fig @param {Document} [doc] @returns {HTMLElement}
   */
  function build(fig, doc) {
    doc = doc || document;
    var states = frameStates(fig);
    var L = layout(states.length ? withPoints(fig, states[0].points) : fig);
    var wrap = doc.createElement("figure");
    wrap.className = "fig";
    var svg = /** @type {SVGSVGElement} */ (doc.createElementNS(NS, "svg"));
    var vw = L.w + 2 * L.pad, vh = L.h + 2 * L.pad;
    svg.setAttribute("viewBox", round(-L.pad) + " " + round(-L.pad) + " " + round(vw) + " " + round(vh));
    svg.setAttribute("class", "fig-svg" + (L.sketch ? " fig-sketchy" : ""));
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", L.alt || L.caption || "Figure");
    paint(svg, L, doc);
    // A tap on the figure (or its 🔍 button) shows it full screen: small labels become easy to read.
    var box = doc.createElement("div");
    box.className = "fig-box";
    // at most 48 px per grid unit: a science diagram (14 units and more) takes the whole card, a small geometry
    // figure does not turn into giant letters
    box.style.maxWidth = Math.round(vw * MAX_UNIT_PX) + "px";
    box.appendChild(svg);
    var zoom = doc.createElement("button");
    zoom.type = "button";
    zoom.className = "fig-zoom-btn";
    zoom.setAttribute("aria-label", "Agrandir le schéma");
    zoom.textContent = "🔍";
    box.appendChild(zoom);
    wrap.appendChild(box);
    /** @type {((big: SVGSVGElement, body: HTMLElement) => void) | null} */
    var zoomAnim = null;
    if (states.length) {
      // A lesson animation shows a mechanism to understand: it always starts on its own, even when the device asks
      // for less motion or the player chose « Animations : Aucune » (those settings are for decoration). ⏸ stops it.
      var step = doc.createElement("p");
      step.className = "fig-step";
      var anim = animate(svg, fig, states, step, 0, true);
      var play = doc.createElement("button");
      play.type = "button";
      play.className = "fig-play-btn";
      /** @param {boolean} on */
      var setPlay = function (on) {
        play.textContent = on ? "⏸" : "▶";
        play.setAttribute("aria-label", on ? "Mettre l'animation en pause" : "Lancer l'animation");
      };
      setPlay(true);
      play.addEventListener("click", function () { setPlay(anim.toggle()); });
      box.appendChild(play);
      wrap.appendChild(step);
      // full screen: the same animation, from the step on screen, playing if it plays
      zoomAnim = function (bigSvg, body) {
        var bigStep = doc.createElement("p");
        bigStep.className = "fig-step";
        body.appendChild(bigStep);
        animate(bigSvg, fig, states, bigStep, anim.index(), anim.playing());
      };
    }
    var legend = L.events.length ? buildEvents(L.events, doc) : L.legend.length ? buildLegend(L.legend, doc, !!L.sketch) : null;
    if (legend) wrap.appendChild(legend);
    if (L.caption) {
      var cap = doc.createElement("figcaption");
      cap.textContent = L.caption;
      wrap.appendChild(cap);
    }
    var open = function () { openZoom(svg, L.caption, L.alt || L.caption || "Figure", zoom, vw / vh, legend, zoomAnim); };
    svg.addEventListener("click", open);
    zoom.addEventListener("click", open);
    return wrap;
  }

  /**
   * <ul class="fig-legend"> : per line, a small drawing of the symbol (same classes as the figure) and its words.
   * A sketch figure gets a sketched legend: hatched colours, open arrow heads.
   * @param {FigLegend[]} items @param {Document} doc @param {boolean} sketch @returns {HTMLElement}
   */
  function buildLegend(items, doc, sketch) {
    var ul = doc.createElement("ul");
    ul.className = "fig-legend";
    items.forEach(function (it) {
      var li = doc.createElement("li");
      var key = /** @type {SVGSVGElement} */ (doc.createElementNS(NS, "svg"));
      key.setAttribute("viewBox", "0 0 2.4 1");
      key.setAttribute("class", "fig-legend-key");
      key.setAttribute("aria-hidden", "true");
      /** @param {string} tag @param {Record<string, string | number>} attrs */
      function node(tag, attrs) {
        var e = doc.createElementNS(NS, tag);
        Object.keys(attrs).forEach(function (k) { e.setAttribute(k, /** @type {string} */ (attrs[k])); });
        key.appendChild(e);
        return e;
      }
      var style = (it.value === "hl" ? " fig-hl" : "") + (it.value === "dashed" ? " fig-dashed" : "");
      if (it.key === "fill") {
        node("rect", { x: 0.1, y: 0.15, width: 2.2, height: 0.7, rx: 0.12, "class": "fig-area fig-legend-swatch fig-fill-" + it.value + (sketch ? " fig-wash" : "") });
        // a sketch: the same coloured-pencil hatching as in the drawing
        if (sketch) node("path", { d: hatch([[0.1, 0.15], [2.3, 0.15], [2.3, 0.85], [0.1, 0.85]], seeded(hashSeed("legend " + it.value)), 0.2), "class": "fig-hatch fig-hatch-" + it.value });
      } else if (it.key === "line") node("line", { x1: 0.15, y1: 0.5, x2: 2.25, y2: 0.5, "class": "fig-stroke" + style });
      else if (it.key === "arrow") {
        node("line", { x1: 0.15, y1: 0.5, x2: 1.9, y2: 0.5, "class": "fig-stroke" + style });
        if (sketch) node("path", { d: "M1.9 0.28L2.28 0.5L1.9 0.72", "class": "fig-stroke fig-rough fig-rough-head" + (it.value === "hl" ? " fig-hl" : "") });
        else node("polyline", { points: "1.9,0.28 2.28,0.5 1.9,0.72", "class": "fig-arrow" + (it.value === "hl" ? " fig-hl" : "") });
      } else node("text", { x: 1.2, y: 1.02, "text-anchor": "middle", "class": "fig-label fig-legend-symbol" }).textContent = it.value;
      li.appendChild(key);
      var span = doc.createElement("span");
      span.textContent = it.label;
      li.appendChild(span);
      ul.appendChild(li);
    });
    return ul;
  }

  /**
   * <ol class="fig-events"> under a frise: per event, its pin (same number and colour) and « date text »; a date to
   * remember is underlined in gold (fig-ev-key); a « ? » shows a blank where the answer goes (its event, or its date). On two
   * columns, the list reads down then across: fig-ev-rN gives the grid its N rows (half the events, rounded up).
   * @param {FigEvent[]} items @param {Document} doc @returns {HTMLElement}
   */
  function buildEvents(items, doc) {
    var ol = doc.createElement("ol");
    ol.className = "fig-events fig-ev-r" + Math.ceil(items.length / 2);
    items.forEach(function (it) {
      var li = doc.createElement("li");
      if (it.key) li.className = "fig-ev-key";
      var pin = doc.createElement("span");
      pin.className = "fig-ev-pin" + (it.ask ? " fig-ev-pin-ask" : "");
      pin.textContent = it.label;
      li.appendChild(pin);
      var span = doc.createElement("span");
      /** A blank to fill in the head, for the part of a « ? » the player must find. */
      function blank() {
        var u = doc.createElement("span");
        u.className = "fig-ev-blank";
        u.setAttribute("aria-label", "à trouver");
        span.appendChild(u);
      }
      if (it.date) {
        var b = doc.createElement("strong");
        b.textContent = it.date;
        span.appendChild(b);
      } else if (it.ask) blank();
      var head = !!(it.date || it.ask); // something before the text: a space between them
      if (it.text) span.appendChild(doc.createTextNode((head ? " " : "") + it.text));
      else if (it.ask) { span.appendChild(doc.createTextNode(" ")); blank(); }
      li.appendChild(span);
      ol.appendChild(li);
    });
    return ol;
  }

  /** @type {(() => void) | null} */
  var closeZoom = null;

  /**
   * Full-screen copy of a figure, over everything; a tap, Escape, the ✕ button or a navigation closes it.
   * A wide figure on a portrait screen is turned a quarter turn (CSS): it then uses the height of the screen.
   * @param {SVGSVGElement} svg @param {string} caption @param {string} label @param {HTMLElement} back focus target on close
   * @param {number} ratio width / height of the figure @param {HTMLElement | null} legend the legend under the figure
   * @param {((big: SVGSVGElement, body: HTMLElement) => void) | null} [anim] plays an animated figure in the big copy
   */
  function openZoom(svg, caption, label, back, ratio, legend, anim) {
    if (closeZoom) closeZoom();
    var doc = svg.ownerDocument;
    var layer = doc.createElement("div");
    layer.className = "fig-zoom" + (ratio > 1.2 ? " fig-zoom-wide" : "") + (caption ? " has-cap" : "") + (legend ? " has-legend" : "");
    layer.style.setProperty("--ar", String(round(ratio)));
    // the layer sits in <body>: keep the world colour of the figure (highlighted segments)
    var win0 = doc.defaultView;
    var c = win0 ? win0.getComputedStyle(svg).getPropertyValue("--c").trim() : "";
    if (c) layer.style.setProperty("--c", c);
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    layer.setAttribute("aria-label", label);
    var close = doc.createElement("button");
    close.type = "button";
    close.className = "fig-zoom-close";
    close.setAttribute("aria-label", "Fermer");
    close.textContent = "✕";
    var big = /** @type {SVGSVGElement} */ (svg.cloneNode(true));
    big.setAttribute("class", "fig-svg fig-svg-big");
    var body = doc.createElement("div");
    body.className = "fig-zoom-body";
    body.appendChild(big);
    if (anim) anim(big, body);
    if (legend) body.appendChild(legend.cloneNode(true));
    if (caption) {
      var cap = doc.createElement("p");
      cap.className = "fig-zoom-caption";
      cap.textContent = caption;
      body.appendChild(cap);
    }
    layer.appendChild(close);
    layer.appendChild(body);
    var win = doc.defaultView;
    /** @param {KeyboardEvent} e */
    function onKey(e) { if (e.key === "Escape") { e.stopPropagation(); done(); } }
    function done() {
      if (closeZoom !== done) return;
      closeZoom = null;
      doc.removeEventListener("keydown", onKey, true);
      if (win) { win.removeEventListener("popstate", done); win.removeEventListener("hashchange", done); }
      layer.remove();
      try { back.focus({ preventScroll: true }); } catch (e) { /* the opener may be gone */ }
    }
    closeZoom = done;
    layer.addEventListener("click", done);
    doc.addEventListener("keydown", onKey, true);
    if (win) { win.addEventListener("popstate", done); win.addEventListener("hashchange", done); }
    /** @type {HTMLElement} */ (doc.body).appendChild(layer);
    try { close.focus({ preventScroll: true }); } catch (e) { /* */ }
  }

  /* ---------- tables (conversion tables, place-value tables…) ----------
     A table is plain data too: { rows: [[cell…]…], head: 1, groups: 3, caption, alt }.
     A cell is a text ("L") or { text, span, hl } (span = number of columns it covers, hl = highlighted).
     head = number of header rows (default 1); groups = a thick border every N columns (optional). */
  var MAX_ROWS = 8, MAX_COLS = 12, MAX_CELL = 20;

  /**
   * Pure layout: table → { caption, alt, rows: [[{ text, span, hl, th, col, groupStart }]] }; bad cells are skipped.
   * @param {Table} t unvalidated pack data, every field is checked
   * @returns {{ caption: string, alt: string, rows: FigCell[][] }}
   */
  function tableLayout(t) {
    t = t && typeof t === "object" ? t : /** @type {Table} */ ({});
    var head = Math.round(num(t.head, 0, MAX_ROWS, 1));
    var groups = Math.round(num(t.groups, 0, MAX_COLS, 0));
    var rows = (Array.isArray(t.rows) ? t.rows.slice(0, MAX_ROWS) : []).map(function (row, r) {
      var col = 0, out = /** @type {FigCell[]} */ ([]);
      (Array.isArray(row) ? row : []).forEach(function (c) {
        var cell = typeof c === "string" ? { text: c } : c && typeof c === "object" ? c : null;
        if (!cell) return;
        var span = Math.round(num(cell.span, 1, MAX_COLS, 1));
        if (col + span > MAX_COLS) return;
        out.push({ text: text(cell.text, MAX_CELL), span: span, hl: cell.hl === true, th: r < head, col: col,
                   groupStart: groups > 0 && col > 0 && col % groups === 0 });
        col += span;
      });
      return out;
    });
    return { caption: text(t.caption, 80), alt: text(t.alt, 300), rows: rows };
  }

  /**
   * <figure class="fig fig-table"><table>…</table><figcaption>…</figcaption></figure> (DOM only, textContent only).
   * @param {Table} t @param {Document} [doc] @returns {HTMLElement}
   */
  function buildTable(t, doc) {
    doc = doc || document;
    var L = tableLayout(t);
    var wrap = doc.createElement("figure");
    wrap.className = "fig fig-table";
    var table = doc.createElement("table");
    table.className = "conv-table";
    if (L.alt) table.setAttribute("aria-label", L.alt);
    var tbody = doc.createElement("tbody");
    L.rows.forEach(function (row) {
      var tr = doc.createElement("tr");
      row.forEach(function (c) {
        var td = doc.createElement(c.th ? "th" : "td");
        if (c.span > 1) td.colSpan = c.span;
        td.className = (c.hl ? "hl" : "") + (c.groupStart ? " group" : "");
        td.textContent = c.text;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    wrap.appendChild(table);
    if (L.caption) {
      var cap = doc.createElement("figcaption");
      cap.textContent = L.caption;
      wrap.appendChild(cap);
    }
    return wrap;
  }

  window.Figures = { layout: layout, build: build, setStyle: setStyle, clip: clip, frNumber: frNumber, MAX_AXIS_TICKS: MAX_AXIS_TICKS, MAX_AXIS_MARKS: MAX_AXIS_MARKS, tableLayout: tableLayout, buildTable: buildTable, KINDS: KINDS, FILLS: FILLS, DIRS: Object.keys(DIRS),
                     MAX_SIZE: MAX_SIZE, MAX_POINTS: MAX_POINTS, MAX_ITEMS: MAX_ITEMS, MAX_ROWS: MAX_ROWS, MAX_COLS: MAX_COLS, MAX_CELL: MAX_CELL,
                     mapFrame: mapFrame, clipPolygon: clipPolygon, MAPS: MAPS, WORLD_VIEW: WORLD_VIEW,
                     FRISE_BAND: round(FRISE_X1 - FRISE_X0), PIN_GAP: PIN_GAP, MAX_PIN_ROWS: MAX_PIN_ROWS, MAX_PERIODS: MAX_PERIODS, MAX_EVENTS: MAX_EVENTS, MAX_FRISE_TICKS: MAX_FRISE_TICKS, MAX_BLOCKS: MAX_BLOCKS, MAX_PARTS: MAX_PARTS,
                     frameStates: frameStates, lerpPoints: lerpPoints, MAX_FRAMES: MAX_FRAMES };
})();
