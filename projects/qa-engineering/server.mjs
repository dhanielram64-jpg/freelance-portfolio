// Local stub API for qa-lab (Node built-in http only). No external network.
import http from 'node:http';
export const server = http.createServer((req, res) => {
  const send = (code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/health') return send(200, { status: 'ok' });
  if (req.method === 'GET' && url.pathname === '/items') {
    const pageRaw = url.searchParams.get('page');
    const page = pageRaw === null ? 1 : Number(pageRaw);
    if (!Number.isInteger(page) || page < 1) return send(400, { error: 'BAD_PAGE', detail: 'page must be integer >=1' });
    if (page > 2) return send(200, { items: [], page, total: 2 });
    return send(200, { items: [{ id: page, name: 'item-' + page }], page, total: 2 });
  }
  if (req.method === 'POST' && url.pathname === '/items') {
    let body = '';
    req.on('data', c => { body += c; if (body.length > 100000) req.destroy(); });
    req.on('end', () => {
      let parsed;
      try { parsed = JSON.parse(body); } catch { return send(400, { error: 'INVALID_JSON' }); }
      if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return send(400, { error: 'NOT_OBJECT' });
      if (typeof parsed.name !== 'string' || !parsed.name.trim()) return send(422, { error: 'NAME_REQUIRED' });
      if (parsed.name.length > 100) return send(422, { error: 'NAME_TOO_LONG', max: 100 });
      if (parsed.price !== undefined && (typeof parsed.price !== 'number' || parsed.price < 0)) return send(422, { error: 'BAD_PRICE' });
      return send(201, { id: 3, name: parsed.name.trim(), price: parsed.price ?? 0 });
    });
    return;
  }
  if (url.pathname === '/health' || url.pathname === '/items') return send(405, { error: 'METHOD_NOT_ALLOWED' });
  send(404, { error: 'NOT_FOUND' });
});
export const start = () => new Promise(r => server.listen(0, '127.0.0.1', r));
