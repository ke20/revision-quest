// Unit tests for js/core/engine/*.js (window.Engine), run in a fake browser (tests/unit/helpers/env.js).
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { load, storage, cookieJar, makePack } = require("./helpers/env");

const j = (x) => JSON.parse(JSON.stringify(x)); // objects from the vm realm → plain objects
const PACK = "4e/anglais/test-pack";

/** Fresh engine with one player and a 4-world pack selected. */
function setup(opts = {}) {
  const env = load(opts);
  const E = env.window.Engine;
  if (opts.player !== false) E.createProfile(opts.name || "Léa", "🦊");
  E.setPack(PACK, opts.pack || makePack());
  return { env, E };
}
/** Play a whole world: results = array of { correct, attempts } (default: all right first try). */
function playWorld(E, id, results) {
  const s = E.startWorld(id);
  (results || Array(s.total).fill({ correct: true, attempts: 1 })).forEach((r) => E.answer(r));
  return E.finishWorld();
}

/* ---------- XP, combo, hearts, stars ---------- */

test("XP: 10 at the 1st try, 5 at the 2nd, 0 after; nothing for a wrong answer", () => {
  const { E } = setup({ pack: makePack(1, 10) });
  E.startWorld(1);
  assert.strictEqual(E.answer({ correct: true, attempts: 1 }).xp, 10);
  assert.strictEqual(E.answer({ correct: false, attempts: 1 }).xp, 0);
  assert.strictEqual(E.answer({ correct: true, attempts: 2 }).xp, 5);
  assert.strictEqual(E.answer({ correct: false, attempts: 1 }).xp, 0);
  assert.strictEqual(E.answer({ correct: true, attempts: 3 }).xp, 0);
  assert.strictEqual(E.state.xp, 15);
});

test("combo multipliers: ×1 for 1–2, ×1.5 from 3, ×2 from 6; a mistake resets the combo", () => {
  const { E } = setup({ pack: makePack(1, 10) });
  E.startWorld(1);
  const r = [1, 2, 3, 4, 5, 6, 7].map(() => E.answer({ correct: true, attempts: 1 }));
  assert.deepStrictEqual(r.map((x) => x.multiplier), [1, 1, 1.5, 1.5, 1.5, 2, 2]);
  assert.deepStrictEqual(r.map((x) => x.xp), [10, 10, 15, 15, 15, 20, 20]);
  const w = E.answer({ correct: false, attempts: 1 });
  assert.strictEqual(w.combo, 0);
  assert.strictEqual(E.answer({ correct: true, attempts: 1 }).multiplier, 1);
  assert.strictEqual(E.state.bestCombo, 7);
});

test("hearts: 3 per world, −1 per wrong answer, game over at 0", () => {
  const { E } = setup({ pack: makePack(2, 5) }); // world 1: the last world (2) is the boss, without hearts
  E.setSettings({ freeMistakes: 0 }); // no shield: every wrong answer costs a heart
  E.startWorld(1);
  assert.strictEqual(E.session.hearts, E.MAX_HEARTS);
  assert.strictEqual(E.answer({ correct: false }).hearts, 2);
  assert.strictEqual(E.answer({ correct: false }).gameOver, false);
  const last = E.answer({ correct: false });
  assert.strictEqual(last.hearts, 0);
  assert.strictEqual(last.gameOver, true);
});

test("stars and accuracy: 1★ when finished, then 2★ from 50 %, 3★ from 65 %, 4★ from 80 %, 5★ from 95 %; a 2nd try counts half", () => {
  const ok = { correct: true, attempts: 1 }, half = { correct: true, attempts: 2 }, ko = { correct: false };
  const cases = [
    [[ok, ok, ok, ok, ok, ok, ok, ok, ok, ok], 5, 1],
    [[ok, ok, ok, ok, ok, ok, ok, ok, ok, half], 5, 0.95],
    [[ok, ok, ok, ok, ok, ok, ok, ok, ok, ko], 4, 0.9],
    [[ok, ok, ok, ok, ok, ok, ok, ko, ko, ok], 4, 0.8],
    [[ok, ok, ok, ok, ok, ok, ok, ko, ko, half], 3, 0.75],
    [[ok, ok, ok, ok, ok, ko, ko, half, half, half], 3, 0.65],
    [[ok, ok, ok, ok, ok, ko, ko, ko, half, ko], 2, 0.55],
    [[ok, ok, ok, ok, ko, ko, ko, ko, half, ko], 1, 0.45],
    [[ok, ok, ok, ok, ok, ko], 4, 5 / 6],
    [[ko, ko, ko, ok, ok, ok], 2, 0.5]
  ];
  for (const [results, stars, acc] of cases) {
    const { E } = setup({ pack: makePack(1, results.length) });
    const sum = playWorld(E, 1, results);
    assert.strictEqual(sum.stars, stars, JSON.stringify(results));
    assert.ok(Math.abs(sum.accuracy - acc) < 1e-9, sum.accuracy + " vs " + acc);
  }
});

test("best stars / accuracy are kept when replaying worse", () => {
  const { E } = setup({ pack: makePack(1, 10) });
  playWorld(E, 1);
  playWorld(E, 1, [{ correct: true }, ...Array(9).fill({ correct: true, attempts: 2 })]);
  assert.deepStrictEqual(j(E.worldProgress(1)), { stars: 5, accuracy: 1, completed: true });
});

test("skipped (broken) exercises give nothing and are left out of the accuracy", () => {
  const { E } = setup({ pack: makePack(1, 3) });
  E.startWorld(1);
  const r = E.answer({ skipped: true, correct: false });
  assert.strictEqual(r.skipped, true);
  assert.strictEqual(r.xp, 0);
  assert.strictEqual(E.session.hearts, 3);
  E.answer({ correct: true, attempts: 1 }); E.answer({ correct: true, attempts: 1 });
  const sum = E.finishWorld();
  assert.strictEqual(sum.accuracy, 1);
  assert.strictEqual(sum.stars, 5);
});

test("unlock rule: world 1 open, next world opens with enough stars on the previous one (normal = 3★ by default)", () => {
  const { E } = setup();
  assert.strictEqual(E.settings().difficulty, "normal");
  assert.strictEqual(E.starsToUnlock(), 3);
  assert.deepStrictEqual([1, 2, 3, 4].map(E.isUnlocked), [true, false, false, false]);
  assert.strictEqual(E.currentWorldId(), 1);
  const sum = playWorld(E, 1);
  assert.strictEqual(sum.unlockedWorld.id, 2);
  assert.strictEqual(sum.nextLocked, false);
  assert.deepStrictEqual([1, 2, 3, 4].map(E.isUnlocked), [true, true, false, false]);
  assert.strictEqual(E.currentWorldId(), 2);
});

test("unlock rule: stars needed per difficulty (easy 2, normal 3, medium 4, hard 5)", () => {
  const ok = { correct: true, attempts: 1 }, ko = { correct: false };
  const rightFor = { 1: 8, 2: 10, 3: 13, 4: 16, 5: 20 }; // out of 20: 40 %, 50 %, 65 %, 80 %, 100 %
  for (const [difficulty, need] of [["easy", 2], ["normal", 3], ["medium", 4], ["hard", 5]]) {
    for (const stars of [1, 2, 3, 4, 5]) {
      const { E } = setup({ pack: makePack(2, 20) });
      E.setSettings({ difficulty });
      const sum = playWorld(E, 1, Array.from({ length: 20 }, (_, i) => (i < rightFor[stars] ? ok : ko)));
      const tag = difficulty + " " + stars + "★";
      assert.strictEqual(sum.stars, stars, tag);
      assert.strictEqual(E.isUnlocked(2), stars >= need, tag);
      assert.strictEqual(sum.nextLocked, stars < need, tag);
      assert.strictEqual(sum.starsToUnlock, need, tag);
      assert.strictEqual(!!sum.unlockedWorld, stars >= need, tag);
      assert.strictEqual(E.currentWorldId(), stars >= need ? 2 : 1, tag + ": replay the world until it has enough stars");
    }
  }
});

test("unlock rule: a world already played stays open after a harder difficulty is chosen", () => {
  const { E } = setup({ pack: makePack(3, 2) });
  const half = [{ correct: true, attempts: 1 }, { correct: false }]; // 50 % → 2★
  E.setSettings({ difficulty: "easy" });
  playWorld(E, 1, half);
  assert.strictEqual(E.isUnlocked(2), true);
  playWorld(E, 2, half);
  E.setSettings({ difficulty: "hard" });
  assert.deepStrictEqual([1, 2, 3].map(E.isUnlocked), [true, true, false], "world 2 played: kept; world 3 needs 5★ on world 2");
  assert.strictEqual(E.currentWorldId(), 1);
});

test("unlock rule: with playedWorlds « replay », a world played without enough stars must be earned again (follows the difficulty)", () => {
  const { E } = setup({ pack: makePack(4, 20) });
  const play = (wi, right) => playWorld(E, wi, Array.from({ length: 20 }, (_, i) => ({ correct: i < right, attempts: 1 })));
  E.setSettings({ difficulty: "easy" });
  play(1, 13); // 65 % → 3★
  play(2, 10); // 50 % → 2★
  play(3, 20); // 5★
  assert.deepStrictEqual([1, 2, 3, 4].map(E.isUnlocked), [true, true, true, true]);
  E.setSettings({ difficulty: "medium" }); // 4★ needed
  assert.deepStrictEqual([1, 2, 3, 4].map(E.isUnlocked), [true, true, true, true], "open: played worlds stay open");
  E.setSettings({ playedWorlds: "replay" });
  assert.deepStrictEqual([1, 2, 3, 4].map(E.isUnlocked), [true, false, false, false], "replay: world 2 needs 4★ on world 1 (3★); the whole chain after it is closed, even after a 5★ world");
  assert.strictEqual(E.currentWorldId(), 1, "back to the first world without enough stars");
  assert.strictEqual(E.worldProgress(2).stars, 2, "stars kept");
  E.setSettings({ difficulty: "normal" }); // 3★ needed
  assert.deepStrictEqual([1, 2, 3, 4].map(E.isUnlocked), [true, true, false, false], "dynamic: follows the difficulty (world 2 has 2★ < 3★)");
  assert.strictEqual(E.currentWorldId(), 2);
  play(2, 16); // 80 % → 4★
  assert.deepStrictEqual([1, 2, 3, 4].map(E.isUnlocked), [true, true, true, true]);
});

