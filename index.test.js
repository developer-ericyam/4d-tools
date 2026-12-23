import assert from "node:assert/strict";
import { test } from "node:test";
import { expectedWinningPositions, payout, permutations } from "./index.js";

test("permutation counts follow the digit pattern", () => {
  const cases = { 1234: 24, 1123: 12, 1122: 6, 1112: 4, 7777: 1 };
  for (const [number, count] of Object.entries(cases)) {
    assert.equal(permutations(number).length, count);
  }
});

test("leading zeros are kept", () => {
  assert.deepEqual(permutations("0001"), ["0001", "0010", "0100", "1000"]);
});

test("invalid numbers are rejected", () => {
  for (const value of ["123", "12345", "12a4", 1234, "1234\n"]) {
    assert.throws(() => permutations(value), TypeError);
  }
});

test("payout multiplies the rate by the stake", () => {
  assert.equal(payout({ region: "malaysia", bet: "big", prize: "first", stake: 2 }), 5000);
  assert.equal(payout({ region: "singapore", bet: "small", prize: "third" }), 800);
});

test("impossible bets are rejected", () => {
  assert.throws(() => payout({ region: "malaysia", bet: "small", prize: "special" }), RangeError);
  assert.throws(() => payout({ region: "malaysia", bet: "big", prize: "first", stake: 0.5 }), RangeError);
  assert.throws(() => expectedWinningPositions("toString"), RangeError);
});

test("expected winning positions per draw", () => {
  assert.equal(expectedWinningPositions("big"), 0.0023);
  assert.equal(expectedWinningPositions("small"), 0.0003);
});
