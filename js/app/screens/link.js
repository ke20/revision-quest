// @ts-check
/* Révision Quest — Link a player to a parent account (js/core/sync.js), and the sync status of the player. Only
   shown when the game is served by a Révision Quest server (Sync.available()). */
import { Sound } from "../ui/sound.js";
import { each, modal, qs, toast } from "../ui/ui.js";
import { E } from "../ui/util.js";

/** The words of each status, shown on the home screen of a linked player. @type {Record<SyncStatus, string>} */
export const SYNC_LABELS = {
  off: "",
  syncing: "🔄 Synchronisation…",
  ok: "☁️ Sauvegardé sur le compte",
  pending: "⏳ En attente d'envoi",
  offline: "📴 Hors ligne : envoi plus tard",
  locked: "🔒 Profil verrouillé sur cet appareil",
  unlinked: "🔗 Plus relié au compte",
  error: "⚠️ Synchronisation impossible"
};

/** The status line of the home screen (empty when the player is not linked). @param {Profile} me */
export function syncChipHtml(me) {
  if (!Sync.available() || !Sync.isLinked(me.id)) return "";
  return '<p class="sync-chip" aria-live="polite">' + E(SYNC_LABELS[Sync.status()] || "") + "</p>";
}

Sync.onStatus(function (status) {
  each(document, ".sync-chip", /** @param {HTMLElement} chip */ function (chip) { chip.textContent = SYNC_LABELS[status] || ""; });
  if (status === "unlinked") toast("🔗 Cet appareil n'est plus relié au compte parent.");
});

/** Players of this device not linked yet. @returns {Profile[]} */
function unlinkedPlayers() {
  return Engine.profiles().filter(function (p) { return !Sync.isLinked(p.id); });
}

/* ---------- the QR code of a child's login card: …/#carte=<secret> ---------- */

export let CARD_PARAM = "carte";

/** The secret of a login card opened from its QR code, taken out of the address; "" for a damaged link, null without
    one. After "#" the secret never reaches the server in the address: it is only sent with the child's code. */
export function takeCardSecret() {
  var m = new RegExp("^#" + CARD_PARAM + "=(.*)$").exec(location.hash || "");
  if (!m) return null;
  try { history.replaceState(history.state, "", String(location.href).split("#")[0]); } catch (e) { /* ignore */ }
  return /^[A-Za-z0-9_-]{32,64}$/.test(m[1]) ? m[1] : "";
}

/** This device can become a class post: not linked yet, or already a shared post (a family device: never). */
export function canBeClassPost() {
  return Sync.available() && (!Sync.isPaired() || Sync.isShared());
}

/** « Relier à un compte parent »: a parent's code, or the child's card and code. after(profileId) once linked.
    card: the secret of a scanned card (the dialog opens on the card, with nothing to type but the child's code).
    onPost: given, the dialog also prepares a class post with a teacher's code (onPost() once ready); postOnly: the
    dialog opens on that only.
    @param {(profileId: string) => void} after @param {string} [card] @param {() => void} [onPost] @param {boolean} [postOnly] */
