import type { Priority, Result, Task } from './model.js';

export function makeTask(id: number, title: string, priority: Priority = 'normal', note?: string): Task {
  const task: Task = { id, title: title.trim(), priority, done: false };
  if (note !== undefined) task.note = note;
  return task;
}

export function toggle<T extends { done: boolean }>(item: T): T {
  return { ...item, done: !item.done };
}

export function byPriority<T extends { priority: Priority }>(items: readonly T[], p: Priority): T[] {
  return items.filter(i => i.priority === p);
}

export async function fetchTitle(load: () => Promise<string>): Promise<Result<string>> {
  try {
    const t = await load();
    return t.trim() ? { ok: true, value: t.trim() } : { ok: false, error: 'EMPTY_TITLE' };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'UNKNOWN' };
  }
}

export function assertNever(x: never): never {
  throw new Error('UNREACHABLE: ' + String(x));
}

export function describePriority(p: Priority): string {
  switch (p) {
    case 'low': return 'backlog';
    case 'normal': return 'queued';
    case 'high': return 'urgent';
    default: return assertNever(p);
  }
}
