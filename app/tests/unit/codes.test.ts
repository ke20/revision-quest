import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "vitest";
import { cardLink, groups, PIN_EMOJI, pinComplete } from "../../src/codes";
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

test("a code of 8 characters is shown in two groups of 4", () => {
  expect(groups("B4WT9KHE")).toBe("B4WT-9KHE");
  expect(groups("ABC")).toBe("ABC");
});

test("the QR code of a card opens the game with the secret after #", () => {
  expect(cardLink("https://revision-quest.localhost", "s3cret_-")).toBe("https://revision-quest.localhost/#carte=s3cret_-");
});

test("the QR code is drawn with the game's library: a square with a 4-cell margin", () => {
  const src = readFileSync(resolve(root, "js/vendor/qrcodegen.js"), "utf8");
  const lib = new Function(src + "\nreturn qrcodegen;")() as QrLib;
  const drawing = qrDrawing(lib, cardLink("https://revision-quest.localhost", "a".repeat(43)));
  expect(drawing.size).toBe(37 + 8); // version 5 (37 × 37 cases) en correction moyenne
  expect(drawing.path).toMatch(/^(M\d+,\d+h1v1h-1z)+$/);
});
