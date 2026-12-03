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
