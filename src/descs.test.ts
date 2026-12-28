import { test } from "node:test";
import assert from "node:assert/strict";
import { resolveDesc } from "./descs.ts";

test("resolveDesc prioritizes explicit user desc, then directory by key, then by name, then known apps", () => {
  const descs = {
    byKey: { key1: "Directory desc for key1" },
    byName: { freepolls: "Directory desc for FreePolls" },
  };

  // Explicit user description wins
  assert.equal(resolveDesc({ key: "key1", name: "FreePolls", desc: "User custom desc" }, descs), "User custom desc");

  // Inherits by key when desc is empty
  assert.equal(resolveDesc({ key: "key1", name: "Other", desc: "" }, descs), "Directory desc for key1");
  assert.equal(resolveDesc({ key: "key1", name: "Other" }, descs), "Directory desc for key1");

  // Inherits by name when key is not in directory
  assert.equal(resolveDesc({ key: "keyUnknown", name: "FreePolls", desc: "" }, descs), "Directory desc for FreePolls");
  assert.equal(resolveDesc({ key: "keyUnknown", name: "  freepolls  " }, descs), "Directory desc for FreePolls");

  // Fallback to known app (e.g. Fishermans Horizon)
  assert.equal(resolveDesc({ key: "fhKey", name: "Fishermans Horizon", desc: "" }, descs), "Your Freenet, in one place.");
  assert.equal(resolveDesc({ key: "fhKey", name: "Fisherman's Horizon" }, descs), "Your Freenet, in one place.");

  // Returns empty string when no match
  assert.equal(resolveDesc({ key: "keyUnknown", name: "UnknownApp", desc: "" }, descs), "");
});
