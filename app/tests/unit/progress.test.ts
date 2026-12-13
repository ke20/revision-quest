import { describe, expect, test } from "vitest";
import type { WorldRecord } from "../../src/api/client";
import { byChapter, duration, longDate, stars, todayInParis } from "../../src/progress";

const world = (pack: string, w: string, starsCount: number, completed: boolean, updatedAt: string): WorldRecord =>
  ({ pack, world: w, stars: starsCount, accuracy: 0.8, completed, firstCompletedAt: completed ? updatedAt : null, updatedAt });

describe("byChapter", () => {
  test("worlds by chapter, latest chapter first, worlds in natural order", () => {
    const chapters = byChapter([
      world("5e/maths/fractions", "10", 2, false, "2026-12-01T10:00:00Z"),
      world("4e/anglais/x", "1", 5, true, "2026-12-08T10:00:00Z"),
      world("5e/maths/fractions", "2", 4, true, "2026-12-09T09:00:00Z"),
      world("5e/maths/fractions", "boss", 3, true, "2026-12-02T10:00:00Z"),
    ]);
    expect(chapters.map((c) => c.path)).toEqual(["5e/maths/fractions", "4e/anglais/x"]);
    expect(chapters[0]?.worlds.map((w) => w.world)).toEqual(["2", "10", "boss"]);
    expect([chapters[0]?.completed, chapters[0]?.stars, chapters[0]?.updatedAt]).toEqual([2, 9, "2026-12-09T09:00:00Z"]);
  });
});

test("today is the day in Paris, as on the server", () => {
  expect(todayInParis(new Date("2026-12-08T23:30:00Z"))).toBe("2026-12-09");
});

test("duration and stars", () => {
  expect([duration(0), duration(20), duration(125), duration(3725)]).toEqual(["0 min", "moins d'une minute", "2 min", "1 h 02"]);
  expect([stars(3), stars(7), stars(-1)]).toEqual(["★★★☆☆", "★★★★★", "☆☆☆☆☆"]);
});

describe("longDate", () => {
  test("the day in Paris, without the hour", () => {
    expect(longDate("2026-12-20T09:00:00Z")).toBe("20 décembre 2026");
    // 23 h 30 UTC : déjà le lendemain à Paris
    expect(longDate("2026-12-31T23:30:00Z")).toBe("1 janvier 2027");
  });
});
