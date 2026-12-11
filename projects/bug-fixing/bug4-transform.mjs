// BUG 4 (data transformation): mutates the caller's array via sort() and
// returns cents as dollars (100x error).
export function summarizeBuggy(rows) {
  rows.sort((a, b) => a.cents - b.cents); // BUG: mutates input
  return { count: rows.length, totalDollars: rows.reduce((s, r) => s + r.cents, 0) }; // BUG: no /100
}
export function summarizeFixed(rows) {
  const copy = [...rows].sort((a, b) => a.cents - b.cents);
  const cents = copy.reduce((s, r) => s + r.cents, 0);
  return { count: copy.length, totalDollars: cents / 100, sortedIds: copy.map(r => r.id) };
}
