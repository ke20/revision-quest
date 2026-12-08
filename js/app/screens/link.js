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

/** « Relier à un compte parent »: a parent's code, or the child's card and code. after(profileId) once linked.
    @param {(profileId: string) => void} after */
export function showLinkDialog(after) {
  var me = Engine.currentProfile();
  var players = unlinkedPlayers();
  var chosen = me && !Sync.isLinked(me.id) ? me.id : players.length ? players[0].id : "";
  var who = '<div class="field-label">Pour quel joueur ?</div><div class="link-who" role="radiogroup" aria-label="Joueur à relier">' +
    players.map(function (p) {
      var on = p.id === chosen;
      return '<button type="button" class="seg-btn' + (on ? " on" : "") + '" data-who="' + E(p.id) + '" role="radio" aria-checked="' + on + '">' + E(p.avatar) + " " + E(p.name) + "</button>";
    }).join("") +
    '<button type="button" class="seg-btn' + (chosen ? "" : " on") + '" data-who="" role="radio" aria-checked="' + !chosen + '">➕ Nouveau joueur</button></div>';
  modal('<h3>🔗 Relier à un compte parent</h3>' +
    '<p class="field-help">Ta progression sera gardée sur le compte de tes parents, et tu la retrouveras sur tes autres appareils.</p>' +
    who +
    '<div class="seg link-mode" role="group" aria-label="Avec quoi ?">' +
      '<button type="button" class="seg-btn on" data-mode="code" aria-pressed="true">Code d\'un parent</button>' +
      '<button type="button" class="seg-btn" data-mode="card" aria-pressed="false">Ma carte</button>' +
    "</div>" +
    '<div data-for="code"><label class="field-label" for="link-code">Code donné par ton parent (8 caractères)</label>' +
      '<input id="link-code" class="text-input" type="text" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : K7MP4QXR" /></div>' +
    '<div data-for="card" hidden><label class="field-label" for="link-card">Code de ta carte (8 caractères)</label>' +
      '<input id="link-card" class="text-input" type="text" maxlength="200" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Ex : B4WT9KHE" />' +
      '<label class="field-label" for="link-pin">Ton code secret</label>' +
      '<input id="link-pin" class="text-input" type="password" maxlength="40" autocomplete="off" /></div>' +
    '<label class="check-row"><input type="checkbox" id="link-shared" /> <span>Poste partagé (école, CDI…)</span></label>' +
    '<div class="field-error" aria-live="polite"></div>' +
    '<div class="modal-actions"><button class="btn btn-ghost" data-act="no">Annuler</button>' +
    '<button class="btn btn-primary" data-act="yes">Relier</button></div>',
    function (m, close) {
      var mode = "code", err = qs(m, ".field-error"), yes = /** @type {HTMLButtonElement} */ (qs(m, '[data-act="yes"]'));
      /** @param {string} id */
      var input = function (id) { return /** @type {HTMLInputElement} */ (qs(m, "#" + id)); };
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
          err.textContent = "";
        };
      });
      qs(m, '[data-act="no"]').onclick = close;
      yes.onclick = function () {
        var fields = mode === "card"
          ? { card: input("link-card").value.trim(), pin: input("link-pin").value }
          : { pairingCode: input("link-code").value.trim() };
        if (mode === "card" ? !fields.card || !fields.pin : !fields.pairingCode) { err.textContent = "Tape le code."; return; }
        yes.disabled = true;
        err.textContent = "";
        Sync.pair(Object.assign(fields, { shared: input("link-shared").checked }), chosen || null).then(function (res) {
          yes.disabled = false;
          if (!res.ok || !res.profileId) { err.textContent = res.error || ""; Sound.wrong(); return; }
          close();
          Sound.levelUp();
          var p = Engine.currentProfile();
          toast("<span>🔗 " + (p ? E(p.avatar) + " <b>" + E(p.name) + "</b> est relié" : "Relié") + " au compte parent !</span>");
          after(res.profileId);
        });
      };
      input("link-code").focus();
    });
}
