// In-memory async repository with simulated latency/failure for tests.
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
export function createStore(seed = []) {
  const rows = new Map(seed.map((r) => [r.id, { ...r }]));
  let nextId = seed.reduce((m, r) => Math.max(m, r.id), 0) + 1;
  return {
    rows,
    async list() {
      await delay(1);
      return [...rows.values()].map((r) => ({ ...r }));
    },
    async get(id) {
      await delay(1);
      const r = rows.get(Number(id));
      return r ? { ...r } : null;
    },
    async create(data) {
      await delay(1);
      const row = { id: nextId++, ...data };
      rows.set(row.id, row);
      return { ...row };
    },
    async update(id, patch) {
      await delay(1);
      const cur = rows.get(Number(id));
      if (!cur) return null;
      const nxt = { ...cur, ...patch, id: cur.id };
      rows.set(cur.id, nxt);
      return { ...nxt };
    },
    async remove(id) {
      await delay(1);
      return rows.delete(Number(id));
    },
    failNext() {
      this._fail = true;
    },
    async listOrThrow() {
      await delay(1);
      if (this._fail) {
        this._fail = false;
        throw new Error('STORE_UNAVAILABLE');
      }
      return this.list();
    },
  };
}