test("unlock rule: real case (7 worlds with 3★, 1★, 2★, 4★, played 0★): « open » vs « replay » in normal", () => {
  const { E } = setup({ pack: makePack(7, 1) });
  const acc = { 1: 0.7, 2: 0.2, 3: 0.55, 4: 0.85, 5: 0 }; // 3★, 1★, 2★, 4★, world 5 never finished
  E.state.packs[PACK] = { worlds: {}, lastPlayed: 1 };
  for (const k of [1, 2, 3, 4]) E.state.packs[PACK].worlds[k] = { stars: E.starsFor(acc[k]), accuracy: acc[k], completed: true };
  assert.deepStrictEqual([1, 2, 3, 4].map((k) => E.worldProgress(k).stars), [3, 1, 2, 4]);
  assert.deepStrictEqual([1, 2, 3, 4, 5, 6, 7].map(E.isUnlocked), [true, true, true, true, true, false, false], "open: played worlds stay open");
  E.setSettings({ playedWorlds: "replay" });
  assert.deepStrictEqual([1, 2, 3, 4, 5, 6, 7].map(E.isUnlocked), [true, true, false, false, false, false, false], "replay: stuck on world 2 (1★ < 3★)");
  assert.strictEqual(E.currentWorldId(), 2);
});

test("resetPack erases one pack only; XP, badges and other packs kept; epoch bumped; invalid ids ignored", () => {
  const { E } = setup();
  playWorld(E, 1); playWorld(E, 2);
  E.setPack("5e/anglais/other", makePack(2, 1));
  playWorld(E, 1);
  const xp = E.state.xp, badges = E.state.badges.slice(), epoch = E.currentProfile().epoch || 0;
  assert.strictEqual(E.resetPack("nope"), false);
  assert.strictEqual(E.resetPack("__proto__"), false);
  assert.strictEqual(E.resetPack("4e/anglais/absent"), false);
  assert.strictEqual(E.resetPack(PACK), true);
  assert.strictEqual(E.totalStars(PACK), 0);
  assert.strictEqual(E.totalStars("5e/anglais/other"), 5);
  assert.strictEqual(E.state.xp, xp);
  assert.deepStrictEqual(E.state.badges, badges);
  assert.ok(E.currentProfile().epoch > epoch);
  E.setPack(PACK, makePack(4, 1));
  assert.deepStrictEqual([1, 2].map(E.isUnlocked), [true, false], "back to world 1");
});

test("stars are recomputed from the best accuracy when a save is read (old 3-star saves need no migration)", () => {
  const { E } = setup({ player: false });
  const w = j(E._internals.normalizeWorlds({ 1: { stars: 3, accuracy: 1, completed: true }, 2: { stars: 3, accuracy: 0.9, completed: true },
    3: { stars: 2, accuracy: 0.7, completed: true }, 4: { stars: 1, accuracy: 0.2, completed: true }, 5: { stars: 0, accuracy: 0, completed: false } }));
  assert.deepStrictEqual([1, 2, 3, 4, 5].map((k) => w[k].stars), [5, 4, 3, 1, 0]);
});

test("hint costs 3 XP, never below 0", () => {
  const { E } = setup({ pack: makePack(1, 5) });
  E.startWorld(1);
  assert.strictEqual(E.useHint(), 0);
  assert.strictEqual(E.state.xp, 0);
  E.answer({ correct: true, attempts: 1 });
  assert.strictEqual(E.useHint(), 3);
  assert.strictEqual(E.state.xp, 7);
  E.state.xp = 2;
  assert.strictEqual(E.useHint(), 2);
  assert.strictEqual(E.state.xp, 0);
});

test("levels: thresholds and levelInfo; endless after Légende (Légende 2, 3… every 500 XP)", () => {
  const { E } = setup();
  const t = [[0, 1, "Débutant"], [99, 1, "Débutant"], [100, 2, "Apprenti"], [250, 3, "Malin"], [450, 4, "Expert"], [700, 5, "As"], [1000, 6, "Champion"],
    [1400, 7, "Légende"], [1899, 7, "Légende"], [1900, 8, "Légende 2"], [2400, 9, "Légende 3"], [99999, 204, "Légende 198"]];
  for (const [xp, level, name] of t) {
    const li = E.levelInfo(xp);
    assert.strictEqual(li.level, level, "xp " + xp);
    assert.strictEqual(li.name, name);
  }
  assert.strictEqual(E.levelInfo(175).progress, 0.5);
  assert.strictEqual(E.levelInfo(1000).next, 1400);
  assert.strictEqual(E.levelInfo(1400).next, 1900);
  assert.strictEqual(E.levelInfo(1400).nextName, "Légende 2");
  assert.strictEqual(E.levelInfo(1650).progress, 0.5);
  assert.strictEqual(E.levelInfo(2400).icon, "🏆");
  assert.strictEqual(E.levelInfo(2400).floor, 2400);
  E.startWorld(1);
  E.state.xp = 95;
  assert.strictEqual(E.answer({ correct: true, attempts: 1 }).levelUp.name, "Apprenti");
  E.state.xp = 1895;
  assert.strictEqual(E.answer({ correct: true, attempts: 1 }).levelUp.name, "Légende 2", "a level up after Légende too");
});

/* ---------- badges ---------- */

test("badges: first_step, combo5, combo10", () => {
  const { E } = setup({ pack: makePack(1, 12) });
  E.startWorld(1);
  const got = [];
  for (let i = 0; i < 10; i++) got.push(...E.answer({ correct: true, attempts: 1 }).newBadges.map((b) => b.id));
  assert.deepStrictEqual(got, ["first_step", "combo5", "combo10"]);
});

test("badges: perfect (100 %), not with 90 %", () => {
  let { E } = setup({ pack: makePack(1, 10) });
  playWorld(E, 1, [...Array(9).fill({ correct: true, attempts: 1 }), { correct: false }]);
  assert.strictEqual(E.hasBadge("perfect"), false);
  ({ E } = setup({ pack: makePack(1, 10) }));
  playWorld(E, 1);
  assert.strictEqual(E.hasBadge("perfect"), true);
});

test("badges: translator (Curieux) after 10 different translations", () => {
  const { E } = setup();
  for (let i = 0; i < 9; i++) E.viewTranslation("w" + i + "|t");
  E.viewTranslation("w0|t");
  assert.strictEqual(E.hasBadge("translator"), false);
  assert.deepStrictEqual(j(E.viewTranslation("w9|t")).map((b) => b.id), ["translator"]);
  assert.strictEqual(E.translationsCount(), 10);
});

test("badges: bookworm = second-to-last world, or a world with a document; boss = last world passed; stars = 3★ everywhere", () => {
  let { E } = setup({ pack: makePack(5, 1) }); // world 3 shows a document
  playWorld(E, 1); playWorld(E, 2);
  assert.strictEqual(E.hasBadge("bookworm"), false);
  playWorld(E, 3);
  assert.strictEqual(E.hasBadge("bookworm"), true, "document world");
  ({ E } = setup({ pack: { worlds: makePack(4, 1).worlds.map((w) => ({ ...w, exercises: [{ type: "mcq" }] })) } })); // no document
  playWorld(E, 1); playWorld(E, 2);
  assert.strictEqual(E.hasBadge("bookworm"), false);
  playWorld(E, 3);
  assert.strictEqual(E.hasBadge("bookworm"), true, "second-to-last world");
  assert.strictEqual(E.hasBadge("boss"), false);
  assert.strictEqual(E.hasBadge("stars"), false);
  playWorld(E, 4);
  assert.strictEqual(E.hasBadge("boss"), true, "boss passed (100 %)");
  assert.strictEqual(E.hasBadge("stars"), true);
});

test("boss (last world): no heart lost, no shield used, never game over; medal by steps of 10 %; chapter validated from 80 %", () => {
  const { E } = setup({ pack: makePack(2, 10) });
  E.setSettings({ freeMistakes: 1 });
  assert.strictEqual(E.isBoss(1), false);
  assert.strictEqual(E.isBoss(2), true);
  assert.strictEqual(E.bossMedal(), null, "not played yet");
  let s = E.startWorld(2);
  assert.strictEqual(s.boss, true);
  for (let i = 0; i < 4; i++) {
    const r = E.answer({ correct: false });
    assert.deepStrictEqual([r.hearts, r.shields, r.shieldUsed, r.gameOver], [3, 1, false, false]);
  }
  for (let i = 0; i < 6; i++) E.answer({ correct: true, attempts: 1 });
  let sum = E.finishWorld();
  assert.deepStrictEqual([sum.boss, sum.passed, sum.medal.id, sum.bestMedal.id], [true, false, "silver", "silver"], "60 %");
  assert.strictEqual(E.hasBadge("boss"), false, "below 80 %: chapter not validated");
  sum = playWorld(E, 2, Array(10).fill({ correct: true, attempts: 1 }).fill({ correct: false }, 0, 2));
  assert.deepStrictEqual([sum.passed, sum.medal.id], [true, "emerald"], "80 %");
  assert.strictEqual(E.hasBadge("boss"), true);
  sum = playWorld(E, 2, Array(10).fill({ correct: false }));
  assert.deepStrictEqual([sum.passed, sum.medal.id, sum.bestMedal.id, E.bossMedal().id], [false, "chocolate", "emerald", "emerald"], "best medal kept");
  const ids = [0, 0.09, 0.1, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.99, 1].map((a) => E.medalFor(a).id);
  assert.deepStrictEqual(ids, ["chocolate", "chocolate", "wood", "stone", "copper", "iron", "bronze", "silver", "gold", "emerald", "diamond", "platinum"]);
  const w1 = E.startWorld(1);
  assert.strictEqual(w1.boss, false);
  assert.strictEqual(E.answer({ correct: false }).shieldUsed, true, "other worlds keep their shields and hearts");
});

