// BUG 1 (logic): off-by-one in average — divides by (n+1) instead of n.
export function averageBuggy(nums) {
  if (!nums.length) return 0;
  const total = nums.reduce((a, b) => a + b, 0);
  return total / (nums.length + 1); // BUG
}
export function averageFixed(nums) {
  if (!nums.length) return 0;
  const total = nums.reduce((a, b) => a + b, 0);
  return total / nums.length;
}
