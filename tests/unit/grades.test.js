// Unit tests for « Mes notes »: who sees the page, the words, the chart geometry (js/core/grades.js, window.Grades)
// and the reading of the grade book from the server (Sync.grades, js/core/sync.js).
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const { load } = require("./helpers/env");

const j = (x) => JSON.parse(JSON.stringify(x)); // objects from the vm realm → plain objects
const CHILD = "0b8c5a1e-3f2d-4c6b-9a7e-1d2c3b4a5f60";
const FAMILY = { available: true, paired: true, shared: false };
const child = (over = {}) => Object.assign({ id: CHILD, pseudo: "Maëlle", level: "4e", avatar: "🦊", unlocked: true, hasPin: true, pinKind: "digits", classroomId: null }, over);

const env = load();
const G = env.window.Grades;

test("canShow: a family device, the child linked and unlocked, from 6e", () => {
  assert.strictEqual(G.canShow(FAMILY, child()), true);
  assert.strictEqual(G.canShow(FAMILY, child({ level: "6e" })), true);
  assert.strictEqual(G.canShow(FAMILY, child({ level: "terminale" })), true);
  assert.strictEqual(G.canShow(FAMILY, child({ level: "cm2" })), false, "no grades in primary school");
  assert.strictEqual(G.canShow(FAMILY, child({ level: "inconnu" })), false, "unknown level");
  assert.strictEqual(G.canShow(FAMILY, child({ unlocked: false })), false, "locked child");
  assert.strictEqual(G.canShow(FAMILY, null), false, "player not linked");
  assert.strictEqual(G.canShow({ available: true, paired: true, shared: true }, child()), false, "shared post");
  assert.strictEqual(G.canShow(FAMILY, child({ classroomId: "1c9d6b2f-4e3a-4d7c-8b8f-2e3d4c5b6a71" })), false, "opened from a class list");
  assert.strictEqual(G.canShow({ available: false, paired: true, shared: false }, child()), false, "no server (GitHub Pages)");
  assert.strictEqual(G.canShow({ available: true, paired: false, shared: false }, child()), false, "device not paired");
});

