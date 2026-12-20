// @ts-check
/* Révision Quest — Routing (the address follows the screen) and the in-app history (back button). */
import { S } from "./state.js";
import { isGhost } from "./state.js";
import { showBadges } from "./screens/badges.js";
import { openPack, resetCatalogFilters, showCatalog, showGroups } from "./screens/catalog.js";
import { showGhost } from "./screens/ghost.js";
import { showGrades } from "./screens/grades.js";
import { showHome } from "./screens/home.js";
import { showLinkDialog, takeCardSecret, takePairingCode } from "./screens/link.js";
import { showLesson, showMap } from "./screens/map.js";
import { startWorld } from "./screens/play.js";
import { showLeaderboard, showProfiles } from "./screens/profiles.js";
import { importCourse, takeCourseCode } from "./screens/receive.js";
import { importShared, takeSharedCode } from "./screens/save.js";
import { showTrophies } from "./screens/trophies.js";
import { openModals, toast } from "./ui/ui.js";
import { T } from "./ui/util.js";

/* ---------- routing: the address follows the screen, so a reload comes back to it ----------
   #/catalogue, #/badges, #/trophees, #/notes, #/classement, #/joueurs, #/groupes/<chapitre>, #/chapitre/<pack>,
   #/chapitre/<pack>/monde/<n> (lesson), …/monde/<n>/jeu (world being played), …/monde/<n>/exercice/<k> (ghost mode).
   The address is replaced, never pushed: the back button keeps working as below. A world being played is kept per
   tab (sessionStorage) and resumed at the same exercise, with the same hearts. */
export let RUN_KEY = "revisionQuest.run";
/** @param {string} path */
export function route(path) {
  try {
    var url = String(location.href).split("#")[0] + (path ? "#/" + path : "");
    if (url !== String(location.href)) history.replaceState(history.state, "", url);
  } catch (e) { /* ignore */ }
}
/** @param {World} w */
export function worldPath(w) { return "chapitre/" + S.pack.id + "/monde/" + (S.data.worlds.indexOf(w) + 1); }
/** @typedef {{ screen: "catalogue" } | { screen: "badges" } | { screen: "trophees" } | { screen: "notes" } | { screen: "classement" } | { screen: "joueurs" }
      | { screen: "groupes", id: string }
      | { screen: "chapitre", id: string, world: number | null, play: boolean, ex: number | null }} Route */
