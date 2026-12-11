// Service layer: validation + business rules on top of the async store.
export function validateTask(input) {
  if (typeof input !== 'object' || input === null) return { ok: false, error: 'NOT_OBJECT' };
  const title = typeof input.title === 'string' ? input.title.trim() : '';
  if (!title) return { ok: false, error: 'TITLE_REQUIRED' };
  if (title.length > 120) return { ok: false, error: 'TITLE_TOO_LONG' };
  const priority = input.priority ?? 'normal';
  if (!['low', 'normal', 'high'].includes(priority)) return { ok: false, error: 'BAD_PRIORITY' };
  return { ok: true, value: { title, priority, done: false } };
}
export function toPublic(row) {
  if (!row) return null;
  return { id: row.id, title: row.title, priority: row.priority, done: Boolean(row.done) };
}
export async function createTask(store, input) {
  const v = validateTask(input);
  if (!v.ok) return v;
  const row = await store.create(v.value);
  return { ok: true, task: toPublic(row) };
}
export async function listTasks(store) {
  const rows = await store.listOrThrow();
  return { ok: true, tasks: rows.map(toPublic) };
}