test("boss draw: a run plays `draw` questions of the pool, all different, in a random order; other worlds play all, in order", () => {
  const pack = makePack(2, 30);
  pack.worlds[1].draw = 12;
  const { E } = setup({ pack });
  const s1 = E.startWorld(2);
  assert.strictEqual(s1.total, 12);
  assert.strictEqual(new Set(s1.order).size, 12, "no question twice");
  assert.ok(s1.order.every((i) => Number.isInteger(i) && i >= 0 && i < 30));
  assert.strictEqual(E.currentExercise(pack.worlds[1]), pack.worlds[1].exercises[s1.order[0]]);
  const orders = new Set([s1.order.join()]);
  for (let k = 0; k < 5; k++) orders.add(E.startWorld(2).order.join());
  assert.ok(orders.size > 1, "a new draw at each run");
  assert.deepStrictEqual(E.startWorld(1).order, Array.from({ length: 30 }, (_, i) => i), "not a boss: every exercise, in order");
  // resume after a reload: the same questions, checked
  const s = E.startWorld(2); E.answer({ correct: true, attempts: 1 });
  const saved = JSON.parse(JSON.stringify(s));
  assert.deepStrictEqual(E.resumeWorld(saved).order, s.order);
  assert.strictEqual(E.resumeWorld({ ...saved, order: [0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }), null, "a question twice: refused");
  assert.strictEqual(E.resumeWorld({ ...saved, order: [99, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] }), null, "out of range: refused");
  assert.strictEqual(E.resumeWorld({ ...saved, order: undefined }), null, "a boss without its order: refused");
  const w1 = JSON.parse(JSON.stringify(E.startWorld(1)));
  delete w1.order;
  assert.strictEqual(E.resumeWorld(w1).total, 30, "an older saved run of a normal world (no order) still resumes");
});

/* ---------- trophies (computed from the progress) ---------- */

const ok10 = (n) => Array(10).fill({ correct: true, attempts: 1 }).map((r, i) => (i < n ? r : { correct: false }));

test("trophy: bronze = boss ≥ 80 %, silver = + 3★ everywhere, gold = 5★ everywhere and boss ≥ 90 %; bonus XP once per tier", () => {
  const { E } = setup({ pack: makePack(3, 10) }); // worlds 1, 2 and the boss 3
  E.setSettings({ freeMistakes: 3 });
  assert.deepStrictEqual(j(E.trophy(PACK)), { tier: 0, id: "none", icon: "", name: "", next: { tier: 1, worlds: 0, stars: 0, boss: 80 } });
  playWorld(E, 1, ok10(6)); // 60 % → 2★
  playWorld(E, 2);
  let sum = playWorld(E, 3, ok10(7)); // boss 70 %: not passed
  assert.strictEqual(sum.trophy.tier, 0);
  assert.strictEqual(sum.newTrophy, false);
  const xp = E.state.xp;
  sum = playWorld(E, 3, ok10(8)); // boss 80 % → bronze
  assert.deepStrictEqual([sum.trophy.id, sum.newTrophy, sum.trophyXp], ["bronze", true, 50]);
  assert.strictEqual(E.state.xp, xp + sum.xpEarned + 50 + (sum.daily ? 30 : 0), "bonus added to the XP");
  assert.deepStrictEqual(j(sum.trophy.next), { tier: 2, worlds: 1, stars: 3, boss: 0 }, "world 1 still needs 3★");
  sum = playWorld(E, 3, ok10(8));
  assert.deepStrictEqual([sum.newTrophy, sum.trophyXp], [false, 0], "no bonus twice");
  sum = playWorld(E, 1); // 3★ everywhere → silver
  assert.deepStrictEqual([sum.trophy.id, sum.trophyXp], ["silver", 100]);
  assert.deepStrictEqual(j(sum.trophy.next), { tier: 3, worlds: 1, stars: 5, boss: 90 }, "the boss: 4★ and 80 %");
  sum = playWorld(E, 3, ok10(9)); // 90 %: still 4★
  assert.deepStrictEqual(j(sum.trophy.next), { tier: 3, worlds: 1, stars: 5, boss: 0 });
  sum = playWorld(E, 3); // 100 % → gold
  assert.deepStrictEqual([sum.trophy.id, sum.trophy.icon, sum.trophyXp, sum.trophy.next], ["gold", "🥇", 200, null]);
  E.resetPack(PACK);
  assert.strictEqual(E.trophy(PACK).tier, 0, "computed: a reset chapter has no trophy");
});

test("trophy: several tiers at once give every bonus; a level up is reported", () => {
  const { E } = setup({ pack: makePack(3, 10) });
  playWorld(E, 1); playWorld(E, 2);
  E.state.xp = 990;
  const sum = playWorld(E, 3);
  assert.deepStrictEqual([sum.trophy.id, sum.trophyXp], ["gold", 350]);
  assert.ok(sum.levelUp && sum.levelUp.level >= 7, "level up from the bonus");
});

test("trophy: computed for packs that are not loaded (catalogue boss id), and for existing saves", () => {
  const { env, E } = setup();
  const unit = env.window.Packs.units().find((u) => u.worldCount >= 2 && u.boss);
  assert.ok(unit, "the catalogue gives the boss id of each playable pack");
  const worlds = {};
  for (let i = 0; i < unit.worldCount; i++) worlds["w" + i] = { stars: 3, accuracy: 0.7, completed: true };
  worlds[unit.boss] = { stars: 4, accuracy: 0.85, completed: true };
  E.state.packs[unit.id] = { worlds, lastPlayed: 1 };
  assert.strictEqual(E.trophy(unit.id).id, "silver", "boss passed and 3★ everywhere");
  worlds[unit.boss].accuracy = 0.79;
  assert.strictEqual(E.trophy(unit.id).tier, 0, "boss under 80 %");
  assert.deepStrictEqual(j(E.trophy("4e/anglais/nope")), { tier: 0, id: "none", icon: "", name: "", next: null }, "unknown pack: no trophy");
  const group = env.window.Packs.list().find((c) => c.groups);
  if (group) assert.strictEqual(E.trophy(group.id).next, null, "a chapter par groupes has no trophy of its own (each group has one)");
});

test("badges: stars needs 3★ on every world of the chapter", () => {
  const { E } = setup({ pack: { worlds: [{ id: 1, exercises: [{}, {}] }, { id: 2, exercises: [{}, {}] }] } });
  playWorld(E, 1);
  playWorld(E, 2, [{ correct: true, attempts: 1 }, { correct: true, attempts: 2 }]); // 75 % → 2★
  assert.strictEqual(E.hasBadge("stars"), false);
  playWorld(E, 2);
  assert.strictEqual(E.hasBadge("stars"), true);
});

test("badges: streak3 after 3 days in a row; a streak is still alive the day after", () => {
  const { E } = setup({ pack: makePack(1, 5) });
  const pad = (n) => String(n).padStart(2, "0");
  const daysAgo = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  E.state.days.push(daysAgo(3), daysAgo(1)); // 2 days ago is missing
  assert.strictEqual(E.streak(), 1, "not played today yet: the streak counts from yesterday");
  E.startWorld(1);
  E.answer({ correct: true }); // today → yesterday + today
  assert.strictEqual(E.streak(), 2);
  assert.strictEqual(E.hasBadge("streak3"), false);
  E.state.days.push(daysAgo(2)); // gap filled: 4 days in a row (3 days ago → today)
  E.answer({ correct: true });
  assert.strictEqual(E.streak(), 4);
  assert.strictEqual(E.hasBadge("streak3"), true);
});

test("badges: explorer after answering in 2 different chapters; lastPack follows", () => {
  const { E } = setup();
  E.startWorld(1); E.answer({ correct: true });
  assert.strictEqual(E.hasBadge("explorer"), false);
  assert.strictEqual(E.lastPack(), PACK);
  E.setPack("5e/anglais/other", makePack(2, 1));
  E.startWorld(1); E.answer({ correct: false });
  assert.strictEqual(E.hasBadge("explorer"), true);
  assert.strictEqual(E.lastPack(), "5e/anglais/other");
});

test("progress is stored per pack; packSummary clamps to worldCount", () => {
  const { E } = setup();
  playWorld(E, 1);
  E.setPack("5e/anglais/other", makePack(2, 1));
  assert.strictEqual(E.worldProgress(1).stars, 0);
  assert.strictEqual(E.totalStars(), 5);
  assert.strictEqual(E.totalStars(PACK), 5);
  assert.deepStrictEqual(j(E.packSummary(PACK, 4)).stars, 5);
  assert.strictEqual(E.packSummary(PACK, 4).maxStars, 20);
  assert.strictEqual(E.packSummary(PACK, 4).progress, 0.25);
  E.state.packs[PACK].worlds = { 1: { stars: 5 }, 2: { stars: 5 }, 9: { stars: 5 } };
  assert.strictEqual(E.packSummary(PACK, 2).stars, 10);
  assert.strictEqual(E.packSummary(PACK, 2).worldsDone, 2);
});

/* ---------- players, names, leaderboard ---------- */

test("names: trimmed, control / bidi characters removed, 20 chars max, unique (case-insensitive)", () => {
  const { E } = setup({ player: false });
  const I = E._internals;
  assert.strictEqual(I.cleanName("  Lé\u0000a‮ ​  B  "), "Léa B");
  assert.strictEqual(E.validateName("   "), "Écris ton prénom ou un pseudo.");
  assert.strictEqual(E.validateName("x".repeat(21)), "20 lettres maximum.");
  assert.ok(E.createProfile("Léa", "🦊").ok);
  assert.match(E.createProfile("lÉA", "🦊").error, /existe déjà/);
  assert.strictEqual(I.suffixName("ABCDEFGHIJKLMNOPQRST", 2), "ABCDEFGHIJKLMNOP (2)");
});

test("leaderboard: global by XP then stars; per chapter by chapter stars (clamped) then XP", () => {
  const { E } = setup({ name: "A" });
  E.state.xp = 50; E.state.packs[PACK] = { worlds: { 1: { stars: 3 } }, lastPlayed: 1 }; E.setSound(false);
  E.createProfile("B", "🐼"); E.state.xp = 50; E.state.packs[PACK] = { worlds: { 1: { stars: 5 }, 2: { stars: 5 }, 3: { stars: 5 } }, lastPlayed: 1 }; E.setSound(false);
  E.createProfile("C", "🐯"); E.state.xp = 80; E.setSound(false);
  assert.deepStrictEqual(j(E.leaderboard()).map((r) => r.name), ["C", "B", "A"]);
  const per = j(E.leaderboard(PACK, 2));
  assert.deepStrictEqual(per.map((r) => [r.name, r.packStars]), [["B", 10], ["A", 3], ["C", 0]]);
  // per subject: stars of all its chapters (each clamped), then XP
  E.state.packs["4e/anglais/autre"] = { worlds: { 1: { stars: 5 }, 2: { stars: 5 } }, lastPlayed: 1 }; E.setSound(false); // C
  const subj = j(E.leaderboard([{ id: PACK, worldCount: 2 }, { id: "4e/anglais/autre", worldCount: 1 }]));
  assert.deepStrictEqual(subj.map((r) => [r.name, r.packStars]), [["B", 10], ["C", 5], ["A", 3]]);
});

test("reset clears the progress of the current player only (and bumps its epoch)", () => {
  const { E } = setup();
  playWorld(E, 1);
  const id = E.currentProfile().id;
  E.reset();
  assert.strictEqual(E.state.xp, 0);
  assert.deepStrictEqual(j(E.state.packs), {});
  assert.ok(E.profiles().find((p) => p.id === id).epoch > 0);
});

/* ---------- validation of hostile input ---------- */

test("safeJsonParse drops __proto__ / constructor / prototype keys", () => {
  const { E } = setup({ player: false });
  const o = E._internals.safeJsonParse('{"__proto__":{"polluted":1},"constructor":{"x":1},"a":{"prototype":2,"b":3}}');
  assert.strictEqual(({}).polluted, undefined);
  assert.deepStrictEqual(j(o), { a: { b: 3 } });
  assert.throws(() => E._internals.safeJsonParse("{oops"));
});

test("normalizeProfile: avatar whitelist, id format, clamping, pack paths, world ids, caps", () => {
  const { E } = setup({ player: false });
  const packs = JSON.parse('{"__proto__":{"worlds":{}}}');
  Object.assign(packs, {
    "4e/anglais/ok": { lastPlayed: 1e20, worlds: { 1: { stars: 99, accuracy: 7 }, "w-2": { stars: -3, accuracy: "x" }, "<b>": { stars: 3 }, constructor: { stars: 3 } } },
    "constructor": { worlds: {} }, "UPPER/x/y": { worlds: {} }, "a/b": { worlds: {} }, "../x/y": { worlds: {} }, ["4e/anglais/" + "a".repeat(61)]: { worlds: {} }
  });
  for (let i = 0; i < 150; i++) packs["f/x/p" + i] = { worlds: {} };
  const worlds = {}; for (let i = 0; i < 300; i++) worlds[i] = { stars: 1 };
  packs["4e/anglais/many"] = { worlds };
  const p = j(E._internals.normalizeProfile({
    id: '"><img src=x>', name: "<b>Hacker</b>‮", avatar: "<svg onload=1>", createdAt: "x",
    state: { xp: 1e99, packs, badges: ["boss", "boss", "nope"], translations: ["abc123", "<script>", "a".repeat(400)], days: ["<x>", "2026-11-01"], bestCombo: 1e9, lastPack: "<img>", sound: 0 }
  }));
  assert.match(p.id, /^p[a-z0-9]{4,24}$/);
  assert.strictEqual(p.avatar, "🦊");
  assert.strictEqual(p.name, "<b>Hacker</b>");
  assert.strictEqual(p.state.xp, 1000000);
  assert.strictEqual(p.state.bestCombo, 10000);
  assert.ok(Object.keys(p.state.packs).length <= 100);
  assert.ok(Object.keys(p.state.packs).every((k) => /^[a-z0-9-]{1,30}\/[a-z0-9-]{1,30}\/[a-z0-9-]{1,60}$/.test(k)));
  const ok = p.state.packs["4e/anglais/ok"];
  assert.deepStrictEqual(Object.keys(ok.worlds).sort(), ["1", "constructor", "w-2"].filter((k) => k !== "constructor").concat(Object.keys(ok.worlds).includes("constructor") ? ["constructor"] : []).sort());
  assert.deepStrictEqual(ok.worlds["1"], { stars: 5, accuracy: 1, completed: true });
  assert.deepStrictEqual(ok.worlds["w-2"], { stars: 0, accuracy: 0, completed: false });
  assert.ok(ok.lastPlayed <= 4102444800000);
  if (p.state.packs["4e/anglais/many"]) assert.ok(Object.keys(p.state.packs["4e/anglais/many"].worlds).length <= 100);
  assert.deepStrictEqual(p.state.badges, ["boss"]);
  assert.deepStrictEqual(p.state.translations, ["abc123"]);
  assert.deepStrictEqual(p.state.days, ["2026-11-01"]);
  assert.strictEqual(p.state.lastPack, null);
  assert.strictEqual(p.state.sound, false);
  assert.strictEqual(E._internals.normalizeProfile({ name: " ​ " }), null, "empty name → rejected");
});

test("data in another format (old versions) is ignored", () => {
  const { E } = setup({ player: false });
  const I = E._internals;
  assert.strictEqual(I.parseDb(JSON.stringify({ version: 2, profiles: [{ name: "Old" }] })), null);
  assert.strictEqual(I.parseDb("{oops"), null);
  assert.strictEqual(I.parseDb(JSON.stringify({ version: 3, profiles: [{ name: "" }, 42] })), null, "no valid player = corrupt");
  assert.deepStrictEqual(j(I.parseDb(JSON.stringify({ version: 3, profiles: [] }))).profiles, []);
  assert.deepStrictEqual(j(I.normalizeState({ xp: 5, worlds: { 1: { stars: 3 } } })).packs, {});
  assert.strictEqual(I.uncompact({ v: 2, p: [["pabcd1234", "X", "🦊", 1, [[1, 3, 100]]]] }), null);
});

/* ---------- right answers counter, tiered badges, older saves ---------- */

const OLD_BADGES = ["first_step", "combo5", "combo10", "perfect", "translator", "bookworm", "boss", "stars", "streak3", "explorer"];

test("badges: the first ten keep their place (the cookie stores indexes); tiers are added at the end", () => {
  const { E } = setup({ player: false });
  assert.deepStrictEqual(j(E.BADGES.slice(0, 10).map((b) => b.id)), OLD_BADGES);
  const ids = E.BADGES.map((b) => b.id);
  assert.strictEqual(new Set(ids).size, ids.length, "unique ids");
  for (const id of ["chapters3", "chapters30", "gold1", "gold10", "stars50", "stars1000", "streak7", "streak30", "correct100", "correct5000"]) assert.ok(ids.includes(id), id);
  assert.ok(E.BADGES.filter((b) => b.family).every((b) => Number.isInteger(b.goal) && b.goal > 0));
});

test("correct: counts right answers only (a 2nd try too), never a skipped or wrong one", () => {
  const { E } = setup({ pack: makePack(1, 10) });
  E.startWorld(1);
  E.answer({ correct: true, attempts: 1 }); E.answer({ correct: true, attempts: 2 });
  E.answer({ correct: false }); E.answer({ skipped: true });
  assert.strictEqual(E.state.correct, 2);
  assert.strictEqual(j(E.badgeValues()).correct, 2);
});

test("tiered badges: right answers, stars, days in a row, chapters (trophies) and gold trophies; a badge earned stays earned", () => {
  const { E } = setup({ pack: makePack(3, 10) });
  E.state.correct = 98;
  E.startWorld(1);
  E.answer({ correct: true });
  assert.ok(!E.hasBadge("correct100"));
  assert.deepStrictEqual(j(E.answer({ correct: true }).newBadges).map((b) => b.id), ["correct100"]);
  E.quitWorld();
  // days in a row: 7 days up to today
  const d = new Date(), days = [];
  for (let i = 6; i >= 0; i--) { const x = new Date(d); x.setDate(d.getDate() - i); days.push(x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0")); }
  E.state.days = days;
  playWorld(E, 1); playWorld(E, 2);
  assert.ok(E.hasBadge("streak3") && E.hasBadge("streak7") && !E.hasBadge("streak14"));
  const sum = playWorld(E, 3); // gold trophy at once
  const got = sum.newBadges.map((b) => b.id);
  assert.ok(got.includes("boss") && got.includes("gold1"), got.join());
  assert.ok(!E.hasBadge("chapters3"));
  // stars: 50 in total (other packs count too)
  const w = {}; for (let i = 1; i <= 10; i++) w[i] = { stars: 5, accuracy: 1, completed: true };
  E.state.packs["5e/anglais/other"] = { worlds: w, lastPlayed: 1 };
  playWorld(E, 1);
  assert.ok(E.hasBadge("stars50") && !E.hasBadge("stars100"));
  assert.deepStrictEqual(j(E.badgeValues()), { chapters: 1, gold: 1, stars: 65, streak: 7, correct: 140, daily: E.state.dailyDone });
  E.resetPack(PACK); E.resetPack("5e/anglais/other");
  E.state.days = [];
  assert.ok(E.hasBadge("stars50") && E.hasBadge("gold1") && E.hasBadge("streak7"), "kept after a reset");
});

test("older saves: no correct counter → 0 (storage, .save, cookie); hostile values are clamped", () => {
  const { E } = setup({ player: false });
  const I = E._internals;
  const old = { xp: 12, packs: {}, badges: ["boss", "stars"], translations: [], days: [], sound: true, bestCombo: 3, lastPack: null };
  assert.strictEqual(j(I.normalizeState(old)).correct, 0);
  for (const [v, want] of [["x", 0], [-5, 0], [1e99, 10000000], [12.7, 13], [null, 0]]) assert.strictEqual(I.normalizeState({ ...old, correct: v }).correct, want, String(v));
  // a cookie written before the counter (14 fields)
  const c = I.uncompact({ v: 3, c: "pcook00001", p: [["pcook00001", "Old", "🦊", 40, [], [6, 7, 9], [], ["20261101"], 1, 3, 1, "", "41ono", 0]] });
  assert.strictEqual(c.profiles[0].state.correct, 0);
  assert.deepStrictEqual(j(c.profiles[0].state.badges), ["boss", "stars", "explorer"]);
  // a .save written before the counter
  const inner = (o) => { const s = JSON.stringify(o); return "RQSAVE." + Buffer.from(s).toString("base64") + "." + I.hash(s); };
  const r = E.parseImport(inner({ app: "revision-quest", version: 3, profile: { name: "Vieux", state: old } }));
  assert.ok(r.ok);
  assert.strictEqual(r.profile.state.correct, 0);
  assert.deepStrictEqual(j(r.profile.state.badges), ["boss", "stars"]);
});

test("correct goes everywhere the state goes: cookie (last field), .save, share code, merge (highest)", async () => {
  const jar = cookieJar();
  const E = load({ cookies: jar }).window.Engine;
  E.createProfile("Cora", "🐸");
  E.state.correct = 4321; E.setSound(true);
  const compact = E._internals.compactProfile(E.currentProfile());
  assert.strictEqual(compact.length, 16);
  assert.strictEqual(compact[14], 4321, "added at the end of the compact profile");
  assert.strictEqual(load({ cookies: jar }).window.Engine.state.correct, 4321, "cookie round-trip");
  const E2 = load().window.Engine;
  assert.strictEqual(E2.parseImport(E.exportProfile().content).profile.state.correct, 4321, ".save");
  assert.strictEqual((await E2.parseShareCode(await E.shareCode())).profile.state.correct, 4321, "share code");
  const I = E._internals;
  const P = (correct) => I.normalizeProfile({ id: "pcorr00001", name: "Cora", state: { correct } });
  const m = j(I.mergeDb({ currentId: null, deleted: {}, profiles: [P(10)] }, { currentId: null, deleted: {}, profiles: [P(25)] }));
  assert.strictEqual(m.profiles[0].state.correct, 25);
});

/* ---------- « à réviser » ---------- */

test("à réviser: a chapter started and not played for 14 days; the first world played again gives +50 % XP, once; nothing is lost", () => {
  const { E } = setup({ pack: makePack(3, 10) });
  const DAY = 86400000;
  assert.strictEqual(E.needsReview(PACK), false, "never played");
  playWorld(E, 1);
  assert.strictEqual(E.needsReview(PACK), false, "just played");
  E.state.packs[PACK].lastPlayed = Date.now() - 13 * DAY;
  assert.strictEqual(E.needsReview(PACK), false, "13 days");
  E.state.packs[PACK].lastPlayed = Date.now() - 14 * DAY;
  assert.strictEqual(E.needsReview(PACK), true, "14 days");
  const stars = E.totalStars(PACK), trophy = E.trophy(PACK).tier;
  // a world started then quit keeps the bonus for the next world, the same day
  E.startWorld(2); E.answer({ correct: true }); E.quitWorld();
  assert.strictEqual(E.needsReview(PACK), true, "still due after a quit");
  const xp = E.state.xp;
  const sum = playWorld(E, 2);
  assert.strictEqual(sum.reviewXp, Math.round(sum.xpEarned / 2));
  assert.ok(sum.reviewXp > 0);
  assert.strictEqual(E.state.xp, xp + sum.xpEarned + sum.reviewXp + (sum.daily ? 30 : 0));
  assert.strictEqual(E.needsReview(PACK), false, "reviewed");
  assert.strictEqual(playWorld(E, 1).reviewXp, 0, "only the first world");
  assert.ok(E.totalStars(PACK) >= stars && E.trophy(PACK).tier >= trophy, "no star or trophy lost");
  E.state.packs["5e/anglais/old"] = { worlds: {}, lastPlayed: 1 };
  assert.strictEqual(E.needsReview("5e/anglais/old"), false, "opened but no world finished: not started");
});

/* ---------- daily challenge ---------- */

const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };

test("daily: 3 goals drawn from the date, the same all day, never two of the same kind; « review » only when a chapter needs it", () => {
  const { E } = setup();
  const d1 = j(E.daily());
  assert.strictEqual(d1.day, today());
  assert.strictEqual(d1.goals.length, 3);
  assert.deepStrictEqual(j(E.daily()), d1, "the same during the day");
  assert.ok(!d1.goals.some((g) => g.id === "review"), "no chapter to review: no review goal");
  const seen = new Set();
  for (let i = 0; i < 400; i++) {
    const day = new Date(2026, 0, 1 + i);
    const key = day.getFullYear() + "-" + String(day.getMonth() + 1).padStart(2, "0") + "-" + String(day.getDate()).padStart(2, "0");
    const fresh = E._internals.drawDaily(key, true);
    assert.deepStrictEqual(j(fresh), j(E._internals.drawDaily(key, true)), "deterministic");
    const kinds = fresh.map((id) => id.replace(/\d+$/, ""));
    assert.strictEqual(new Set(kinds).size, 3, key + " " + fresh);
    fresh.forEach((id) => seen.add(id));
    assert.ok(!E._internals.drawDaily(key, false).includes("review"));
  }
  assert.strictEqual(seen.size, 7, "every goal comes up: " + [...seen]);
});

test("daily: progress from answers and finished worlds; +30 XP and the badge once when the 3 goals are reached", () => {
  const { E } = setup({ pack: makePack(3, 10) });
  E.state.daily = { day: today(), goals: ["worlds2", "combo10", "correct20"], progress: [0, 0, 0], done: false };
  let sum = playWorld(E, 1);
  assert.deepStrictEqual(j(E.daily().goals.map((g) => g.progress)), [1, 10, 10]);
  assert.strictEqual(sum.daily, false);
  const xp = E.state.xp;
  sum = playWorld(E, 2);
  assert.strictEqual(sum.daily, true);
  assert.strictEqual(E.daily().done, true);
  assert.strictEqual(E.state.xp, xp + sum.xpEarned + sum.trophyXp + sum.reviewXp + 30);
  assert.strictEqual(E.state.dailyDone, 1);
  assert.ok(sum.newBadges.some((b) => b.id === "daily1"));
  assert.strictEqual(playWorld(E, 1).daily, false, "once a day");
  assert.strictEqual(E.state.dailyDone, 1);
  // the next day: a new challenge
  E.state.daily.day = "2000-01-01";
  assert.notStrictEqual(E.daily().day, "2000-01-01");
  assert.strictEqual(E.daily().done, false);
});

test("daily: boss, one more star on a world already done, a chapter « à réviser »; answers can complete it too", () => {
  const { E } = setup({ pack: makePack(3, 10) });
  playWorld(E, 1, ok10(6));
  E.state.packs[PACK].lastPlayed = Date.now() - 20 * 86400000;
  E.state.daily = { day: today(), goals: ["review", "star", "boss"], progress: [0, 0, 0], done: false };
  playWorld(E, 1); // review + one more star
  assert.deepStrictEqual(j(E.daily().goals.map((g) => g.progress)), [1, 1, 0]);
  playWorld(E, 2); // a new world: no star « de plus »
  assert.strictEqual(E.daily().goals[1].progress, 1);
  assert.strictEqual(playWorld(E, 3, ok10(2)).daily, true, "a boss played to the end, even failed");
  // completed by an answer: the bonus comes with it
  E.state.daily = { day: today(), goals: ["worlds2", "combo10", "correct20"], progress: [2, 10, 19], done: false };
  E.startWorld(1);
  const r = E.answer({ correct: true, attempts: 1 });
  assert.strictEqual(r.daily, true);
  assert.strictEqual(E.state.dailyDone, 2);
});

test("daily: normalized (hostile values), merged (newest day, most advanced), never in the cookie; dailyDone is", () => {
  const jar = cookieJar();
  const E = load({ cookies: jar }).window.Engine;
  const I = E._internals;
  const ok = { day: "2026-11-14", goals: ["worlds2", "combo10", "boss"], progress: [5, 3, "x"], done: true };
  assert.deepStrictEqual(j(I.normalizeState({ daily: ok }).daily), { day: "2026-11-14", goals: ["worlds2", "combo10", "boss"], progress: [2, 3, 0], done: true });
  for (const bad of [null, "x", { ...ok, day: "14/11/2026" }, { ...ok, goals: ["worlds2", "worlds2", "boss"] }, { ...ok, goals: ["nope", "combo10", "boss"] },
    { ...ok, goals: ["worlds2", "boss"] }, { ...ok, progress: "123" }, { ...ok, goals: ["__proto__", "combo10", "boss"] }]) {
    assert.strictEqual(I.normalizeState({ daily: bad }).daily, null, JSON.stringify(bad));
  }
  assert.strictEqual(I.normalizeState({}).daily, null, "older saves: no challenge");
  assert.strictEqual(I.normalizeState({}).dailyDone, 0);
  const P = (daily, dailyDone) => I.normalizeProfile({ id: "pdaily0001", name: "Dan", state: { daily, dailyDone } });
  const merge = (a, b) => j(I.mergeDb({ currentId: null, deleted: {}, profiles: [P(a, 1)] }, { currentId: null, deleted: {}, profiles: [P(b, 4)] })).profiles[0].state;
  const day = (d, progress, done) => ({ day: d, goals: ["worlds2", "combo10", "boss"], progress, done });
  assert.deepStrictEqual(merge(day("2026-11-14", [2, 1, 0], false), day("2026-11-14", [0, 7, 1], false)).daily.progress, [2, 7, 1]);
  assert.strictEqual(merge(day("2026-11-13", [2, 10, 1], true), day("2026-11-14", [0, 0, 0], false)).daily.day, "2026-11-14");
  assert.strictEqual(merge(day("2026-11-14", [2, 10, 1], true), null).daily.done, true);
  assert.strictEqual(merge(null, null).dailyDone, 4);
  E.createProfile("Dan", "🦊");
  E.daily(); E.state.dailyDone = 6; E.setSound(true);
  const R = load({ cookies: jar }).window.Engine;
  assert.strictEqual(R.state.dailyDone, 6);
  assert.strictEqual(R.state.daily, null, "the challenge only lives one day: not in the cookie");
  assert.strictEqual(R.parseImport(E.exportProfile().content).profile.state.daily.day, today(), "kept in a .save");
});

/* ---------- multi-tab merge ---------- */

test("merge: max xp / stars / accuracy, unions of badges, days, translations, newest lastPack, local current player", () => {
  const { E } = setup({ player: false });
  const I = E._internals;
  const prof = (state, extra) => I.normalizeProfile(Object.assign({ id: "pmerge0001", name: "Ana", avatar: "🦊", createdAt: 5, state }, extra));
  const mine = { currentId: "pmerge0001", deleted: {}, profiles: [prof({ xp: 50, badges: ["combo5"], days: ["2026-11-02"], translations: ["a1"], lastPack: "4e/anglais/x",
    packs: { "4e/anglais/x": { worlds: { 1: { stars: 3, accuracy: 0.6 } }, lastPlayed: 10 }, "5e/anglais/y": { worlds: { 2: { stars: 1, accuracy: 0.5 } }, lastPlayed: 1 } } })] };
  const other = { currentId: "pother0001", deleted: {}, profiles: [
    prof({ xp: 77, badges: ["first_step"], days: ["2026-11-01"], translations: ["b2"], lastPack: "5e/anglais/y",
      packs: { "4e/anglais/x": { worlds: { 1: { stars: 2, accuracy: 0.8 }, 3: { stars: 1, accuracy: 0.5 } }, lastPlayed: 5 }, "5e/anglais/y": { worlds: {}, lastPlayed: 99 } } }),
    I.normalizeProfile({ id: "pother0001", name: "ana", avatar: "🐼", state: {} })] };
  const m = j(I.mergeDb(mine, other));
  const a = m.profiles.find((p) => p.id === "pmerge0001").state;
  assert.strictEqual(a.xp, 77);
  assert.deepStrictEqual(a.packs["4e/anglais/x"].worlds["1"], { stars: 4, accuracy: 0.8, completed: true });
  assert.strictEqual(a.packs["4e/anglais/x"].worlds["3"].stars, 2, "50 % → 2★");
  assert.deepStrictEqual(a.badges, ["first_step", "combo5"]);
  assert.deepStrictEqual(a.days, ["2026-11-01", "2026-11-02"]);
  assert.deepStrictEqual(a.translations.sort(), ["a1", "b2"]);
  assert.strictEqual(a.lastPack, "5e/anglais/y");
  assert.strictEqual(m.currentId, "pmerge0001");
  assert.deepStrictEqual(m.profiles.map((p) => p.name), ["Ana", "ana (2)"], "player created elsewhere kept, name made unique");
});

test("merge: tombstones win, newest epoch wins without merging", () => {
  const { E } = setup({ player: false });
  const I = E._internals;
  const P = (id, xp, epoch) => I.normalizeProfile({ id, name: id, epoch, state: { xp } });
  const m1 = j(I.mergeDb({ currentId: null, deleted: {}, profiles: [P("pkeep00001", 1), P("pdead00001", 9)] }, { currentId: null, deleted: { pdead00001: 123 }, profiles: [] }));
  assert.deepStrictEqual(m1.profiles.map((p) => p.id), ["pkeep00001"]);
  assert.strictEqual(m1.deleted.pdead00001, 123);
  const m2 = j(I.mergeDb({ currentId: null, deleted: {}, profiles: [P("preset0001", 999, 0)] }, { currentId: null, deleted: {}, profiles: [P("preset0001", 0, 50)] }));
  assert.strictEqual(m2.profiles[0].state.xp, 0, "reset (newer epoch) wins over higher stale xp");
});

test("save(): a stale copy written by another tab is merged, never overwritten; storage event merges too", () => {
  const ls = storage(), jar = cookieJar();
  const A = load({ localStorage: ls, cookies: jar }).window.Engine;
  A.createProfile("Ana", "🦊");
  const B = load({ localStorage: ls, cookies: jar });
  const EB = B.window.Engine;
  EB.createProfile("Ben", "🐼");          // B writes; A never heard about it
  A.setSound(false);                      // A saves with a stale db
  let d = JSON.parse(ls.getItem("revisionQuest.v3"));
  assert.deepStrictEqual(d.profiles.map((p) => p.name).sort(), ["Ana", "Ben"]);
  // deletion in A, then a stale write from B cannot resurrect
  const benId = d.profiles.find((p) => p.name === "Ben").id;
  A.deleteProfile(benId);
  let called = 0; EB.onExternalChange(() => called++);
  B.storageEvent("revisionQuest.v3", ls.getItem("revisionQuest.v3"));
  assert.strictEqual(called, 1);
  assert.ok(!EB.profiles().some((p) => p.id === benId), "storage event merged the deletion");
  EB.setSound(true);
  d = JSON.parse(ls.getItem("revisionQuest.v3"));
  assert.ok(!d.profiles.some((p) => p.id === benId) && d.deleted[benId] > 0);
  // without another writer: exact (a hint cost is not undone)
  A.state.xp = 10; A.setSound(true); A.useHint();
  assert.strictEqual(JSON.parse(ls.getItem("revisionQuest.v3")).profiles.find((p) => p.name === "Ana").state.xp, 7);
});

/* ---------- storage, cookie backup, .save files ---------- */

test("load: corrupt v3 is backed up and the cookie backup is used", () => {
  const ls = storage(), jar = cookieJar();
  const E = load({ localStorage: ls, cookies: jar }).window.Engine;
  E.createProfile("Fresh", "🐯"); E.state.xp = 321; E.setSound(true);
  ls.setItem("revisionQuest.v3", "{broken");
  const E2 = load({ localStorage: ls, cookies: jar }).window.Engine;
  assert.deepStrictEqual(E2.profiles().map((p) => p.name), ["Fresh"]);
  assert.strictEqual(E2.state.xp, 321);
  assert.strictEqual(ls.getItem("revisionQuest.v3.corrupt"), "{broken");
  assert.ok(JSON.parse(ls.getItem("revisionQuest.v3")).profiles.length === 1, "v3 rewritten");
});

test("cookie backup: round-trip, SameSite=Strict, no translations, ≤ 6 KB and ≤ 2 chunks, current player first", () => {
  const jar = cookieJar();
  const E = load({ cookies: jar }).window.Engine;
  for (let i = 0; i < 12; i++) {
    E.createProfile("Joueur" + i, "🦊");
    for (let t = 0; t < 100; t++) E.viewTranslation(i + "-" + t + "|x");
    for (let q = 0; q < 4; q++) { const w = {}; for (let k = 1; k <= 10; k++) w[k] = { stars: 3, accuracy: 0.97, completed: true }; E.state.packs["4e/anglais/p" + q] = { worlds: w, lastPlayed: 1000 + i }; }
    E.setSound(true);
  }
  const names = [...jar.jar.keys()];
  assert.ok(names.filter((n) => /^aaa_save_\d+$/.test(n)).length <= 2, names.join());
  assert.ok(jar.size() <= E._internals.COOKIE_MAX_BYTES + 100, "cookie header " + jar.size());
  assert.ok([...jar.jar.values()].every((c) => c.sameSite === "Strict" && c.path === "/" && /^[A-Za-z0-9_-]*$/.test(c.value)));
  const R = load({ cookies: jar }).window.Engine; // localStorage empty → restore from cookie
  assert.strictEqual(R.currentProfile().name, "Joueur11");
  assert.ok(R.profiles().length >= 1 && R.profiles().length < 12, "least recent players dropped: " + R.profiles().length);
  assert.strictEqual(R.translationsCount(), 0);
  assert.strictEqual(R.totalStars(), 200, "4 packs × 10 worlds × 5★ (97 %)");
});

test("cookie backup: small saves round-trip exactly (minus translations)", () => {
  const jar = cookieJar();
  const E = load({ cookies: jar }).window.Engine;
  E.createProfile("Mia", "🐸");
  E.setPack(PACK, makePack());
  playWorld(E, 1);
  E.viewTranslation("a|b");
  const before = j(E.currentProfile());
  const R = load({ cookies: jar }).window.Engine;
  const after = j(R.currentProfile());
  before.state.translations = [];
  before.state.daily = null; // today's challenge is not in the cookie
  Object.values(before.state.packs).forEach((p) => { p.lastPlayed = Math.floor(p.lastPlayed / 1000) * 1000; });
  assert.deepStrictEqual(after, before);
});

test("cookie path is the game folder, Secure on HTTPS; old big chunks are removed", () => {
  const jar = cookieJar();
  jar.set("aaa_save_9=AAAA; path=/repo/");
  const E = load({ cookies: jar, pathname: "/repo/index.html", protocol: "https:" }).window.Engine;
  E.createProfile("Sam", "🐱");
  const c = [...jar.jar.entries()];
  assert.ok(c.every(([, v]) => v.path === "/repo/" && v.secure), JSON.stringify(c));
  assert.ok(!jar.jar.has("aaa_save_9"));
});

test(".save: export → import round-trip; checksum, format, version and size are checked", () => {
  const { E } = setup();
  playWorld(E, 1);
  const f = E.exportProfile();
  assert.match(f.filename, /^Léa-revision-quest\.save$/);
  assert.match(f.content, /^RQSAVE\.[A-Za-z0-9+/]+=*\.[a-z0-9]+$/);
  const E2 = load().window.Engine;
  const r = E2.parseImport(f.content);
  assert.ok(r.ok);
  const p = E2.importProfile(r.profile, "copy");
  assert.deepStrictEqual(j(p.state), j(E.state));
  const parts = f.content.split(".");
  assert.match(E2.parseImport(parts[0] + "." + parts[1] + ".zzz").error, /abîmé ou a été modifié/);
  assert.match(E2.parseImport("hello").error, /n'est pas une sauvegarde/);
  assert.strictEqual(E2.parseImport("RQSAVE." + "A".repeat(600000) + ".a").ok, false);
  const inner = (o) => { const s = JSON.stringify(o); return "RQSAVE." + Buffer.from(s).toString("base64") + "." + E2._internals.hash(s); };
  assert.match(E2.parseImport(inner({ app: "revision-quest", version: 4, profile: { name: "X" } })).error, /plus récente/);
  assert.strictEqual(E2.parseImport(inner({ app: "revision-quest", version: 2, profile: { name: "X" } })).ok, false);
  assert.strictEqual(E2.parseImport(inner({ app: "other", version: 3, profile: { name: "X" } })).ok, false);
  // conflict + copy naming
  const again = E2.parseImport(f.content);
  assert.strictEqual(again.conflict.name, "Léa");
  assert.strictEqual(E2.importProfile(again.profile, "copy").name, "Léa (2)");
  assert.strictEqual(E2.importProfile(again.profile, "replace").name, "Léa");
  assert.strictEqual(E2.profiles().length, 2);
});

/* ---------- comfort settings (pause, free mistakes, animations) ---------- */

const NO = { pauseEvery: 4, freeMistakes: 1, animations: "normal", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" };
const YES = { pauseEvery: 2, freeMistakes: 2, animations: "boost", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" };

test("comfort: the creation answer picks the initial settings (yes → 2 / 2 / boost, no → 4 / 1 / normal) and is never stored", () => {
  const ls = storage(), jar = cookieJar();
  const E = load({ localStorage: ls, cookies: jar }).window.Engine;
  assert.deepStrictEqual(j(E.comfortDefaults(true)), YES);
  assert.deepStrictEqual(j(E.comfortDefaults(false)), NO);
  assert.deepStrictEqual(j(E.settings()), NO, "no player selected → defaults");
  E.createProfile("Ana", "🦊", true);
  assert.deepStrictEqual(j(E.settings()), YES);
  assert.ok(E.currentProfile().settingsAt > 0);
  E.createProfile("Ben", "🐼", false);
  assert.deepStrictEqual(j(E.settings()), NO);
  E.createProfile("Cléo", "🐯");
  assert.deepStrictEqual(j(E.settings()), NO, "no answer → like no");
  const raw = ls.getItem("revisionQuest.v3");
  const p = JSON.parse(raw).profiles[0];
  assert.deepStrictEqual(Object.keys(p).sort(), ["avatar", "createdAt", "epoch", "id", "name", "settings", "settingsAt", "state"]);
  assert.deepStrictEqual(Object.keys(p.settings).sort(), ["animations", "difficulty", "figureStyle", "freeMistakes", "grade", "pauseEvery", "playedWorlds", "seasonal"]);
  const all = raw + jar.get() + E.exportProfile(p.id).content;
  assert.doesNotMatch(all, /tda|adhd|comfort|answer|oui/i, "no trace of the answer in localStorage, cookie or .save");
});

test("comfort: setSettings whitelists values, bumps settingsAt, saves; missing settings are sanitized to the defaults", () => {
  const ls = storage();
  const env = load({ localStorage: ls });
  const E = env.window.Engine;
  E.createProfile("Léa", "🦊");
  const t0 = E.currentProfile().settingsAt;
  E.setSettings({ pauseEvery: 0, freeMistakes: 3, animations: "none", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" });
  assert.deepStrictEqual(j(E.settings()), { pauseEvery: 0, freeMistakes: 3, animations: "none", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" });
  assert.ok(E.currentProfile().settingsAt > t0);
  E.setSettings({ pauseEvery: "2", freeMistakes: 99, animations: "<b>", difficulty: "HARD", evil: 1, __proto__: { x: 1 } });
  assert.deepStrictEqual(j(E.settings()), { pauseEvery: 0, freeMistakes: 3, animations: "none", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" }, "invalid values ignored");
  assert.deepStrictEqual(JSON.parse(ls.getItem("revisionQuest.v3")).profiles[0].settings, { pauseEvery: 0, freeMistakes: 3, animations: "none", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" });
  const E2 = load({ localStorage: ls }).window.Engine;
  assert.deepStrictEqual(j(E2.settings()), { pauseEvery: 0, freeMistakes: 3, animations: "none", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" }, "persisted");
  const bare = j(E._internals.normalizeProfile({ name: "Bare", state: {} }));
  assert.deepStrictEqual(bare.settings, NO);
  assert.strictEqual(bare.settingsAt, 0);
});

test("comfort: hostile settings from storage / cookie / .save fall back to the defaults", () => {
  const { E } = setup({ player: false });
  const I = E._internals;
  const hostile = [
    "boost", 42, null, [2, 2, "boost"], { pauseEvery: "2", freeMistakes: "2", animations: "BOOST" },
    { pauseEvery: 1e99, freeMistakes: -1, animations: { toString: 1 } }, { pauseEvery: 2.5, freeMistakes: NaN, animations: ["boost"] },
    JSON.parse('{"__proto__":{"pauseEvery":2,"freeMistakes":2,"animations":"boost"}}'),
    I.safeJsonParse('{"__proto__":{"pauseEvery":2},"constructor":{"animations":"none"}}')
  ];
  for (const h of hostile) {
    assert.deepStrictEqual(j(I.normalizeSettings(h)), NO, JSON.stringify(h));
    const p = j(I.normalizeProfile({ name: "X", settings: h, settingsAt: "soon" }));
    assert.deepStrictEqual(p.settings, NO);
    assert.strictEqual(p.settingsAt, 0);
  }
  assert.strictEqual(j(I.normalizeProfile({ name: "X", settingsAt: 1e99 })).settingsAt, 4102444800000);
  assert.deepStrictEqual(j(I.normalizeSettings({ pauseEvery: 3, freeMistakes: 0, animations: "boost", difficulty: "hard", playedWorlds: "replay", seasonal: "auto", figureStyle: "classic", grade: "cm2", extra: "x" })), { pauseEvery: 3, freeMistakes: 0, animations: "boost", difficulty: "hard", playedWorlds: "replay", seasonal: "auto", figureStyle: "classic", grade: "cm2" });
  for (const g of ["CM2", "<b>", "a".repeat(21), 5, null, ["cm2"], "cm 2", "../x"]) assert.strictEqual(I.normalizeSettings({ grade: g }).grade, "", JSON.stringify(g));
  // localStorage
  const db = I.parseDb(JSON.stringify({ version: 3, profiles: [{ id: "pabcd12345", name: "Ls", settings: { pauseEvery: "4; rm", freeMistakes: 1e9, animations: "<img>" }, settingsAt: -5 }] }));
  assert.deepStrictEqual(j(db.profiles[0].settings), NO);
  assert.strictEqual(db.profiles[0].settingsAt, 0);
  // cookie codes
  assert.strictEqual(I.encodeSettings(YES), "22bno");
  assert.strictEqual(I.encodeSettings(NO), "41ono");
  assert.strictEqual(I.encodeSettings({ ...NO, difficulty: "easy", playedWorlds: "replay" }), "41oer");
  assert.deepStrictEqual(j(I.decodeSettings("30nhr")), { pauseEvery: 3, freeMistakes: 0, animations: "none", difficulty: "hard", playedWorlds: "replay", seasonal: "auto", figureStyle: "classic", grade: "" });
  assert.strictEqual(I.encodeSettings({ ...NO, grade: "cm2" }), "41onocm2");
  assert.deepStrictEqual(j(I.decodeSettings("41onocm2")), { ...NO, grade: "cm2" });
  assert.strictEqual(I.decodeSettings("41ono<b>").grade, "", "hostile grade in the cookie dropped");
  // seasonal themes off = playedWorlds letter in upper case (older codes: auto)
  assert.strictEqual(I.encodeSettings({ ...NO, seasonal: "off", playedWorlds: "replay", grade: "cm2" }), "41onRcm2");
  assert.deepStrictEqual(j(I.decodeSettings("41onRcm2")), { ...NO, seasonal: "off", playedWorlds: "replay", grade: "cm2" });
  assert.strictEqual(I.decodeSettings("41onO").seasonal, "off");
  // figures with a pencil = difficulty letter in upper case (older codes: classic)
  assert.strictEqual(I.encodeSettings({ ...NO, figureStyle: "sketch", difficulty: "hard" }), "41oHo");
  assert.deepStrictEqual(j(I.decodeSettings("41oHo")), { ...NO, figureStyle: "sketch", difficulty: "hard" });
  assert.strictEqual(I.decodeSettings("41oho").figureStyle, "classic");
  assert.deepStrictEqual(j(I.decodeSettings("30nh")), { pauseEvery: 3, freeMistakes: 0, animations: "none", difficulty: "hard", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" }, "4-character code: default playedWorlds");
  assert.deepStrictEqual(j(I.decodeSettings("30n")), { pauseEvery: 3, freeMistakes: 0, animations: "none", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "" }, "old 3-character code: defaults");
  for (const bad of ["", "9", "99z", "41o!", "41on!", "41ono!", "41ono" + "x".repeat(21), "1x?", 410, null, ["4", "1", "o"], { 0: "4" }, "_ _"]) {
    assert.deepStrictEqual(j(I.decodeSettings(bad) || I.normalizeSettings(null)), NO, JSON.stringify(bad));
  }
  assert.deepStrictEqual(j(I.decodeSettings("9zbmr")), { pauseEvery: 4, freeMistakes: 1, animations: "boost", difficulty: "medium", playedWorlds: "replay", seasonal: "auto", figureStyle: "classic", grade: "" }, "each field checked on its own");
  const fromCookie = I.uncompact({ v: 3, c: "pcook00001", p: [["pcook00001", "C", "🦊", 0, [], [], [], [], 1, 0, 1, "", "<s>", "x"]] });
  assert.deepStrictEqual(j(fromCookie.profiles[0].settings), NO);
  assert.strictEqual(fromCookie.profiles[0].settingsAt, 0);
});

test("comfort: settings go through the cookie backup and the .save file; hostile .save settings are cleaned", () => {
  const jar = cookieJar();
  const E = load({ cookies: jar }).window.Engine;
  E.createProfile("Mia", "🐸", true, "4e");
  E.setSettings({ pauseEvery: 3 });
  const want = { pauseEvery: 3, freeMistakes: 2, animations: "boost", difficulty: "normal", playedWorlds: "open", seasonal: "auto", figureStyle: "classic", grade: "4e" };
  const at = E.currentProfile().settingsAt;
  const R = load({ cookies: jar }).window.Engine; // empty localStorage → cookie
  assert.deepStrictEqual(j(R.settings()), want);
  assert.strictEqual(R.currentProfile().settingsAt, at);
  const f = E.exportProfile();
  const E2 = load().window.Engine;
  const r = E2.parseImport(f.content);
  assert.deepStrictEqual(j(r.profile.settings), want);
  E2.importProfile(r.profile, "copy");
  assert.deepStrictEqual(j(E2.settings()), want);
  const inner = (o) => { const s = JSON.stringify(o).replace(/PROTOKEY/g, "__proto__"); return "RQSAVE." + Buffer.from(s).toString("base64") + "." + E2._internals.hash(s); };
  const bad = E2.parseImport(inner({ app: "revision-quest", version: 3, profile: { name: "Bad", settings: { PROTOKEY: { animations: "none" }, pauseEvery: 1e6, freeMistakes: "3", animations: "<script>" }, settingsAt: "x", state: {} } }));
  assert.ok(bad.ok);
  assert.deepStrictEqual(j(bad.profile.settings), NO);
  assert.strictEqual(({}).animations, undefined, "no prototype pollution");
});

test("comfort: multi-tab merge keeps the most recently changed settings (settingsAt)", () => {
  const { E } = setup({ player: false });
  const I = E._internals;
  const P = (settings, settingsAt, extra) => I.normalizeProfile(Object.assign({ id: "pmerge0001", name: "Ana", settings, settingsAt, state: { xp: 1 } }, extra));
  const A = { pauseEvery: 0, freeMistakes: 3, animations: "none", difficulty: "hard", playedWorlds: "replay", seasonal: "auto", figureStyle: "classic", grade: "cm2" };
  const m1 = j(I.mergeDb({ currentId: null, deleted: {}, profiles: [P(A, 100)] }, { currentId: null, deleted: {}, profiles: [P(YES, 200)] }));
  assert.deepStrictEqual(m1.profiles[0].settings, YES);
  assert.strictEqual(m1.profiles[0].settingsAt, 200);
  const m2 = j(I.mergeDb({ currentId: null, deleted: {}, profiles: [P(A, 300)] }, { currentId: null, deleted: {}, profiles: [P(YES, 200)] }));
  assert.deepStrictEqual(m2.profiles[0].settings, A);
  const m3 = j(I.mergeDb({ currentId: null, deleted: {}, profiles: [P(A, 300, { epoch: 1 })] }, { currentId: null, deleted: {}, profiles: [P(YES, 200, { epoch: 9, state: { xp: 0 } })] }));
  assert.deepStrictEqual(m3.profiles[0].settings, A, "settings: newest settingsAt wins even when the other copy has a newer epoch");
  assert.strictEqual(m3.profiles[0].state.xp, 0, "progress: newest epoch still wins");
  // through two engines sharing the same storage
  const ls = storage();
  const T1 = load({ localStorage: ls }).window.Engine;
  T1.createProfile("Ana", "🦊");
  const T2 = load({ localStorage: ls }).window.Engine;
  T2.setSettings({ animations: "boost" });
  T1.setSound(false); // T1 writes with a stale copy: merged, T2's newer settings kept
  assert.strictEqual(JSON.parse(ls.getItem("revisionQuest.v3")).profiles[0].settings.animations, "boost");
});

test("comfort: free mistakes (shields) are used before hearts, per world session", () => {
  const { E } = setup({ pack: makePack(2, 8) }); // world 1 (world 2, the boss, has no hearts)
  E.setSettings({ freeMistakes: 2 });
  E.startWorld(1);
  assert.strictEqual(E.session.shields, 2);
  assert.strictEqual(E.session.maxShields, 2);
  E.answer({ correct: true, attempts: 1 });
  let r = E.answer({ correct: false });
  assert.deepStrictEqual([r.shieldUsed, r.shields, r.hearts, r.xp, r.combo], [true, 1, 3, 0, 0], "1st wrong: shield, 0 XP, combo reset");
  r = E.answer({ correct: false });
  assert.deepStrictEqual([r.shieldUsed, r.shields, r.hearts], [true, 0, 3]);
  r = E.answer({ correct: false });
  assert.deepStrictEqual([r.shieldUsed, r.shields, r.hearts], [false, 0, 2], "then hearts");
  E.answer({ correct: false });
  r = E.answer({ correct: false });
  assert.deepStrictEqual([r.hearts, r.gameOver], [0, true]);
  E.startWorld(1);
  assert.deepStrictEqual([E.session.shields, E.session.hearts], [2, 3], "reset on each world start");
  E.setSettings({ freeMistakes: 0 });
  E.startWorld(1);
  assert.strictEqual(E.answer({ correct: false }).hearts, 2, "0 free mistakes: a heart at once");
  const skipped = E.answer({ skipped: true });
  assert.strictEqual(skipped.shieldUsed, false);
  // a 1-shield player still gets accuracy counted normally
  E.setSettings({ freeMistakes: 1 });
  const sum = playWorld(E, 1, [{ correct: false }, ...Array(7).fill({ correct: true, attempts: 1 })]);
  assert.strictEqual(sum.accuracy, 7 / 8);
});

test("comfort: pause suggested after N worlds finished in a row; reset after a pause, a player change, never counted on game over", () => {
  const { E } = setup({ pack: makePack(4, 1) });
  E.setSettings({ pauseEvery: 2 });
  assert.strictEqual(E.worldsInARow(), 0);
  let sum = playWorld(E, 1);
  assert.deepStrictEqual([sum.worldsInARow, sum.pauseSuggested], [1, false]);
  E.startWorld(2); E.setSettings({ freeMistakes: 0 }); // game over does not count
  E.startWorld(2); E.answer({ correct: false }); E.answer({ correct: false }); E.answer({ correct: false }); E.quitWorld();
  assert.strictEqual(E.worldsInARow(), 1);
  sum = playWorld(E, 2);
  assert.deepStrictEqual([sum.worldsInARow, sum.pauseSuggested], [2, true]);
  sum = playWorld(E, 2);
  assert.strictEqual(sum.pauseSuggested, true, "asks again until a choice resets the counter");
  E.resetPauseCount();
  assert.strictEqual(playWorld(E, 1).pauseSuggested, false);
  assert.strictEqual(playWorld(E, 1).pauseSuggested, true, "asks again after N more worlds");
  E.setSettings({ pauseEvery: 0 });
  assert.strictEqual(playWorld(E, 1).pauseSuggested, false, "0 = never");
  E.setSettings({ pauseEvery: 4 });
  assert.strictEqual(E.worldsInARow(), 3);
  E.createProfile("Other", "🐼");
  assert.strictEqual(E.worldsInARow(), 0, "player change resets the counter");
  E.setPack(PACK, makePack(4, 1));
  assert.strictEqual(playWorld(E, 1).worldsInARow, 1);
  const raw = JSON.stringify(E.profiles());
  assert.doesNotMatch(raw, /worldsInARow|inARow/i, "the counter is never saved");
});

test("pause ideas: every school level of the catalogue has its own non-empty list (bands CP–CE2, CM1–6e, collège, lycée)", () => {
  const { window: W } = load();
  const lists = {};
  for (const l of W.CATALOG.levels) {
    const ideas = j(W.I18N.pauseIdeas(l.id));
    assert.ok(ideas.length >= 6, l.id);
    assert.ok(ideas.every((t) => typeof t === "string" && t.length > 5 && t.length < 80), l.id);
    lists[l.id] = ideas.join("|");
  }
  assert.strictEqual(lists.cp, lists.ce2);
  assert.strictEqual(lists.cm1, lists["6e"]);
  assert.strictEqual(lists["5e"], lists["3e"]);
  assert.strictEqual(lists["2nde"], lists.terminale);
  assert.strictEqual(new Set(Object.values(lists)).size, 4, "4 different bands");
  assert.ok(j(W.I18N.pauseIdeas("__proto__")).length > 0 && j(W.I18N.pauseIdeas(undefined)).length > 0, "unknown level → a default list");
});

test("pause: 5 minutes per player, kept in localStorage (survives a reload), hostile values ignored", () => {
  const ls = storage();
  const { E } = setup({ localStorage: ls });
  assert.strictEqual(E.pauseEndsAt(), 0, "no pause at first");
  const before = Date.now();
  const end = E.startPause();
  assert.ok(end >= before + E.PAUSE_MS && end <= Date.now() + E.PAUSE_MS, "ends in 5 minutes");
  assert.strictEqual(E.pauseEndsAt(), end);
  assert.strictEqual(E.startPause(), end, "starting again keeps the running pause (no reset to 5 min)");
  assert.strictEqual(E.worldsInARow(), 0, "a pause resets the worlds counter");
  // reload: same storage, new engine
  const E2 = load({ localStorage: ls }).window.Engine;
  assert.strictEqual(E2.pauseEndsAt(), end, "the pause survives a reload");
  // another player is not paused
  E2.createProfile("Tom", "🐼");
  assert.strictEqual(E2.pauseEndsAt(), 0, "the pause belongs to one player");
  // hostile / expired values
  const id = E2.currentProfile().id;
  for (const v of [JSON.stringify({ [id]: Date.now() + 10 * E.PAUSE_MS }), JSON.stringify({ [id]: Date.now() - 1 }),
    JSON.stringify({ [id]: "9999999999999" }), JSON.stringify({ [id]: { a: 1 } }), '{"__proto__":{"x":1}}', "not json", "[1,2]"]) {
    ls.setItem("revisionQuest.pause", v);
    assert.strictEqual(E2.pauseEndsAt(), 0, "ignored: " + v);
  }
  const fresh = E2.startPause();
  assert.ok(fresh > Date.now() && fresh <= Date.now() + E.PAUSE_MS, "a new pause replaces a bad value");
});

test("grade: chosen at creation (optional), changed with setSettings, checked by format, kept per player", () => {
  const { E } = setup({ player: false });
  E.createProfile("Léo", "🦊", false, "cm2");
  assert.strictEqual(E.settings().grade, "cm2");
  E.createProfile("Zoé", "🐼");
  assert.strictEqual(E.settings().grade, "", "not set: empty");
  E.createProfile("Max", "🐯", false, "<script>");
  assert.strictEqual(E.settings().grade, "", "invalid grade at creation ignored");
  E.setSettings({ grade: "4e" });
  assert.strictEqual(E.settings().grade, "4e");
  E.setSettings({ grade: "../x" });
  assert.strictEqual(E.settings().grade, "4e", "invalid value ignored");
  E.setSettings({ grade: "" });
  assert.strictEqual(E.settings().grade, "", "can be cleared");
  E.selectProfile(E.profiles().find((p) => p.name === "Léo").id);
  assert.strictEqual(E.settings().grade, "cm2", "per player");
});

/* ---------- share code (link / QR code) ---------- */

test("share code: compressed, round trip of the progress, broken or foreign codes refused", async () => {
  const { E } = setup();
  playWorld(E, 1);
  const code = await E.shareCode();
  assert.match(code, /^z\.[A-Za-z0-9_-]+\.[a-z0-9]+$/, "URL-safe characters only");
  const plain = JSON.stringify({ v: 3, p: [E._internals.compactProfile(E.currentProfile())] });
  assert.ok(code.length < Buffer.from(plain).toString("base64url").length, "compressed (shorter than plain base64)");

  const E2 = load().window.Engine;
  const r = await E2.parseShareCode(code);
  assert.ok(r.ok, JSON.stringify(r));
  assert.strictEqual(r.conflict, null);
  const p = E2.importProfile(r.profile, "copy");
  assert.strictEqual(p.name, "Léa");
  assert.deepStrictEqual(j(p.state.packs[PACK].worlds), j(E.state.packs[PACK].worlds));
  assert.strictEqual(p.state.xp, E.state.xp);
  assert.strictEqual((await E2.parseShareCode(code)).conflict.name, "Léa", "same name: replace or keep both");

  const [kind, data, h] = code.split(".");
  assert.match((await E2.parseShareCode(kind + "." + data.slice(0, -6) + "." + h)).error, /incomplet ou abîmé/, "cut by a messaging app");
  assert.match((await E2.parseShareCode(kind + "." + data + ".zzz")).error, /incomplet ou abîmé/, "changed");
  assert.match((await E2.parseShareCode("hello")).error, /n'est pas une partie/);
  assert.match((await E2.parseShareCode("z." + "A".repeat(20001) + ".a")).error, /incomplet ou abîmé/, "too long");
  // uncompressed form ("j."), as written by a browser without CompressionStream
  const jcode = "j." + Buffer.from(plain).toString("base64url") + "." + E._internals.hash(plain);
  assert.ok((await E2.parseShareCode(jcode)).ok);
  // a "zip bomb" (tiny code, huge content) is stopped
  const bomb = require("zlib").deflateRawSync(Buffer.alloc(5e6, 32)).toString("base64url");
  assert.match((await E2.parseShareCode("z." + bomb + ".a")).error, /incomplet ou abîmé/);
  // valid hash but not a progress
  const other = JSON.stringify({ v: 3, p: [] });
  assert.match((await E2.parseShareCode("j." + Buffer.from(other).toString("base64url") + "." + E._internals.hash(other))).error, /n'est pas une partie/);
});