/** The screen named by the address, or null. @returns {Route | null} */
export function parseRoute() {
  var p = String(location.hash || "").replace(/^#\/?/, ""), m;
  if (!p || /^(partie|cours)=/.test(p)) return null;
  if (p === "catalogue" || p === "badges" || p === "trophees" || p === "notes" || p === "classement" || p === "joueurs") return { screen: p };
  if ((m = /^groupes\/([a-z0-9/-]+)$/.exec(p))) return { screen: "groupes", id: m[1] };
  m = /^chapitre\/([a-z0-9/-]+?)(?:\/monde\/(\d+)(?:\/(jeu|exercice\/(\d+)))?)?$/.exec(p);
  if (m) return { screen: "chapitre", id: m[1], world: m[2] ? +m[2] - 1 : null, play: m[3] === "jeu", ex: m[4] ? +m[4] - 1 : null };
  return null;
}
/** @param {Route} r */
export function goRoute(r) {
  if (r.screen === "catalogue") return showCatalog();
  if (r.screen === "badges") return showBadges();
  if (r.screen === "trophees") return showTrophies();
  if (r.screen === "notes") return showGrades();
  if (r.screen === "classement") return showLeaderboard(showHome);
  if (r.screen === "joueurs") return showProfiles();
  if (r.screen === "groupes") return showGroups(r.id);
  openPack(r.id, function () {
    var w = r.world != null ? S.data.worlds[r.world] : null;
    if (!w) return showMap();
    var ghost = isGhost();
    if (!ghost && !Engine.isUnlocked(w.id)) { showMap(); toast(T("locked", Engine.starsToUnlock())); return; }
    if (ghost && r.ex != null) return showGhost(w, r.ex);
    var saved = r.play && !ghost ? takeRun(w) : null;
    if (saved) return startWorld(w, saved);
    showLesson(w);
  });
}
export function saveRun() {
  try {
    var me = Engine.currentProfile(), s = Engine.session;
    if (me && s) sessionStorage.setItem(RUN_KEY, JSON.stringify({ profile: me.id, session: s }));
  } catch (e) { /* ignore: the world simply restarts after a reload */ }
}
export function clearRun() { try { sessionStorage.removeItem(RUN_KEY); } catch (e) { /* ignore */ } }
/** The saved session of this world for the current player, or null. @param {World} w @returns {WorldSession | null} */
export function takeRun(w) {
  var r, me = Engine.currentProfile();
  try { r = JSON.parse(sessionStorage.getItem(RUN_KEY) || "null"); } catch (e) { r = null; }
  if (!r || !me || r.profile !== me.id || !r.session || r.session.packId !== S.pack.id || String(r.session.worldId) !== String(w.id)) return null;
  return r.session;
}

/* ---------- in-app history: the browser / Android back button stays inside the app ----------
   Each screen declares its "back" action (same as its ← button) and how to redraw itself.
   A single history entry is pushed as a trap; popstate runs the back action (or closes the open modal). */
/** @type {(() => void) | null} */
export let backAction = null;
/** @type {(() => void) | null} */
export let rerender = null;
export let trapped = false;
export function pushTrap() {
  if (trapped) return;
  try { history.pushState({ rq: 1 }, ""); trapped = true; } catch (e) { /* ignore */ }
}
/** @param {(() => void) | null} [back] @param {(() => void) | null} [again] */
export function setNav(back, again) {
  S.loadToken++; // any navigation cancels a pack that is still loading
  backAction = back || null;
  rerender = again || null;
  if (backAction) pushTrap();
}
/** The QR code of a child's login card (#carte=<secret>): linking, with only the child's code left to type.
    @param {string} secret "" for a damaged link @param {boolean} available */
export function openCard(secret, available) {
  if (!available) { toast("🪪 Le serveur ne répond pas : scanne à nouveau ta carte plus tard."); return; }
  if (Engine.session) { toast("Termine ton monde, puis scanne à nouveau ta carte."); return; }
  if (!secret) { toast("🪪 Ce QR code est abîmé : touche « Me connecter avec ma carte », puis tape le code écrit sous le QR code."); return; }
  showLinkDialog(function () { resetCatalogFilters(); showHome(); }, secret);
}
/** A parent's code given by the parents' space (#relier=…): the linking dialog, the code already typed.
    @param {string} code "" for a damaged link @param {boolean} available */
export function openPairing(code, available) {
  if (!available) { toast("🪪 Le serveur ne répond pas : réessaie plus tard depuis l'espace parents."); return; }
  if (Engine.session) { toast("Termine ton monde, puis relie l'appareil depuis l'espace parents."); return; }
  if (!code) { toast("🪪 Ce lien est abîmé : crée un nouveau code dans l'espace parents."); return; }
  showLinkDialog(function () { resetCatalogFilters(); showHome(); }, undefined, code);
}
window.addEventListener("popstate", function () {
  trapped = false;
  // a game link (#partie=…) opened in this tab is not a "back": import it (takeSharedCode cleans the address)
  var shared = typeof takeSharedCode === "function" ? takeSharedCode() : null;
  if (shared) { pushTrap(); importShared(shared); return; }
  var course = takeCourseCode(); // same for a course link (#cours=…)
  if (course) { pushTrap(); importCourse(course); return; }
  var card = takeCardSecret(); // and for a login card (#carte=…)
  if (card !== null) { pushTrap(); openCard(card, Sync.available()); return; }
  var pairing = takePairingCode(); // and for a parent's code (#relier=…)
  if (pairing !== null) { pushTrap(); openPairing(pairing, Sync.available()); return; }
  if (openModals.length) { openModals[openModals.length - 1](); pushTrap(); return; }
  if (backAction) { var f = backAction; pushTrap(); f(); }
  // on the root screen the next "back" leaves the app, as expected
});
