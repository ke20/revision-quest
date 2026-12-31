// @ts-check
/* Révision Quest — Catalogue of chapters, group choice, loading a pack. */
import { S } from "../state.js";
import { showHome } from "./home.js";
import { showMap } from "./map.js";
import { route, setNav } from "../nav.js";
import { pauseGuard } from "./play.js";
import { chooseCourseFile } from "./receive.js";
import { showProfiles } from "./profiles.js";
import { Sound } from "../ui/sound.js";
import { confirmBox, each, h, leavePack, on, show, toast } from "../ui/ui.js";
import { E, must, safeColor } from "../ui/util.js";

/* ================= Catalogue ================= */

/** @typedef {Pick<PackSummary, "stars" | "maxStars" | "worldsDone" | "progress">} CardSummary */

export function resetCatalogFilters() { S.catFilter = { level: "", subject: "" }; S.catAllGrades = false; }

/** Class of the current player (a level of the catalogue), or null when not set / unknown. */
export function myGrade() {
  var g = window.Engine && Engine.currentProfile() ? Engine.settings().grade : "";
  return g ? Packs.level(g) : null;
}
/** Buttons to pick a class: every level of the catalogue, plus "none" (label noneLabel). attr: data attribute.
 * @param {string} attr @param {string} current @param {string} noneLabel */
export function gradeButtons(attr, current, noneLabel) {
  var btn = /** @param {string} id @param {string} label */ function (id, label) {
    var on = current === id;
    return '<button type="button" class="seg-btn' + (on ? " on" : "") + '" ' + attr + '="' + E(id) + '" aria-pressed="' + on + '">' + E(label) + "</button>";
  };
  return '<div class="seg seg-grade" role="group" aria-label="Classe">' +
    Packs.levels().map(function (l) { return btn(l.id, l.label); }).join("") + btn("", noneLabel) + "</div>";
}

/** label must be trusted or already escaped. @param {string} kind @param {string} value @param {string} label @param {boolean} active */
export function chip(kind, value, label, active) {
  return '<button class="filter-chip' + (active ? " on" : "") + '" data-' + kind + '="' + E(value) + '" aria-pressed="' + (active ? "true" : "false") + '">' + label + "</button>";
}

/** Progress of a catalogue card: a grouped chapter adds up its groups. @param {CatalogPack} p @returns {CardSummary} */
export function chapterSummary(p) {
  if (!p.groups) return Engine.packSummary(p.id, p.worldCount);
  var stars = 0, max = 0, done = 0, n = 0;
  p.groups.forEach(function (g) {
    var s = Engine.packSummary(g.id, g.worldCount);
    stars += s.stars; max += s.maxStars; done += s.worldsDone; n += g.worldCount;
  });
  return { stars: stars, maxStars: max, worldsDone: done, progress: n ? Math.min(1, done / n) : 0 };
}

/** Trophy shown on a card: the pack's own, or the best of its groups for a chapter "par groupes".
    @param {CatalogPack} p @returns {Trophy} */
export function cardTrophy(p) {
  if (!p.groups) return Engine.trophy(p.id);
  return p.groups.map(function (g) { return Engine.trophy(g.id); })
    .reduce(function (best, t) { return t.tier > best.tier ? t : best; });
}
/** « 🔁 à réviser » tag: the pack, or one of its groups, was not played for 14 days. @param {CatalogPack} p */
export function reviewTagHtml(p) {
  var due = p.groups ? p.groups.some(function (g) { return Engine.needsReview(g.id); }) : Engine.needsReview(p.id);
  return due ? '<span class="tag tag-review">🔁 à réviser</span>' : "";
}
/** « 🎁 Donné par … » tag of a chapter given by an adult (js/core/received.js). @param {CatalogPack} p */
export function givenTagHtml(p) {
  if (!p.given) return "";
  var who = p.given.kind === "classroom" && p.given.classroomName ? "ta classe " + E(p.given.classroomName) : "ta famille";
  return '<span class="tag tag-given">🎁 Donné par ' + who + "</span>";
}
/** Small trophy icon of a card (nothing before bronze). @param {Trophy} t */
export function trophyIconHtml(t) {
  return t.tier ? '<span class="pack-trophy trophy-' + E(t.id) + '" title="Trophée ' + E(t.name) + '" aria-label="Trophée ' + E(t.name) + '">' + E(t.icon) + "</span>" : "";
}

/** A pack card (catalogue or group choice). tagsHtml must be trusted or already escaped.
 * @param {CatalogPack} p @param {string | undefined} title @param {string} tagsHtml @param {string} desc @param {CardSummary} sum */
