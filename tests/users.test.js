import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { getSavedUsers, saveUsers } from "../src/data/users.js";

const storage = new Map();

globalThis.localStorage = {
  getItem(key) {
    return storage.has(key) ? storage.get(key) : null;
  },
  setItem(key, value) {
    storage.set(key, String(value));
  },
};

beforeEach(() => {
  storage.clear();
});

test("returns null when no user list has been saved", () => {
  assert.equal(getSavedUsers(), null);
});

test("saves and restores the user list", () => {
  const users = [{ id: 1, name: "Ada", email: "ada@example.com" }];

  saveUsers(users);

  assert.deepEqual(getSavedUsers(), users);
});

test("reports invalid saved JSON instead of silently discarding it", () => {
  storage.set("reactverse-users", "{invalid");

  assert.throws(() => getSavedUsers(), SyntaxError);
});

test("rejects a saved value that is not a user list", () => {
  storage.set("reactverse-users", JSON.stringify({ id: 1 }));

  assert.throws(() => getSavedUsers(), /must be a list/);
});
