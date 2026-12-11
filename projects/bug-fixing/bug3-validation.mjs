// BUG 3 (input validation): accepts negative/NaN quantities.
export function lineTotalBuggy(unit, qty) {
  return unit * qty; // BUG: no validation at all
}
export function lineTotalFixed(unit, qty) {
  const u = Number(unit), q = Number(qty);
  if (!Number.isFinite(u) || u < 0) return { ok: false, error: 'BAD_UNIT' };
  if (!Number.isInteger(q) || q < 1) return { ok: false, error: 'BAD_QTY' };
  return { ok: true, cents: Math.round(u * 100) * q };
}
