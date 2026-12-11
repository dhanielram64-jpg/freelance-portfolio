import test from 'node:test';
import assert from 'node:assert/strict';
import { averageFixed } from './bug1-logic.mjs';
import { greetFixed, loadNameFixed } from './bug2-async.mjs';
import { lineTotalFixed } from './bug3-validation.mjs';
import { summarizeFixed } from './bug4-transform.mjs';
import { fetchItemIdFixed } from './bug5-api.mjs';

// Regression assertions target the FIXED behavior; buggy variants are asserted
// to exhibit the defect in the before/after log (bug-fixing-report.md), and the
// fixed functions must pass here. If a fix regresses, these go red.
test('BUG1 fixed: average([2,4,6]) === 4', () => assert.equal(averageFixed([2, 4, 6]), 4));
test('BUG1 fixed: average([]) === 0', () => assert.equal(averageFixed([]), 0));
test('BUG2 fixed: greet awaits the name promise', async () => assert.equal(await greetFixed(loadNameFixed()), 'Hello ADA'));
test('BUG3 fixed: negative qty rejected', () => assert.equal(lineTotalFixed(5, -2).error, 'BAD_QTY'));
test('BUG3 fixed: NaN unit rejected', () => assert.equal(lineTotalFixed(NaN, 1).error, 'BAD_UNIT'));
test('BUG3 fixed: valid line total', () => assert.equal(lineTotalFixed(2.5, 4).cents, 1000));
test('BUG4 fixed: input not mutated + dollars converted', () => {
  const rows = [{ id: 2, cents: 500 }, { id: 1, cents: 250 }];
  const before = rows.map(r => r.id).join(',');
  const s = summarizeFixed(rows);
  assert.equal(rows.map(r => r.id).join(','), before);
  assert.equal(s.totalDollars, 7.5);
  assert.deepEqual(s.sortedIds, [1, 2]);
});
test('BUG5 fixed: HTTP 500 returns structured error (no throw)', async () => {
  const fake = async () => ({ ok: false, status: 500, json: async () => ({ msg: 'boom' }) });
  const r = await fetchItemIdFixed(fake, 'http://local/x');
  assert.deepEqual(r, { ok: false, error: 'HTTP_500' });
});
test('BUG5 fixed: bad shape returns BAD_SHAPE', async () => {
  const fake = async () => ({ ok: true, status: 200, json: async () => ({ nope: 1 }) });
  assert.equal((await fetchItemIdFixed(fake, 'http://local/x')).error, 'BAD_SHAPE');
});
test('BUG5 fixed: network failure returns NETWORK', async () => {
  const fake = async () => { throw new Error('down'); };
  const r = await fetchItemIdFixed(fake, 'http://local/x');
  assert.equal(r.error, 'NETWORK');
});
test('BUG5 fixed: valid id uppercased', async () => {
  const fake = async () => ({ ok: true, status: 200, json: async () => ({ id: 'ab-1' }) });
  assert.deepEqual(await fetchItemIdFixed(fake, 'http://local/x'), { ok: true, id: 'AB-1' });
});
