/* Révision Quest — synchronisation with the server (api/, contract oas/), when the game is served by it.
   A player linked to a child of a parent account sends its progress (Engine.saveCopy) and merges the server's copy
   (Engine.mergeCopy). The server never merges: a write from an old version gets 409 and the current copy, merged here
   before writing again. The links (player → child, last version) stay in this browser (revisionQuest.sync), never in
   the save: an exported .save carries no link. The device key is an HttpOnly cookie the game never sees.
   Without a server (GitHub Pages, file opened locally, /api/health unanswered) nothing changes. */
// @ts-check
(function () {
  "use strict";

  var KEY = "revisionQuest.sync";
  var API = "/api";
  /** A save schedules a sync this long after (several saves in a row: one sync). */
  var DEBOUNCE_MS = 5000;
  /** Automatic syncs of a player at most this often (the server allows 30 requests / 15 min). */
  var MIN_GAP_MS = 60000;
  /** During a world, the sync waits and tries again this long after. */
  var RETRY_MS = 15000;
  /** Writes in a row after a 409 (another device writing at the same time). */
  var MAX_TRIES = 3;

  /** @type {SyncStatus} */
  var status = "off";
  var available = false;
  /** @type {Array<(status: SyncStatus) => void>} */
  var listeners = [];
  /** @type {ReturnType<typeof setTimeout> | null} */
  var timer = null;
  /** Saves made by the sync itself (merge, identity) schedule nothing. */
  var applying = false;
  /** @type {Record<string, number>} profile id → time of its last sync */
  var lastSync = {};
  /** @type {Record<string, boolean>} profile id → sync running */
  var running = {};

  /** @returns {Record<string, SyncLink>} */
  function readLinks() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(KEY) || "null");
      /** @type {Record<string, SyncLink>} */
      var out = {};
      if (raw && typeof raw === "object" && raw.links && typeof raw.links === "object") {
        Object.keys(raw.links).forEach(function (id) {
          var l = raw.links[id];
          if (l && typeof l.childId === "string" && /^[0-9a-f-]{36}$/.test(l.childId)) {
            out[id] = { childId: l.childId, version: typeof l.version === "number" && l.version >= 0 ? Math.floor(l.version) : 0 };
          }
        });
      }
      return out;
    } catch (e) { return {}; }
  }
  /** @param {Record<string, SyncLink>} links */
  function writeLinks(links) {
    try { window.localStorage.setItem(KEY, JSON.stringify({ links: links })); } catch (e) { /* the link is lost on reload */ }
  }
  /** @param {string} id @returns {SyncLink | null} */
  function linkOf(id) {
    var links = readLinks();
    return Object.prototype.hasOwnProperty.call(links, id) ? links[id] : null;
  }
  /** @param {string} id @param {SyncLink | null} link */
  function setLink(id, link) {
    var links = readLinks();
    if (link) links[id] = link; else delete links[id];
    writeLinks(links);
  }

  /** @param {SyncStatus} next */
  function setStatus(next) {
    if (next === status) return;
    status = next;
    listeners.forEach(function (cb) { try { cb(status); } catch (e) { console.error(e); } });
  }

  /** @param {() => void} fn */
  function quietly(fn) {
    applying = true;
    try { fn(); } finally { applying = false; }
  }

  /** A JSON request to the API (same site, cookies sent). A network failure resolves with status 0.
      @param {string} method @param {string} path @param {unknown} [body] @returns {Promise<{ status: number, body: any }>} */
  function request(method, path, body) {
    /** @type {Record<string, string>} */
    var headers = { Accept: "application/json" };
    if (body !== undefined) headers["Content-Type"] = "application/json";
    return window.fetch(API + path, {
      method: method, credentials: "same-origin", cache: "no-store", headers: headers,
      body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (res) {
      if (res.status === 204) return { status: 204, body: null };
      return res.json().then(function (b) { return { status: res.status, body: b }; }, function () { return { status: res.status, body: null }; });
    }, function () { return { status: 0, body: null }; });
  }

  /** Is the game served by a Révision Quest server? Never asked on GitHub Pages nor from a file.
      @returns {Promise<boolean>} */
  function detect() {
    var loc = window.location;
    if (!/^https?:$/.test(String(loc.protocol)) || /\.github\.io$/i.test(String(loc.hostname || "")) || typeof window.fetch !== "function") {
      return Promise.resolve(false);
    }
    return request("GET", "/health").then(function (r) {
      available = r.status === 200;
      if (available) start();
      return available;
    });
  }

  var started = false;
  function start() {
    if (started) return;
    started = true;
    Engine.onSave(function () { if (!applying) schedule(DEBOUNCE_MS); });
    window.addEventListener("online", function () { syncCurrent(true); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") syncCurrent(false); });
    syncCurrent(true);
  }

  /** @param {number} delay */
  function schedule(delay) {
    var me = Engine.currentProfile();
    if (!available || !me || !linkOf(me.id)) return;
    setStatus("pending");
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      timer = null;
      if (Engine.session) { schedule(RETRY_MS); return; } // never during a world
      syncCurrent(false);
    }, delay);
  }

  /** @param {boolean} force ignore the minimum gap between two automatic syncs */
  function syncCurrent(force) {
    var me = Engine.currentProfile();
    if (!available || !me || !linkOf(me.id)) { setStatus("off"); return Promise.resolve(); }
    if (!force && Date.now() - (lastSync[me.id] || 0) < MIN_GAP_MS) { schedule(MIN_GAP_MS - (Date.now() - (lastSync[me.id] || 0))); return Promise.resolve(); }
    return sync(me.id);
  }

  /** Read the server's copy, merge it, write the result if it differs. @param {string} id @returns {Promise<void>} */
  function sync(id) {
    var link = linkOf(id);
    if (!available || !link || running[id]) return Promise.resolve();
    if (!Engine.profiles().some(function (p) { return p.id === id; })) { setLink(id, null); return Promise.resolve(); }
    if (Engine.session && Engine.currentProfile() && /** @type {Profile} */ (Engine.currentProfile()).id === id) { schedule(RETRY_MS); return Promise.resolve(); }
    running[id] = true;
    lastSync[id] = Date.now();
    setStatus("syncing");
    var childId = link.childId;
    return request("GET", "/sync/" + childId).then(function (r) {
      if (r.status === 0) { setStatus("offline"); return; }
      if (r.status === 401) { forgetAll(); return; }
      if (r.status === 403) return refused(id, childId);
      if (r.status === 429) { setStatus("pending"); return; }
      if (r.status !== 200 && r.status !== 204) { setStatus("error"); return; }
      var remote = r.status === 200 && r.body && typeof r.body.version === "number" ? r.body : null;
      if (remote && !merge(id, remote)) { schedule(RETRY_MS); return; }
      if (remote && Engine.sameCopy(id, remote.data)) { saveVersion(id, remote.version); setStatus("ok"); return; }
      return write(id, childId, remote ? remote.version : 0, 1);
    }).then(function () { running[id] = false; }, function (e) { running[id] = false; console.error(e); setStatus("error"); });
  }

  /** @param {string} id @param {{ version: number, data: unknown }} remote @returns {boolean} false: a world is being played */
  function merge(id, remote) {
    var link = linkOf(id);
    if (link && link.version === remote.version) return true; // already merged
    var ok = false;
    quietly(function () { ok = Engine.mergeCopy(id, remote.data); });
    return ok;
  }

  /** @param {string} id @param {number} version */
  function saveVersion(id, version) {
    var link = linkOf(id);
    if (link) setLink(id, { childId: link.childId, version: version });
  }

  /** @param {string} id @param {string} childId @param {number} base @param {number} tries @returns {Promise<void>} */
  function write(id, childId, base, tries) {
    var data = Engine.saveCopy(id);
    if (!data) return Promise.resolve();
    return request("PUT", "/sync/" + childId, { baseVersion: base, data: data }).then(function (r) {
      if (r.status === 200 && r.body && typeof r.body.version === "number") { saveVersion(id, r.body.version); setStatus("ok"); return; }
      if (r.status === 409 && r.body && r.body.current && typeof r.body.current.version === "number" && tries < MAX_TRIES) {
        if (!merge(id, r.body.current)) { schedule(RETRY_MS); return; }
        saveVersion(id, r.body.current.version);
        return write(id, childId, r.body.current.version, tries + 1);
      }
      if (r.status === 0) { setStatus("offline"); return; }
      if (r.status === 401) { forgetAll(); return; }
      if (r.status === 403) return refused(id, childId);
      setStatus(r.status === 429 || r.status === 409 ? "pending" : "error");
    });
  }

  /** 403: the child is locked on this device, or no longer linked to it (a parent removed the device).
      @param {string} id @param {string} childId @returns {Promise<void>} */
  function refused(id, childId) {
    return request("GET", "/devices/me/children").then(function (r) {
      if (r.status === 401) { forgetAll(); return; }
      var linked = r.status === 200 && Array.isArray(r.body) && r.body.some(function (/** @type {any} */ c) { return c && c.id === childId; });
      if (r.status === 200 && !linked) { setLink(id, null); setStatus("unlinked"); return; }
      setStatus(linked ? "locked" : "error");
    });
  }

  /** The device key is unknown to the server (device removed, cookie lost): every link of this browser is gone. */
  function forgetAll() {
    writeLinks({});
    setStatus("unlinked");
  }

  /** The local player for this child: the one already linked to it, else the chosen one, else a new one.
      @param {any} child @param {string | null} profileId @returns {string | null} */
  function playerFor(child, profileId) {
    var links = readLinks();
    var known = Object.keys(links).filter(function (id) { return links[id].childId === child.id && Engine.profiles().some(function (p) { return p.id === id; }); })[0];
    if (known) return known;
    if (profileId && Engine.profiles().some(function (p) { return p.id === profileId; })) return profileId;
    var name = String(child.pseudo || "Joueur"), created = null;
    for (var n = 1; n <= 50 && !created; n++) {
      var res = Engine.createProfile(n === 1 ? name : name.slice(0, 15) + " (" + n + ")", String(child.avatar || ""), false);
      if (res.ok && res.profile) created = res.profile;
    }
    return created ? created.id : null;
  }

  /** Link this device and a player to a child, with a parent's code or the child's card and code.
      @param {SyncPairing} fields @param {string | null} profileId the local player to link (null: a new one)
      @returns {Promise<SyncPairResult>} */
  function pair(fields, profileId) {
    if (!available) return Promise.resolve({ ok: false, error: "La synchronisation n'est pas disponible ici." });
    /** @type {Record<string, unknown>} */
    var body = fields.card ? { card: fields.card, pin: fields.pin || "" } : { pairingCode: fields.pairingCode || "" };
    if (fields.shared) body.shared = true;
    return request("POST", "/devices/pairings", body).then(function (r) {
      if (r.status === 201 && r.body && r.body.child) {
        var child = r.body.child, id = /** @type {string | null} */ (null);
        quietly(function () {
          id = playerFor(child, profileId);
          if (!id) return;
          setLink(id, { childId: child.id, version: 0 });
          Engine.setIdentity(id, child.pseudo, child.avatar, child.level);
          Engine.selectProfile(id);
          var save = r.body.save;
          if (save && typeof save.version === "number" && Engine.mergeCopy(id, save.data)) saveVersion(id, save.version);
        });
        if (!id) return { ok: false, error: "Trop de joueurs sur cet appareil (50 maximum)." };
        var linked = /** @type {string} */ (id);
        return sync(linked).then(function () { return { ok: true, profileId: linked }; });
      }
      if (r.status === 403 && r.body && typeof r.body.attemptsLeft === "number") {
        return { ok: false, error: r.body.attemptsLeft > 0 ? "Code faux. Encore " + r.body.attemptsLeft + " essai" + (r.body.attemptsLeft > 1 ? "s" : "") + "." : "Code faux trop de fois : la carte est désactivée. Demande une nouvelle carte à un parent.", attemptsLeft: r.body.attemptsLeft };
      }
      if (r.status === 404) return { ok: false, error: "Code inconnu, expiré ou déjà utilisé. Demande un nouveau code." };
      if (r.status === 400) return { ok: false, error: "Le code est mal tapé : vérifie-le." };
      if (r.status === 429) return { ok: false, error: "Trop d'essais. Réessaie dans quelques minutes." };
      if (r.status === 0) return { ok: false, error: "Pas de connexion. Réessaie quand le réseau revient." };
      return { ok: false, error: "Le serveur ne répond pas comme prévu. Réessaie plus tard." };
    });
  }

  /** @type {SyncApi} */
  var Sync = {
    detect: detect,
    available: function () { return available; },
    status: function () { return status; },
    onStatus: function (cb) { listeners.push(cb); },
    isLinked: function (id) { return !!linkOf(id); },
    pair: pair,
    sync: sync,
    /** Used by the unit tests only. */
    _reset: function () { available = false; started = false; status = "off"; listeners = []; lastSync = {}; running = {}; if (timer) clearTimeout(timer); timer = null; }
  };
  window.Sync = Sync;
})();