export function packCard(p, title, tagsHtml, desc, sum) {
  return '<button class="pack-card" data-pack="' + E(p.id) + '" style="--c:' + safeColor(p.color) + '">' +
    '<span class="pack-icon">' + E(p.icon) + "</span>" +
    '<span class="pack-main">' +
      (tagsHtml ? '<span class="pack-tags">' + tagsHtml + "</span>" : "") +
      '<b class="pack-title">' + E(title) + "</b>" +
      (desc ? '<span class="pack-desc">' + E(desc) + "</span>" : "") +
      '<span class="pack-progress"><span class="pack-bar"><span class="pack-bar-fill" style="width:' + Math.round(sum.progress * 100) + '%"></span></span>' +
      '<span class="pack-stars">⭐ ' + sum.stars + "/" + sum.maxStars + "</span>" + trophyIconHtml(cardTrophy(p)) + "</span>" +
    "</span>" +
  "</button>";
}

/** Where "back" goes from a pack: its group choice for a group, else the catalogue. @param {CatalogPack | null} entry @returns {() => void} */
export function backFromPack(entry) {
  const parent = entry && entry.parent ? Packs.get(entry.parent) : null;
  return parent ? function () { showGroups(parent.id); } : showCatalog;
}

/** Group choice of a chapter "par groupes" (catalogue entry with groups). @param {string} id */
export function showGroups(id) {
  var ch = Packs.get(id);
  if (!ch || !ch.groups) return showCatalog();
  if (!Engine.currentProfile()) return showProfiles();
  route("groupes/" + id);
  if (pauseGuard()) return;
  leavePack();
  setNav(showCatalog, function () { showGroups(id); });
  var cards = ch.groups.map(function (g) {
    var dots = g.difficulty ? '<span class="tag tag-difficulty" aria-label="Difficulté ' + g.difficulty + ' sur 5">' +
      new Array(g.difficulty + 1).join("●") + "</span>" : "";
    return packCard(g, g.label, dots + '<span class="tag tag-level">' + g.worldCount + " monde" + (g.worldCount > 1 ? "s" : "") + "</span>" + reviewTagHtml(g), "", Engine.packSummary(g.id, g.worldCount));
  }).join("");
  var node = h('<section class="screen groups">' +
    '<header class="screen-head"><button class="btn-icon" data-act="back" aria-label="Chapitres">←</button><h2>👥 Choisis ton groupe</h2>' +
    '<span class="head-right">⭐ ' + chapterSummary(ch).stars + "</span></header>" +
    '<p class="map-pack"><span>' + E(ch.icon) + "</span> " + E(ch.title) + "</p>" +
    '<p class="screen-help">Prends le groupe donné par ta maîtresse ou ton maître. Tu peux en essayer un autre quand tu veux.</p>' +
    '<div class="pack-list">' + cards + "</div></section>");
  on(node, "back", function () { Sound.tap(); showCatalog(); });
  each(node, ".pack-card", function (b) {
    b.onclick = function () { Sound.unlock(); Sound.tap(); openPack(/** @type {string} */ (b.getAttribute("data-pack"))); };
  });
  show(node);
}

/** « ✏️ Mes cours »: the courses made with the editor on this device (js/core/courses.js), above the official
    chapters, whatever the filters (a family's own courses). A card opens the course; 🗑️ deletes it from the device. */
function myCoursesHtml() {
  var mine = window.MyCourses ? window.MyCourses.shown() : [];
  if (!mine.length) return "";
  return '<h3 class="cat-section">✏️ Mes cours</h3><div class="pack-list mine-list">' + mine.map(function (p) {
    var sub = Packs.subject(p.subject), lvl = Packs.level(p.level);
    var tags = (sub ? '<span class="tag tag-subject">' + E(sub.icon) + " " + E(sub.label) + "</span>" : "") +
      (lvl ? '<span class="tag tag-level">' + E(lvl.label) + "</span>" : "") + '<span class="tag tag-mine">fait maison</span>' +
      (p.official ? '<span class="tag tag-modified">version modifiée</span>' : "") + reviewTagHtml(p);
    return '<div class="mine-item">' + packCard(p, p.title, tags, p.description, Engine.packSummary(p.id, p.worldCount)).replace('class="pack-card"', 'class="pack-card" data-mine="1"') +
      '<button class="btn-icon mine-del" data-del="' + E(p.id) + '" aria-label="Supprimer le cours ' + E(p.title) + '">🗑️</button></div>';
  }).join("") + '</div><h3 class="cat-section">📚 Les chapitres</h3>';
}

