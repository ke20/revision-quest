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

/** « Me connecter avec ma carte » on the home screen of a player not linked yet (only with a server). @param {Profile} me */
export function connectHtml(me) {
  if (!Sync.available() || Sync.isLinked(me.id)) return "";
  return '<button class="btn btn-ghost btn-small link-connect" data-act="link">🪪 Me connecter avec ma carte</button>';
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
    one. After "#" the secret never reaches the server in the address: it is sent in a request body only, alone to ask
    the kind of the child's code (Sync.cardPinKind), then with that code to link. */
export function takeCardSecret() {
  var m = new RegExp("^#" + CARD_PARAM + "=(.*)$").exec(location.hash || "");
  if (!m) return null;
  try { history.replaceState(history.state, "", String(location.href).split("#")[0]); } catch (e) { /* ignore */ }
  return /^[A-Za-z0-9_-]{32,64}$/.test(m[1]) ? m[1] : "";
}

/* ---------- « Relier cet appareil-ci » from the parents' space: …/#relier=<one-time code> ---------- */

export let PAIRING_PARAM = "relier";

/** The one-time code of a parent opened from the parents' space, taken out of the address; "" for a damaged link,
    null without one. @returns {string | null} */
export function takePairingCode() {
  var m = new RegExp("^#" + PAIRING_PARAM + "=(.*)$").exec(location.hash || "");
  if (!m) return null;
  try { history.replaceState(history.state, "", String(location.href).split("#")[0]); } catch (e) { /* ignore */ }
  return Sync.typedCode(m[1]) || "";
}

/** This device can become a class post: not linked yet, or already a shared post (a family device: never). */
export function canBeClassPost() {
  return Sync.available() && (!Sync.isPaired() || Sync.isShared());
}

/** « Me connecter avec ma carte »: the child's card and code, or a parent's code, one step at a time. after(profileId)
    once linked. card: the secret of a scanned card (no card code to type, only the child's code). pairingCode: a
    parent's code given by the parents' space (« Relier cet appareil-ci »), already typed.
    Steps: who (which player of this device, when there is one) → how (card or parent's code; skipped for a scanned
    card, and for a parent's code already typed: straight to code) → card (its short code) → pin (the keypad of the kind of code the server gives for the card), or → code (a
    parent's code).
    @param {(profileId: string) => void} after @param {string} [card] @param {string} [pairingCode] */
export function showLinkDialog(after, card, pairingCode) {
  var players = unlinkedPlayers();
  /** the local player to link, picked at the step « who »; "" for a new one */
  var chosen = "";
  var scanned = !!card;
  var who = players.map(function (p) {
    return '<button type="button" class="btn btn-white save-btn" data-who="' + E(p.id) + '">' + E(p.avatar) + " " + E(p.name) + "</button>";
  }).join("") +
    '<button type="button" class="btn btn-white save-btn" data-who="">➕ Je n\'ai pas encore de partie ici</button>';
  modal("<h3>🪪 Me connecter</h3>" +
    '<div data-step="who" hidden><p class="field-help">Qui es-tu ? Ta partie sur cet appareil rejoindra ton compte.</p>' +
      '<div class="save-actions link-who">' + who + "</div></div>" +
    '<div data-step="how" hidden><p class="field-help">Tu retrouveras ta partie sur tous tes appareils, et tes parents verront tes progrès.</p>' +
      '<div class="save-actions">' +
        '<button type="button" class="btn btn-primary save-btn" data-how="card">🪪 J\'ai ma carte<small>La carte imprimée par tes parents</small></button>' +
        '<button type="button" class="btn btn-white save-btn" data-how="code">🔢 Mon parent m\'a donné un code<small>8 lettres et chiffres, valable 10 minutes</small></button>' +
      "</div></div>" +
    '<div data-step="card" hidden><label class="field-label" for="link-card">Le code écrit sous le QR code de ta carte</label>' +
      '<input id="link-card" class="text-input" type="text" maxlength="200" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : B4WT-9KHE" />' +
      '<p class="field-help">📷 Avec un téléphone ou une tablette, tu peux aussi scanner le QR code avec l\'appareil photo.</p></div>' +
    '<div data-step="pin" hidden>' + (scanned ? '<p class="link-scanned">🪪 Carte scannée</p>' : "") +
      '<div class="field-label">Ton code secret</div>' +
      '<div class="pin-pad"></div></div>' +
    '<div data-step="code" hidden><label class="field-label" for="link-code">Le code donné par ton parent</label>' +
      '<input id="link-code" class="text-input" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : K7MP-4QXR" />' +
      '<p class="field-help">Ton parent le crée dans son espace parents, sur ta page, et il marche 10 minutes.</p></div>' +
    '<details class="link-shared" hidden><summary>Un ordinateur de l\'école ?</summary>' +
      '<label class="check-row"><input type="checkbox" id="link-shared" /> <span>Oui, plusieurs élèves y jouent (école, CDI, médiathèque) : chacun y tape son code secret pour jouer.</span></label></details>' +
    '<div class="field-error" aria-live="polite"></div>' +
    '<div class="modal-actions"><button class="btn btn-ghost" data-act="no">Annuler</button>' +
    '<button class="btn btn-primary" data-act="yes" hidden>Suivant</button></div>',
    function (m, close) {
      var err = qs(m, ".field-error"), no = qs(m, '[data-act="no"]'), yes = /** @type {HTMLButtonElement} */ (qs(m, '[data-act="yes"]'));
      /** the steps shown so far, the last one on screen @type {string[]} */
      var path = [];
      /** the keypad of the card's code, once the server told its kind @type {PinPad | null} */
      var pad = null;
      /** the last question about a card: an older answer is ignored */
      var asked = 0;
      /** @param {string} id */
      var input = function (id) { return /** @type {HTMLInputElement} */ (qs(m, "#" + id)); };
      /** @param {string} step @param {boolean} [back] */
      var show = function (step, back) {
        if (!back) path.push(step);
        each(m, "[data-step]", /** @param {HTMLElement} x */ function (x) { x.hidden = x.getAttribute("data-step") !== step; });
        qs(m, ".link-shared").hidden = step !== "pin" && step !== "code";
        yes.hidden = step === "who" || step === "how";
        yes.disabled = false; // a question about a card left unanswered by going back leaves it usable
        yes.textContent = step === "card" ? "Suivant" : "Me connecter";
        no.textContent = path.length > 1 ? "Retour" : "Annuler";
        err.textContent = "";
        if (step === "card") input("link-card").focus();
        if (step === "code") input("link-code").focus();
      };
      // the server tells the kind of the code that goes with the card: its keypad is drawn, nothing to choose
      var toPin = function () {
        var holder = qs(m, ".pin-pad"), mine = ++asked;
        if (path[path.length - 1] !== "pin") show("pin");
        pad = null;
        holder.innerHTML = '<p class="field-help">…</p>';
        yes.disabled = true;
        yes.textContent = "Me connecter";
        Sync.cardPinKind(input("link-card").value.trim()).then(function (res) {
          if (mine !== asked || path[path.length - 1] !== "pin") return;
          yes.disabled = false;
          if (!res.ok || !res.pinKind) {
            holder.innerHTML = "";
            var error = res.error || "";
            if (res.unknown && !scanned) { path.pop(); show("card", true); }
            // a scanned card the server does not know was replaced or disabled: trying again cannot help
            else if (res.unknown) { yes.hidden = true; error = "Cette carte ne marche plus : demande une nouvelle carte à un parent."; }
            else yes.textContent = "Réessayer";
            err.textContent = error;
            Sound.wrong();
            return;
          }
          holder.innerHTML = keypadHtml(res.pinKind);
          pad = bindKeypad(holder, res.pinKind, function () { err.textContent = ""; }, null);
        });
      };
      var afterWho = function () { if (scanned) toPin(); else show(pairingCode ? "code" : "how"); };
      if (card) input("link-card").value = card;
      if (pairingCode) input("link-code").value = pairingCode.slice(0, 4) + "-" + pairingCode.slice(4);
      each(m, "[data-who]", /** @param {HTMLElement} b */ function (b) {
        b.onclick = function () { Sound.tap(); chosen = b.getAttribute("data-who") || ""; afterWho(); };
      });
      each(m, "[data-how]", /** @param {HTMLElement} b */ function (b) {
        b.onclick = function () { Sound.tap(); show(b.getAttribute("data-how") === "code" ? "code" : "card"); };
      });
      no.onclick = function () {
        if (path.length < 2) { close(); return; }
        path.pop();
        show(path[path.length - 1], true);
      };
      yes.onclick = function () {
        var step = path[path.length - 1];
        if (step === "card") {
          if (!input("link-card").value.trim()) { err.textContent = "Tape le code de ta carte."; return; }
          toPin();
          return;
        }
        if (step === "pin" && !pad) { toPin(); return; }
        var fields = step === "pin"
          ? { card: input("link-card").value.trim(), pin: pad ? pad.value() : "" }
          : { pairingCode: input("link-code").value.trim() };
        if (step === "pin" && !fields.pin) { err.textContent = "Tape ton code secret."; return; }
        if (step === "code" && !fields.pairingCode) { err.textContent = "Tape le code."; return; }
        yes.disabled = true;
        err.textContent = "";
        Sync.pair(Object.assign(fields, { shared: input("link-shared").checked }), chosen || null).then(function (res) {
          yes.disabled = false;
          if (!res.ok || !res.profileId) { err.textContent = res.error || ""; if (pad) pad.clear(); Sound.wrong(); return; }
          close();
          Sound.levelUp();
          var p = Engine.currentProfile();
          toast("<span>🪪 " + (p ? E(p.avatar) + " <b>" + E(p.name) + "</b> est connecté" : "Connecté") + " : ta partie est gardée sur ton compte !</span>");
          after(res.profileId);
        });
      };
      if (players.length) show("who"); else afterWho();
    });
}

/** « Poste de classe »: a teacher types the post code made on the page of the class; the class is added to this
    computer (a shared post, prepared now if it is not linked yet). onReady() once ready, onCancel() when closed
    without it. @param {() => void} onReady @param {() => void} [onCancel] */
export function showClassPostDialog(onReady, onCancel) {
  var named = !Sync.isPaired();
  modal("<h3>🏫 Poste de classe</h3>" +
    '<p class="field-help">Pour l\'enseignant : le code de poste se crée sur la page de la classe, dans l\'espace enseignant. ' +
    "Les élèves de la classe ouvriront ensuite leur partie ici : leur nom dans la liste, puis leur code. Un poste peut servir à plusieurs classes.</p>" +
    '<label class="field-label" for="post-code">Code de poste (8 caractères)</label>' +
    '<input id="post-code" class="text-input" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : K7MP4QXR" />' +
    (named ? '<label class="field-label" for="post-label">Nom du poste <small>(facultatif)</small></label>' +
      '<input id="post-label" class="text-input" type="text" maxlength="40" autocomplete="off" placeholder="Ex : Salle info, poste 3" />' : "") +
    '<div class="field-error" aria-live="polite"></div>' +
    '<div class="modal-actions"><button class="btn btn-ghost" data-act="no">Annuler</button>' +
    '<button class="btn btn-primary" data-act="yes">Préparer le poste</button></div>',
    function (m, close) {
      var err = qs(m, ".field-error"), yes = /** @type {HTMLButtonElement} */ (qs(m, '[data-act="yes"]'));
      var code = /** @type {HTMLInputElement} */ (qs(m, "#post-code"));
      qs(m, '[data-act="no"]').onclick = function () { close(); if (onCancel) onCancel(); };
      yes.onclick = function () {
        var typed = Sync.typedCode(code.value);
        if (!code.value.trim()) { err.textContent = "Taper le code de poste."; return; }
        if (!typed) { err.textContent = "Le code est mal tapé : 8 caractères, sans 0, O, 1 ni I."; return; }
        var label = named ? /** @type {HTMLInputElement} */ (qs(m, "#post-label")).value.trim() : "";
        yes.disabled = true;
        err.textContent = "";
        Sync.prepareClassPost(typed, label).then(function (res) {
          yes.disabled = false;
          if (!res.ok || !res.classroom) { err.textContent = res.error || ""; Sound.wrong(); return; }
          close();
          Sound.levelUp();
          toast("<span>🏫 Poste prêt pour la classe <b>" + E(res.classroom.name) + "</b> !</span>");
          onReady();
        });
      };
      code.onkeydown = function (e) { if (e.key === "Enter") yes.click(); };
      code.focus();
    });
}

/* ---------- the child's code: one keypad per kind (pictures at CP / CE1, digits, letters and digits) ---------- */

/** @typedef {{ value: () => string, clear: () => void }} PinPad */

/** Pictures expected: 2 or 3 for a code of pictures, 0 otherwise. @param {string} kind */
function picturesOf(kind) { return kind === "emoji2" ? 2 : kind === "emoji3" ? 3 : 0; }

/** The keypad of a kind of code (PinKind). @param {string} kind */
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
