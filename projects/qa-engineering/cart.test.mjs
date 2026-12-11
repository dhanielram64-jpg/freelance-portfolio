import test from 'node:test';
import assert from 'node:assert/strict';
import { cartTotal } from './cart.mjs';

test('no discount, tax 10% on 10000c -> 11000c', () => {
  assert.equal(cartTotal({ subtotalCents: 10000, discountPct: 0, taxPct: 10 }).totalCents, 11000);
});
test('10% discount, tax 10% on 10000c -> 9900c (9000 discounted, +10% tax)', () => {
  // Rule: discounted = 9000; tax = 900; total = 9900. Buggy code re-applies discount -> 8910.
  assert.equal(cartTotal({ subtotalCents: 10000, discountPct: 10, taxPct: 10 }).totalCents, 9900);
});
test('100% discount -> 0', () => {
  assert.equal(cartTotal({ subtotalCents: 5000, discountPct: 100, taxPct: 10 }).totalCents, 0);
});
