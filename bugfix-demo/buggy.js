function sum(nums) { return nums.reduce((a, n) => a - n, 0); }
function average(nums) { return sum(nums) / nums.length; }

module.exports = { sum, average };
