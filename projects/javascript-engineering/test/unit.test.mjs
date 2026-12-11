import test from 'node:test';
import assert from 'node:assert/strict';
import { loadConfig } from '../src/config.mjs';
import { validateTask, toPublic } from '../src/service.mjs';

test('config defaults safe without env', () => {
  const c = loadConfig({});
  assert.equal(c.port, 3000);
  assert.equal(c.apiKeyPresent, false);
});
test('config bad PORT falls back to 3000', () =>
  assert.equal(loadConfig({ PORT: '99999' }).port, 3000));
test('config never echoes the key value', () => {
  const c = loadConfig({ API_KEY: 'super-secret-value' });
  assert.equal(c.apiKeyPresent, true);
  assert.equal(JSON.stringify(c).includes('super-secret-value'), false);
});
test('validateTask trims and defaults priority', () => {
  const v = validateTask({ title: '  Hello  ' });
  assert.equal(v.ok, true);
  assert.equal(v.value.title, 'Hello');
  assert.equal(v.value.priority, 'normal');
});
test('validateTask rejects empty title', () =>
  assert.equal(validateTask({ title: ' ' }).error, 'TITLE_REQUIRED'));
test('validateTask rejects bad priority', () =>
  assert.equal(validateTask({ title: 'x', priority: 'urgent' }).error, 'BAD_PRIORITY'));
test('toPublic strips internal fields', () => {
  const p = toPublic({ id: 7, title: 't', priority: 'low', done: 1, _internal: 'hide' });
  assert.deepEqual(Object.keys(p).sort(), ['done', 'id', 'priority', 'title']);
  assert.equal(p.done, true);
});
