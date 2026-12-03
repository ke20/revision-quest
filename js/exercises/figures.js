/* Révision Quest — geometry figures drawn from pack data (no SVG or HTML comes from a pack).
   A figure is plain data: points + a list of things to draw (segment, line, ray, circle, right angle, angle,
   equal-length ticks, number line, arrow, note, area). Segments, lines, rays, circles and arrows can be dashed (hidden
   edges of a solid, construction lines). An arrow shows a movement; a note writes a word at a point (a layer of a
   cross-section, a legend); an area fills a polygon with a colour of FILLS, behind everything else.
   A legend (list under the drawing) explains the symbols: a colour, a line, an arrow or a sign, each with its words.
   A map figure (map: "world") draws the sea and the land (js/exercises/world-map.js) under everything else; its points
   are [longitude, latitude] in degrees, projected by mapFrame(), and `view` crops the world.
   layout(fig) is pure (unit-tested) and turns the data into shapes; build(fig) turns the shapes into a <figure><svg>.
   Bad data never throws: unknown items, unknown points and non-finite numbers are skipped.
   Format: see packs/README.md § « Les figures ». Exposes window.Figures. */
// @ts-check
/** @typedef {number[]} FigVec A 2D vector or point [x, y]. */
/** @typedef {{ x: number, y: number, dir: string, hidden: boolean }} FigPoint A point read from a figure. */
/**
 * @typedef {{ kind: "line", x1: number, y1: number, x2: number, y2: number, cls: string }
 *   | { kind: "poly", points: FigVec[], cls: string }
 *   | { kind: "path", d: string, cls: string }
 *   | { kind: "circle", cx: number, cy: number, r: number, cls: string }
 *   | { kind: "text", x: number, y: number, text: string, anchor: string, cls: string }} FigShape A shape to draw.
 */
