import assert from "node:assert/strict";
import { test } from "node:test";
import { MESSAGE } from "./main.ts";

test("message is 1-160 characters", () => {
  assert.ok(MESSAGE.length >= 1 && MESSAGE.length <= 160, `length ${MESSAGE.length}`);
});

test("message is a single text (one line, no newlines)", () => {
  assert.ok(!MESSAGE.includes("\n"));
  assert.equal(MESSAGE.trim(), MESSAGE);
});

test("message is on subject: 3 PM and asking for a refill", () => {
  assert.match(MESSAGE, /3 PM/);
  assert.match(MESSAGE, /[Rr]efill/);
  assert.match(MESSAGE, /[Ee]mpty/);
});
