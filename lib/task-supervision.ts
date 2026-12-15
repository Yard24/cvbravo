export type TaskState = "queued" | "running" | "retry" | "failed" | "done";
export interface TaskSnapshot {
  id: string;
  state: TaskState;
  attempts: number;
  maxAttempts: number;
  updatedAt: number;
  leaseUntil?: number;
  nextAttemptAt?: number;
}
export type TaskHealth = "healthy" | "overdue" | "lease-expired" | "exhausted" | "invalid";
export function taskHealth(task: TaskSnapshot, now: number): TaskHealth {
  if (!Number.isFinite(now) || !Number.isFinite(task.updatedAt) || !Number.isInteger(task.attempts) || !Number.isInteger(task.maxAttempts) || task.attempts < 0 || task.maxAttempts < 1 || task.updatedAt > now) return "invalid";
  if (task.state === "done") return "healthy";
  if (task.state === "failed") return "exhausted";
  if (task.state === "running") {
    if (!Number.isFinite(task.leaseUntil)) return "invalid";
    return task.leaseUntil! <= now ? "lease-expired" : "healthy";
  }
  if (task.attempts >= task.maxAttempts) return "exhausted";
  if (task.state === "retry") {
    if (!Number.isFinite(task.nextAttemptAt)) return "invalid";
    return task.nextAttemptAt! <= now ? "overdue" : "healthy";
  }
  return "healthy";
}
export function summarizeTasks(tasks: readonly TaskSnapshot[], now: number) {
  const counts: Record<TaskHealth, number> = { healthy: 0, overdue: 0, "lease-expired": 0, exhausted: 0, invalid: 0 };
  for (const task of tasks) counts[taskHealth(task, now)]++;
  return { total: tasks.length, counts };
}