export function showCatalog() {
  if (!Engine.currentProfile()) return showProfiles();
  if (pauseGuard()) return;
  route("catalogue");
  leavePack();
  setNav(showHome, showCatalog);
  // the chapters given to this player by an adult (js/core/received.js): with the official ones, first, read only
  var all = Packs.list().concat(window.Received ? window.Received.list() : []);
  const grade = myGrade(), onlyMine = !!grade && !S.catAllGrades;
  var usedLevels = Packs.levels().filter(function (l) { return all.some(function (p) { return p.level === l.id; }); });
  if (S.catFilter.level && !usedLevels.some(function (l) { return l.id === S.catFilter.level; })) S.catFilter.level = "";
  var level = onlyMine ? grade.id : S.catFilter.level;
  // « Seulement ma classe » leaves the received chapters shown: an adult gave them to this player, whatever their level
  var ofLevel = all.filter(function (p) { return !level || p.level === level || (onlyMine && !!p.given); });
  var usedSubjects = Packs.subjects().filter(function (s) { return ofLevel.some(function (p) { return p.subject === s.id; }); });
  if (S.catFilter.subject && !usedSubjects.some(function (s) { return s.id === S.catFilter.subject; })) S.catFilter.subject = "";
  var list = ofLevel.filter(function (p) {
    return !S.catFilter.subject || p.subject === S.catFilter.subject;
  }).sort(function (a, b) {
    var la = must(Packs.level(a.level)).order, lb = must(Packs.level(b.level)).order; // levels checked by js/core/packs.js
    return (b.given ? 1 : 0) - (a.given ? 1 : 0) || la - lb || a.title.localeCompare(b.title);
  });
  var cards = list.map(function (p) {
    var sub = must(Packs.subject(p.subject)), lvl = must(Packs.level(p.level));
    var tags = '<span class="tag tag-subject">' + E(sub.icon) + " " + E(sub.label) + '</span><span class="tag tag-level">' + E(lvl.label) + "</span>" +
      (p.groups ? '<span class="tag tag-groups">👥 ' + p.groups.length + " groupes</span>" : "") + givenTagHtml(p) + reviewTagHtml(p);
    return packCard(p, p.title, tags, p.description, chapterSummary(p));
  }).join("");
  var node = h('<section class="screen catalog">' +
    '<header class="screen-head"><button class="btn-icon" data-act="back" aria-label="Retour">←</button><h2>📚 Chapitres</h2>' +
    '<span class="head-right">' + list.length + " / " + all.length + "</span></header>" +
    '<div class="filters">' +
      (onlyMine
        ? '<div class="filter-row grade-row"><span class="filter-label">Classe</span><span class="grade-pill">🎒 ' + E(grade.label) + "</span>" +
          '<button class="filter-chip" data-act="all-grades">Voir toutes les classes</button></div>'
        : '<div class="filter-row" role="group" aria-label="Classe"><span class="filter-label">Classe</span>' +
          chip("level", "", "Toutes", !S.catFilter.level) +
          usedLevels.map(function (l) { return chip("level", l.id, E(l.label), S.catFilter.level === l.id); }).join("") +
          (grade ? '<button class="filter-chip" data-act="my-grade">🎒 Seulement ma classe</button>' : "") + "</div>") +
      '<div class="filter-row" role="group" aria-label="Matière"><span class="filter-label">Matière</span>' +
        chip("subject", "", "Toutes", !S.catFilter.subject) +
        usedSubjects.map(function (s) { return chip("subject", s.id, E(s.icon) + " " + E(s.label), S.catFilter.subject === s.id); }).join("") + "</div>" +
    "</div>" +
    myCoursesHtml() +
    '<div class="pack-list">' + (cards || (onlyMine
      ? '<div class="card empty-card"><p>Pas encore de chapitre pour la classe ' + E(grade.label) + '. Touche « Voir toutes les classes » pour réviser autre chose.</p></div>'
      : '<div class="card empty-card"><p>Aucun chapitre pour ce choix. Essaie un autre filtre !</p></div>')) + "</div>" +
    '<p class="cat-receive"><button class="btn btn-white btn-small" data-act="receive-course">📥 Ouvrir un cours reçu<small> (fichier .cours)</small></button></p>' +
    "</section>");
  on(node, "back", function () { Sound.tap(); showHome(); });
  each(node, "[data-level]", function (b) {
    b.onclick = function () { Sound.tap(); S.catFilter.level = /** @type {string} */ (b.getAttribute("data-level")); showCatalog(); };
  });
  on(node, "all-grades", function () { Sound.tap(); S.catAllGrades = true; S.catFilter.level = ""; showCatalog(); });
  on(node, "receive-course", function () { Sound.tap(); chooseCourseFile(); });
  on(node, "my-grade", function () { Sound.tap(); S.catAllGrades = false; showCatalog(); });
  each(node, "[data-subject]", function (b) {
    b.onclick = function () { Sound.tap(); S.catFilter.subject = /** @type {string} */ (b.getAttribute("data-subject")); showCatalog(); };
  });
  each(node, ".pack-card", function (b) {
    b.onclick = function () { Sound.unlock(); Sound.tap(); openPack(/** @type {string} */ (b.getAttribute("data-pack")), undefined, b.hasAttribute("data-mine")); };
  });
  each(node, "[data-del]", function (b) {
    b.onclick = function () {
      Sound.tap();
      var id = /** @type {string} */ (b.getAttribute("data-del")), c = window.MyCourses && window.MyCourses.get(id);
      if (!c) return;
      confirmBox("Supprimer « " + E(c.title) + " » ?", "Ce cours disparaît de cet appareil, pour tous les joueurs. Les étoiles déjà gagnées restent.",
        "🗑️ Supprimer", function () {
          if (window.MyCourses && window.MyCourses.remove(id)) toast("🗑️ Cours supprimé");
          showCatalog();
        }, true);
    };
  });
  show(node);
}

