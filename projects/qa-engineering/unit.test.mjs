import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEmail, calcPrice, clampPage } from './src.mjs';

// ---- validateEmail: normal ----
test('email normal', () => assert.deepEqual(validateEmail('  User@Example.COM '), { ok: true, value: 'user@example.com' }));
test('email subdomain', () => assert.equal(validateEmail('a@mail.example.co.id').ok, true));
// ---- validateEmail: edge ----
test('email empty-after-trim', () => assert.equal(validateEmail('   ').error, 'EMPTY'));
test('email too long 255+', () => assert.equal(validateEmail('a'.repeat(250) + '@x.io').error, 'TOO_LONG'));
test('email has space', () => assert.equal(validateEmail('a b@x.io').error, 'HAS_SPACE'));
test('email domain trailing dot', () => assert.equal(validateEmail('a@x.io.').error, 'DOMAIN_EDGE_DOT'));
test('email domain leading dot', () => assert.equal(validateEmail('a@.x.io').error, 'DOMAIN_EDGE_DOT'));
// ---- validateEmail: invalid types ----
test('email non-string', () => assert.equal(validateEmail(42).error, 'NOT_STRING'));
test('email null', () => assert.equal(validateEmail(null).error, 'NOT_STRING'));
test('email double at', () => assert.equal(validateEmail('a@@x.io').error, 'BAD_AT_COUNT'));
test('email no domain dot', () => assert.equal(validateEmail('a@localhost').error, 'DOMAIN_NO_DOT'));

// ---- calcPrice: normal ----
test('price basic', () => assert.equal(calcPrice({ unit: 10, qty: 3 }).cents, 3000));
test('price discount', () => assert.equal(calcPrice({ unit: 19.99, qty: 2, discountPct: 10 }).cents, 3598)); // 3998 - round(399.8)=3998-400=3598
test('price zero unit', () => assert.equal(calcPrice({ unit: 0, qty: 5 }).cents, 0));
test('price full discount 100%', () => assert.equal(calcPrice({ unit: 5, qty: 2, discountPct: 100 }).cents, 0));
// ---- calcPrice: edge/invalid ----
test('price fractional qty rejected', () => assert.equal(calcPrice({ unit: 1, qty: 1.5 }).error, 'BAD_QTY'));
test('price qty zero rejected', () => assert.equal(calcPrice({ unit: 1, qty: 0 }).error, 'BAD_QTY'));
test('price negative unit rejected', () => assert.equal(calcPrice({ unit: -1, qty: 1 }).error, 'BAD_UNIT'));
test('price discount >100 rejected', () => assert.equal(calcPrice({ unit: 1, qty: 1, discountPct: 101 }).error, 'BAD_DISCOUNT'));
test('price NaN unit rejected', () => assert.equal(calcPrice({ unit: NaN, qty: 1 }).error, 'BAD_UNIT'));

// ---- clampPage: data-management helper ----
test('page normal', () => assert.equal(clampPage(3, 10).page, 3));
test('page below 1 clamps to 1', () => assert.equal(clampPage(0, 10).page, 1));
test('page above max clamps to max', () => assert.equal(clampPage(99, 10).page, 10));
test('page float floors', () => assert.equal(clampPage(2.9, 10).page, 2));
test('page bad max rejected', () => assert.equal(clampPage(1, 0).error, 'BAD_MAX'));
test('page NaN rejected', () => assert.equal(clampPage(NaN, 5).error, 'BAD_PAGE'));
