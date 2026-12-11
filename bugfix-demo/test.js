const assert = require('assert');
const { sum, average } = require('./fixed.js');
assert.strictEqual(sum([1, 2, 3]), 6);
assert.strictEqual(average([2, 4, 6]), 4);
assert.strictEqual(average([]), 0);
console.log('all bugfix tests pass');
