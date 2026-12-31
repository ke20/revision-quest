/* Révision Quest — rules of a content pack, shared by the browser (course editor, private courses) and Node
   (tools/validate-pack.js). Pure functions on plain data: no file, no catalogue, no DOM.
   Every check reports through err(message) (blocking) or warn(message) (advice). Messages are in French.
   Loaded as a classic <script> (window.PackRules) or with require() (module.exports). ES2017. */
// @ts-check
(/** @param {Window} root the browser window (this) */ function (root) {
  "use strict";

  const ID_RE = /^[a-z0-9-]{1,30}$/; // ids of levels, subjects and groups
  const WORLD_ID_RE = /^[a-z0-9-]{1,40}$/;
  const PATH_RE = /^([a-z0-9-]{1,30})\/([a-z0-9-]{1,30})\/([a-z0-9-]{1,60})$/; // a catalogue path: <niveau>/<matiere>/<cours>
  const PACK_PATH_RE = /^[a-z0-9-]{1,30}\/[a-z0-9-]{1,30}\/[a-z0-9-]{1,60}(\/[a-z0-9-]{1,30})?$/; // a pack id: the same, plus /<groupe> for a group
  const COLOR_RE = /^#[0-9a-fA-F]{3,8}$/;
  // id of an exercise: a UUID v4, given once and never changed (players' detailed mistakes point to it)
  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  const TYPES = ["mcq", "sort", "match", "order", "fill", "spot", "question"];
  const FORMAT = 1; // format of a pack: its optional root key `format`; a pack without it is in format 1
  const BOSS_MIN = 10, BOSS_MAX = 20, BOSS_POOL = 40; // the boss (last world): 10 to 20 questions per run, from a pool of 40 at most

  /* ---------- helpers ---------- */

  /** A non-blank string. @param {unknown} v @returns {boolean} */
  const isStr = (v) => typeof v === "string" && v.trim().length > 0;
  const isArr = Array.isArray;
  /** @param {object} obj @param {string} k */
  const has = (obj, k) => Object.prototype.hasOwnProperty.call(obj, k);
  /** @param {unknown} v @returns {string} */
  const json = (v) => { const s = JSON.stringify(v); return s === undefined ? "undefined" : s; };
  /** @param {unknown[]} list */
  const hasDup = (list) => new Set(list).size !== list.length;
  /** @param {string} text @param {RegExp} re */
  const count = (text, re) => (text.match(re) || []).length;

  /** All strings inside a value (deep). @param {unknown} v @param {string[]} [out] @returns {string[]} */
  function strings(v, out = []) {
    if (typeof v === "string") out.push(v);
    else if (isArr(v)) v.forEach((x) => strings(x, out));
    else if (v && typeof v === "object") Object.keys(v).forEach((k) => strings(/** @type {Record<string, unknown>} */ (v)[k], out));
    return out;
  }

  /** [[mot|traduction]] must be well formed; ** must be paired. @param {unknown} text @param {string} where @param {PackReport} err */
  function checkMarkup(text, where, err) {
    if (typeof text !== "string") return;
    const opens = count(text, /\[\[/g);
    const ok = count(text, /\[\[[^|\]]+\|[^\]]+\]\]/g);
    if (opens !== ok || count(text, /\]\]/g) !== opens) err(where + " : syntaxe [[mot|traduction]] mal formée");
    if (count(text, /\*\*/g) % 2) err(where + " : ** (gras) non fermé");
  }

  /* fraction(a/b): a fraction drawn on two lines by the game (rich() in js/exercises/common/text.js, same syntax). Each part
     is short, not blank, without "/", "(", ")" nor a line break; spaces around it are dropped. */
  const FRAC_PART = "[^\\s/()]+(?:[^\\S\\n]+[^\\s/()]+)*"; // words separated by spaces
  const SP = "[^\\S\\n]*"; // spaces, not a line break
  const FRACTION_SRC = `fraction\\(${SP}(${FRAC_PART})${SP}/${SP}(${FRAC_PART})${SP}\\)`;
  const FRACTION_RE = new RegExp(FRACTION_SRC, "g");
  const ANSWER_FRACTION_RE = new RegExp(`^\\s*${FRACTION_SRC}\\s*$`);
  const BLANK = "___";
  const MAX_FILL_BOXES = 6; // a fill with several blanks: one box per ___

  /** Every "fraction(" must open a well-formed fraction(a/b). @param {unknown} text @param {string} where @param {PackReport} err */
  function checkFractions(text, where, err) {
    if (typeof text !== "string" || !text.includes("fraction(")) return;
    if (count(text, /fraction\(/g) !== count(text, FRACTION_RE)) {
      err(where + " : syntaxe fraction(a/b) mal formée (numérateur et dénominateur non vides, sans / ni parenthèses : fraction(3/4))");
    }
  }

  /** The blanks of a fill sentence: words (___ outside a fraction), fractions with a blank part ({ num, den }, "___"
      for the blank), glued (a ___ inside a part of a fraction without being the whole part).
      @param {string} sentence */
  function fillBlanks(sentence) {
    /** @type {{ words: number, fractions: Array<{ num: string, den: string }>, glued: number }} */
    const out = { words: 0, fractions: [], glued: 0 };
    const rest = sentence.replace(FRACTION_RE, (m, num, den) => {
      if ((num !== BLANK && num.includes(BLANK)) || (den !== BLANK && den.includes(BLANK))) out.glued++;
      else if (num === BLANK || den === BLANK) out.fractions.push({ num, den });
      return " ";
    });
    out.words = rest.split(BLANK).length - 1;
    return out;
  }

  /** A fill with several blanks: one entry of answers per ___ (in reading order), an accepted text or a list of them;
      a box takes a number or a word, never a whole fraction.
      @param {any} e @param {string} t @param {ReturnType<typeof fillBlanks>} blanks @param {PackReport} err */
  function fillBoxes(e, t, blanks, err) {
    const boxes = blanks.words + blanks.fractions.reduce((n, f) => n + (f.num === BLANK ? 1 : 0) + (f.den === BLANK ? 1 : 0), 0);
    if (boxes > MAX_FILL_BOXES) err(t + ` : ${boxes} trous dans la phrase, ${MAX_FILL_BOXES} au plus`);
    if (!isArr(e.answers) || e.answers.length !== boxes) {
      return err(t + ` : answers : ${boxes} trous dans la phrase, il faut une réponse par trou, dans l'ordre (reçu ${isArr(e.answers) ? e.answers.length : 0})`);
    }
    e.answers.forEach(/** @param {any} a @param {number} i */ (a, i) => {
      const list = isArr(a) ? a : [a];
      if (!list.length || !list.every(isStr)) return err(t + ` : answers[${i}] : la réponse du trou ${i + 1}, un texte ou une liste de réponses acceptées (["5", "cinq"])`);
      if (list.some((x) => x.includes("fraction("))) err(t + ` : answers[${i}] : un trou attend un nombre ou un mot, pas fraction(…) (la fraction s'écrit dans la phrase : fraction(___/12))`);
    });
  }

  /** Fields compared as plain text: no [[...]] allowed. @param {unknown} v @param {string} where @param {PackReport} err */
  function noTr(v, where, err) {
    if (strings(v).some((s) => s.includes("[["))) err(where + " : [[...]] interdit dans ce champ (le texte est comparé tel quel)");
  }

  /** Text without the markup. @param {unknown} s @returns {string} */
  function plain(s) {
    return String(s).replace(FRACTION_RE, "$1/$2").replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");
  }

  /** Keys of obj that are not in the allowed list. @param {object} obj @param {string[]} allowed @returns {string[]} */
  const unknownKeys = (obj, allowed) => Object.keys(obj).filter((k) => !allowed.includes(k));

  /* ---------- figures (js/exercises/figures.js draws them; same limits) ---------- */

  /** Kind of drawing → number of points. @type {Record<string, number>} */
  const FIG_KINDS = { segment: 2, line: 2, ray: 2, circle: 2, ticks: 2, rightAngle: 3, angle: 3, axis: 2, arrow: 2, note: 1, area: 0 };
  const FIG_FILLS = ["blue", "green", "sand", "brown", "orange", "red", "grey", "yellow", "dark"], MAX_AREA_POINTS = 20;
  const FIG_KIND_NAMES = Object.keys(FIG_KINDS);
  const FIG_DIRS = ["n", "s", "e", "w", "ne", "nw", "se", "sw", "hidden"];
  const FIG_POINT_RE = /^[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ0-9']{0,3}$/;
  const FIG_ITEM_KEYS = FIG_KIND_NAMES.concat(["label", "labelAt", "n", "hl", "dashed", "from", "to", "step", "every", "marks", "fill", "round", "light", "pill"]);
  const AXIS_KEYS = ["from", "to", "step", "every", "marks"], AXIS_MARK_KEYS = ["at", "label", "hl"];
  const MAX_AXIS_TICKS = 40, MAX_AXIS_MARKS = 6;
  const FIG_KEYS = ["w", "h", "grid", "points", "draw", "alt", "caption", "legend", "map", "view", "frise", "chain", "frames", "sketch"];
  const FRAME_KEYS = ["caption", "points"], MAX_FRAMES = 20;
  // chains (figure.chain): js/exercises/figures.js (chainLayout); a block is 9 units wide
  const CHAIN_KEYS = ["blocks", "links"], BLOCK_KEYS = ["label", "detail", "parts", "icon"], LINK_KEYS = ["down", "up"];
  const MAX_BLOCKS = 6, MAX_PARTS = 3;
  // frises (figure.frise): same geometry as js/exercises/figures.js (friseLayout), checked by tests/unit/figures.test.js
  const FRISE_KEYS = ["from", "to", "step", "every", "periods", "events"];
  const PERIOD_KEYS = ["from", "to", "label", "fill"], EVENT_KEYS = ["at", "label", "date", "text", "hl"];
  const FRISE_BAND = 11.1, PIN_GAP = 1.1, MAX_PIN_ROWS = 3, MAX_PERIODS = 8, MAX_EVENTS = 8, MAX_FRISE_TICKS = 40;
  const CHAR_W = 0.56; // width of a character per unit of font size (grid units, a little wide on purpose)
  const LEGEND_KEYS = ["fill", "line", "arrow", "symbol"], LEGEND_STYLES = ["plain", "hl", "dashed"];
  const FIG_MAPS = ["world"], WORLD_VIEW = [-180, -58, 180, 84]; // the default view of a map (land from 56° S to 84° N)

  /** Height of a map figure in grid units, for its width w and its view [lonMin, latMin, lonMax, latMax]: same
      projection as js/exercises/figures.js (mapFrame), true shapes along the middle parallel of the view.
      @param {number[]} v @param {number} w @returns {number} */
  const mapHeight = (v, w) => w * (v[3] - v[1]) / ((v[2] - v[0]) * Math.cos((v[1] + v[3]) / 2 * Math.PI / 180));
  /** @param {number} n */
  const round1 = (n) => Math.round(n * 10) / 10;

  /** The map part of a figure (map, view, w; h is computed). Returns the view to use, or null when the map is unusable.
      @param {any} f @param {string} F @param {PackReport} err @param {PackReport} warn @returns {number[] | null} */
  function validateMap(f, F, err, warn) {
    if (!FIG_MAPS.includes(f.map)) { err(F + ` : map ${json(f.map)} inconnue (${FIG_MAPS.join(", ")})`); return null; }
    if (f.h != null) err(F + " : h se calcule sur une carte (donne seulement w, la largeur)");
    if (f.grid != null) err(F + " : grid n'existe pas sur une carte");
    let view = WORLD_VIEW;
    if (f.view != null) {
      const v = f.view;
      if (!isArr(v) || v.length !== 4 || !v.every((x) => typeof x === "number" && isFinite(x))) { err(F + " : view attend [lonMin, latMin, lonMax, latMax] (4 nombres, en degrés)"); return null; }
      if (v[0] < -180 || v[2] > 180 || v[1] < -90 || v[3] > 90 || v[0] >= v[2] || v[1] >= v[3]) {
        err(F + ` : view ${json(v)} invalide (longitudes de -180 à 180, latitudes de -90 à 90, lonMin < lonMax et latMin < latMax)`);
        return null;
      }
      view = v;
    }
    if (typeof f.w !== "number" || !(f.w >= 1 && f.w <= 24)) { err(F + " : w (largeur de la carte en carreaux) doit être un nombre de 1 à 24"); return null; }
    const h = mapHeight(view, f.w);
    if (!(h >= 1 && h <= 24)) { err(F + ` : carte de ${f.w} × ${round1(h)} carreaux, sa hauteur doit aller de 1 à 24 (change w ou view)`); return null; }
    if (h > 10) warn(F + ` : carte haute (${f.w} × ${round1(h)} carreaux) : réduis w pour garder une hauteur de 10 au plus sur téléphone`);
    return view;
  }

  /** A frise: a band from `from` to `to`, graduations every `step`, coloured periods and up to 8 events (pins).
      @param {any} fr figure.frise @param {string} F @param {PackReport} err @param {PackReport} warn */
  function validateFrise(fr, F, err, warn) {
    const R = F + " frise";
    /** @param {unknown} v */
    const isNum = (v) => typeof v === "number" && isFinite(v);
    if (!fr || typeof fr !== "object" || isArr(fr)) return err(R + " : objet attendu ({ from, to, periods, events })");
    unknownKeys(fr, FRISE_KEYS).forEach((k) => err(R + ` : champ "${k}" inconnu (${FRISE_KEYS.join(", ")})`));
    if (!isNum(fr.from) || !isNum(fr.to) || fr.to <= fr.from) return err(R + " : from et to (nombres, from < to) attendus");
    const span = fr.to - fr.from, unit = FRISE_BAND / span; // grid units per year (or per month…)
    /** @param {any} t */
    const inside = (t) => isNum(t) && t >= fr.from && t <= fr.to;
    if (fr.step != null) {
      const count = span / fr.step;
      if (!isNum(fr.step) || fr.step <= 0) err(R + " : step doit être un nombre > 0 (une graduation tous les step)");
      else if (Math.abs(count - Math.round(count)) > 1e-9) err(R + " : (to − from) doit être un multiple de step");
      else if (Math.round(count) > MAX_FRISE_TICKS) err(R + ` : ${MAX_FRISE_TICKS} graduations maximum (augmente step)`);
      else {
        const every = fr.every == null ? 1 : fr.every;
        if (!Number.isInteger(every) || every < 0 || every > MAX_FRISE_TICKS) err(R + " : every = une année écrite toutes les N graduations (0 : aucune)");
        else if (every) {
          const digits = Math.max(String(fr.from).length, String(fr.to).length);
          if (fr.step * every * unit < digits * CHAR_W * 0.5 + 0.3) warn(R + ` : années trop serrées sous la frise (augmente every)`);
        }
      }
    } else if (fr.every != null) err(R + " : every seulement avec step");
    if (fr.periods != null) {
      if (!isArr(fr.periods) || !fr.periods.length || fr.periods.length > MAX_PERIODS) err(R + ` : periods doit être une liste de 1 à ${MAX_PERIODS} périodes`);
      else {
        /** @type {any[]} */
        const ok = [];
        fr.periods.forEach(/** @param {any} p @param {number} i */ (p, i) => {
          const P = `${R} periods[${i}]`;
          if (!p || typeof p !== "object" || isArr(p)) return err(P + " : objet attendu ({ from, to, label })");
          unknownKeys(p, PERIOD_KEYS).forEach((k) => err(P + ` : champ "${k}" inconnu (${PERIOD_KEYS.join(", ")})`));
          if (!inside(p.from) || !inside(p.to) || p.to <= p.from) return err(P + ` : from < to, de ${fr.from} à ${fr.to}`);
          if (p.fill != null && !FIG_FILLS.includes(p.fill)) err(P + ` : fill parmi ${FIG_FILLS.join(", ")}`);
          if (p.label != null && (!isStr(p.label) || p.label.length > 24)) return err(P + " : label doit être un texte court (24 caractères max)");
          if (isStr(p.label) && p.label.length * CHAR_W * 0.4 + 0.2 > (p.to - p.from) * unit) {
            warn(P + ` : « ${p.label} » ne tient pas dans sa période (${Math.floor(((p.to - p.from) * unit - 0.2) / (CHAR_W * 0.4))} caractères au plus) : raccourcis-le`);
          }
          ok.push(p);
        });
        ok.sort((a, b) => a.from - b.from).forEach((p, i) => {
          if (i && p.from < ok[i - 1].to) err(R + ` : les périodes « ${ok[i - 1].label || ok[i - 1].from} » et « ${p.label || p.from} » se chevauchent`);
        });
      }
    }
    if (fr.events != null) {
      if (!isArr(fr.events) || !fr.events.length || fr.events.length > MAX_EVENTS) return err(R + ` : events doit être une liste de 1 à ${MAX_EVENTS} dates`);
      /** @type {number[]} */
      const xs = [];
      fr.events.forEach(/** @param {any} e @param {number} i */ (e, i) => {
        const E = `${R} events[${i}]`;
        if (!e || typeof e !== "object" || isArr(e)) return err(E + " : objet attendu ({ at, label, date, text })");
        unknownKeys(e, EVENT_KEYS).forEach((k) => err(E + ` : champ "${k}" inconnu (${EVENT_KEYS.join(", ")})`));
        if (!inside(e.at)) return err(E + ` : at doit être un nombre de ${fr.from} à ${fr.to}`);
        xs.push(e.at * unit);
        if (e.label != null && !(isStr(e.label) && e.label.length <= 2)) err(E + " : label = 1 ou 2 caractères (le numéro du repère, ou « ? »)");
        if (e.date != null && (!isStr(e.date) || e.date.length > 20)) err(E + " : date doit être un texte court (20 caractères max)");
        if (e.text != null && (!isStr(e.text) || e.text.length > 60)) err(E + " : text doit être un texte court (60 caractères max)");
        if (e.hl != null && typeof e.hl !== "boolean") err(E + " : hl doit être true ou false");
        if (e.label === "?" && e.date != null && e.text != null) err(E + " : un repère « ? » montre sa date (l'événement à trouver) ou son texte (la date à trouver), pas les deux");
        if (e.label === "?" && e.hl != null) err(E + " : hl (date à retenir) n'a pas de sens sur un repère « ? »");
      });
      const keys = fr.events.filter(/** @param {any} e */ (e) => e && e.hl === true).length;
      if (keys > 3) warn(R + ` : ${keys} dates mises en avant (hl) : 3 au plus, sinon aucune ne ressort`);
      // pins on rows, like the game: past 3 rows, two pins overlap
      /** @type {number[]} */
      const last = [];
      xs.sort((a, b) => a - b).forEach((x) => {
        let r = 0;
        while (r < last.length && x - last[r] < PIN_GAP) r++;
        if (r >= MAX_PIN_ROWS) { warn(R + ` : plus de ${MAX_PIN_ROWS} dates trop proches, des repères se cachent (allonge la frise ou enlève une date)`); r = 0; }
        last[r] = x;
      });
    }
    if (fr.periods == null && fr.events == null && fr.step == null) err(R + " : rien à dessiner (periods, events ou step)");
  }

  /** A chain: 2 to 6 blocks { label, detail, icon }, drawn one under the other with arrows.
      @param {any} c figure.chain @param {string} F @param {PackReport} err */
  function validateChain(c, F, err) {
    const R = F + " chain";
    if (!c || typeof c !== "object" || isArr(c)) return err(R + " : objet attendu ({ blocks: [{ label, detail }] })");
    unknownKeys(c, CHAIN_KEYS).forEach((k) => err(R + ` : champ "${k}" inconnu (${CHAIN_KEYS.join(", ")})`));
    if (!isArr(c.blocks) || c.blocks.length < 2 || c.blocks.length > MAX_BLOCKS) return err(R + ` : blocks doit être une liste de 2 à ${MAX_BLOCKS} blocs`);
    c.blocks.forEach(/** @param {any} b @param {number} i */ (b, i) => {
      const B = `${R} blocks[${i}]`;
      if (!b || typeof b !== "object" || isArr(b)) return err(B + " : objet attendu ({ label, detail, icon })");
      unknownKeys(b, BLOCK_KEYS).forEach((k) => err(B + ` : champ "${k}" inconnu (${BLOCK_KEYS.join(", ")})`));
      if (!isStr(b.label) || b.label.length > 24) err(B + " : label (le nom du bloc, 24 caractères max) attendu");
      if (b.detail != null && (!isStr(b.detail) || b.detail.length > 36)) err(B + " : detail doit être un texte court (36 caractères max)");
      if (b.parts != null) {
        if (!isArr(b.parts) || b.parts.length < 2 || b.parts.length > MAX_PARTS || !b.parts.every(/** @param {any} t */ (t) => isStr(t) && t.length <= 16)) err(B + ` : parts = 2 à ${MAX_PARTS} noms côte à côte (16 caractères max)`);
        if (b.detail != null) err(B + " : detail ou parts, pas les deux");
      }
      if (b.icon != null && (!isStr(b.icon) || b.icon.length > 4 || /[A-Za-zÀ-ÿ0-9]/.test(b.icon))) err(B + " : icon = un emoji");
      if (b.label === "?" && b.icon != null) err(B + " : pas d'icon sur un bloc « ? » (elle donnerait un indice)");
    });
    if (c.links == null) return;
    if (!isArr(c.links) || c.links.length !== c.blocks.length - 1) return err(R + ` : links = une liaison par intervalle entre deux blocs (${c.blocks.length - 1})`);
    c.links.forEach(/** @param {any} l @param {number} i */ (l, i) => {
      const L = `${R} links[${i}]`;
      if (!l || typeof l !== "object" || isArr(l)) return err(L + " : objet attendu ({ down, up })");
      unknownKeys(l, LINK_KEYS).forEach((k) => err(L + ` : champ "${k}" inconnu (down, up)`));
      if (l.down == null && l.up == null) err(L + " : down ou up attendu (une flèche au moins)");
      ["down", "up"].forEach((k) => {
        if (l[k] != null && l[k] !== true && !(isStr(l[k]) && l[k].length <= 16)) err(L + ` : ${k} = true ou le mot écrit à côté de la flèche (16 caractères max)`);
      });
    });
  }

  /** @param {any} f figure not checked yet @param {string} where @param {PackReport} err @param {PackReport} warn */
  function validateFigure(f, where, err, warn) {
    const F = where + " figure";
    if (!f || typeof f !== "object" || isArr(f)) return err(F + " : objet attendu");
    unknownKeys(f, FIG_KEYS).forEach((k) => err(F + ` : champ "${k}" inconnu (${FIG_KEYS.join(", ")})`));
    if (f.frise != null && f.chain != null) return err(F + " : frise ou chain, pas les deux");
    if (f.frise != null || f.chain != null) {
      const what = f.frise != null ? "frise" : "chain", name = f.frise != null ? "une frise" : "une chaîne";
      FIG_KEYS.filter((k) => ![what, "alt", "caption"].includes(k) && f[k] != null).forEach((k) => err(F + ` : ${k} n'existe pas sur ${name} (seulement ${what}, alt et caption)`));
      if (f.frise != null) validateFrise(f.frise, F, err, warn);
      else validateChain(f.chain, F, err);
      return figureTexts(f, F, err, warn);
    }
    /** @param {unknown} v */
    const size = (v) => typeof v === "number" && v >= 1 && v <= 24;
    // a map: points in [longitude, latitude], projected like the game does (xy) for the checks made in grid units
    const view = f.map != null ? validateMap(f, F, err, warn) : null;
    if (f.map != null && !view) return;
    const w = f.w, h = view ? mapHeight(view, f.w) : f.h;
    /** @param {number[]} p @returns {number[]} */
    const xy = (p) => (view ? [(p[0] - view[0]) / (view[2] - view[0]) * w, (view[3] - p[1]) / (view[3] - view[1]) * h] : p);
    if (!view) {
      if (f.view != null) err(F + ' : view seulement sur une carte (map: "world")');
      if (!size(f.w) || !size(f.h)) return err(F + " : w et h (taille en carreaux) doivent être des nombres de 1 à 24");
      if (f.grid != null && typeof f.grid !== "boolean") err(F + " : grid doit être true ou false");
    }
    if (!f.points || typeof f.points !== "object" || isArr(f.points) || !Object.keys(f.points).length) return err(F + (view ? " : points manquant ({ A: [longitude, latitude], … })" : " : points manquant ({ A: [x, y], … })"));
    const names = Object.keys(f.points);
    if (names.length > 128) err(F + " : 128 points maximum");
    names.forEach((n) => {
      const p = f.points[n], P = `${F} point ${n}`;
      if (!FIG_POINT_RE.test(n)) err(P + " : nom invalide (une lettre puis 3 lettres, chiffres ou ' au plus)");
      if (!isArr(p) || p.length < 2 || p.length > 3 || typeof p[0] !== "number" || typeof p[1] !== "number" || !isFinite(p[0]) || !isFinite(p[1])) {
        return err(P + (view ? " : attendu [longitude, latitude] ou [longitude, latitude, position]" : " : attendu [x, y] ou [x, y, position]"));
      }
      if (!view) {
        if (p[0] < 0 || p[0] > f.w || p[1] < 0 || p[1] > f.h) err(P + ` : [${p[0]}, ${p[1]}] hors de la figure (0 à ${f.w}, 0 à ${f.h})`);
      } else if (p[0] < -180 || p[0] > 180) err(P + ` : longitude ${p[0]} hors de -180 à 180 (est positif, ouest négatif ; l'ordre est [longitude, latitude])`);
      else if (p[1] < -90 || p[1] > 90) err(P + ` : latitude ${p[1]} hors de -90 à 90 (nord positif, sud négatif ; l'ordre est [longitude, latitude])`);
      else if (p[0] < view[0] || p[0] > view[2] || p[1] < view[1] || p[1] > view[3]) {
        err(P + ` : [${p[0]}, ${p[1]}] hors de la carte (longitudes de ${view[0]} à ${view[2]}, latitudes de ${view[1]} à ${view[3]})`);
      }
      if (p.length === 3 && !FIG_DIRS.includes(p[2])) err(P + ` : position "${p[2]}" inconnue (${FIG_DIRS.join(", ")})`);
    });
    if (!isArr(f.draw)) return err(F + " : draw doit être un tableau (peut être vide)");
    if (f.draw.length > 60) err(F + " : 60 tracés maximum");
    f.draw.forEach(/** @param {any} it @param {number} i */ (it, i) => {
      const D = `${F} draw[${i}]`;
      if (!it || typeof it !== "object") return err(D + " : objet attendu");
      unknownKeys(it, FIG_ITEM_KEYS).forEach((k) => err(D + ` : champ "${k}" inconnu`));
      const kinds = FIG_KIND_NAMES.filter((k) => k in it);
      if (kinds.length !== 1) return err(D + ` : un seul tracé par élément (${FIG_KIND_NAMES.join(", ")})`);
      const kind = kinds[0], refs = it[kind];
      if (kind === "area") {
        if (!isArr(refs) || refs.length < 3 || refs.length > MAX_AREA_POINTS) return err(D + ` : area attend 3 à ${MAX_AREA_POINTS} noms de points`);
      } else if (!isArr(refs) || refs.length !== FIG_KINDS[kind]) return err(D + ` : ${kind} attend ${FIG_KINDS[kind]} noms de points`);
      refs.forEach((r) => { if (!has(f.points, r)) err(D + ` : point "${r}" absent de points`); });
      if (hasDup(refs)) err(D + " : points identiques");
      else if (refs.every((r) => isArr(f.points[r]))) {
        const [a, b, c] = refs.map((r) => f.points[r]);
        /** @param {number[]} p @param {number[]} q */
        const same = (p, q) => p[0] === q[0] && p[1] === q[1];
        if ((b && same(a, b)) || (c && same(b, c))) err(D + " : deux points au même endroit");
      }
      const maxLabel = kind === "note" ? 24 : 16;
      if (it.label != null && (typeof it.label !== "string" || it.label.length > maxLabel)) err(D + ` : label doit être un texte court (${maxLabel} caractères max)`);
      if (kind === "note" && !isStr(it.label)) err(D + " : note attend un label (le mot à écrire)");
      if (it.label != null && (kind === "rightAngle" || kind === "angle" || kind === "ticks" || kind === "circle")) warn(D + ` : label ignoré pour ${kind}`);
      if (it.dashed != null && (typeof it.dashed !== "boolean" || !["segment", "line", "ray", "circle", "arrow"].includes(kind))) err(D + " : dashed (true ou false) seulement pour segment, line, ray, circle et arrow");
      if (kind === "circle" && refs.every((r) => isArr(f.points[r]))) { // circle of centre refs[0] through refs[1]: inside the figure
        const [o, p] = refs.map((r) => xy(f.points[r]));
        const r = Math.hypot(p[0] - o[0], p[1] - o[1]);
        if (o[0] - r < -1e-9 || o[0] + r > w + 1e-9 || o[1] - r < -1e-9 || o[1] + r > h + 1e-9) {
          err(D + ` : le cercle (centre ${refs[0]}, rayon ${Math.round(r * 100) / 100}) sort de ` + (view ? "la carte" : `la figure (0 à ${w}, 0 à ${h})`));
        }
      }
      if (it.labelAt != null && (it.labelAt !== "start" && it.labelAt !== "end" || (kind !== "line" && kind !== "ray"))) err(D + ' : labelAt ("start" ou "end") seulement pour line et ray');
      if (it.n != null && (kind !== "ticks" || !Number.isInteger(it.n) || it.n < 1 || it.n > 3)) err(D + " : n (1 à 3 traits) seulement pour ticks");
      if (it.hl != null && typeof it.hl !== "boolean") err(D + " : hl doit être true ou false");
      if (kind === "area" && !FIG_FILLS.includes(it.fill)) err(D + ` : area attend fill (${FIG_FILLS.join(", ")})`);
      if (kind === "circle" && it.fill != null && !FIG_FILLS.includes(it.fill)) err(D + ` : fill parmi ${FIG_FILLS.join(", ")}`);
      if (kind !== "area" && kind !== "circle" && it.fill != null) err(D + " : fill seulement pour area et circle");
      if (it.round != null && (it.round !== true || kind !== "area")) err(D + " : round: true seulement pour area (coins arrondis)");
      if (it.light != null && (it.light !== true || (kind !== "segment" && kind !== "arrow" && kind !== "circle"))) err(D + " : light: true seulement pour segment, arrow (un rayon de lumière) et circle (une lumière allumée)");
      if (kind === "circle" && it.light === true && it.fill == null) err(D + " : light sur un circle demande fill (la couleur de la lumière)");
      if (it.pill != null && (it.pill !== true || kind !== "note")) err(D + " : pill: true seulement pour note (une étiquette)");
      if (kind === "note" && it.pill === true && it.hl != null) warn(D + " : hl ignoré sur une étiquette (pill)");
      if (kind === "area" && (it.label != null || it.hl != null)) warn(D + " : label et hl ignorés pour area (écrire avec note)");
      if (kind === "axis") validateAxis(it, D, err, warn);
      else AXIS_KEYS.forEach((k) => { if (it[k] != null) err(D + ` : ${k} seulement pour axis`); });
    });
    if (f.legend != null) validateLegend(f.legend, F, err);
    if (f.frames != null) validateFrames(f, F, view, err);
    if (f.sketch != null && (f.sketch !== true || view)) err(F + " : sketch: true (dessiné au crayon) seulement sur une figure sans carte");
    figureTexts(f, F, err, warn);
  }

  /** An animated figure: 2 to 20 frames { caption, points }, each moving points of the figure, inside it.
      @param {any} f @param {string} F @param {number[] | null} view @param {PackReport} err */
  function validateFrames(f, F, view, err) {
    if (view) return err(F + " : frames n'existe pas sur une carte");
    if (!isArr(f.frames) || f.frames.length < 2 || f.frames.length > MAX_FRAMES) return err(F + ` : frames doit être une liste de 2 à ${MAX_FRAMES} étapes`);
    f.frames.forEach(/** @param {any} fr @param {number} i */ (fr, i) => {
      const E = `${F} frames[${i}]`;
      if (!fr || typeof fr !== "object" || isArr(fr)) return err(E + " : objet attendu ({ caption, points })");
      unknownKeys(fr, FRAME_KEYS).forEach((k) => err(E + ` : champ "${k}" inconnu (caption, points)`));
      if (!isStr(fr.caption) || fr.caption.length > 90) err(E + " : caption (ce qui se passe à cette étape, 90 caractères max) attendu");
      if (fr.points == null) return;
      if (typeof fr.points !== "object" || isArr(fr.points)) return err(E + " : points doit être un objet ({ A: [x, y] })");
      Object.keys(fr.points).forEach((n) => {
        const p = fr.points[n];
        if (!has(f.points, n)) err(E + ` : point "${n}" absent des points de la figure`);
        else if (!isArr(p) || p.length !== 2 || !p.every((v) => typeof v === "number" && isFinite(v))) err(E + ` : point "${n}" attendu [x, y]`);
        else if (p[0] < 0 || p[0] > f.w || p[1] < 0 || p[1] > f.h) err(E + ` : point "${n}" [${p[0]}, ${p[1]}] hors de la figure (0 à ${f.w}, 0 à ${f.h})`);
      });
    });
  }

  /** caption and alt of a figure. @param {any} f @param {string} F @param {PackReport} err @param {PackReport} warn */
  function figureTexts(f, F, err, warn) {
    if (f.caption != null && (typeof f.caption !== "string" || f.caption.length > 80)) err(F + " : caption doit être un texte court (80 caractères max)");
    if (f.alt != null && typeof f.alt !== "string") err(F + " : alt doit être un texte");
    if (!isStr(f.alt)) warn(F + " : ajoute alt (description de la figure pour les lecteurs d'écran)");
  }

  /** Legend under a figure: 8 lines at most, each { label } + one key (fill, line, arrow or symbol).
      @param {any} legend @param {string} F @param {PackReport} err */
  function validateLegend(legend, F, err) {
    if (!isArr(legend) || !legend.length || legend.length > 8) return err(F + " : legend doit être une liste de 1 à 8 lignes");
    legend.forEach(/** @param {any} it @param {number} i */ (it, i) => {
      const D = `${F} legend[${i}]`;
      if (!it || typeof it !== "object" || isArr(it)) return err(D + " : objet attendu ({ fill | line | arrow | symbol, label })");
      unknownKeys(it, LEGEND_KEYS.concat(["label"])).forEach((k) => err(D + ` : champ "${k}" inconnu`));
      if (!isStr(it.label) || it.label.length > 40) err(D + " : label (40 caractères max) attendu");
      const keys = LEGEND_KEYS.filter((k) => it[k] != null);
      if (keys.length !== 1) return err(D + ` : une seule clé parmi ${LEGEND_KEYS.join(", ")}`);
      const v = it[keys[0]];
      if (keys[0] === "fill" && !FIG_FILLS.includes(v)) err(D + ` : fill parmi ${FIG_FILLS.join(", ")}`);
      if ((keys[0] === "line" || keys[0] === "arrow") && !LEGEND_STYLES.includes(v)) err(D + ` : ${keys[0]} parmi ${LEGEND_STYLES.join(", ")}`);
      if (keys[0] === "symbol" && !(typeof v === "string" && v.length >= 1 && v.length <= 2)) err(D + " : symbol = 1 ou 2 caractères");
    });
  }

  /** Number line: from < to, step > 0, at most 40 graduations, up to 6 arrows on values of the line.
      @param {any} it @param {string} D @param {PackReport} err @param {PackReport} warn */
  function validateAxis(it, D, err, warn) {
    /** @param {unknown} v */
    const isNum = (v) => typeof v === "number" && isFinite(v);
    if (it.label != null) warn(D + " : label ignoré pour axis (les nombres s'écrivent seuls)");
    if (!isNum(it.from) || !isNum(it.to) || !isNum(it.step)) return err(D + " : axis attend from, to et step (nombres)");
    if (it.to <= it.from || it.step <= 0) return err(D + " : axis attend from < to et step > 0");
    const count = (it.to - it.from) / it.step;
    if (Math.abs(count - Math.round(count)) > 1e-9) err(D + " : (to − from) doit être un multiple de step");
    if (Math.round(count) > MAX_AXIS_TICKS) err(D + ` : ${MAX_AXIS_TICKS} graduations maximum (augmente step)`);
    if (it.every != null && (!Number.isInteger(it.every) || it.every < 0 || it.every > MAX_AXIS_TICKS)) err(D + " : every = un nombre toutes les N graduations (0 : aucun)");
    if (it.marks == null) return;
    if (!isArr(it.marks)) return err(D + " : marks doit être un tableau de flèches ({ at, label })");
    if (it.marks.length > MAX_AXIS_MARKS) err(D + ` : ${MAX_AXIS_MARKS} flèches maximum`);
    it.marks.forEach(/** @param {any} m @param {number} i */ (m, i) => {
      const M = `${D} marks[${i}]`;
      if (!m || typeof m !== "object" || isArr(m)) return err(M + " : objet attendu ({ at, label })");
      unknownKeys(m, AXIS_MARK_KEYS).forEach((k) => err(M + ` : champ "${k}" inconnu (${AXIS_MARK_KEYS.join(", ")})`));
      if (!isNum(m.at) || m.at < it.from || m.at > it.to) err(M + ` : at doit être un nombre de ${it.from} à ${it.to}`);
      if (m.label != null && (typeof m.label !== "string" || m.label.length > 16)) err(M + " : label doit être un texte court (16 caractères max)");
      if (m.hl != null && typeof m.hl !== "boolean") err(M + " : hl doit être true ou false");
    });
  }

  /* ---------- tables (js/exercises/figures.js buildTable draws them; same limits) ---------- */

  const TABLE_KEYS = ["rows", "head", "groups", "caption", "alt"];
  const CELL_KEYS = ["text", "span", "hl"];
  const MAX_ROWS = 8, MAX_COLS = 12, MAX_CELL = 20;

  /** @param {any} t table not checked yet @param {string} where @param {PackReport} err @param {PackReport} warn */
  function validateTable(t, where, err, warn) {
    const T = where + " table";
    if (!t || typeof t !== "object" || isArr(t)) return err(T + " : objet attendu ({ rows: [[…]], … })");
    unknownKeys(t, TABLE_KEYS).forEach((k) => err(T + ` : champ "${k}" inconnu (${TABLE_KEYS.join(", ")})`));
    if (!isArr(t.rows) || !t.rows.length) return err(T + " : rows doit être un tableau de lignes non vide");
    if (t.rows.length > MAX_ROWS) err(T + ` : ${MAX_ROWS} lignes maximum`);
    if (t.head != null && (!Number.isInteger(t.head) || t.head < 0 || t.head > t.rows.length)) err(T + " : head = nombre de lignes d'en-tête (0 à rows.length)");
    if (t.groups != null && (!Number.isInteger(t.groups) || t.groups < 1 || t.groups > MAX_COLS)) err(T + ` : groups = un trait épais toutes les N colonnes (1 à ${MAX_COLS})`);
    /** @type {number[]} */
    const widths = t.rows.map(/** @param {any} row @param {number} r */ (row, r) => {
      const R = `${T} ligne ${r + 1}`;
      if (!isArr(row) || !row.length) { err(R + " : tableau de cellules non vide attendu"); return 0; }
      return row.reduce((w, c, ci) => {
        const C = `${R} cellule ${ci + 1}`;
        const cell = typeof c === "string" ? { text: c } : c;
        if (!cell || typeof cell !== "object" || isArr(cell)) { err(C + " : texte ou { text, span, hl } attendu"); return w + 1; }
        unknownKeys(cell, CELL_KEYS).forEach((k) => err(C + ` : champ "${k}" inconnu (text, span, hl)`));
        if (typeof cell.text !== "string") err(C + " : text doit être un texte (peut être vide)");
        else {
          if (cell.text.length > MAX_CELL) err(C + ` : texte trop long (${MAX_CELL} caractères max)`);
          if (/\[\[|\*\*/.test(cell.text)) err(C + " : texte simple seulement (pas de ** ni de [[...]]) ; hl: true pour surligner");
        }
        if (cell.span != null && (!Number.isInteger(cell.span) || cell.span < 1 || cell.span > MAX_COLS)) err(C + ` : span = nombre de colonnes (1 à ${MAX_COLS})`);
        if (cell.hl != null && typeof cell.hl !== "boolean") err(C + " : hl doit être true ou false");
        return w + (Number.isInteger(cell.span) ? cell.span : 1);
      }, 0);
    });
    if (widths.some((w) => w > MAX_COLS)) err(T + ` : ${MAX_COLS} colonnes maximum`);
    if (new Set(widths).size > 1) err(T + ` : toutes les lignes doivent couvrir le même nombre de colonnes (${widths.join(", ")})`);
    if (t.caption != null && (typeof t.caption !== "string" || t.caption.length > 80)) err(T + " : caption doit être un texte court (80 caractères max)");
    if (t.alt != null && typeof t.alt !== "string") err(T + " : alt doit être un texte");
    if (!isStr(t.alt)) warn(T + " : ajoute alt (description du tableau pour les lecteurs d'écran)");
  }

  /* ---------- strict file format ----------
     A pack file is: optional /* … *\/ comments, then window.registerPack( + one JSON object + );
     It is read as text and parsed with JSON.parse, so checking it never runs any of its code. */

  const MAX_PACK_SIZE = 1000000; // characters
  // a comment body never contains "*/": no code can hide between two comments
  const STRICT_RE = /^(?:\s*\/\*(?:[^*]|\*(?!\/))*\*\/)*\s*window\.registerPack\(([\s\S]*)\);\s*$/;

  /** Pack file text → pack object. Throws an Error with a French message when the file is not in the strict format.
      The object is not checked yet (run checkPath, checkFormat, checkLang, validateMeta, validateContent).
      @param {string} text @returns {Pack} */
  function parseStrict(text) {
    if (typeof text !== "string") throw new Error("fichier illisible");
    if (text.length > MAX_PACK_SIZE) throw new Error(`fichier trop gros (${text.length} caractères, ${MAX_PACK_SIZE} max)`);
    const m = (text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text).match(STRICT_RE);
    if (!m) throw new Error("format strict attendu : un commentaire /* … */ facultatif, puis window.registerPack( + un objet JSON + ); et rien d'autre");
    let pack;
    try { pack = JSON.parse(m[1]); } catch (e) {
      throw new Error(`format strict : le contenu de window.registerPack(...) doit être du JSON pur, clés entre guillemets, sans virgule finale ni commentaire (${/** @type {Error} */ (e).message})`, { cause: e });
    }
    if (!pack || typeof pack !== "object" || isArr(pack)) throw new Error("format strict : window.registerPack doit recevoir un objet { … }");
    return pack;
  }

  /** Pack object → file text in the strict format (header: optional comment text, without the comment marks). */
  /** @param {Pack} pack @param {string} [header] @returns {string} */
  function formatStrict(pack, header) {
    const head = header ? "/* " + String(header).replace(/\*\//g, "* /") + " */\n" : "";
    return head + "window.registerPack(" + JSON.stringify(pack, null, 2) + ");\n";
  }

  /* ---------- pack identity ---------- */

  /** The pack path (its id). Returns true when well formed. @param {unknown} p @param {PackReport} err @returns {boolean} */
  function checkPath(p, err) {
    if (PACK_PATH_RE.test(String(p))) return true;
    err(`path ${json(p)} invalide (attendu "<niveau>/<matiere>/<cours>" ou "<niveau>/<matiere>/<cours>/<groupe>", minuscules, chiffres, tirets)`);
    return false;
  }

  /** The format the pack is written in; missing: 1. @param {unknown} format @param {PackReport} err */
  function checkFormat(format, err) {
    if (format === undefined || format === FORMAT) return;
    if (typeof format === "number" && Number.isInteger(format) && format > FORMAT) err(`format ${format} : ce cours est écrit pour une version plus récente du jeu, recharge la page`);
    else err(`format doit être ${FORMAT}, ou absent (reçu : ${json(format)})`);
  }

  /** @param {unknown} lang @param {PackReport} err */
  function checkLang(lang, err) {
    if (lang !== "fr" && lang !== "en" && lang !== "es") err(`lang doit être "fr", "en" ou "es" (reçu : ${json(lang)})`);
  }

  /* ---------- course information (meta): what the catalogue shows ----------
     Level and subject are not repeated here: they are the first two parts of the path. */

  const META_KEYS = ["title", "description", "icon", "color", "license", "author", "basedOn"];
  const LICENSES = ["CC-BY-SA-4.0"];
  /** @type {Record<string, number>} */
  const META_LIMITS = { title: 80, description: 240, icon: 16, author: 40 }; // same limits as the game (js/core/packs.js)

  /** pack.meta. Returns true when it is usable to build a catalogue entry. @param {any} meta not checked yet @param {PackReport} err @returns {boolean} */
  function validateMeta(meta, err) {
    if (meta == null) { err("meta manquant : infos du cours pour le catalogue ({ \"title\", \"description\", \"icon\", \"color\" })"); return false; }
    if (typeof meta !== "object" || isArr(meta)) { err("meta doit être un objet"); return false; }
    let failed = 0;
    /** @type {PackReport} */
    const e = (m) => { failed++; err(m); };
    unknownKeys(meta, META_KEYS).forEach((k) => e(`meta : champ "${k}" inconnu (${META_KEYS.join(", ")})`));
    ["title", "description", "icon"].forEach((k) => {
      if (!isStr(meta[k])) e(`meta.${k} manquant`);
      else if (meta[k].length > META_LIMITS[k]) e(`meta.${k} trop long (${meta[k].length} caractères, ${META_LIMITS[k]} max)`);
    });
    ["title", "description", "icon", "author"].forEach((k) => {
      if (typeof meta[k] === "string" && /\[\[|\*\*/.test(meta[k])) e(`meta.${k} : texte simple seulement (pas de ** ni de [[...]])`);
    });
    if (meta.color != null && (typeof meta.color !== "string" || !COLOR_RE.test(meta.color))) e(`meta.color ${json(meta.color)} invalide (format #RRGGBB)`);
    if (meta.license != null && !LICENSES.includes(meta.license)) e(`meta.license ${json(meta.license)} inconnue (${LICENSES.join(", ")})`);
    if (meta.author != null && (!isStr(meta.author) || meta.author.length > META_LIMITS.author)) e(`meta.author : pseudonyme de 1 à ${META_LIMITS.author} caractères`);
    if (meta.basedOn != null && !PATH_RE.test(String(meta.basedOn))) e(`meta.basedOn ${json(meta.basedOn)} invalide (chemin "<niveau>/<matiere>/<cours>" du cours d'origine)`);
    return failed === 0;
  }

  /** Catalogue entry built from a pack (meta, lang, worlds): { path, title, description, icon, color?, lang, worldCount }.
      @param {Pack} pack @returns {CatalogEntry} */
  function catalogEntry(pack) {
    const m = pack.meta || /** @type {PackMeta} */ ({});
    /** @type {any} keys in this order: it is the order written in packs/catalog.js */
    const entry = { path: pack.path, title: m.title, description: m.description, icon: m.icon };
    if (m.color != null) entry.color = m.color;
    entry.lang = pack.lang;
    entry.worldCount = isArr(pack.worlds) ? pack.worlds.length : 0;
    const boss = bossOf(pack);
    if (boss != null) entry.boss = boss;
    return entry;
  }
  /** Id of the last world (the boss), as a string: the game computes a chapter's trophy without loading it.
      Null when the pack has no world with an id. @param {any} pack @returns {string | null} */
  function bossOf(pack) {
    const last = isArr(pack.worlds) && pack.worlds.length ? pack.worlds[pack.worlds.length - 1] : null;
    return last && (typeof last.id === "number" || typeof last.id === "string") ? String(last.id) : null;
  }

  /* ---------- pack content: documents, worlds, lessons, exercises ---------- */

  /** Checks everything inside a pack except its identity (path, format, lang) and its catalogue entry.
      Returns { worlds, exercises, types } or null when there is no world to count.
      opts.requireIds: every exercise must have its id (packs of the repo; a private course may have none).
      @param {any} pack data not checked yet @param {PackReport} err @param {PackReport} warn
      @param {{ requireIds?: boolean }} [opts] */
  function validateContent(pack, err, warn, opts = {}) {
    // documents (or legacy letters)
    if (pack.documents && pack.letters) err("utilise documents OU letters, pas les deux");
    const docs = pack.documents || pack.letters || [];
    const docField = pack.documents ? "documents" : "letters";
    if (!isArr(docs)) err(docField + " doit être un tableau");
    const docIds = new Set();
    (isArr(docs) ? docs : []).forEach((d, i) => {
      const w = `${docField}[${i}]`;
      if (!d || typeof d !== "object") return err(w + " : objet attendu");
      if (d.id == null || (typeof d.id !== "number" && typeof d.id !== "string")) err(w + " : id manquant");
      else if (docIds.has(d.id)) err(w + ` : id ${d.id} en double`);
      docIds.add(d.id);
      if (!isStr(d.text)) err(w + " : text manquant");
      if (!isStr(d.title) && !isStr(d.from)) warn(w + " : ajoute un title (ou from) pour l'en-tête du document");
      if (d.screen != null && typeof d.screen !== "boolean") err(w + " : screen doit être true ou false");
      if (isStr(d.text) && !d.screen && plain(d.text).length > 450) warn(w + " : texte long au-dessus de la question : mets screen: true (écran de lecture)");
      checkMarkup(d.text, w + ".text", err);
      strings(d).forEach((s) => checkFractions(s, w, err));
    });

    // worlds
    if (!isArr(pack.worlds) || !pack.worlds.length) { err("worlds doit être un tableau non vide"); return null; }
    if (pack.worlds.length > 100) err("100 mondes maximum");
    const worldIds = new Set(), exIds = new Set();
    const stats = { worlds: pack.worlds.length, exercises: 0, types: {} };
    pack.worlds.forEach(/** @param {any} w @param {number} wi */ (w, wi) => {
      const W = `monde ${wi + 1}`;
      if (!w || typeof w !== "object") return err(W + " : objet attendu");
      if (w.id == null || !WORLD_ID_RE.test(String(w.id))) err(W + ` : id ${json(w.id)} invalide (nombre ou texte en minuscules/chiffres/tirets)`);
      else if (worldIds.has(String(w.id))) err(W + ` : id ${w.id} en double`);
      worldIds.add(String(w.id));
      if (!isStr(w.title)) err(W + " : title manquant");
      if (!isStr(w.icon)) warn(W + " : icon (emoji) manquant");
      if (w.color != null && !COLOR_RE.test(w.color)) err(W + ` : color "${w.color}" invalide (format #RRGGBB)`);
      if (w.color == null) warn(W + " : color manquante");
      if (w.calculator != null && typeof w.calculator !== "boolean") err(W + " : calculator doit être true (calculatrice autorisée) ou false (interdite)");
      validateLesson(w.lesson, W, err, warn);
      if (!isArr(w.exercises) || !w.exercises.length) return err(W + " : exercises doit être un tableau non vide");
      w.exercises.forEach(/** @param {any} e @param {number} ei */ (e, ei) => {
        stats.exercises++;
        const where = `${W} (${w.title || ""}) ex ${ei + 1}`;
        validateExercise(e, where, { err, warn, docIds, stats });
        if (!e || typeof e !== "object") return;
        if (e.id == null) { if (opts.requireIds) err(where + " : id manquant (mise run pack:ids l'ajoute)"); }
        else if (exIds.has(e.id)) err(where + ` : id ${e.id} en double dans le pack (chaque exercice a le sien)`);
        exIds.add(e.id);
      });
    });
    pack.worlds.forEach(/** @param {any} w @param {number} wi */ (w, wi) => {
      if (w && w.draw != null && (pack.worlds.length < 2 || wi !== pack.worlds.length - 1)) err(`monde ${wi + 1} : draw seulement sur le boss (dernier monde)`);
    });
    // the boss: the last world of a chapter of 2 worlds or more, made of 10 to 20 questions only, without hints
    // (one try, like a test). A course of one world has no boss.
    const boss = pack.worlds.length >= 2 ? pack.worlds[pack.worlds.length - 1] : null;
    if (boss && typeof boss === "object" && isArr(boss.exercises)) {
      const B = `monde ${pack.worlds.length} (boss)`;
      const n = boss.exercises.length, draw = boss.draw;
      if (draw == null) {
        if (n < BOSS_MIN || n > BOSS_MAX) err(B + ` : ${n} exercices, il en faut ${BOSS_MIN} à ${BOSS_MAX} (ou une réserve plus grande avec draw)`);
      } else if (!Number.isInteger(draw) || draw < BOSS_MIN || draw > BOSS_MAX) {
        err(B + ` : draw ${json(draw)} doit être un nombre entier de ${BOSS_MIN} à ${BOSS_MAX} (questions tirées à chaque partie)`);
      } else {
        if (n < draw) err(B + ` : ${n} questions dans la réserve, il en faut au moins draw (${draw})`);
        else if (n < 2 * draw) warn(B + ` : réserve de ${n} questions pour ${draw} tirées à chaque partie : vise au moins ${2 * draw} pour que deux parties se ressemblent peu`);
        if (n > BOSS_POOL) err(B + ` : ${n} questions, ${BOSS_POOL} au plus dans la réserve`);
      }
      boss.exercises.forEach(/** @param {any} e @param {number} ei */ (e, ei) => {
        if (!e || typeof e !== "object") return;
        if (e.type !== "question") err(B + ` ex ${ei + 1} : le boss ne contient que des exercices question (reçu : ${json(e.type)})`);
        if (e.hint != null) err(B + ` ex ${ei + 1} : pas d'indice dans le boss`);
      });
      bossVocabulary(pack).forEach((u) => warn(B + ` ex ${u.index + 1} : mot(s) jamais vu(s) dans les autres mondes du chapitre : ${u.words.join(", ")} (le boss ne demande que du vocabulaire vu dans le cours)`));
    }
    return stats;
  }

  /* ---------- the boss of a language pack asks only for words taught in the chapter ---------- */

  // grammar words a pupil knows from the first lessons (pronouns, determiners, be / have / do, small words)
  const BASIC_WORDS = new Set(("i you he she it we they me him her us them my your his its our their a an the this that these those " +
    "is am are was were be been do does did not no yes and or but so to of in on at for with from by up as if when what where who " +
    "whose why how which there here one two three four five six seven eight nine ten s re m ve ll d " +
    "el la los las un una unos unas y o de del al en con por para que es son soy eres somos yo tú él ella nosotros vosotros " +
    "ellos ellas mi tu su mis tus sus sí muy").split(" "));
  /** Words of a text, lower case, English short forms opened (don't → do not). @param {string} text @returns {string[]} */
  function words(text) {
    return plain(text).toLowerCase().replace(/[’']/g, "'").replace(/n't\b/g, " not").replace(/'(s|re|m|ve|ll|d)\b/g, " $1")
      .split(/[^a-zà-ÿñ']+/).map((w) => w.replace(/^'+|'+$/g, "")).filter((w) => w && !/^\d+$/.test(w));
  }
  /** A word and its probable base forms (cats → cat, flies → fly, wanted → want, shelves → shelf). @param {string} w */
  function wordForms(w) {
    const out = [w];
    [["ies", "y"], ["es", ""], ["s", ""], ["ed", ""], ["ed", "e"], ["d", ""], ["ing", ""], ["ing", "e"], ["ves", "f"]].forEach(([end, base]) => {
      if (w.length > end.length + 1 && w.endsWith(end)) out.push(w.slice(0, -end.length) + base);
    });
    return out;
  }
  /** Boss questions of an English or Spanish pack whose every accepted answer uses a word never seen in the other worlds
      (lessons, documents, exercise fields; explanations, hints and translations do not count: a word only glossed
      there is not taught). Returns [{ index, words }] (the words of the answer with the fewest unknown words).
      @param {any} pack @returns {Array<{ index: number, words: string[] }>} */
  function bossVocabulary(pack) {
    if ((pack.lang !== "en" && pack.lang !== "es") || !isArr(pack.worlds) || pack.worlds.length < 2) return [];
    const boss = pack.worlds[pack.worlds.length - 1];
    if (!boss || !isArr(boss.exercises)) return [];
    const taught = JSON.parse(JSON.stringify([pack.documents || [], pack.worlds.slice(0, -1)],
      (k, v) => (k === "explanation" || k === "hint" || k === "translation" ? undefined : v)));
    const seen = new Set();
    strings(taught).forEach((t) => words(t).forEach((w) => wordForms(w).forEach((f) => seen.add(f))));
    /** @param {string} w */
    const known = (w) => BASIC_WORDS.has(w) || wordForms(w).some((f) => seen.has(f));
    /** @type {Array<{ index: number, words: string[] }>} */
    const out = [];
    boss.exercises.forEach(/** @param {any} e @param {number} i */ (e, i) => {
      if (!e || e.type !== "question" || !isArr(e.answers) || !e.answers.length) return;
      /** @type {string[][]} */
      const unknown = e.answers.filter(isStr).map(/** @param {string} a */ (a) => Array.from(new Set(words(a).filter((w) => !known(w)))));
      const best = unknown.sort((a, b) => a.length - b.length)[0];
      if (best && best.length) out.push({ index: i, words: best });
    });
    return out;
  }

  /** Does a text (probably) list short items in a sentence, after a colon: 3 items or more between commas, or 2 between
      « ; » or « · »; reasoning (« c'est… », « sinon… ») and parentheses do not count. Best effort, a tip only. (« Des noms : but, côte, ile. »,
      « 1 m = 100 cm ; 1 km = 1 000 m »)? A bullet list is easier to read for a child ("…:\n- but\n- côte").
      @param {unknown} s @returns {boolean} */
  function inlineList(s) {
    if (typeof s !== "string" || /(^|\n)\s*- /.test(s)) return false;
    const t = plain(s).replace(/(\d)[,.](?=\d)/g, "$1#");
    const re = /:\s*([^:.!?\n]+)/g;
    let m;
    while ((m = re.exec(t))) {
      const seg = m[1].replace(/\([^)]*\)/g, "");
      const items = seg.split(/\s*[,;·]\s*/).map((x) => x.trim()).filter(Boolean);
      const words = (/** @type {number} */ max) => items.every((x) => x.split(/\s+/).length <= max);
      const prose = items.some((x) => /^(c'est|donc|alors|sinon|car|mais|puis|on|il|elle|ils|elles|si)\b|→/i.test(x));
      if (prose || items.every((x) => /^[\d\s#…]+((ou|et) [\d#]+)?$/.test(x))) continue; // a sequence of numbers (7, 14, 21…) reads better in line
      if (/[;·]/.test(seg) ? items.length >= 2 && words(6) : items.length >= 3 && words(4)) return true;
    }
    return false;
  }
  /** @param {unknown[]} texts @param {string} where @param {PackReport} warn */
  function tipLists(texts, where, warn) {
    if (texts.some(inlineList)) warn(where + " : énumération dans une phrase, écris-la en liste à puces (\"… :\\n- un\\n- deux\")");
  }

  /** @param {any} lesson not checked yet @param {string} W @param {PackReport} err @param {PackReport} warn */
  function validateLesson(lesson, W, err, warn) {
    if (!lesson || typeof lesson !== "object") return warn(W + " : pas de carte leçon (lesson)");
    if (!isArr(lesson.points) || !lesson.points.length) warn(W + " : lesson.points vide");
    else if (lesson.points.length > 5) warn(W + ` : ${lesson.points.length} points dans la leçon (5 max conseillé, reste court)`);
    strings(lesson).forEach((s) => checkMarkup(s, W + " leçon", err));
    strings(lesson).forEach((s) => checkFractions(s, W + " leçon", err));
    tipLists([lesson.title].concat(isArr(lesson.points) ? lesson.points : [], isArr(lesson.examples) ? lesson.examples : []), W + " leçon", warn);
    if (lesson.figures != null) {
      if (!isArr(lesson.figures)) err(W + " : lesson.figures doit être un tableau");
      else {
        if (lesson.figures.length > 6) err(W + " : 6 figures maximum dans une leçon");
        lesson.figures.forEach(/** @param {any} f @param {number} fi */ (f, fi) => validateFigure(f, `${W} leçon figures[${fi}]`, err, warn));
      }
    }
    if (lesson.tables != null) {
      if (!isArr(lesson.tables)) err(W + " : lesson.tables doit être un tableau");
      else {
        if (lesson.tables.length > 3) err(W + " : 3 tableaux maximum dans une leçon");
        lesson.tables.forEach(/** @param {any} tb @param {number} ti */ (tb, ti) => validateTable(tb, `${W} leçon tables[${ti}]`, err, warn));
      }
    }
  }

  /** @typedef {{ worlds?: number, exercises?: number, types: Record<string, number> }} RulesStats */
  /** @typedef {{ err: PackReport, warn: PackReport, docIds?: Set<unknown>, stats?: RulesStats }} RulesExerciseContext */
  /** @typedef {(e: any, t: string, err: PackReport, warn: PackReport) => void} RulesTypeCheck */
  /** One exercise. ctx: { err, warn, docIds (Set of the pack's document ids), stats ({ types }) }.
      @param {any} e exercise not checked yet @param {string} where @param {RulesExerciseContext} ctx */
  function validateExercise(e, where, ctx) {
    const { err, warn } = ctx;
    const docIds = ctx.docIds || new Set(), stats = ctx.stats || { types: {} };
    if (!e || typeof e !== "object") return err(where + " : objet attendu");
    const t = where + " [" + e.type + "]";
    if (e.id != null && (typeof e.id !== "string" || !UUID_RE.test(e.id))) err(where + ` : id ${json(e.id)} invalide (UUID v4 en minuscules, attribué une fois puis jamais changé)`);
    if (!TYPES.includes(e.type)) return err(where + ` : type "${e.type}" inconnu (${TYPES.join(", ")})`);
    stats.types[e.type] = (stats.types[e.type] || 0) + 1;
    if (!isStr(e.prompt)) err(t + " : prompt (consigne) manquant");
    if (!isStr(e.explanation)) err(t + " : explanation manquante");
    if (isStr(e.prompt) && plain(e.prompt).length > 160) warn(t + " : consigne longue (" + plain(e.prompt).length + " caractères) — fais simple");
    if (isStr(e.explanation) && plain(e.explanation).length > 300) warn(t + " : explication longue (" + plain(e.explanation).length + " caractères)");
    strings([e.prompt, e.explanation, e.hint]).forEach((s) => checkMarkup(s, t, err));
    strings(e).forEach((s) => checkFractions(s, t, err));
    tipLists([e.explanation], t + " explication", warn);
    // text to read: any exercise can show a pack document (docId; letterId was its old name)
    if (e.docId != null && e.letterId != null) err(t + " : utilise docId OU letterId, pas les deux");
    if (e.letterId != null) err(t + " : letterId n'existe plus (utilise docId)");
    const docRef = e.docId != null ? e.docId : e.letterId;
    if (docRef != null && !docIds.has(docRef)) err(t + ` : document ${docRef} introuvable dans documents/letters`);
    if (e.figure != null) validateFigure(e.figure, t, err, warn);
    if (e.table != null) validateTable(e.table, t, err, warn);
    TYPE_CHECKS[e.type](e, t, err, warn);
  }

  /** Checks of each exercise type (e: the exercise, t: where). @type {Record<string, RulesTypeCheck>} */
  const TYPE_CHECKS = {
    mcq(e, t, err) {
      if (!isArr(e.options) || e.options.length < 2) return err(t + " : options doit contenir au moins 2 choix");
      if (isArr(e.answer)) { // several answers: tick boxes
        if (!e.answer.length) err(t + " : answer [] vide (au moins une bonne réponse)");
        if (e.answer.some(/** @param {any} a */ (a) => !Number.isInteger(a) || a < 0 || a >= e.options.length)) err(t + ` : answer ${json(e.answer)} hors limites (0 à ${e.options.length - 1})`);
        if (hasDup(e.answer)) err(t + " : answer contient un indice en double");
        if (e.answer.length >= e.options.length) err(t + " : il faut au moins une mauvaise réponse parmi les options");
        if (e.showCount != null && typeof e.showCount !== "boolean") err(t + " : showCount doit être true ou false");
      } else {
        if (e.showCount != null) err(t + " : showCount seulement avec plusieurs réponses (answer: [..])");
        if (!Number.isInteger(e.answer) || e.answer < 0 || e.answer >= e.options.length) err(t + ` : answer ${e.answer} hors limites (0 à ${e.options.length - 1})`);
      }
      if (hasDup(e.options.map(/** @param {any} o */ (o) => plain(o).trim().toLowerCase()))) err(t + " : options en double");
      if (e.options.some(/** @param {any} o */ (o) => !isStr(o))) err(t + " : option vide");
      noTr(e.options, t + " options", err);
    },
    sort(e, t, err) {
      if (!isArr(e.categories) || e.categories.length < 2) return err(t + " : au moins 2 categories");
      const cats = new Set();
      e.categories.forEach(/** @param {any} c @param {number} i */ (c, i) => {
        if (!c || !isStr(String(c.id || ""))) err(t + ` : categories[${i}].id manquant`);
        else if (cats.has(c.id)) err(t + ` : catégorie "${c.id}" en double`);
        cats.add(c && c.id);
        if (!c || !isStr(c.label)) err(t + ` : categories[${i}].label manquant`);
      });
      if (!isArr(e.items) || e.items.length < 2) return err(t + " : au moins 2 items");
      e.items.forEach(/** @param {any} it @param {number} i */ (it, i) => {
        if (!it || !isStr(it.text)) err(t + ` : items[${i}].text manquant`);
        if (!it || !cats.has(it.cat)) err(t + ` : items[${i}].cat "${it && it.cat}" n'existe pas dans categories`);
      });
      noTr(e.items.map(/** @param {any} i */ (i) => i && i.cat), t + " items.cat", err);
    },
    match(e, t, err, warn) {
      if (!isArr(e.pairs) || e.pairs.length < 2) return err(t + " : au moins 2 pairs");
      e.pairs.forEach(/** @param {any} p @param {number} i */ (p, i) => { if (!p || !isStr(p.left) || !isStr(p.right)) err(t + ` : pairs[${i}] doit avoir left et right`); });
      if (e.pairs.length > 6) warn(t + " : plus de 6 paires, c'est long sur téléphone");
      noTr(e.pairs, t + " pairs", err);
      if (hasDup(e.pairs.map(/** @param {any} p */ (p) => p && plain(p.left)))) err(t + " : left en double");
      if (hasDup(e.pairs.map(/** @param {any} p */ (p) => p && plain(p.right)))) err(t + " : right en double");
    },
    order(e, t, err, warn) {
      if (!isArr(e.words) || e.words.length < 2 || e.words.some(/** @param {any} w */ (w) => !isStr(w))) return err(t + " : words doit contenir au moins 2 mots");
      if (e.distractors != null && !isArr(e.distractors)) err(t + " : distractors doit être un tableau");
      if (e.alternatives != null && (!isArr(e.alternatives) || e.alternatives.some(/** @param {any} a */ (a) => !isArr(a)))) err(t + " : alternatives doit être un tableau de tableaux de mots");
      (isArr(e.alternatives) ? e.alternatives : []).forEach(/** @param {any} a @param {number} i */ (a, i) => {
        // every word of an alternative must exist among the chips (words + distractors), case-insensitive
        if (!isArr(a)) return;
        const bank = e.words.concat(isArr(e.distractors) ? e.distractors : []).map(/** @param {any} w */ (w) => plain(w).trim().toLowerCase());
        const missing = a.filter((w) => {
          const k = bank.indexOf(plain(w).trim().toLowerCase());
          if (k === -1) return true;
          bank.splice(k, 1);
          return false;
        });
        if (missing.length) err(t + ` : alternatives[${i}] utilise des mots absents des étiquettes : ${missing.join(" ")}`);
      });
      noTr([e.words, e.distractors, e.alternatives], t, err);
      if (!isStr(e.translation)) warn(t + " : translation (phrase traduite / reformulée) conseillée");
    },
    fill(e, t, err, warn) {
      const blanks = isStr(e.sentence) ? fillBlanks(e.sentence) : null;
      const units = blanks ? blanks.words + blanks.fractions.length + blanks.glued : 0;
      const one = units === 1;
      if (!units) err(t + " : sentence doit contenir au moins un trou ___ (ou une fraction à compléter : fraction(___/100))");
      if (blanks && blanks.glued) err(t + " : dans une fraction, le trou ___ remplace tout le numérateur ou tout le dénominateur (fraction(___/100))");
      if (blanks && units > 1) fillBoxes(e, t, blanks, err);
      const answersOk = isArr(e.answers) && e.answers.length > 0 && e.answers.every(isStr);
      if (units <= 1 && !answersOk) err(t + " : answers doit contenir au moins une réponse");
      const frac = one && blanks && blanks.fractions.length ? blanks.fractions[0] : null;
      /** @param {string} x @param {string} y */
      const same = (x, y) => x.replace(/\s+/g, " ").toLowerCase() === y.replace(/\s+/g, " ").toLowerCase();
      if (answersOk && frac) {
        e.answers.forEach(/** @param {string} a @param {number} i */ (a, i) => {
          const m = ANSWER_FRACTION_RE.exec(a);
          if (!m) return err(t + ` : answers[${i}] ${json(a)} : la phrase a une fraction à compléter, chaque réponse s'écrit fraction(a/b), par ex. fraction(73/100)`);
          if (frac.num !== BLANK && !same(m[1], frac.num)) err(t + ` : answers[${i}] ${json(a)} : numérateur ${json(m[1])} différent de celui écrit dans la phrase (${json(frac.num)})`);
          if (frac.den !== BLANK && !same(m[2], frac.den)) err(t + ` : answers[${i}] ${json(a)} : dénominateur ${json(m[2])} différent de celui écrit dans la phrase (${json(frac.den)})`);
        });
      } else if (answersOk && one && e.answers.some(/** @param {string} a */ (a) => a.includes("fraction("))) {
        warn(t + " : réponse fraction(a/b) avec un trou ___ : l'élève taperait « a/b » ; mets le trou dans la fraction (fraction(___/___))");
      }
      noTr(e.answers, t + " answers", err);
      if (strings(e.answers).some((x) => x.includes("|"))) {
        err(t + " : answers : « | » interdit dans une réponse : les réponses acceptées d'un trou forment une liste ([\"5\", \"cinq\"]) ; dans l'éditeur, une ligne par réponse, ou « | » entre les réponses d'une case");
      }
      checkMarkup(e.sentence, t + " sentence", err);
      if (e.listen != null) {
        // text read aloud by the device voice: plain text, short (some voices stop after ~15 s)
        if (!isStr(e.listen)) err(t + " : listen doit être un texte non vide");
        else {
          if (/\[\[|\*\*/.test(e.listen)) err(t + " : listen est lu à voix haute, ni [[...]] ni ** (texte simple)");
          if (e.listen.length > 300) err(t + " : listen trop long (" + e.listen.length + " caractères, 300 max)");
        }
        if (!isStr(e.hint)) warn(t + " : hint conseillé (un indice de sens aide si la voix est mal comprise)");
      }
    },
    spot(e, t, err) {
      if (!isArr(e.tokens) || e.tokens.length < 2) return err(t + " : tokens doit contenir au moins 2 mots");
      if (!Number.isInteger(e.wrongIndex) || e.wrongIndex < 0 || e.wrongIndex >= e.tokens.length) err(t + ` : wrongIndex ${e.wrongIndex} hors limites (0 à ${e.tokens.length - 1})`);
      if (!isStr(e.correction)) err(t + " : correction manquante");
      noTr(e.tokens, t + " tokens", err);
    },
    question(e, t, err, warn) {
      if (!isArr(e.answers) || !e.answers.length) return err(t + " : answers doit contenir au moins une réponse");
      if (e.answers.length > 15) err(t + " : 15 réponses acceptées au plus");
      if (!e.answers.every(isStr)) err(t + " : answers ne contient que du texte non vide");
      if (hasDup(e.answers)) err(t + " : answers en double");
      noTr(e.answers, t + " answers", err);
      if (e.multiline != null && typeof e.multiline !== "boolean") err(t + " : multiline doit être true ou false");
      // answers all written fraction(a/b): the game shows two boxes (numerator over denominator), on a single line box only
      const fracs = e.answers.filter(/** @param {any} a */ (a) => typeof a === "string" && ANSWER_FRACTION_RE.test(a)).length;
      if (fracs && fracs < e.answers.length) warn(t + " : certaines réponses sont fraction(a/b) seules, d'autres non : l'élève tape sa réponse dans une case de texte (toutes en fraction(a/b) pour deux cases empilées)");
      else if (fracs && e.multiline === true) warn(t + " : réponses fraction(a/b) avec multiline : l'élève tape sa réponse dans une grande case (sans multiline pour deux cases empilées)");
    }
  };

  const api = {
    ID_RE, WORLD_ID_RE, PATH_RE, PACK_PATH_RE, COLOR_RE, UUID_RE, TYPES, FORMAT,
    MAX_ROWS, MAX_COLS, MAX_CELL, MAX_PACK_SIZE, BOSS_MIN, BOSS_MAX, BOSS_POOL,
    parseStrict, formatStrict,
    isStr, plain, checkMarkup, checkFractions,
    checkPath, checkFormat, checkLang, validateMeta, catalogEntry, bossOf, LICENSES,
    validateContent, validateLesson, validateExercise, bossVocabulary,
    validateFigure, validateTable, inlineList, mapHeight, WORLD_VIEW,
    FRISE: { BAND: FRISE_BAND, PIN_GAP, MAX_PIN_ROWS, MAX_PERIODS, MAX_EVENTS, MAX_TICKS: MAX_FRISE_TICKS }, MAX_BLOCKS, MAX_PARTS
  };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PackRules = api;
})(/** @type {Window} */ (/** @type {unknown} */ (this))); // TypeScript reads this as module.exports
