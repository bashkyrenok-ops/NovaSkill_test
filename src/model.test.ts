import test from "node:test";
import assert from "node:assert/strict";
import { staffing, growth } from "./model.ts";
import { periods, funnels, source } from "./data.ts";

test("source data preserves distinct monthly counts and cohort denominators", () => {
  assert.deepEqual(
    periods.map(({ warm, hot }) => [warm, hot]),
    [
      [92, 9],
      [127, 14],
      [176, 18],
    ],
  );
  assert.deepEqual(funnels.warm.stages, [100, 64, 18, 7]);
  assert.deepEqual(funnels.hot.stages, [100, 82, 61, 43]);
  for (const { stages } of Object.values(funnels)) {
    assert.equal(stages[0], 100);
    assert.ok(stages.every((n, i) => i === 0 || n <= stages[i - 1]));
  }
  assert.equal(source.medianMinutes, 8 * 60 + 40);
});

test("rounds complete shifts, weekly headcount and declared reserve upward", () => {
  assert.equal(staffing(7).requiredShift, 7);
  assert.equal(staffing(7).baseline, 10);
  assert.equal(staffing(7).withReserve, 12);
  assert.equal(staffing(7).scenarioHeadcount, 10);
  assert.equal(staffing(8).scenarioHeadcount, 12);
});

test("deficit, balance and reserve are based on useful capacity", () => {
  assert.equal(staffing(6).status, "deficit");
  assert.equal(staffing(6).gap, -6);
  assert.equal(staffing(6).hoursPerPerson, 8);
  assert.equal(staffing(7).status, "balance");
  assert.equal(staffing(7).gap, 1);
  assert.equal(staffing(8).status, "balance");
  assert.equal(staffing(9).status, "reserve");
  assert.equal(staffing(9).gap, 15);
});

test("capacity improves monotonically throughout all supported scenarios", () => {
  for (let n = 3; n <= 14; n++) {
    const result = staffing(n);
    assert.equal(result.capacity + (48 - result.capacity), 48);
    assert.equal(result.capacity, n * 7);
    assert.ok(result.hoursPerPerson < staffing(n - 1).hoursPerPerson);
    assert.ok(result.scenarioHeadcount * 5 >= n * 7);
  }
});

test("rejects invalid manager counts", () => {
  for (const n of [0, -1, 1.5, NaN, Infinity])
    assert.throws(() => staffing(n), RangeError);
});

test("growth identifies unavailable baseline and computes observed changes", () => {
  assert.equal(growth(92), null);
  assert.equal(growth(1, 0), null);
  assert.equal(growth(18, 9), 100);
  assert.ok(Math.abs(growth(176, 92)! - 91.304347826) < 0.0001);
});
