function sum(nums) { return nums.reduce((a, n) => a + n, 0); }
function average(nums) { return nums.length === 0 ? 0 : sum(nums) / nums.length; }

module.exports = { sum, average };
