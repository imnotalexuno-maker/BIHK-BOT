// Cliente HTTP endurecido: solo HTTPS, solo hosts permitidos, timeout y tamaño máximo.
const ALLOWED = new Set([
  'wttr.in',
  'api.coingecko.com',
  'icanhazdadjoke.com',
  'api.mymemory.translated.net',
  'es.wikipedia.org',
  'api.qrserver.com',
  'api.openai.com',
  'api.groq.com'
]);
const TIMEOUT_MS = 8000;
const AI_TIMEOUT_MS = 30_000;

function checkUrl(u) {
  if (u.protocol !== 'https:' || !ALLOWED.has(u.hostname)) throw new Error('Destino no permitido');
}

async function get(url, { accept = '*/*', maxBytes = 1_000_000 } = {}) {
  const u = new URL(url);
  checkUrl(u);

  const res = await fetch(u, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'User-Agent': 'BIHK-BOT/2.5', Accept: accept }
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

// POST JSON (para la IA). Las cabeceras de autenticación nunca se registran.
export async function postJSON(url, body, headers = {}) {
  const u = new URL(url);
  checkUrl(u);

  const res = await fetch(u, {
    method: 'POST',
    redirect: 'error',
    signal: AbortSignal.timeout(AI_TIMEOUT_MS),
    headers: { 'Content-Type': 'application/json', 'User-Agent': 'BIHK-BOT/2.5', ...headers },
    body: JSON.stringify(body)
  });
  const text = await res.text();
  if (text.length > 2_000_000) throw new Error('Respuesta muy grande');
  if (!res.ok) throw new Error(`La API respondió ${res.status}`);
  return JSON.parse(text);
}
