import test from 'node:test';
import assert from 'node:assert/strict';
import { createStore } from '../src/store.mjs';
import { createTask, listTasks } from '../src/service.mjs';

test('integration: create + list roundtrip (async)', async () => {
  const store = createStore([{ id: 1, title: 'Seed', priority: 'normal', done: false }]);
  const c = await createTask(store, { title: 'New task', priority: 'high' });
  assert.equal(c.ok, true);
  assert.equal(c.task.id, 2);
  const l = await listTasks(store);
  assert.equal(l.tasks.length, 2);
  assert.equal(l.tasks[1].title, 'New task');
});
test('integration: store failure propagates as rejection', async () => {
  const store = createStore([]);
  store.failNext();
  await assert.rejects(() => listTasks(store), /STORE_UNAVAILABLE/);
});
test('integration: invalid input does not touch store', async () => {
  const store = createStore([]);
  const c = await createTask(store, { title: '' });
  assert.equal(c.ok, false);
  assert.equal((await store.list()).length, 0);
});