/** Load a pack (lazily) then show its world map. A load token ignores a late answer if the player went elsewhere.
    mine: a course of « Mes cours » (its JSON, never executed), even when an official chapter has the same id.
 * @param {string} id @param {() => void} [then] @param {boolean} [mine] */
export function openPack(id, then, mine) {
  const entry = mine ? (window.MyCourses ? window.MyCourses.get(id) : null) : Packs.get(id);
  if (!entry) return showPackError(id, { message: "Ce chapitre n'existe pas (ou plus)." });
  if (entry.groups) return showGroups(id); // a chapter "par groupes": choose the group first
  var back = backFromPack(entry);
  function cancel() { back(); } // showCatalog / showGroups → setNav → the token below becomes stale
  setNav(cancel, null);
  var token = ++S.loadToken;
  var loading = h('<section class="screen loading"><div class="card result-card" style="--c:' + safeColor(entry.color) + '">' +
    '<div class="result-icon bounce">' + E(entry.icon) + '</div><h2 class="result-title">Chargement…</h2>' +
    '<p class="result-msg">' + E(entry.title) + "</p>" +
    '<button class="btn btn-white" data-act="cancel">← Retour</button></div></section>');
  on(loading, "cancel", function () { Sound.tap(); cancel(); });
  var timer = setTimeout(function () { if (token === S.loadToken) show(loading); }, 120); // no flash when cached
  /** @typedef {(err: PackLoadError | null, data?: LoadedPack | null) => void} LoadCb */
  var load = mine ? function (/** @type {LoadCb} */ cb) {
    var d = window.MyCourses ? window.MyCourses.data(id) : null;
    cb(d ? null : { code: "unknown", message: "Ce cours n'est plus sur cet appareil." }, d);
  } : function (/** @type {LoadCb} */ cb) { Packs.load(id, cb); };
  load(function (err, data) {
    clearTimeout(timer);
    if (token !== S.loadToken) return; // the player left the loading screen
    if (err) return showPackError(id, err);
    var loaded = must(data); // no error: the pack is there
    S.pack = must(entry);
    S.data = loaded;
    Engine.setPack(id, loaded);
    if (window.I18N) I18N.setLang(loaded.lang);
    if (then) then(); else showMap();
  });
}

/** @param {string} id @param {{ message: string } | null} err */
export function showPackError(id, err) {
  leavePack();
  var back = backFromPack(Packs.get(id));
  setNav(back, null);
  var node = h('<section class="screen error"><div class="card result-card"><div class="result-icon">😵</div>' +
    '<h2 class="result-title">Oups !</h2><p class="result-msg">' + E(err && err.message || "Impossible de charger ce chapitre.") + "</p>" +
    '<div class="result-actions"><button class="btn btn-primary" data-act="retry">↻ Réessayer</button>' +
    '<button class="btn btn-white" data-act="back">📚 Retour aux chapitres</button></div></div></section>');
  on(node, "retry", function () { openPack(id); });
  on(node, "back", function () { back(); });
  show(node);
}
