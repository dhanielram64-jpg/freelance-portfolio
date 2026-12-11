// qa-lab unit targets: pure functions, no globals, no I/O.
export function validateEmail(s) {
  if (typeof s !== 'string') return { ok: false, error: 'NOT_STRING' };
  const v = s.trim();
  if (!v) return { ok: false, error: 'EMPTY' };
  if (v.length > 254) return { ok: false, error: 'TOO_LONG' };
  if (/[\s]/.test(v)) return { ok: false, error: 'HAS_SPACE' };
  const parts = v.split('@');
  if (parts.length !== 2) return { ok: false, error: 'BAD_AT_COUNT' };
  const [local, domain] = parts;
  if (!local || !domain) return { ok: false, error: 'EMPTY_PART' };
  if (!domain.includes('.')) return { ok: false, error: 'DOMAIN_NO_DOT' };
  if (domain.startsWith('.') || domain.endsWith('.')) return { ok: false, error: 'DOMAIN_EDGE_DOT' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return { ok: false, error: 'REGEX_FAIL' };
  return { ok: true, value: v.toLowerCase() };
}

export function calcPrice({ unit, qty, discountPct = 0 } = {}) {
  const u = Number(unit), q = Number(qty), d = Number(discountPct);
  if (!Number.isFinite(u) || u < 0) return { ok: false, error: 'BAD_UNIT' };
  if (!Number.isInteger(q) || q < 1) return { ok: false, error: 'BAD_QTY' };
  if (!Number.isFinite(d) || d < 0 || d > 100) return { ok: false, error: 'BAD_DISCOUNT' };
  const cents = Math.round(u * 100) * q;
  const after = cents - Math.round(cents * d / 100);
  return { ok: true, cents: after, dollars: after / 100 };
}

export function clampPage(page, maxPage) {
  const p = Number(page), m = Number(maxPage);
  if (!Number.isFinite(m) || m < 1) return { ok: false, error: 'BAD_MAX' };
  if (!Number.isFinite(p)) return { ok: false, error: 'BAD_PAGE' };
  return { ok: true, page: Math.min(Math.max(1, Math.floor(p)), Math.floor(m)) };
}
