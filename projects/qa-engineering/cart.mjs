// Regression exercise target. INTENTIONAL BUG: totals discount BEFORE adding tax
// (business rule: tax applies to the discounted subtotal is fine, but the buggy version
//  also applies the discount twice via the second multiply). See bug-report.md.
export function cartTotal({ subtotalCents, discountPct = 0, taxPct = 10 } = {}) {
  const s = Number(subtotalCents);
  if (!Number.isInteger(s) || s < 0) return { ok: false, error: 'BAD_SUBTOTAL' };
  const d = Number(discountPct), t = Number(taxPct);
  if (!Number.isFinite(d) || d < 0 || d > 100) return { ok: false, error: 'BAD_DISCOUNT' };
  if (!Number.isFinite(t) || t < 0) return { ok: false, error: 'BAD_TAX' };
  const discounted = Math.round(s - s * d / 100);
  const total = Math.round(discounted + discounted * t / 100);
  return { ok: true, totalCents: total };
}
