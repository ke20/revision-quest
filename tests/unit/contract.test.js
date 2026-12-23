// The game and the API contract (oas/) keep the same lists: the API refuses a value the game can send.
"use strict";
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { load } = require("./helpers/env");

const ROOT = path.resolve(__dirname, "..", "..");

/** @param {string} name @returns {string[]} the enum of a schema of oas/schemas/common.yaml (one line, quoted items) */
function contractEnum(name) {
  const yaml = fs.readFileSync(path.join(ROOT, "oas", "schemas", "common.yaml"), "utf8");
  const block = yaml.split(/\n(?=\S)/).find((b) => b.startsWith(name + ":"));
  const line = block && block.split("\n").find((l) => l.trim().startsWith("enum:"));
  assert.ok(line, name + " has an enum in oas/schemas/common.yaml");
  return [...line.matchAll(/'([^']*)'/g)].map((m) => m[1]);
}

test("the avatars of the game are those of the contract", () => {
  const game = load({ scripts: ["js/core/engine/constants.js"] }).window.EngineParts.ALLOWED_AVATARS;
  assert.deepStrictEqual([...game], contractEnum("Avatar")); // copied: the array comes from another realm (vm)
});

test("the save example of the contract is what the engine writes (oas/examples/profile-save.json, checked by the API)", () => {
  const example = JSON.parse(fs.readFileSync(path.join(ROOT, "oas", "examples", "profile-save.json"), "utf8"));
  const E = load().window.Engine;
  E.createProfile("Léa", "🦊");
  const id = E.currentProfile().id;
  const copy = (data) => JSON.parse(JSON.stringify(data));
  example.epoch = example.settingsAt = Date.now() + 1000; // newer than the player: its progress and settings win as is
  assert.ok(E.mergeCopy(id, example));
  assert.deepStrictEqual(copy(E.saveCopy(id)), example);
});

test("the pictures of a child's code are those of the contract (oas PinEmoji)", () => {
  const yaml = fs.readFileSync(path.join(ROOT, "oas", "schemas", "device.yaml"), "utf8");
  const block = yaml.split(/\n(?=\S)/).find((b) => b.startsWith("PinEmoji:"));
  const line = block.split("\n").find((l) => l.trim().startsWith("enum:"));
  const contract = [...line.matchAll(/'([^']*)'/g)].map((m) => m[1]);
  const game = load({ scripts: ["js/core/sync.js"] }).window.Sync.PIN_EMOJI; // the module reads Engine only when called
  assert.deepStrictEqual([...game], contract);
});

test("the format of a pack is the one of the contract (oas CourseContent)", () => {
  const yaml = fs.readFileSync(path.join(ROOT, "oas", "schemas", "course.yaml"), "utf8");
  const block = yaml.split(/\n(?=\S)/).find((b) => b.startsWith("CourseContent:"));
  const format = block.split(/\n(?= {4}\S)/).find((b) => b.startsWith("    format:"));
  const maximum = /^ {6}maximum: (\d+)$/m.exec(format);
  assert.strictEqual(Number(maximum[1]), require("../../js/core/pack-rules.js").FORMAT);
});
