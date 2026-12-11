// BUG 5 (API error handling): throws raw TypeError on error responses instead
// of returning a structured Result; also loses HTTP status.
export async function fetchItemIdBuggy(fetchImpl, url) {
  const res = await fetchImpl(url);
  const data = await res.json(); // BUG: assumes success shape
  return data.id.toUpperCase(); // BUG: TypeError if id missing
}
export async function fetchItemIdFixed(fetchImpl, url) {
  let res;
  try { res = await fetchImpl(url); } catch (e) { return { ok: false, error: 'NETWORK', detail: e.message }; }
  if (!res.ok) return { ok: false, error: 'HTTP_' + res.status };
  const data = await res.json().catch(() => null);
  if (!data || typeof data.id !== 'string') return { ok: false, error: 'BAD_SHAPE' };
  return { ok: true, id: data.id.toUpperCase() };
}
