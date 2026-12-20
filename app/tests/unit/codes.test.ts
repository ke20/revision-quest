import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "vitest";
import { cardLink, groups, joinCode, minutesLeft, PIN_EMOJI, pinComplete, pinKindForLevel } from "../../src/codes";
import { qrDrawing, type QrLib } from "../../src/qr";

const root = resolve(import.meta.dirname, "../../..");

test("the pictures of a child's code are those of the contract (oas PinEmoji), in its order", () => {
  const yaml = readFileSync(resolve(root, "oas/schemas/device.yaml"), "utf8");
  const block = yaml.split(/\n(?=\S)/).find((b) => b.startsWith("PinEmoji:")) ?? "";
  const line = block.split("\n").find((l) => l.trim().startsWith("enum:")) ?? "";
  expect([...PIN_EMOJI]).toEqual([...line.matchAll(/'([^']*)'/g)].map((m) => m[1]));
});

test("a code is complete when it has the form of its kind", () => {
  expect(pinComplete("emoji2", "🐶🐰")).toBe(true);
  expect(pinComplete("emoji2", "🐶")).toBe(false);
  expect(pinComplete("emoji3", "🐶🐰🚀")).toBe(true);
  expect(pinComplete("emoji3", "🐶🐰A")).toBe(false);
  expect(pinComplete("digits", "4071")).toBe(true);
  expect(pinComplete("digits", "407")).toBe(false);
  expect(pinComplete("digits", "4071234")).toBe(false);
  expect(pinComplete("mixed", "tigre7")).toBe(true);
  expect(pinComplete("mixed", "tigre")).toBe(false);
  expect(pinComplete("mixed", "12345")).toBe(false);
});

test("a new code takes the kind of the child's level (PinKind::forLevel)", () => {
  expect(["cp", "ce1", "ce2", "cm1", "cm2", "6e", "terminale"].map((l) => pinKindForLevel(l as Parameters<typeof pinKindForLevel>[0])))
    .toEqual(["emoji2", "emoji3", "digits", "digits", "digits", "mixed", "mixed"]);
});

test("a one-time code counts the minutes left, rounded up; 0 or less once expired", () => {
  const now = Date.parse("2026-12-15T10:00:00Z");
  expect(minutesLeft("2026-12-15T10:10:00Z", now)).toBe(10);
  expect(minutesLeft("2026-12-15T10:00:30Z", now)).toBe(1);
  expect(minutesLeft("2026-12-15T10:00:00Z", now)).toBe(0);
  expect(minutesLeft("2026-12-15T09:59:00Z", now)).toBeLessThanOrEqual(0);
});

test("a code is shown in two groups: 8 characters in 4 + 4, a classroom code in 3 + 3", () => {
  expect(groups("B4WT9KHE")).toBe("B4WT-9KHE");
  expect(groups("K7P2QX")).toBe("K7P-2QX");
  expect(groups("ABC")).toBe("ABC");
});

test("a classroom code is read as typed: lower case, a dash or spaces; otherwise refused", () => {
  expect(joinCode("K7P2QX")).toBe("K7P2QX");
  expect(joinCode(" k7p-2qx ")).toBe("K7P2QX");
  expect(joinCode("k7p 2qx")).toBe("K7P2QX");
  expect(joinCode("K7P2Q")).toBeNull();
  expect(joinCode("K7P2QXA")).toBeNull();
  expect(joinCode("O7P2QX")).toBeNull(); // ni 0 / O, ni 1 / I
  expect(joinCode("K1P2QX")).toBeNull();
  expect(joinCode("")).toBeNull();
});

test("the QR code of a card opens the game with the secret after #", () => {
  expect(cardLink("https://app.revision-quest.localhost", "s3cret_-")).toBe("https://app.revision-quest.localhost/#carte=s3cret_-");
});

test("the QR code is drawn with the game's library: a square with a 4-cell margin", () => {
  const src = readFileSync(resolve(root, "js/vendor/qrcodegen.js"), "utf8");
  const lib = new Function(src + "\nreturn qrcodegen;")() as QrLib;
  // l'adresse de production : la taille du QR code dépend de la longueur du lien
  const drawing = qrDrawing(lib, cardLink("https://app.revisionquest.fr", "a".repeat(43)));
  expect(drawing.size).toBe(37 + 8); // version 5 (37 × 37 cases) en correction moyenne
  expect(drawing.path).toMatch(/^(M\d+,\d+h1v1h-1z)+$/);
});
