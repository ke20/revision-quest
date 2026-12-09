/* Engine API: the copy of a player sent to the server, and the server's copy merged back (js/core/sync.js). */
// @ts-check
(/** @param {EngineParts} E */ function (E) {
  "use strict";

  var ALLOWED_AVATARS = E.ALLOWED_AVATARS, validGrade = E.validGrade, cleanName = E.cleanName,
    normalizeProfile = E.normalizeProfile, mergeProfile = E.mergeProfile, suffixName = E.suffixName,
    findProfile = E.findProfile, current = E.current, save = E.save, saveListeners = E.saveListeners;

  /** @param {Profile} p @returns {ProfileSave} the progress of a player, without its identity (oas ProfileSave) */
  function copyOf(p) {
    if (p === current()) p.state = E.state;
    return JSON.parse(JSON.stringify({ createdAt: p.createdAt, epoch: p.epoch, settings: p.settings, settingsAt: p.settingsAt, state: p.state }));
  }

  /** JSON with the keys of every object sorted: PostgreSQL (jsonb) gives them back in its own order.
      @param {unknown} x @returns {string} */
  function stable(x) {
    if (Array.isArray(x)) return "[" + x.map(stable).join(",") + "]";
    if (x && typeof x === "object") {
      var o = /** @type {Record<string, unknown>} */ (x);
      return "{" + Object.keys(o).sort().map(function (k) { return JSON.stringify(k) + ":" + stable(o[k]); }).join(",") + "}";
    }
    return JSON.stringify(x);
  }

  /** @param {Profile} next */
  function replace(next) {
    E.db.profiles = E.db.profiles.map(function (q) { return q.id === next.id ? next : q; });
    if (E.db.currentId === next.id) E.state = next.state;
  }

  E.apiSync = {
    saveCopy: function (id) {
      var p = findProfile(id);
      return p ? copyOf(p) : null;
    },

    /** The server's copy (untrusted: normalized first) merged into the player, as between two tabs. */
    mergeCopy: function (id, data) {
      var p = findProfile(id);
      if (!p || !data || typeof data !== "object") return false;
      if (p === current()) p.state = E.state;
      var other = normalizeProfile(Object.assign({}, data, { id: p.id, name: p.name, avatar: p.avatar }));
      if (!other) return false;
      if (E.session && E.db.currentId === p.id) return false; // never during a world: the next sync merges it
      replace(mergeProfile(p, other));
      save();
      return true;
    },

    /** Same copy as the server's (nothing to send)? Both normalized the same way before comparing. */
    sameCopy: function (id, data) {
      var p = findProfile(id);
      var other = p && data && typeof data === "object" ? normalizeProfile(Object.assign({}, data, { id: p.id, name: p.name, avatar: p.avatar })) : null;
      return !!(p && other) && stable(copyOf(p)) === stable(copyOf(/** @type {Profile} */ (other)));
    },

    /** Name, avatar and class chosen by a parent on the server. A name already used here gets « (2) ». */
    setIdentity: function (id, name, avatar, grade) {
      var p = findProfile(id);
      if (!p) return null;
      var base = cleanName(name).slice(0, 20), n = 2, next = base;
      while (next && E.db.profiles.some(function (q) { return q.id !== id && q.name.toLowerCase() === next.toLowerCase(); })) next = suffixName(base, n++);
      if (next) p.name = next;
      if (ALLOWED_AVATARS.indexOf(avatar) !== -1) p.avatar = avatar;
      if (grade && validGrade(grade) && p.settings.grade !== grade) {
        p.settings = Object.assign({}, p.settings, { grade: grade });
        p.settingsAt = Math.max(Date.now(), (p.settingsAt || 0) + 1);
      }
      save();
      return p;
    },

    onSave: function (cb) { saveListeners.push(cb); }
  };
})(window.EngineParts = window.EngineParts || /** @type {EngineParts} */ ({}));
