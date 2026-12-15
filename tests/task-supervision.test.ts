import test from "node:test";
import assert from "node:assert/strict";
import { taskHealth, summarizeTasks, type TaskSnapshot } from "../lib/task-supervision";
const base: TaskSnapshot = { id: "synthetic", state: "queued", attempts: 0, maxAttempts: 3, updatedAt: 10 };
test("lease expires at exact boundary", () => {
  assert.equal(taskHealth({...base,state:"running",leaseUntil:20},19),"healthy");
  assert.equal(taskHealth({...base,state:"running",leaseUntil:20},20),"lease-expired");
  assert.equal(taskHealth({...base,state:"running"},20),"invalid");
});
test("retry and exhaustion", () => {
  assert.equal(taskHealth({...base,state:"retry",nextAttemptAt:20},20),"overdue");
  assert.equal(taskHealth({...base,state:"retry",nextAttemptAt:20,attempts:3},20),"exhausted");
  assert.equal(taskHealth({...base,attempts:-1},20),"invalid");
});
test("aggregate exposes counts only", () => {
  assert.deepEqual(summarizeTasks([base,{...base,state:"failed"}],20),{total:2,counts:{healthy:1,overdue:0,"lease-expired":0,exhausted:1,invalid:0}});
});