test("words: numbers in French, trend and place against the class", () => {
  assert.strictEqual(G.num(14.5), "14,5");
  assert.strictEqual(G.num(11.25), "11,25");
  assert.strictEqual(G.num(13), "13");
  assert.strictEqual(G.num(13.333333), "13,33");
  assert.strictEqual(G.trendWords("up").cls, "up");
  assert.match(G.trendWords("down").text, /on s'accroche/);
  assert.strictEqual(G.trendWords("stable").text, "Stable");
  assert.strictEqual(G.trendWords(null), null);
  assert.strictEqual(G.classWords(14, 12).cls, "above");
  assert.strictEqual(G.classWords(12.3, 12).cls, "level", "under half a point: in the class average");
  assert.strictEqual(G.classWords(10, 12).cls, "below");
  assert.strictEqual(G.classWords(10, null), null);
  assert.strictEqual(G.periodName("trimester", 2), "T2");
  assert.strictEqual(G.periodName("semester", 1), "S1");
  assert.strictEqual(G.periodName("none", 1), "Année");
  assert.strictEqual(G.yearLabel(2026), "2026-2027");
  assert.strictEqual(G.monthLong("2026-11"), "novembre 2026");
  assert.strictEqual(G.dayLong("2026-10-04"), "4 octobre");
  assert.strictEqual(G.onTwenty(6, 10), 12);
});

test("lastWithClass: the last period with the class average and the child's on the same grades", () => {
  const s = { subject: "maths", yearAverage: 13, trend: null, periods: [
    { period: 1, average: 11, classAverage: 12, comparableAverage: 13, source: "grades" },
    { period: 2, average: 15, classAverage: null, comparableAverage: null, source: "grades" },
    { period: 3, average: null, classAverage: null, comparableAverage: null, source: null }] };
  assert.strictEqual(G.lastWithClass(s).period, 1);
  assert.strictEqual(G.lastWithClass({ subject: "eps", yearAverage: 17, trend: null, periods: [{ period: 1, average: 17, classAverage: null, comparableAverage: null, source: "grades" }] }), null);
});

const PERIODS = { kind: "trimester", ends: ["2026-11-30", "2027-03-15", "2027-06-30"], custom: false };
const grade = (date, value, outOf = 20, classAverage = null) => ({ id: date, subject: "maths", date, value, outOf, coefficient: 1, classAverage, label: null, period: 1 });

test("subjectChart: 0 to 20, from September to the end of the last period, grades in date order", () => {
  const c = j(G.subjectChart([grade("2026-10-14", 20, 20, 10), grade("2026-09-09", 0), grade("2026-11-02", 5, 10)], PERIODS, 2026, 600));
  assert.strictEqual(c.points.length, 3);
  assert.deepStrictEqual(c.points.map((p) => p.grade.date), ["2026-09-09", "2026-10-14", "2026-11-02"]);
  assert.strictEqual(c.points[0].y, c.plot.bottom, "0/20 at the bottom");
  assert.strictEqual(c.points[1].y, c.plot.top, "20/20 at the top");
  assert.strictEqual(c.points[2].y, (c.plot.top + c.plot.bottom) / 2, "5/10 is 10/20");
  assert.ok(c.points[0].x > c.plot.left && c.points[2].x < c.plot.right);
  assert.strictEqual(c.classPoints.length, 1);
  assert.deepStrictEqual(c.bands.map((b) => b.label), ["T1", "T2", "T3"]);
  assert.strictEqual(c.bands[0].x1, c.plot.left);
  assert.strictEqual(c.bands[2].x2, c.plot.right);
  assert.deepStrictEqual(c.months.map((m) => m.label), ["sept", "oct", "nov", "déc", "janv", "févr", "mars", "avr", "mai", "juin"]);
  assert.match(c.line, /^M[\d.]+ [\d.]+ L/);
  const narrow = j(G.subjectChart([grade("2026-10-14", 12)], PERIODS, 2026, 300));
  assert.deepStrictEqual(narrow.months.map((m) => m.label), ["sept", "nov", "janv", "mars", "mai"], "one month out of two on a phone");
  const single = j(G.subjectChart([], { kind: "none", ends: [], custom: false }, 2026, 600));
  assert.deepStrictEqual(single.bands.map((b) => b.label), [""], "a single period: no name");
});

test("overallChart: one column per month from September to June, lines cut on months without grades", () => {
  const months = [
    { month: "2026-09", average: 13, classAverage: 12, comparableAverage: 13, runningAverage: 13, runningClassAverage: 12, runningComparableAverage: 13 },
    { month: "2026-10", average: null, classAverage: null, comparableAverage: null, runningAverage: 13, runningClassAverage: 12, runningComparableAverage: 13 },
    { month: "2026-11", average: 15, classAverage: 11, comparableAverage: 15, runningAverage: 14, runningClassAverage: 11.5, runningComparableAverage: 14 }];
  const raw = G.overallChart(months, 2026, 600), c = j(raw);
  assert.strictEqual(c.columns.length, 10);
  assert.deepStrictEqual(c.columns.map((col) => col.data !== null), [true, true, true, false, false, false, false, false, false, false]);
  assert.strictEqual(c.points.length, 2, "no dot for October");
  assert.strictEqual((c.monthLine.match(/M/g) || []).length, 2, "the monthly line is cut in October");
  assert.strictEqual((c.runningLine.match(/M/g) || []).length, 1, "the running average goes on");
  assert.strictEqual(c.points[0].y, raw.y(13));
  assert.strictEqual(raw.y(20), c.plot.top);
  const summer = j(G.overallChart(months.concat([{ month: "2027-07", average: 12, classAverage: null, comparableAverage: null, runningAverage: 13.5, runningClassAverage: 11.5, runningComparableAverage: 14 }]), 2026, 600));
  assert.strictEqual(summer.columns.length, 11, "July shown only when it has an average");
});

/* ---------- Sync.grades: the grade book read from the server ---------- */

function syncWith(response, deviceChildren = [], devicesAfter = null) {
  const calls = [];
  const fetch = (url, opts) => {
    calls.push((opts.method || "GET") + " " + url);
    if (url === "/api/health") return Promise.resolve({ status: 200, json: () => Promise.resolve({ status: "ok" }) });
    if (url === "/api/devices/me/children") {
      // devicesAfter: the answer once the grade book was asked (the list read again after a refusal)
      const asked = calls.some((c) => c.endsWith("/grades"));
      if (asked && devicesAfter === "network") return Promise.reject(new TypeError("Failed to fetch"));
      return Promise.resolve({ status: 200, json: () => Promise.resolve(asked && devicesAfter ? devicesAfter : deviceChildren) });
    }
    if (response === "network") return Promise.reject(new TypeError("Failed to fetch"));
    return Promise.resolve({ status: response.status, json: () => Promise.resolve(response.body) });
  };
  const e = load({ globals: { fetch, location: { pathname: "/", protocol: "https:", search: "", hostname: "app.revision-quest.localhost" } } });
  return { Sync: e.window.Sync, window: e.window, calls };
}
const BOOK = { year: 2026, years: [2026], periods: PERIODS, grades: [], subjects: [], overall: [] };

test("Sync.grades: the book, or why it cannot be shown", async (t) => {
  const cases = [
    [{ status: 200, body: BOOK }, { ok: true }],
    [{ status: 409, body: { type: "/problems/grades-unavailable" } }, { ok: false, reason: "unavailable" }],
    [{ status: 403, body: { type: "about:blank" } }, { ok: false, reason: "unavailable" }],
    [{ status: 404, body: {} }, { ok: false, reason: "unavailable" }],
    [{ status: 500, body: {} }, { ok: false, reason: "error" }],
    [{ status: 200, body: { year: 2026 } }, { ok: false, reason: "error" }],
    ["network", { ok: false, reason: "offline" }]];
  for (const [response, expected] of cases) {
    const { Sync, calls } = syncWith(response);
    t.after(() => Sync._reset());
    assert.strictEqual(await Sync.detect(), true);
    const res = j(await Sync.grades(CHILD));
    assert.strictEqual(res.ok, expected.ok, JSON.stringify(response));
    if (!expected.ok) assert.strictEqual(res.reason, expected.reason, JSON.stringify(response));
    else assert.deepStrictEqual(res.book, BOOK);
    assert.ok(calls.includes("GET /api/devices/me/children/" + CHILD + "/grades"));
  }
  const { Sync } = syncWith({ status: 200, body: BOOK });
  t.after(() => Sync._reset());
  assert.deepStrictEqual(j(await Sync.grades(CHILD)), { ok: false, reason: "unavailable" }, "without a server, nothing is asked");
});

test("Sync.grades: a child the server locked asks for its code again, it is not refused", async (t) => {
  const kid = { id: CHILD, pseudo: "Maëlle", level: "4e", avatar: "🦊", hasPin: true, pinKind: "mixed", classroomId: null };
  for (const [unlocked, shared, reason] of [[false, false, "locked"], [true, false, "error"], [true, true, "unavailable"]]) {
    const { Sync, window, calls } = syncWith({ status: 403, body: { type: "about:blank" } }, [Object.assign({ unlocked }, kid)]);
    t.after(() => Sync._reset());
    window.localStorage.setItem("revisionQuest.sync", JSON.stringify({ links: {}, paired: true, shared }));
    assert.strictEqual(await Sync.detect(), true);
    const res = j(await Sync.grades(CHILD));
    assert.deepStrictEqual(res, { ok: false, reason }, "unlocked: " + unlocked + ", shared: " + shared);
    assert.ok(calls.filter((c) => c === "GET /api/devices/me/children").length >= 1, "the device is read again");
    if (!unlocked) assert.strictEqual(Sync.deviceChildren()[0].unlocked, false);
  }
});

test("Sync.grades: a refusal while the device list cannot be read again is not taken as final", async (t) => {
  const kid = { id: CHILD, pseudo: "Maëlle", level: "4e", avatar: "🦊", hasPin: true, pinKind: "mixed", classroomId: null, unlocked: true };
  for (const after of ["network", []]) {
    const { Sync, window } = syncWith({ status: 403, body: { type: "about:blank" } }, [kid], after);
    t.after(() => Sync._reset());
    window.localStorage.setItem("revisionQuest.sync", JSON.stringify({ links: {}, paired: true, shared: false }));
    assert.strictEqual(await Sync.detect(), true);
    await Sync.refreshDevice();
    const expected = after === "network" ? "error" : "unavailable";
    assert.deepStrictEqual(j(await Sync.grades(CHILD)), { ok: false, reason: expected }, "device list: " + JSON.stringify(after));
  }
});
