/* Révision Quest — the chapters an adult gave to a child in the parents' space (/suivi, contract
   oas/paths/courses.yaml), received by the devices linked to that child. js/core/sync.js asks for them after each sync
   of a linked player: the list (id, version, who gave it), then the content of the new or changed ones only.
   Each content is checked like a pack (MyCourses.check: format, path, catalogue, PackRules), never executed; a refused
   one is left out. The copies stay in this browser (revisionQuest.received, per child), outside the save: an exported
   .save carries none, and the chapters are played offline; beyond MAX_TOTAL_CHARS they stay in the page only. Only the
   player linked to the child sees them, read only.
   A received chapter is played under its path "<niveau>/<matiere>/perso-<id du chapitre>": the server id makes it
   unique, an official chapter never starts with "perso-", and « Mes cours » refuses that form (js/core/courses.js).
   Loaded after js/core/courses.js and js/core/sync.js. Exposes window.Received. */
// @ts-check
(function () {
  "use strict";

  var KEY = "revisionQuest.received"; // { version: 1, children: { [childId]: ReceivedCourse[] } }
  var VERSION = 1;
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
  var PATH = /^([a-z0-9-]{1,30})\/([a-z0-9-]{1,30})\/perso-([0-9a-f-]{36})$/;
  var DATE = /^\d{4}-\d{2}-\d{2}T[0-9:.]+(Z|[+-]\d{2}:\d{2})$/;
  /** Chapters kept per child (the server allows 100 per adult, a child can have several). */
  var MAX_PER_CHILD = 200;
  /** The list of a child is read at most this often in a page (server: 60 lists / 15 min per device and child). A
      page opened reads it at its first sync. */
  var LIST_GAP_MS = 5 * 60 * 1000;
  /** All the children's chapters kept in localStorage, as JSON. The save (js/core/engine/), the link to the server
      (revisionQuest.sync), the queue of events and « Mes cours » (up to 2 000 000) share the same 5 million
      characters or so per site: a full storage makes their writes fail. The chapters beyond stay in the page only. */
  var MAX_TOTAL_CHARS = 1500000;
  /** One chapter, as the game measures it (JSON.stringify, UTF-16, with its path). The server allows 300 000 code
      points of JSON without the path (CourseContent::MAX_CHARS, mb_strlen): a code point outside the BMP (emoji) is
      two UTF-16 units here, and the path adds about 120 characters. */
  var MAX_CHAPTER_CHARS = 2 * 300000 + 200;

  /** @param {unknown} v @returns {v is Record<string, any>} */
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  /** @param {object} o @param {string} k */
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  /** JSON.parse without the keys that could reach a prototype. @param {string} text */
  function parse(text) {
    return JSON.parse(text, function (k, v) { return k === "__proto__" || k === "constructor" || k === "prototype" ? undefined : v; });
  }

  /** The path a server chapter is played under: its own, when it ends with "perso-<its id>".
      @param {unknown} path @param {string} id @returns {boolean} */
  function pathOf(path, id) {
    var m = PATH.exec(String(path));
    return !!m && m[3] === id;
  }
  /** Is this pack id the one of a received chapter? @param {string} id */
  function isReceivedId(id) { return PATH.test(String(id)); }

  /** Who gave it, as the server says (`from`), or null. @param {unknown} v @returns {CourseGiver | null} */
  function giverOf(v) {
    if (!isObj(v)) return null;
    if (v.kind === "family") return { kind: "family", classroomName: null };
    if (v.kind === "classroom" && typeof v.classroomName === "string" && v.classroomName.trim()) {
      return { kind: "classroom", classroomName: v.classroomName.trim().slice(0, 60) };
    }
    return null;
  }

  /** A chapter of the server's list (no content), or null. @param {any} c @returns {ReceivedListed | null} */
  function listedOf(c) {
    if (!isObj(c) || typeof c.id !== "string" || !UUID.test(c.id) || !pathOf(c.path, c.id)) return null;
    if (typeof c.version !== "number" || !(c.version >= 1) || Math.floor(c.version) !== c.version) return null;
    var from = giverOf(c.from);
    if (!from) return null;
    return { id: c.id, path: c.path, version: c.version, updatedAt: typeof c.updatedAt === "string" && DATE.test(c.updatedAt) ? c.updatedAt : "", from: from };
  }

  /** The content of a chapter checked like a pack, with its path: a clean copy, or null (refused).
      @param {ReceivedListed} listed @param {unknown} content @returns {Pack | null} */
  function packOf(listed, content) {
    if (!isObj(content) || !window.MyCourses) return null;
    var c = window.MyCourses.check(Object.assign({}, content, { path: listed.path }), MAX_CHAPTER_CHARS);
    if (!c.pack) { console.error("Chapitre reçu refusé", listed.id, c.errors); return null; }
    return c.pack.path === listed.path ? c.pack : null;
  }

  /** A stored chapter, checked again, or null. @param {any} item @returns {ReceivedCourse | null} */
  function storedOf(item) {
    var listed = listedOf(item);
    if (!listed || !isObj(item.pack)) return null;
    var pack = packOf(listed, item.pack);
    return pack ? { id: listed.id, path: listed.path, version: listed.version, updatedAt: listed.updatedAt, from: listed.from, pack: pack } : null;
  }

  /* ---------- storage ---------- */

  var lastRaw = /** @type {string | null} */ (null);
  /** @type {Record<string, ReceivedCourse[]>} */
  var cache = {};

  /** @param {string} k @returns {string | null} */
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }

  /** Every child's chapters, each one checked again. Read again only when the value changed (another tab, this one).
      @returns {Record<string, ReceivedCourse[]>} */
  function read() {
    var raw = lsGet(KEY);
    if (raw === lastRaw) return cache;
    lastRaw = raw;
    cache = {};
    /** @type {any} */
    var db = null;
    try { db = raw === null ? null : parse(raw); } catch (e) { db = null; }
    if (!isObj(db) || db.version !== VERSION || !isObj(db.children)) return cache;
    Object.keys(db.children).forEach(function (childId) {
      var list = db.children[childId];
      if (!UUID.test(childId) || !Array.isArray(list)) return;
      /** @type {Record<string, boolean>} */
      var seen = {};
      var kept = list.slice(0, MAX_PER_CHILD).map(storedOf).filter(function (c) {
        if (!c || own(seen, c.id)) return false;
        seen[c.id] = true;
        return true;
      });
      if (kept.length) cache[childId] = /** @type {ReceivedCourse[]} */ (kept);
    });
    return cache;
  }

  /** The chapters that fit in MAX_TOTAL_CHARS: the children in this order (first: the one just received), each
      child's chapters in the server's order; a chapter too big for what is left is skipped.
      @param {Record<string, ReceivedCourse[]>} children @param {string[]} order @returns {Record<string, ReceivedCourse[]>} */
  function within(children, order) {
    var left = MAX_TOTAL_CHARS - JSON.stringify({ version: VERSION, children: {} }).length;
    /** @type {Record<string, ReceivedCourse[]>} */
    var kept = {};
    order.forEach(function (k) {
      var room = JSON.stringify(k).length + 4; // "<id>":[] and a comma
      /** @type {ReceivedCourse[]} */
      var list = [];
      children[k].forEach(function (c) {
        var n = JSON.stringify(c).length + 1;
        if (room + n > left) return;
        list.push(c);
        room += n;
      });
      if (list.length) { kept[k] = list; left -= room; }
    });
    return kept;
  }

  /** Keep these chapters: in localStorage as many as MAX_TOTAL_CHARS allows (first: the child `first`), the others in
      this page only, read again at the next page. Storage full: the old value leaves (it would still take the room),
      every chapter stays in this page only. @param {Record<string, ReceivedCourse[]>} all @param {string} [first] */
  function write(all, first) {
    var children = /** @type {Record<string, ReceivedCourse[]>} */ ({});
    Object.keys(all).forEach(function (k) { if (all[k].length) children[k] = all[k]; });
    var order = Object.keys(children).sort(function (a, b) { return (b === first ? 1 : 0) - (a === first ? 1 : 0); });
    var stored = within(children, order);
    try {
      if (Object.keys(stored).length) {
        var raw = JSON.stringify({ version: VERSION, children: stored });
        window.localStorage.setItem(KEY, raw);
        lastRaw = raw;
      } else {
        window.localStorage.removeItem(KEY);
        lastRaw = null;
      }
    } catch (e) {
      console.error("Chapitres reçus gardés pour cette page seulement", e);
      try { window.localStorage.removeItem(KEY); } catch (e2) { /* storage closed */ }
      lastRaw = lsGet(KEY);
    }
    cache = children;
  }

  /** @param {string} childId @returns {ReceivedCourse[]} */
  function coursesOf(childId) {
    var all = read();
    return own(all, childId) ? all[childId] : [];
  }
  /** @param {string} childId @param {ReceivedCourse[]} list */
  function setCourses(childId, list) {
    var all = Object.assign({}, read());
    if (list.length) all[childId] = list; else delete all[childId];
    write(all, childId);
  }

  /* ---------- reception ---------- */

  /** @type {Record<string, number>} child id → time of its last list read in this page */
  var lastList = {};
  /** @type {Record<string, boolean>} child id → reception running */
  var busy = {};
  /** @type {Record<string, number>} chapter id → version refused in this page (not read again until it changes) */
  var refused = {};
  /** @type {Record<string, number>} child id → its chapters forgotten so far in this page (forget, clear): a reception
      that started before writes nothing */
  var forgotten = {};
  /** Times every child's chapters were forgotten in this page (clear). */
  var cleared = 0;
  /** @type {Array<() => void>} */
  var listeners = [];

  function changed() {
    listeners.forEach(function (cb) { try { cb(); } catch (e) { console.error(e); } });
  }

  /** Read the chapters given to this child: the list, then one by one the content of the new or changed ones. A
      refused answer (429, offline, locked) stops there and changes nothing more: the next sync goes on. A chapter
      gone from the list leaves this browser.
      @param {string} childId @param {(path: string) => Promise<{ status: number, body: any }>} get a GET on the API
      @returns {Promise<boolean>} true when the chapters of this child changed */
  function refresh(childId, get) {
    if (!UUID.test(childId) || busy[childId]) return Promise.resolve(false);
    if (Date.now() - (lastList[childId] || 0) < LIST_GAP_MS) return Promise.resolve(false);
    busy[childId] = true;
    lastList[childId] = Date.now();
    var era = (forgotten[childId] || 0) + ":" + cleared;
    /** Forgotten since this reception started. */
    function stale() { return (forgotten[childId] || 0) + ":" + cleared !== era; }
    var base = "/devices/me/children/" + childId + "/courses";
    return get(base).then(function (r) {
      if (r.status === 0) delete lastList[childId]; // offline: read again as soon as a sync goes through
      if (r.status !== 200 || !Array.isArray(r.body) || stale()) return false;
      /** @type {Record<string, boolean>} */
      var seen = {};
      var listed = /** @type {ReceivedListed[]} */ (r.body.map(listedOf).filter(function (/** @type {ReceivedListed | null} */ c) {
        if (!c || own(seen, c.id)) return false;
        seen[c.id] = true;
        return true;
      })).slice(0, MAX_PER_CHILD);
      var before = coursesOf(childId);
      /** @type {Record<string, ReceivedCourse>} */
      var old = {};
      before.forEach(function (c) { old[c.id] = c; });
      /** @type {Record<string, ReceivedCourse>} */
      var got = {};
      var stop = false;
      var reads = listed.filter(function (l) {
        return !(own(old, l.id) && old[l.id].version === l.version) && refused[l.id] !== l.version;
      });
      return reads.reduce(function (/** @type {Promise<void>} */ p, l) {
        return p.then(function () {
          if (stop || stale()) { stop = true; return; }
          return get(base + "/" + l.id).then(function (d) {
            if (d.status === 404) return; // taken back since the list
            if (d.status !== 200 || !isObj(d.body)) { stop = true; return; } // 429, offline, locked: next sync
            var pack = listedOf(d.body) && d.body.id === l.id ? packOf(l, d.body.content) : null;
            if (!pack) { refused[l.id] = l.version; return; }
            var fresh = /** @type {ReceivedListed} */ (listedOf(d.body));
            got[l.id] = { id: l.id, path: l.path, version: fresh.version, updatedAt: fresh.updatedAt, from: fresh.from, pack: pack };
          });
        });
      }, Promise.resolve()).then(function () {
        if (stale()) return false;
        /** @type {ReceivedCourse[]} */
        var next = [];
        listed.forEach(function (l) {
          if (own(got, l.id)) next.push(got[l.id]);
          // not read again (same version, refused, or stopped): the copy kept here, with what the list says now
          else if (own(old, l.id)) next.push(Object.assign({}, old[l.id], { from: l.from }));
        });
        var same = JSON.stringify(next) === JSON.stringify(before);
        if (!same) { setCourses(childId, next); changed(); }
        return !same;
      });
    }).then(function (res) { busy[childId] = false; return res; }, function (e) { busy[childId] = false; console.error(e); return false; });
  }

  /** The chapters of this child leave this browser (unlinked, or its copy deleted from a shared post).
      @param {string} childId */
  function forget(childId) {
    delete lastList[childId];
    forgotten[childId] = (forgotten[childId] || 0) + 1;
    if (!coursesOf(childId).length) return;
    setCourses(childId, []);
    changed();
  }

  /** Every child's chapters leave this browser (device forgotten, or no longer known to the server). */
  function clear() {
    lastList = {};
    cleared++;
    if (!Object.keys(read()).length) return;
    write({});
    changed();
  }

  /* ---------- what the game shows and plays ---------- */

  /** The child linked to the current player, or null. @returns {string | null} */
  function currentChild() {
    var me = window.Engine ? Engine.currentProfile() : null;
    return me && window.Sync ? Sync.childOf(me.id) : null;
  }

  /** The catalogue card of a received chapter (same shape as an official one, file: null, given: who gave it).
      @param {ReceivedCourse} c @returns {CatalogPack} */
  function entryOf(c) {
    var p = c.pack, m = /** @type {PackMeta} */ (p.meta), seg = p.path.split("/");
    var subject = /** @type {CatalogSubject} */ (Packs.subject(seg[1])); // checked by MyCourses.check
    return {
      id: p.path, level: seg[0], subject: seg[1], title: m.title, description: m.description, icon: m.icon,
      color: m.color || subject.color, lang: /** @type {UiLang} */ (p.lang), worldCount: p.worlds.length,
      boss: p.worlds.length ? String(p.worlds[p.worlds.length - 1].id) : "",
      file: null, given: { kind: c.from.kind, classroomName: c.from.classroomName }
    };
  }

  /** The current player's chapter with this id, or null. @param {string} id @returns {ReceivedCourse | null} */
  function find(id) {
    var childId = currentChild();
    if (!childId || !isReceivedId(id)) return null;
    return coursesOf(childId).filter(function (c) { return c.path === id; })[0] || null;
  }

  /** @type {ReceivedApi} */
  var Received = {
    refresh: refresh,
    forget: forget,
    clear: clear,
    onChange: function (cb) { listeners.push(cb); },
    list: function () {
      var childId = currentChild();
      return childId ? coursesOf(childId).map(entryOf) : [];
    },
    get: function (id) {
      var c = find(id);
      return c ? entryOf(c) : null;
    },
    data: function (id) {
      var c = find(id);
      if (!c) return null;
      var p = parse(JSON.stringify(c.pack)); // a fresh copy: the game changes nothing stored
      return { id: p.path, lang: p.lang, documents: p.documents || [], worlds: p.worlds };
    },
    /** Used by the unit tests only. */
    _reset: function () { lastList = {}; busy = {}; refused = {}; forgotten = {}; cleared = 0; listeners = []; lastRaw = null; cache = {}; }
  };
  window.Received = Received;
})();
