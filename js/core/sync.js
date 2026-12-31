/* Révision Quest — synchronisation with the server (api/, contract oas/), when the game is served by it.
   A player linked to a child of a parent account sends its progress (Engine.saveCopy) and merges the server's copy
   (Engine.mergeCopy). The server never merges: a write from an old version gets 409 and the current copy, merged here
   before writing again. The links (player → child, last version) stay in this browser (revisionQuest.sync), never in
   the save: an exported .save carries no link. The device key is an HttpOnly cookie the game never sees.
   After a sync the server took, the chapters given to the child are read (js/core/received.js).
   Without a server (GitHub Pages, file opened locally, /api/health unanswered) nothing changes. */
// @ts-check
(function () {
  "use strict";

  var KEY = "revisionQuest.sync";
  /** The events (mistakes, sessions) waiting to be sent, per linked player: never in the save. */
  var EVENTS_KEY = "revisionQuest.events";
  /** Events kept per player while offline; beyond, the oldest are dropped. */
  var MAX_EVENTS = 500;
  /** Events per request (the server takes at most 100). */
  var BATCH = 100;
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
  /** The pictures of an emoji2 / emoji3 code (CP, CE1), in the order of their 5 × 5 grid (oas PinEmoji). */
  var PIN_EMOJI = ["🐶", "🐱", "🐰", "🐻", "🐼", "🐸", "🦁", "🐷", "🐵", "🐮", "🐔", "🐟", "🦋", "🍎", "🍌", "🍓", "🍉", "⚽", "🚗", "🚲", "🏠", "🌟", "🌈", "🎈", "🚀"];
  var API = "/api";
  /** A save schedules a sync this long after (several saves in a row: one sync). */
  var DEBOUNCE_MS = 5000;
  /** Automatic syncs of a player at most this often. A sync is a GET and a PUT (up to 3 PUT after a 409) on the same
      limit (30 requests / 15 min per device and child): this gap leaves room for the syncs asked at once (linking,
      code typed, end of session). */
  var MIN_GAP_MS = 120000;
  /** During a world, the sync waits and tries again this long after. */
  var RETRY_MS = 15000;
  /** Writes in a row after a 409 (another device writing at the same time). */
  var MAX_TRIES = 3;
  /** An unlock lasts this long without a write (same as the server, DeviceChild::UNLOCK_DURATION). */
  var UNLOCK_MS = 10 * 60 * 1000;
  /** During a world, the copy is written when the unlock has less than this left: a long world keeps it. */
  var KEEP_ALIVE_MS = 3 * 60 * 1000;
  /** @type {Record<string, number>} child id → end of its unlock as seen here (only where the code is asked) */
  var unlockedUntil = {};
  /** @type {DeviceChild[] | null} the children of this device, as the server last listed them */
  var deviceChildren = null;
  /** @type {DeviceClassroom[] | null} the classes of this class post, as the server last listed them */
  var deviceClassrooms = null;

  /** @type {SyncStatus} */
  var status = "off";
  var available = false;
  /** @type {Array<(status: SyncStatus) => void>} */
  var listeners = [];
  /** @type {ReturnType<typeof setTimeout> | null} */
  var timer = null;
  /** The player the timer syncs. @type {string | null} */
  var timerId = null;
  /** @type {Record<string, number>} profile id → saves since this page opened (a write only cleans what it sent) */
  var edits = {};
  /** Saves made by the sync itself (merge, identity) schedule nothing. */
  var applying = false;
  /** @type {Record<string, number>} profile id → time of its last sync */
  var lastSync = {};
  /** @type {Record<string, boolean>} profile id → sync running */
  var running = {};

  /** The links of this browser, whether it holds a device key (paired, even with every local copy wiped) and whether
      this device is a shared post. @returns {{ links: Record<string, SyncLink>, paired: boolean, shared: boolean }} */
  function readStore() {
    /** @type {Record<string, SyncLink>} */
    var out = {};
    var shared = false, paired = false;
    try {
      var raw = JSON.parse(window.localStorage.getItem(KEY) || "null");
      if (raw && typeof raw === "object" && raw.links && typeof raw.links === "object") {
        Object.keys(raw.links).forEach(function (id) {
          var l = raw.links[id];
          if (l && typeof l.childId === "string" && /^[0-9a-f-]{36}$/.test(l.childId)) {
            out[id] = { childId: l.childId, version: typeof l.version === "number" && l.version >= 0 ? Math.floor(l.version) : 0, dirty: l.dirty === true };
          }
        });
      }
      shared = !!(raw && raw.shared === true);
      paired = !!(raw && raw.paired === true) || Object.keys(out).length > 0;
    } catch (e) { /* nothing stored */ }
    return { links: out, paired: paired, shared: shared };
  }
  /** @returns {Record<string, SyncLink>} */
  function readLinks() { return readStore().links; }
  /** @param {Record<string, SyncLink>} links @param {{ paired: boolean, shared: boolean }} [device] (default: unchanged) */
  function writeLinks(links, device) {
    var d = device || readStore();
    try { window.localStorage.setItem(KEY, JSON.stringify({ links: links, paired: d.paired, shared: d.paired && d.shared })); } catch (e) { /* the link is lost on reload */ }
  }
  /** @param {string} id @returns {SyncLink | null} */
  function linkOf(id) {
    var links = readLinks();
    return Object.prototype.hasOwnProperty.call(links, id) ? links[id] : null;
  }
  /** A link removed takes the player's waiting events with it: they belong to that child only. The chapters given to
      a child leave this browser with its last link. @param {string} id @param {SyncLink | null} link */
  function setLink(id, link) {
    var links = readLinks(), old = Object.prototype.hasOwnProperty.call(links, id) ? links[id] : null;
    if (link) links[id] = link; else delete links[id];
    writeLinks(links);
    if (!link) setEvents(id, []);
    if (old && (!link || link.childId !== old.childId)) forgetCourses(old.childId, links);
  }
  /** The chapters received for this child leave this browser when no player is linked to it any more.
      @param {string} childId @param {Record<string, SyncLink>} links the links left */
  function forgetCourses(childId, links) {
    var linked = Object.keys(links).some(function (k) { return links[k].childId === childId; });
    if (!linked && window.Received) window.Received.forget(childId);
  }
  /** Read the chapters given to this child (js/core/received.js), after a sync the server took.
      @param {string} childId @returns {Promise<unknown>} */
  function receive(childId) {
    return window.Received ? window.Received.refresh(childId, function (path) { return request("GET", path); }) : Promise.resolve();
  }
  /** @param {string} id */
  function hasPlayer(id) { return Engine.profiles().some(function (p) { return p.id === id; }); }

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
    Engine.onSave(function () {
      if (applying) return;
      var me = Engine.currentProfile();
      if (me) markDirty(me.id);
      schedule(DEBOUNCE_MS);
    });
    window.addEventListener("online", function () { syncCurrent(true); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") syncCurrent(false); });
    setInterval(keepAlive, 60000);
    refreshDevice().then(function () { syncCurrent(true); });
  }

  /** A save of a linked player not yet on the server: its copy is never wiped before it is sent. @param {string} id */
  function markDirty(id) {
    var link = linkOf(id);
    if (!link) return;
    edits[id] = (edits[id] || 0) + 1;
    if (!link.dirty) setLink(id, Object.assign({}, link, { dirty: true }));
  }

  /** Sync a player later (the current one by default). A sync waiting for another player goes first: switching
      player never drops it. @param {number} delay @param {string} [profileId] */
  function schedule(delay, profileId) {
    var me = Engine.currentProfile(), id = profileId || (me ? me.id : null);
    if (timer && timerId && timerId !== id) { clearTimeout(timer); timer = null; sync(timerId); }
    if (!available || !id || !linkOf(id)) return;
    setStatus("pending");
    if (timer) clearTimeout(timer);
    timerId = id;
    timer = setTimeout(function () {
      var target = /** @type {string} */ (timerId);
      timer = null; timerId = null;
      var cur = Engine.currentProfile();
      if (Engine.session && cur && cur.id === target) { schedule(RETRY_MS, target); return; } // never during a world
      syncPlayer(target, false);
    }, delay);
  }

  /** @param {boolean} force ignore the minimum gap between two automatic syncs */
  function syncCurrent(force) {
    var me = Engine.currentProfile();
    if (!available || !me || !linkOf(me.id)) { setStatus("off"); return Promise.resolve(); }
    return syncPlayer(me.id, force);
  }

  /** @param {string} id @param {boolean} force */
  function syncPlayer(id, force) {
    var since = Date.now() - (lastSync[id] || 0);
    if (!force && since < MIN_GAP_MS) { schedule(MIN_GAP_MS - since, id); return Promise.resolve(); }
    return sync(id);
  }

  /** During a long world where the code is asked: write the copy before the unlock ends (each write extends it), so
      the child playing is not locked out in the middle. No merge here: a 409 waits for the end of the world. */
  function keepAlive() {
    var me = Engine.currentProfile(), link = me ? linkOf(me.id) : null;
    // nothing saved since the last write (a world left open): the unlock ends, as on the server
    if (!available || !Engine.session || !me || !link || !link.dirty || running[me.id] || !unlockedUntil[link.childId]) return;
    if (unlockedUntil[link.childId] - Date.now() > KEEP_ALIVE_MS) return;
    var id = me.id;
    running[id] = true;
    write(id, link.childId, link.version, MAX_TRIES).then(function () { running[id] = false; }, function () { running[id] = false; });
  }

  /** Read the server's copy, merge it, write the result if it differs. @param {string} id @returns {Promise<void>} */
  function sync(id) {
    var link = linkOf(id);
    if (!available || !link || running[id]) return Promise.resolve();
    if (!hasPlayer(id)) { setLink(id, null); return Promise.resolve(); }
    if (Engine.session && Engine.currentProfile() && /** @type {Profile} */ (Engine.currentProfile()).id === id) { schedule(RETRY_MS); return Promise.resolve(); }
    running[id] = true;
    lastSync[id] = Date.now();
    setStatus("syncing");
    var childId = link.childId;
    return request("GET", "/sync/" + childId).then(function (r) {
      if (r.status === 0) { setStatus("offline"); return; }
      if (r.status === 401) { forgetAll(); return; }
      if (r.status === 403) return refused(id, childId);
      if (r.status === 429) { schedule(MIN_GAP_MS, id); return; }
      if (r.status !== 200 && r.status !== 204) { setStatus("error"); return; }
      var remote = r.status === 200 && r.body && typeof r.body.version === "number" ? r.body : null;
      if (remote && !merge(id, remote)) { schedule(RETRY_MS, id); return; }
      if (remote && Engine.sameCopy(id, remote.data)) { saveVersion(id, remote.version, true); setStatus("ok"); return; }
      return write(id, childId, remote ? remote.version : 0, 1);
    }).then(function () {
      return status === "ok" ? flush(id, childId).then(function () { return status === "ok" ? receive(childId) : undefined; }) : undefined;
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

  /** @param {string} id @param {number} version @param {boolean} [clean] the server has this player's copy */
  function saveVersion(id, version, clean) {
    var link = linkOf(id);
    if (link) setLink(id, { childId: link.childId, version: version, dirty: clean ? false : link.dirty });
  }

  /** @param {string} id @param {string} childId @param {number} base @param {number} tries @returns {Promise<void>} */
  function write(id, childId, base, tries) {
    var data = Engine.saveCopy(id), seen = edits[id] || 0;
    if (!data) return Promise.resolve();
    return request("PUT", "/sync/" + childId, { baseVersion: base, data: data }).then(function (r) {
      if (r.status === 200 && r.body && typeof r.body.version === "number") {
        saveVersion(id, r.body.version, (edits[id] || 0) === seen); // a save during the request is still to send
        if (unlockedUntil[childId]) unlockedUntil[childId] = Date.now() + UNLOCK_MS; // each write extends the unlock
        setStatus("ok");
        return;
      }
      if (r.status === 409 && r.body && r.body.current && typeof r.body.current.version === "number" && tries < MAX_TRIES) {
        if (!merge(id, r.body.current)) { schedule(RETRY_MS, id); return; }
        saveVersion(id, r.body.current.version);
        return write(id, childId, r.body.current.version, tries + 1);
      }
      if (r.status === 0) { setStatus("offline"); return; }
      if (r.status === 401) { forgetAll(); return; }
      if (r.status === 403) return refused(id, childId);
      if (r.status === 429) { schedule(MIN_GAP_MS, id); return; }
      if (r.status === 409) { schedule(RETRY_MS, id); return; }
      setStatus("error");
    });
  }

  /** 403: the child is locked on this device, or no longer linked to it (a parent removed the device).
      @param {string} id @param {string} childId @returns {Promise<void>} */
  function refused(id, childId) {
    return request("GET", "/devices/me/children").then(function (r) {
      if (r.status === 401) { forgetAll(); return; }
      var linked = r.status === 200 && Array.isArray(r.body) && r.body.some(function (/** @type {any} */ c) { return c && c.id === childId; });
      var cur = Engine.currentProfile(), current = !!cur && cur.id === id;
      if (r.status === 200 && !linked) { setLink(id, null); setStatus(current ? "unlinked" : "off"); return; }
      // another player (switched, or synced before an unlock): its lock is not the current player's
      setStatus(!linked ? "error" : current ? "locked" : "off");
    });
  }

  /** The device key is unknown to the server (device removed, cookie lost): every link of this browser is gone. */
  function forgetAll() {
    var store = readStore();
    if (store.shared) wipe(Object.keys(store.links), true); // nothing can be sent any more
    writeLinks({}, { paired: false, shared: false });
    clearEvents();
    if (window.Received) window.Received.clear();
    deviceClassrooms = null;
    setStatus("unlinked");
  }

  /** The local player for this child: the one already linked to it, else the chosen one, else a new one.
      @param {any} child @param {string | null} profileId @returns {string | null} */
  function playerFor(child, profileId) {
    var known = playerOf(child.id);
    if (known) return known;
    if (profileId && hasPlayer(profileId)) return profileId;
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
          var old = linkOf(id);
          if (old && old.childId !== child.id) setEvents(id, []); // the events of another child never follow
          // dirty until the first write the server takes: a copy never sent is not wiped
          setLink(id, { childId: child.id, version: old && old.childId === child.id ? old.version : 0, dirty: true });
          writeLinks(readLinks(), { paired: true, shared: r.body.shared === true });
          unlockedUntil[child.id] = Date.now() + UNLOCK_MS;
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
        return { ok: false, error: r.body.attemptsLeft > 0 ? wrongCode(r.body.attemptsLeft) : "Code faux trop de fois : la carte est désactivée. Demande une nouvelle carte à un parent.", attemptsLeft: r.body.attemptsLeft };
      }
      if (r.status === 404) return { ok: false, error: "Code inconnu, expiré ou déjà utilisé. Demande un nouveau code." };
      if (r.status === 400) return { ok: false, error: "Le code est mal tapé : vérifie-le." };
      if (r.status === 429) return { ok: false, error: "Trop d'essais. Réessaie dans quelques minutes." };
      if (r.status === 0) return { ok: false, error: "Pas de connexion. Réessaie quand le réseau revient." };
      return { ok: false, error: "Le serveur ne répond pas comme prévu. Réessaie plus tard." };
    });
  }

  /** The kind of the child's code that goes with a card (QR secret or short code), to draw its keypad.
      @param {string} card @returns {Promise<SyncCardLookup>} */
  function cardPinKind(card) {
    if (!available) return Promise.resolve({ ok: false, error: "La synchronisation n'est pas disponible ici." });
    return request("POST", "/devices/card-lookups", { card: card }).then(function (r) {
      var kind = r.status === 200 && r.body ? r.body.pinKind : null;
      if (kind === "emoji2" || kind === "emoji3" || kind === "digits" || kind === "mixed") return { ok: true, pinKind: kind };
      if (r.status === 404) return { ok: false, error: "Cette carte ne marche pas : vérifie son code, ou demande une nouvelle carte à un parent.", unknown: true };
      if (r.status === 400) return { ok: false, error: "Le code de la carte est mal tapé : 8 lettres et chiffres, sans 0, O, 1 ni I.", unknown: true };
      if (r.status === 429) return { ok: false, error: "Trop d'essais. Réessaie dans quelques minutes." };
      if (r.status === 0) return { ok: false, error: "Pas de connexion. Réessaie quand le réseau revient." };
      return { ok: false, error: "Le serveur ne répond pas comme prévu. Réessaie plus tard." };
    });
  }

  /** Delete the local copies of these players (shared post: the server stays the reference). A copy with changes the
      server does not have stays, locked, until the child types its code again; force: deleted anyway (the server will
      never take it). @param {string[]} ids @param {boolean} [force] @returns {string[]} the players kept */
  function wipe(ids, force) {
    var links = readLinks();
    var kept = ids.filter(function (id) { return !force && links[id] && links[id].dirty && hasPlayer(id); });
    var gone = ids.filter(function (id) { return kept.indexOf(id) === -1; });
    quietly(function () {
      gone.forEach(function (id) { if (hasPlayer(id)) Engine.deleteProfile(id); });
      var cur = Engine.currentProfile();
      if (cur && kept.indexOf(cur.id) !== -1) Engine.leaveProfile(); // locked: nobody plays it without its code
    });
    var children = gone.map(function (id) { return links[id] ? links[id].childId : ""; });
    gone.forEach(function (id) { delete links[id]; setEvents(id, []); });
    writeLinks(links);
    children.forEach(function (childId) { if (childId) forgetCourses(childId, links); });
    return kept;
  }

  /** The local player linked to this child, or null. @param {string} childId @returns {string | null} */
  function playerOf(childId) {
    var links = readLinks();
    return Object.keys(links).filter(function (id) { return links[id].childId === childId && hasPlayer(id); })[0] || null;
  }

  /** Does this child type its code on this device (shared post, several children, or locked)? @param {string} childId */
  function asksPin(childId) {
    if (readStore().shared) return true;
    var list = deviceChildren || [];
    return list.length > 1 || list.some(function (c) { return c.id === childId && !c.unlocked; });
  }

  /** The children of this device (GET /devices/me/children); on a shared post, the local copies of the locked ones
      are deleted. null: no device here, or the server did not answer. @returns {Promise<DeviceChild[] | null>} */
  function refreshDevice() {
    if (!available || !readStore().paired) { deviceChildren = null; return Promise.resolve(null); }
    return request("GET", "/devices/me/children").then(function (r) {
      if (r.status === 401) { forgetAll(); deviceChildren = null; return null; }
      if (r.status !== 200 || !Array.isArray(r.body)) return deviceChildren;
      deviceChildren = r.body.filter(function (/** @type {any} */ c) { return c && typeof c.id === "string"; });
      var list = /** @type {DeviceChild[]} */ (deviceChildren);
      var links = readLinks(), shared = readStore().shared;
      Object.keys(links).forEach(function (id) {
        var child = list.filter(function (c) { return c.id === links[id].childId; })[0];
        if (!child) { wipeOrUnlink(id); return; } // removed from the device
        if (!child.unlocked) { delete unlockedUntil[child.id]; if (shared) wipe([id]); }
        else if (asksPin(child.id) && !unlockedUntil[child.id]) unlockedUntil[child.id] = Date.now() + UNLOCK_MS;
      });
      return list;
    });
  }

  /** Before an unlock: the server locks the child unlocked before, so its changes are sent first (if it is still
      unlocked here). @param {string} childId @returns {Promise<void>} */
  function sendBefore(childId) {
    var me = Engine.currentProfile(), pending = timer ? timerId : null;
    if (timer) { clearTimeout(timer); timer = null; timerId = null; }
    return [me ? me.id : null, pending].reduce(function (/** @type {Promise<void>} */ p, id, i, all) {
      var l = id && all.indexOf(id) === i ? linkOf(id) : null;
      return l && l.childId !== childId && unlockedUntil[l.childId] ? p.then(function () { return sync(/** @type {string} */ (id)); }) : p;
    }, Promise.resolve());
  }

  /** A child unlocked here (the one before is locked): its local player is selected, created if needed, and the
      server's copy merged when it came with the answer. null: too many players here.
      @param {any} child @param {{ version: number, data: unknown } | null} save @returns {string | null} */
  function opened(child, save) {
    var childId = String(child.id), id = /** @type {string | null} */ (null);
    Object.keys(unlockedUntil).forEach(function (k) { delete unlockedUntil[k]; });
    unlockedUntil[childId] = Date.now() + UNLOCK_MS;
    var known = (deviceChildren || []).some(function (c) { return c.id === childId; });
    var others = (deviceChildren || []).map(function (c) { return c.id === childId ? Object.assign({}, c, child, { unlocked: true }) : Object.assign({}, c, { unlocked: false }); });
    deviceChildren = known ? others : others.concat([Object.assign({}, child, { unlocked: true })]);
    quietly(function () {
      id = playerOf(childId) || playerFor(child, null);
      if (!id) return;
      var old = linkOf(id);
      // a copy merged from the server stays protected until the first write the server takes
      setLink(id, save ? { childId: childId, version: old && old.childId === childId ? old.version : 0, dirty: true } : Object.assign({ version: 0 }, old, { childId: childId }));
      Engine.setIdentity(id, child.pseudo, child.avatar, child.level);
      Engine.selectProfile(id);
      if (save && typeof save.version === "number" && Engine.mergeCopy(id, save.data)) saveVersion(id, save.version);
    });
    return id;
  }

  /** The common answers of an unlock that failed. @param {{ status: number, body: any }} r @returns {SyncPairResult} */
  function unlockError(r) {
    if (r.status === 400) return { ok: false, error: "Ce code n'a pas la bonne forme." };
    if (r.status === 429) return { ok: false, error: "Trop d'essais. Réessaie dans quelques minutes." };
    if (r.status === 0) return { ok: false, error: "Pas de connexion. Réessaie quand le réseau revient." };
    if (r.status === 401) { forgetAll(); return { ok: false, error: "Cet appareil n'est plus relié." }; }
    return { ok: false, error: "Le serveur ne répond pas comme prévu. Réessaie plus tard." };
  }

  /** Unlock a child with its code; its local player is created if needed (shared post) and its copy merged.
      @param {string} childId @param {string} pin @returns {Promise<SyncPairResult>} */
  function unlock(childId, pin) {
    return sendBefore(childId).then(function () { return request("POST", "/devices/me/children/" + childId + "/unlock", { pin: pin }); }).then(function (r) {
      if (r.status === 200 && r.body && r.body.id === childId) {
        var id = opened(r.body, null);
        if (!id) return { ok: false, error: "Trop de joueurs sur cet appareil (50 maximum)." };
        var unlocked = /** @type {string} */ (id);
        return sync(unlocked).then(function () { return { ok: true, profileId: unlocked }; });
      }
      if (r.status === 403 && r.body && (r.body.type === "/problems/pupil-blocked" || r.body.attemptsLeft === 0)) {
        // still on the device: blocked by a class of this post (its copy stays); gone: profile removed after 5 codes
        return refreshDevice().then(function (list) {
          var still = (list || []).some(function (c) { return c.id === childId; });
          if (still) return { ok: false, attemptsLeft: 0, blocked: true, error: "Code faux trop de fois : tu es bloqué. Demande à ton enseignant de choisir un nouveau code avec toi." };
          var gone = playerOf(childId);
          if (gone) wipeOrUnlink(gone);
          return { ok: false, attemptsLeft: 0, error: "Code faux trop de fois : ton profil est retiré de cet appareil. Relie-le de nouveau avec ta carte ou le code d'un parent." };
        });
      }
      if (r.status === 403 && r.body && typeof r.body.attemptsLeft === "number") return { ok: false, attemptsLeft: r.body.attemptsLeft, error: wrongCode(r.body.attemptsLeft) };
      if (r.status === 409) return { ok: false, error: "Tu n'as pas encore de code : demande à un parent de le choisir avec toi." };
      if (r.status === 403 || r.status === 404) return { ok: false, error: "Ce profil n'est plus relié à cet appareil." };
      return unlockError(r);
    });
  }

  /* ---------- class post (step 8c): a school computer prepared by teachers, pupils open their game from the list
     of their class with their own code ---------- */

  /** A code as typed (lower case, a dash or spaces in the middle): its 8 characters, or null if it cannot be one.
      @param {string} typed @returns {string | null} */
  function typedCode(typed) {
    var code = String(typed || "").toUpperCase().replace(/[\s-]/g, "");
    return /^[A-HJ-NP-Z2-9]{8}$/.test(code) ? code : null;
  }

  /** @param {any} c @returns {boolean} */
  function validClassroom(c) {
    return !!c && typeof c.id === "string" && typeof c.name === "string" && Array.isArray(c.pupils);
  }
  /** @param {any} c @returns {DeviceClassroom} */
  function classroomOf(c) {
    return {
      id: c.id, name: c.name,
      pupils: c.pupils.filter(function (/** @type {any} */ p) { return p && typeof p.childId === "string" && typeof p.displayName === "string"; })
    };
  }
  /** @param {DeviceClassroom} a @param {DeviceClassroom} b */
  function byName(a, b) { return a.name.localeCompare(b.name, "fr"); }

  /** Prepare this computer as a post of a class, with the post code a teacher made (another class: added).
      @param {string} code @param {string} label @returns {Promise<SyncPostResult>} */
  function prepareClassPost(code, label) {
    if (!available) return Promise.resolve({ ok: false, error: "La synchronisation n'est pas disponible ici." });
    /** @type {Record<string, string>} */
    var body = { postCode: code };
    if (label) body.label = label;
    return request("POST", "/devices/class-posts", body).then(function (r) {
      if (r.status === 201 && r.body && validClassroom(r.body.classroom)) {
        var room = classroomOf(r.body.classroom);
        writeLinks(readLinks(), { paired: true, shared: true });
        deviceClassrooms = (deviceClassrooms || []).filter(function (c) { return c.id !== room.id; }).concat([room]).sort(byName);
        return { ok: true, classroom: room };
      }
      if (r.status === 409) return { ok: false, error: "Cet appareil est un appareil familial : il ne peut pas devenir un poste de classe." };
      if (r.status === 404) return { ok: false, error: "Code inconnu, expiré ou déjà utilisé : il faut en créer un nouveau sur la page de la classe." };
      if (r.status === 400) return { ok: false, error: "Le code est mal tapé : 8 caractères, sans 0, O, 1 ni I." };
      if (r.status === 429) return { ok: false, error: "Trop d'essais. Réessayer dans quelques minutes." };
      if (r.status === 0) return { ok: false, error: "Pas de connexion. Réessayer quand le réseau revient." };
      return { ok: false, error: "Le serveur ne répond pas comme prévu. Réessayer plus tard." };
    });
  }

  /** The classes of this post (GET /devices/me/classrooms), by name. null: not a class post, or no answer yet.
      @returns {Promise<DeviceClassroom[] | null>} */
  function refreshClassrooms() {
    var store = readStore();
    if (!available || !store.paired || !store.shared) { deviceClassrooms = null; return Promise.resolve(null); }
    return request("GET", "/devices/me/classrooms").then(function (r) {
      if (r.status === 401) { forgetAll(); return null; }
      if (r.status !== 200 || !Array.isArray(r.body)) return deviceClassrooms;
      deviceClassrooms = r.body.filter(validClassroom).map(classroomOf).sort(byName);
      return deviceClassrooms;
    });
  }

  /** A pupil picks its name in the list of its class and types its own code: the game opens as after an unlock.
      @param {string} classroomId @param {string} childId @param {string} pin @returns {Promise<SyncPairResult>} */
  function unlockPupil(classroomId, childId, pin) {
    var path = "/devices/me/classrooms/" + classroomId + "/children/" + childId + "/unlock";
    return sendBefore(childId).then(function () { return request("POST", path, { pin: pin }); }).then(function (r) {
      if (r.status === 200 && r.body && r.body.child && r.body.child.id === childId) {
        var id = opened(r.body.child, r.body.save || null);
        if (!id) return { ok: false, error: "Trop de joueurs sur cet appareil (50 maximum)." };
        var unlocked = /** @type {string} */ (id);
        return sync(unlocked).then(function () { return { ok: true, profileId: unlocked }; });
      }
      var blocked = r.status === 403 && r.body && (r.body.type === "/problems/pupil-blocked" || r.body.attemptsLeft === 0);
      if (blocked) {
        return refreshClassrooms().then(function () {
          return { ok: false, attemptsLeft: 0, blocked: true, error: "Code faux trop de fois : tu es bloqué. Demande à ton enseignant de choisir un nouveau code avec toi." };
        });
      }
      if (r.status === 403 && r.body && typeof r.body.attemptsLeft === "number") return { ok: false, attemptsLeft: r.body.attemptsLeft, error: wrongCode(r.body.attemptsLeft) };
      if (r.status === 409) return { ok: false, error: "Tu n'as pas encore de code : demande à ton enseignant de le choisir avec toi." };
      if (r.status === 404) {
        var gone = playerOf(childId);
        if (gone) wipeOrUnlink(gone); // out of the class or of this post: its copy here goes too
        return refreshClassrooms().then(function () { return { ok: false, error: "Tu n'es plus dans cette classe sur ce poste." }; });
      }
      return unlockError(r);
    });
  }

  /** @param {number} left @returns {string} */
  function wrongCode(left) {
    return "Code faux. Encore " + left + " essai" + (left > 1 ? "s" : "") + ".";
  }

  /** The child is no longer linked to this device: shared post, the local copy is deleted (the server will never take
      it); family device, the player stays without its link. @param {string} id */
  function wipeOrUnlink(id) {
    if (readStore().shared) wipe([id], true); else setLink(id, null);
  }

  /** « Terminer ma session »: the copy is written, then the server locks; on a shared post the local copy is deleted,
      unless it could not be sent. @returns {Promise<SyncEndResult>} */
  function endSession() {
    var me = Engine.currentProfile(), link = me ? linkOf(me.id) : null;
    if (timer) { clearTimeout(timer); timer = null; timerId = null; }
    var first = me && link ? sync(me.id) : Promise.resolve();
    return first.then(function () { return request("POST", "/devices/me/lock"); }).then(function (r) {
      if (r.status === 401) { forgetAll(); return /** @type {SyncEndResult} */ ("ended"); }
      // locked here even when the server did not answer (offline): its own unlock ends after 10 min without a write
      Object.keys(unlockedUntil).forEach(function (k) { delete unlockedUntil[k]; });
      if (deviceChildren) deviceChildren = deviceChildren.map(function (c) { return Object.assign({}, c, { unlocked: false }); });
      var kept = me && link && readStore().shared ? wipe([me.id]) : [];
      var result = /** @type {SyncEndResult} */ (kept.length ? "kept" : "ended");
      setStatus("off");
      return r.status === 204 ? refreshDevice().then(function () { return result; }) : result;
    });
  }

  /** « Retirer mon profil de cet appareil » (the unlocked child). @param {string} id @returns {Promise<boolean>} */
  function removeChild(id) {
    var link = linkOf(id);
    if (!link) return Promise.resolve(false);
    var childId = link.childId;
    return sync(id).then(function () { return request("DELETE", "/devices/me/children/" + childId); }).then(function (r) {
      if (r.status !== 204 && r.status !== 401) return false;
      delete unlockedUntil[childId];
      wipeOrUnlink(id);
      setStatus("off");
      return refreshDevice().then(function () { return true; });
    });
  }

  /** « Oublier cet appareil » (family device): every child unlinked, the players stay here. @returns {Promise<boolean>} */
  function forgetDevice() {
    return request("DELETE", "/devices/me").then(function (r) {
      if (r.status !== 204 && r.status !== 401) return false;
      writeLinks({}, { paired: false, shared: false });
      clearEvents();
      if (window.Received) window.Received.clear();
      deviceChildren = null;
      setStatus("off");
      return true;
    });
  }

  /** Minutes left before the current player is locked (null: no code asked here). */
  function minutesLeft() {
    var me = Engine.currentProfile(), link = me ? linkOf(me.id) : null;
    if (!link || !asksPin(link.childId) || !unlockedUntil[link.childId]) return null;
    return Math.max(0, Math.ceil((unlockedUntil[link.childId] - Date.now()) / 60000));
  }

  /** The current player's unlock is over (10 min without a write): its session ends here as on the server.
      @returns {boolean} true when it just ended */
  function checkExpiry() {
    var left = minutesLeft();
    if (left === null || left > 0) return false;
    var me = /** @type {Profile} */ (Engine.currentProfile()), link = /** @type {SyncLink} */ (linkOf(me.id));
    delete unlockedUntil[link.childId];
    if (deviceChildren) deviceChildren = deviceChildren.map(function (c) { return c.id === link.childId ? Object.assign({}, c, { unlocked: false }) : c; });
    if (readStore().shared) wipe([me.id]);
    setStatus("locked");
    return true;
  }

  /* ---------- the events: mistakes and sessions of a linked player (step 5c) ---------- */

  /** @returns {Record<string, GameEvent[]>} */
  function readEvents() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(EVENTS_KEY) || "null");
      return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    } catch (e) { return {}; }
  }
  /** @param {Record<string, GameEvent[]>} all */
  function writeEvents(all) {
    try { window.localStorage.setItem(EVENTS_KEY, JSON.stringify(all)); } catch (e) { /* storage full: the events are lost */ }
  }
  /** @param {string} id @returns {GameEvent[]} */
  function eventsOf(id) {
    var list = readEvents()[id];
    return Array.isArray(list) ? list : [];
  }
  function clearEvents() {
    try { window.localStorage.removeItem(EVENTS_KEY); } catch (e) { /* nothing stored */ }
  }
  /** @param {string} id @param {GameEvent[]} list */
  function setEvents(id, list) {
    var all = readEvents();
    if (list.length) all[id] = list.slice(-MAX_EVENTS); else delete all[id];
    writeEvents(all);
  }

  /** A random UUID v4 (crypto.randomUUID is too recent for the oldest browsers of the game). */
  function uuid() {
    var b = new Uint8Array(16);
    window.crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    var h = Array.prototype.map.call(b, function (/** @type {number} */ x) { return (x + 0x100).toString(16).slice(1); }).join("");
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
  }

  /** @param {string} id @param {GameEvent} event */
  function queue(id, event) {
    if (!available || !linkOf(id)) return; // nothing is kept for a player that is not linked
    setEvents(id, eventsOf(id).concat([event]));
  }

  /** A wrong answer: the chapter, the exercise (its UUID in the pack) and the answer given.
      @param {string} id @param {string} pack @param {string} exercise @param {string} given */
  function recordMistake(id, pack, exercise, given) {
    if (!UUID.test(String(exercise)) || !given) return;
    queue(id, { id: uuid(), type: "mistake", at: new Date().toISOString(), pack: pack, exercise: exercise, given: Array.from(String(given)).slice(0, 300).join("") });
  }

  /** A world played, from its start to its end (finished, lost or left), with the exercises answered and those right
      at the first try (for the parents: where the child succeeds, where it struggles).
      @param {string} id @param {string} pack @param {string} world @param {number} startedAt @param {number} endedAt
      @param {number} answered @param {number} correct */
  function recordSession(id, pack, world, startedAt, endedAt, answered, correct) {
    var seconds = Math.min(14400, Math.round((endedAt - startedAt) / 1000));
    if (!(seconds >= 1)) return;
    var n = Math.max(0, Math.min(500, Math.floor(answered) || 0));
    queue(id, { id: uuid(), type: "session", at: new Date(startedAt).toISOString(), pack: pack, world: world, seconds: seconds,
      answered: n, correct: Math.max(0, Math.min(n, Math.floor(correct) || 0)) });
  }

  /** The events of a batch the server refused (400, violations « events[3].given »); all of them when it does not say
      which. @param {GameEvent[]} batch @param {any} body @returns {GameEvent[]} */
  function refusedEvents(batch, body) {
    var violations = body && Array.isArray(body.violations) ? body.violations : [];
    /** @type {number[]} */
    var at = [];
    violations.forEach(function (/** @type {any} */ v) {
      var m = /^events\[(\d+)\]/.exec(String(v && v.field));
      if (m && Number(m[1]) < batch.length) at.push(Number(m[1]));
    });
    return at.length ? batch.filter(function (e, i) { return at.indexOf(i) !== -1; }) : batch;
  }

  /** Send the waiting events by batches; each batch received (202) leaves the queue. A refused event (400) leaves it
      too, without the valid ones of its batch. @param {string} id @param {string} childId @returns {Promise<void>} */
  function flush(id, childId) {
    var batch = eventsOf(id).slice(0, BATCH);
    if (!batch.length) return Promise.resolve();
    return request("POST", "/children/" + childId + "/events", { events: batch }).then(function (r) {
      if (r.status === 401) { forgetAll(); return; }
      if (r.status !== 202 && r.status !== 400) return; // locked, offline, too many requests: sent next time
      if (r.status === 400) { console.error("Events refused by the server", r.body); batch = refusedEvents(batch, r.body); } // never sent again
      var sent = batch.map(function (e) { return e.id; });
      setEvents(id, eventsOf(id).filter(function (e) { return sent.indexOf(e.id) === -1; }));
      return flush(id, childId);
    });
  }

  /** The grade book of a child for the current school year (GET /devices/me/children/{id}/grades), read each time,
      never kept: on a family device only, the child linked and unlocked. « locked »: the server locked the child (its
      unlock ended or another child unlocked), the code is asked again; « unavailable »: before 6e, a shared post,
      a child no longer on this device; « offline »: no answer; « error »: any other answer, or a refusal that the
      device list, not read again or still saying unlocked, does not explain (the child may try again).
      @param {string} childId @returns {Promise<GradeBookResult>} */
  function grades(childId) {
    if (!available || !/^[0-9a-f-]{36}$/.test(childId)) return Promise.resolve({ ok: false, reason: "unavailable" });
    return request("GET", "/devices/me/children/" + childId + "/grades").then(function (r) {
      if (r.status === 200 && r.body && typeof r.body === "object" && Array.isArray(r.body.subjects) && Array.isArray(r.body.grades) && Array.isArray(r.body.overall)) {
        return { ok: true, book: /** @type {GradeBook} */ (r.body) };
      }
      if (r.status === 401) { forgetAll(); return { ok: false, reason: "unavailable" }; }
      if (r.status === 403) {
        var before = deviceChildren;
        return refreshDevice().then(function (list) {
          // the same list: not read again (no answer), so no conclusion from it
          if (list === before && readStore().paired) return /** @type {GradeBookResult} */ ({ ok: false, reason: "error" });
          var child = (list || []).filter(function (c) { return c.id === childId; })[0];
          if (!child) return /** @type {GradeBookResult} */ ({ ok: false, reason: "unavailable" });
          // still unlocked for the server that just refused: a shared post, or a list already out of date
          if (child.unlocked) return /** @type {GradeBookResult} */ ({ ok: false, reason: readStore().shared ? "unavailable" : "error" });
          var cur = Engine.currentProfile(), link = cur ? linkOf(cur.id) : null;
          if (link && link.childId === childId) setStatus("locked");
          return /** @type {GradeBookResult} */ ({ ok: false, reason: "locked" });
        });
      }
      if (r.status === 404 || r.status === 409) return { ok: false, reason: "unavailable" };
      return { ok: false, reason: r.status === 0 ? "offline" : "error" };
    });
  }

  /** @type {SyncApi} */
  var Sync = {
    PIN_EMOJI: PIN_EMOJI,
    detect: detect,
    available: function () { return available; },
    status: function () { return status; },
    onStatus: function (cb) { listeners.push(cb); },
    isLinked: function (id) { return !!linkOf(id); },
    childOf: function (id) { var l = linkOf(id); return l ? l.childId : null; },
    pair: pair,
    cardPinKind: cardPinKind,
    sync: sync,
    isShared: function () { return readStore().shared; },
    deviceChildren: function () { return deviceChildren ? deviceChildren.slice() : null; },
    refreshDevice: refreshDevice,
    asksPin: function (profileId) { var l = linkOf(profileId); return !!l && asksPin(l.childId); },
    playerOf: playerOf,
    unlock: unlock,
    isPaired: function () { return readStore().paired; },
    typedCode: typedCode,
    prepareClassPost: prepareClassPost,
    classrooms: function () { return deviceClassrooms ? deviceClassrooms.slice() : null; },
    refreshClassrooms: refreshClassrooms,
    unlockPupil: unlockPupil,
    endSession: endSession,
    removeChild: removeChild,
    forgetDevice: forgetDevice,
    minutesLeft: minutesLeft,
    checkExpiry: checkExpiry,
    recordMistake: recordMistake,
    recordSession: recordSession,
    pendingEvents: function (profileId) { return eventsOf(profileId).length; },
    grades: grades,
    /** Used by the unit tests only. */
    _reset: function () { deviceChildren = null; deviceClassrooms = null; unlockedUntil = {}; available = false; started = false; status = "off"; listeners = []; lastSync = {}; running = {}; edits = {}; if (timer) clearTimeout(timer); timer = null; timerId = null; },
    /** Used by the unit tests only. */
    _keepAlive: keepAlive
  };
  window.Sync = Sync;
})();