export function showLinkDialog(after, card, onPost, postOnly) {
  var me = Engine.currentProfile();
  var players = unlinkedPlayers();
  var chosen = me && !Sync.isLinked(me.id) ? me.id : players.length ? players[0].id : "";
  var scanned = !!card;
  var post = !!onPost && canBeClassPost();
  var first = post && postOnly ? "post" : scanned ? "card" : "code";
  var who = '<div class="field-label">Pour quel joueur ?</div><div class="link-who" role="radiogroup" aria-label="Joueur à relier">' +
    players.map(function (p) {
      var on = p.id === chosen;
      return '<button type="button" class="seg-btn' + (on ? " on" : "") + '" data-who="' + E(p.id) + '" role="radio" aria-checked="' + on + '">' + E(p.avatar) + " " + E(p.name) + "</button>";
    }).join("") +
    '<button type="button" class="seg-btn' + (chosen ? "" : " on") + '" data-who="" role="radio" aria-checked="' + !chosen + '">➕ Nouveau joueur</button></div>';
  /** @param {string} mode @param {string} label */
  var modeBtn = function (mode, label) {
    var on = mode === first;
    return '<button type="button" class="seg-btn' + (on ? " on" : "") + '" data-mode="' + mode + '" aria-pressed="' + on + '">' + label + "</button>";
  };
  /** @param {string} mode */
  var title = function (mode) { return mode === "post" ? "🏫 Poste de classe" : "🔗 Relier à un compte parent"; };
  var notPost = first === "post" ? " hidden" : "";
  modal('<h3 data-title>' + title(first) + "</h3>" +
    '<div class="link-child"' + notPost + '><p class="field-help">Ta progression sera gardée sur le compte de tes parents, et tu la retrouveras sur tes autres appareils.</p>' +
    who + "</div>" +
    '<div class="seg link-mode" role="group" aria-label="Avec quoi ?"' + (post && postOnly ? " hidden" : "") + ">" + modeBtn("code", "Code d'un parent") + modeBtn("card", "Ma carte") +
      (post ? modeBtn("post", "🏫 Poste de classe") : "") + "</div>" +
    '<div data-for="code"' + (first === "code" ? "" : " hidden") + '><label class="field-label" for="link-code">Code donné par ton parent (8 caractères)</label>' +
      '<input id="link-code" class="text-input" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : K7MP4QXR" /></div>' +
    '<div data-for="card"' + (first === "card" ? "" : " hidden") + ">" +
      (scanned ? '<p class="link-scanned">🪪 Carte scannée</p>' : "") +
      '<div' + (scanned ? " hidden" : "") + '><label class="field-label" for="link-card">Code de ta carte (8 caractères)</label>' +
      '<input id="link-card" class="text-input" type="text" maxlength="200" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : B4WT9KHE" /></div>' +
      '<div class="field-label">Ton code secret, c\'est…</div>' +
      '<div class="seg link-pad" role="group" aria-label="Sorte de code">' +
        '<button type="button" class="seg-btn" data-pad="emoji" aria-pressed="false">🐶 Des images</button>' +
        '<button type="button" class="seg-btn" data-pad="digits" aria-pressed="false">🔢 Des chiffres</button>' +
        '<button type="button" class="seg-btn" data-pad="mixed" aria-pressed="false">🔤 Des lettres et des chiffres</button>' +
      "</div>" +
      '<div class="pin-pad"></div></div>' +
    (post ? '<div data-for="post"' + (first === "post" ? "" : " hidden") + ">" +
      '<p class="field-help">Pour l\'enseignant : le code de poste se crée sur la page de la classe, dans l\'espace enseignant. ' +
      "Les élèves de la classe ouvriront ensuite leur partie ici : leur nom dans la liste, puis leur code. Un poste peut servir à plusieurs classes.</p>" +
      '<label class="field-label" for="link-post">Code de poste (8 caractères)</label>' +
      '<input id="link-post" class="text-input" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : K7MP4QXR" />' +
      (Sync.isPaired() ? "" : '<label class="field-label" for="link-label">Nom du poste <small>(facultatif)</small></label>' +
        '<input id="link-label" class="text-input" type="text" maxlength="40" autocomplete="off" placeholder="Ex : Salle info, poste 3" />') +
      "</div>" : "") +
    '<label class="check-row link-child"' + notPost + '><input type="checkbox" id="link-shared" /> <span>Poste partagé (école, CDI…)</span></label>' +
    '<div class="field-error" aria-live="polite"></div>' +
    '<div class="modal-actions"><button class="btn btn-ghost" data-act="no">Annuler</button>' +
    '<button class="btn btn-primary" data-act="yes">' + (first === "post" ? "Préparer le poste" : "Relier") + "</button></div>",
    function (m, close) {
      var mode = first, err = qs(m, ".field-error"), yes = /** @type {HTMLButtonElement} */ (qs(m, '[data-act="yes"]'));
      /** @type {PinPad | null} */
      var pad = null;
      /** @param {string} id */
      var input = function (id) { return /** @type {HTMLInputElement} */ (qs(m, "#" + id)); };
      if (card) input("link-card").value = card;
      each(m, "[data-who]", /** @param {HTMLElement} b */ function (b) {
        b.onclick = function () {
          Sound.tap();
          chosen = b.getAttribute("data-who") || "";
          each(m, "[data-who]", /** @param {HTMLElement} x */ function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-checked", on ? "true" : "false"); });
        };
      });
      each(m, "[data-mode]", /** @param {HTMLElement} b */ function (b) {
        b.onclick = function () {
          Sound.tap();
          mode = b.getAttribute("data-mode") || "code";
          each(m, "[data-mode]", /** @param {HTMLElement} x */ function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
          each(m, "[data-for]", /** @param {HTMLElement} x */ function (x) { x.hidden = x.getAttribute("data-for") !== mode; });
          each(m, ".link-child", /** @param {HTMLElement} x */ function (x) { x.hidden = mode === "post"; });
          qs(m, "[data-title]").textContent = title(mode);
          yes.textContent = mode === "post" ? "Préparer le poste" : "Relier";
          err.textContent = "";
        };
      });
      // the kind of the child's code is not known before linking: the child picks its keypad
      each(m, "[data-pad]", /** @param {HTMLElement} b */ function (b) {
        b.onclick = function () {
          Sound.tap();
          each(m, "[data-pad]", /** @param {HTMLElement} x */ function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
          var holder = qs(m, ".pin-pad");
          var kind = b.getAttribute("data-pad") || "mixed";
          holder.innerHTML = keypadHtml(kind);
          pad = bindKeypad(holder, kind, function () { err.textContent = ""; }, null);
          err.textContent = "";
        };
      });
      qs(m, '[data-act="no"]').onclick = close;
      /** A teacher's post code: the class is added to this post. */
      function preparePost() {
        var code = Sync.typedCode(input("link-post").value);
        if (!input("link-post").value.trim()) { err.textContent = "Taper le code de poste."; return; }
        if (!code) { err.textContent = "Le code est mal tapé : 8 caractères, sans 0, O, 1 ni I."; return; }
        var label = m.querySelector("#link-label") ? input("link-label").value.trim() : "";
        yes.disabled = true;
        err.textContent = "";
        Sync.prepareClassPost(code, label).then(function (res) {
          yes.disabled = false;
          if (!res.ok || !res.classroom) { err.textContent = res.error || ""; Sound.wrong(); return; }
          close();
          Sound.levelUp();
          toast("<span>🏫 Poste prêt pour la classe <b>" + E(res.classroom.name) + "</b> !</span>");
          if (onPost) onPost();
        });
      }
      yes.onclick = function () {
        if (mode === "post") { preparePost(); return; }
        var fields = mode === "card"
          ? { card: input("link-card").value.trim(), pin: pad ? pad.value() : "" }
          : { pairingCode: input("link-code").value.trim() };
        if (mode === "card" && !fields.card) { err.textContent = "Tape le code de ta carte."; return; }
        if (mode === "card" && !fields.pin) { err.textContent = "Tape ton code secret."; return; }
        if (mode !== "card" && !fields.pairingCode) { err.textContent = "Tape le code."; return; }
        yes.disabled = true;
        err.textContent = "";
        Sync.pair(Object.assign(fields, { shared: input("link-shared").checked }), chosen || null).then(function (res) {
          yes.disabled = false;
          if (!res.ok || !res.profileId) { err.textContent = res.error || ""; if (pad) pad.clear(); Sound.wrong(); return; }
          close();
          Sound.levelUp();
          var p = Engine.currentProfile();
          toast("<span>🔗 " + (p ? E(p.avatar) + " <b>" + E(p.name) + "</b> est relié" : "Relié") + " au compte parent !</span>");
          after(res.profileId);
        });
      };
      if (first === "post") input("link-post").focus();
      else if (!scanned) input("link-code").focus();
    });
}

/* ---------- the child's code: one keypad per kind (pictures at CP / CE1, digits, letters and digits) ---------- */

/** @typedef {{ value: () => string, clear: () => void }} PinPad */

/** Pictures expected: 2 or 3 for a known kind, 1 to 3 for "emoji" (a card: the kind is not known). @param {string} kind */
function picturesOf(kind) { return kind === "emoji2" ? 2 : kind === "emoji3" || kind === "emoji" ? 3 : 0; }

/** The keypad of a kind of code (PinKind, or "emoji"). @param {string} kind */
function keypadHtml(kind) {
  var size = picturesOf(kind);
  var erase = '<div class="pin-erase"><button type="button" class="btn btn-ghost btn-small" data-act="erase">⌫ Effacer</button></div>';
  if (size) {
    return '<div class="pin-slots" aria-live="polite">' + Array(size + 1).join('<span class="pin-slot"></span>') + "</div>" +
      '<div class="pin-grid">' + Sync.PIN_EMOJI.map(function (e) { return '<button type="button" class="pin-key" data-pin="' + E(e) + '" aria-label="' + E(e) + '">' + E(e) + "</button>"; }).join("") + "</div>" + erase;
  }
  if (kind === "digits") {
    return '<div class="pin-slots pin-dots" aria-live="polite"></div><div class="pin-grid pin-digits">' +
      ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", ""].map(function (d) { return d ? '<button type="button" class="pin-key" data-pin="' + d + '">' + d + "</button>" : "<span></span>"; }).join("") + "</div>" + erase;
  }
  return '<label class="field-label" for="pin-text">Ton code (lettres et chiffres)</label><input id="pin-text" class="text-input" type="password" maxlength="20" autocomplete="off" autocapitalize="none" spellcheck="false" />';
}

/** Wires the keypad drawn by keypadHtml(kind) in node. onKey on each key; full() once a known number of pictures is
    typed (null: never, the child presses a button). @param {HTMLElement} node @param {string} kind
    @param {() => void} onKey @param {(() => void) | null} full @returns {PinPad} */
function bindKeypad(node, kind, onKey, full) {
  /** @type {string[]} */
  var typed = [];
  var size = picturesOf(kind), text = /** @type {HTMLInputElement | null} */ (node.querySelector("#pin-text"));
  function draw() {
    if (size) each(node, ".pin-slot", /** @param {HTMLElement} s @param {number} i */ function (s, i) { s.textContent = typed[i] || ""; s.classList.toggle("on", i < typed.length); });
    else if (kind === "digits") qs(node, ".pin-dots").textContent = typed.map(function () { return "●"; }).join(" ");
  }
  var pad = {
    value: function () { return text ? text.value.trim() : typed.join(""); },
    clear: function () { typed = []; draw(); if (text) text.value = ""; }
  };
  each(node, ".pin-key", /** @param {HTMLElement} b */ function (b) {
    b.onclick = function () {
      if ((size && typed.length >= size) || typed.length >= 6) return;
      Sound.tap(); onKey();
      typed.push(b.getAttribute("data-pin") || "");
      draw();
      if (full && size && typed.length === size) full();
    };
  });
  var erase = node.querySelector('[data-act="erase"]');
  if (erase) /** @type {HTMLElement} */ (erase).onclick = function () { typed.pop(); draw(); };
  if (text) text.focus();
  return pad;
}

/** The keypad of a code, then play. attempt(pin) asks the server; after(profileId) once open; ended() when the
    dialog closes because of too many wrong codes (its message is shown as a toast).
    @param {string} titleHtml @param {string} kind @param {(pin: string) => Promise<SyncPairResult>} attempt
    @param {(profileId: string) => void} after @param {() => void} [ended] */
function codeDialog(titleHtml, kind, attempt, after, ended) {
  var auto = kind === "emoji2" || kind === "emoji3";
  modal("<h3>" + titleHtml + '</h3><p class="field-help">Tape ton code secret pour jouer.</p>' +
    '<div class="pin-pad">' + keypadHtml(kind) + "</div>" +
    '<div class="field-error" aria-live="polite"></div>' +
    '<div class="modal-actions"><button class="btn btn-ghost" data-act="no">Annuler</button>' +
    '<button class="btn btn-primary" data-act="yes"' + (auto ? " hidden" : "") + '>Valider</button></div>',
    function (m, close) {
      var err = qs(m, ".field-error"), busy = false;
      function send() {
        var pin = pad.value();
        if (!pin || busy) return;
        busy = true;
        attempt(pin).then(function (res) {
          busy = false;
          if (res.ok && res.profileId) { close(); Sound.levelUp(); after(res.profileId); return; }
          pad.clear();
          err.textContent = res.error || ""; Sound.wrong();
          if (res.attemptsLeft === 0) { close(); toast("🔒 " + E(res.error || "")); if (ended) ended(); }
        });
      }
      var pad = bindKeypad(qs(m, ".pin-pad"), kind, function () { err.textContent = ""; }, send);
      qs(m, '[data-act="yes"]').onclick = send;
      qs(m, '[data-act="no"]').onclick = close;
      var text = m.querySelector("#pin-text");
      if (text) /** @type {HTMLElement} */ (text).onkeydown = function (e) { if (e.key === "Enter") send(); };
    });
}

/** Type the code of a child on this device, then play (a child opened from a class list goes back through it).
    after(profileId) once unlocked. @param {DeviceChild} child @param {(profileId: string) => void} after
    @param {() => void} [ended] */
export function showPinDialog(child, after, ended) {
  var room = child.classroomId;
  codeDialog(E(child.avatar) + " " + E(child.pseudo), child.pinKind, function (pin) {
    return room ? Sync.unlockPupil(room, child.id, pin) : Sync.unlock(child.id, pin);
  }, after, ended);
}

/** A pupil of a class post: its name in the list (never its pseudo), then its own code.
    @param {DeviceClassroom} room @param {ClassPupil} pupil @param {(profileId: string) => void} after
    @param {() => void} [ended] */
export function showPupilPinDialog(room, pupil, after, ended) {
  codeDialog("🏫 " + E(pupil.displayName), pupil.pinKind, function (pin) { return Sync.unlockPupil(room.id, pupil.childId, pin); }, after, ended);
}

/** The children of this device the server knows and this browser has no player for (shared post: wiped at the end
    of each session). A pupil opened from a class list is not here: it comes back through that list.
    @returns {DeviceChild[]} */
export function absentChildren() {
  return (Sync.deviceChildren() || []).filter(function (c) { return !c.classroomId && !Sync.playerOf(c.id); });
}

/** The device child of a linked local player, or null. @param {string} profileId @returns {DeviceChild | null} */
export function deviceChildOf(profileId) {
  return (Sync.deviceChildren() || []).filter(function (c) { return Sync.playerOf(c.id) === profileId; })[0] || null;
}

/** Home: minutes left and « Terminer ma session », where this player types its code. @param {Profile} me */
export function sessionHtml(me) {
  if (!Sync.available() || !Sync.asksPin(me.id)) return "";
  var left = Sync.minutesLeft();
  return '<div class="session-row"><span class="session-left">🔓 ' + (left === null ? "Session ouverte" : "Encore " + left + " min sans jouer") + "</span>" +
    '<button class="btn btn-ghost btn-small" data-act="endsession">🚪 Terminer ma session</button></div>';
}