/** @typedef {{ key: string, value: string, label: string }} FigLegend One legend line: key fill | line | arrow | symbol. */
/** @typedef {{ w: number, h: number, pad: number, grid: boolean, alt: string, caption: string, shapes: FigShape[], legend: FigLegend[] }} FigLayout */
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
  var FILLS = ["blue", "green", "sand", "brown", "orange", "red", "grey"];
  var MAX_AREA_POINTS = 20;
  var MAX_AXIS_TICKS = 40, MAX_AXIS_MARKS = 6;
  var MAX_UNIT_PX = 48;
  var MAX_LEGEND = 8, LEGEND_KEYS = ["fill", "line", "arrow", "symbol"], LEGEND_STYLES = ["plain", "hl", "dashed"];
  // maps: the land data goes from Cape Horn (56° S) to the north of Greenland (84° N), Antarctica left out
  var MAPS = ["world"], WORLD_VIEW = [-180, -58, 180, 84];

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

  /**
   * Pure layout: fig → { w, h, pad, grid, alt, caption, shapes: [ {kind:"line", x1, y1, x2, y2, cls}
   *   | {kind:"poly", points:[[x,y]…], cls} | {kind:"path", d, cls} | {kind:"text", x, y, text, anchor, cls} ] }.
   * @param {Figure} fig unvalidated pack data, every field is checked
   * @returns {FigLayout}
   */
  function layout(fig) {
    fig = fig && typeof fig === "object" ? fig : /** @type {Figure} */ ({});
    var m = mapFrame(fig);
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

    (Array.isArray(fig.draw) ? fig.draw.slice(0, MAX_ITEMS) : []).forEach(function (it) {
      if (!it || typeof it !== "object") return;
      var kind = KINDS.filter(function (k) { return Array.isArray(it[k]); })[0];
      if (!kind) return;
      // it[kind] is an array (filter above); null refs are rejected on the next line.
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
        fills.push({ kind: "poly", points: refs.map(function (p) { return [round(p[0]), round(p[1])]; }), cls: "fig-area fig-fill-" + fill });
        return;
      }
      if ((kind === "rightAngle" || kind === "angle") && (refs.length !== 3 || !unit(sub(A, B)) || !unit(sub(C, B)))) return;

      if (kind === "circle") { // circle of centre A through B
        var dx = B[0] - A[0], dy = B[1] - A[1];
        shapes.push({ kind: "circle", cx: round(A[0]), cy: round(A[1]), r: round(Math.sqrt(dx * dx + dy * dy)), cls: "fig-stroke fig-circle" + cls });
      } else if (kind === "note") { // a word centred on the point (hidden point: no cross)
        label([A[0], A[1] + 0.2], lab, "middle", "fig-label" + (it.hl ? " fig-name" : ""));
      } else if (kind === "arrow") { // shaft from A, filled head at B; label above the middle, like a segment
        var ad = /** @type {FigVec} */ (unit(sub(B, A))), an = [ad[1], -ad[0]], base = sub(B, mul(ad, 0.38));
        seg(A, base, "fig-stroke" + cls);
        marks.push({ kind: "poly", points: [add(base, mul(an, 0.22)), B, sub(base, mul(an, 0.22))].map(function (p) { return [round(p[0]), round(p[1])]; }),
          cls: "fig-arrow" + (it.hl ? " fig-hl" : "") });
        if (an[1] > 0) an = mul(an, -1);
        label(add(mul(add(A, B), 0.5), mul(an, 0.45 + Math.abs(an[0]) * lab.length * 0.14)), lab, "middle", "fig-label fig-small");
      } else if (kind === "segment") {
        seg(A, B, "fig-stroke" + cls);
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
    });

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
      var s = 0.16;
      shapes.push({ kind: "line", x1: round(p.x - s), y1: round(p.y - s), x2: round(p.x + s), y2: round(p.y + s), cls: "fig-point" });
      shapes.push({ kind: "line", x1: round(p.x - s), y1: round(p.y + s), x2: round(p.x + s), y2: round(p.y - s), cls: "fig-point" });
      var o = DIRS[p.dir];
      label([p.x + o[0] * 0.5, p.y + o[1] * 0.5 + 0.2], name, o[0] > 0.1 ? "start" : o[0] < -0.1 ? "end" : "middle", "fig-label");
    });

    return {
      w: w, h: h, pad: PAD, grid: fig.grid === true && !m,
      alt: text(fig.alt, 300), caption: text(fig.caption, 80),
      shapes: base.concat(fills, shapes, marks, labels), legend: readLegend(fig.legend)
    };
  }

  /**
   * <figure class="fig"><svg role="img" aria-label="…">…</svg><figcaption>…</figcaption></figure> (DOM only, no innerHTML).
   * @param {Figure} fig @param {Document} [doc] @returns {HTMLElement}
   */
  function build(fig, doc) {
    doc = doc || document;
    var L = layout(fig);
    var wrap = doc.createElement("figure");
    wrap.className = "fig";
    var svg = /** @type {SVGSVGElement} */ (doc.createElementNS(NS, "svg"));
    var vw = L.w + 2 * L.pad, vh = L.h + 2 * L.pad;
    svg.setAttribute("viewBox", round(-L.pad) + " " + round(-L.pad) + " " + round(vw) + " " + round(vh));
    svg.setAttribute("class", "fig-svg");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", L.alt || L.caption || "Figure");
    /** @param {string} tag @param {Record<string, string | number>} attrs */
    function node(tag, attrs) {
      var e = /** @type {Document} */ (doc).createElementNS(NS, tag); // doc is set above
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
    var legend = L.legend.length ? buildLegend(L.legend, doc) : null;
    if (legend) wrap.appendChild(legend);
    if (L.caption) {
      var cap = doc.createElement("figcaption");
      cap.textContent = L.caption;
      wrap.appendChild(cap);
    }
    var open = function () { openZoom(svg, L.caption, L.alt || L.caption || "Figure", zoom, vw / vh, legend); };
    svg.addEventListener("click", open);
    zoom.addEventListener("click", open);
    return wrap;
  }

  /**
   * <ul class="fig-legend"> : per line, a small drawing of the symbol (same classes as the figure) and its words.
   * @param {FigLegend[]} items @param {Document} doc @returns {HTMLElement}
   */
  function buildLegend(items, doc) {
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
      if (it.key === "fill") node("rect", { x: 0.1, y: 0.15, width: 2.2, height: 0.7, rx: 0.12, "class": "fig-area fig-legend-swatch fig-fill-" + it.value });
      else if (it.key === "line") node("line", { x1: 0.15, y1: 0.5, x2: 2.25, y2: 0.5, "class": "fig-stroke" + style });
      else if (it.key === "arrow") {
        node("line", { x1: 0.15, y1: 0.5, x2: 1.9, y2: 0.5, "class": "fig-stroke" + style });
        node("polyline", { points: "1.9,0.28 2.28,0.5 1.9,0.72", "class": "fig-arrow" + (it.value === "hl" ? " fig-hl" : "") });
      } else node("text", { x: 1.2, y: 1.02, "text-anchor": "middle", "class": "fig-label fig-legend-symbol" }).textContent = it.value;
      li.appendChild(key);
      var span = doc.createElement("span");
      span.textContent = it.label;
      li.appendChild(span);
      ul.appendChild(li);
    });
    return ul;
  }

  /** @type {(() => void) | null} */
  var closeZoom = null;

  /**
   * Full-screen copy of a figure, over everything; a tap, Escape, the ✕ button or a navigation closes it.
   * A wide figure on a portrait screen is turned a quarter turn (CSS): it then uses the height of the screen.
   * @param {SVGSVGElement} svg @param {string} caption @param {string} label @param {HTMLElement} back focus target on close
   * @param {number} ratio width / height of the figure @param {HTMLElement | null} legend the legend under the figure
   */
  function openZoom(svg, caption, label, back, ratio, legend) {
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

  window.Figures = { layout: layout, build: build, clip: clip, frNumber: frNumber, MAX_AXIS_TICKS: MAX_AXIS_TICKS, MAX_AXIS_MARKS: MAX_AXIS_MARKS, tableLayout: tableLayout, buildTable: buildTable, KINDS: KINDS, FILLS: FILLS, DIRS: Object.keys(DIRS),
                     MAX_SIZE: MAX_SIZE, MAX_POINTS: MAX_POINTS, MAX_ITEMS: MAX_ITEMS, MAX_ROWS: MAX_ROWS, MAX_COLS: MAX_COLS, MAX_CELL: MAX_CELL,
                     mapFrame: mapFrame, clipPolygon: clipPolygon, MAPS: MAPS, WORLD_VIEW: WORLD_VIEW };
})();
