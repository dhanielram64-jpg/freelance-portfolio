// Safe env configuration: defaults are non-secret; real secrets never hardcoded here.
export function loadConfig(env = process.env) {
  const portRaw = Number(env.PORT ?? 3000);
  const port = Number.isInteger(portRaw) && portRaw >= 1 && portRaw <= 65535 ? portRaw : 3000;
  const apiBase = String(env.API_BASE ?? 'http://127.0.0.1:9').replace(/\/$/, '');
  const apiKeyPresent = typeof env.API_KEY === 'string' && env.API_KEY.length > 0;
  return Object.freeze({ port, apiBase, apiKeyPresent, hasApiKey: apiKeyPresent });
}
