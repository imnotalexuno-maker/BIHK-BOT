// Cliente HTTP endurecido: solo HTTPS, solo hosts permitidos, timeout y tamaño máximo.
const ALLOWED = new Set([
  'wttr.in',
  'api.coingecko.com',
  'icanhazdadjoke.com',
  'api.mymemory.translated.net',
  'es.wikipedia.org',
  'api.qrserver.com'
]);
const TIMEOUT_MS = 8000;

async function get(url, { accept = '*/*', maxBytes = 1_000_000 } = {}) {
  const u = new URL(url);
  if (u.protocol !== 'https:' || !ALLOWED.has(u.hostname)) {
    throw new Error('Destino no permitido');
  }

  const res = await fetch(u, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'User-Agent': 'BIHK-BOT/2.0', Accept: accept }
  });
  if (!ALLOWED.has(new URL(res.url || u).hostname)) throw new Error('Redirección no permitida');
  if (!res.ok) throw new Error(`La API respondió ${res.status}`);

  if (Number(res.headers.get('content-length') || 0) > maxBytes) throw new Error('Respuesta muy grande');
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length > maxBytes) throw new Error('Respuesta muy grande');
  return buf;
}

export const getText = async (url, opts) =>
  (await get(url, { accept: 'text/plain', ...opts })).toString('utf8');

export const getJSON = async (url, opts) =>
  JSON.parse((await get(url, { accept: 'application/json', ...opts })).toString('utf8'));

export const getBuffer = (url, opts = {}) => get(url, { maxBytes: 2_000_000, ...opts });
