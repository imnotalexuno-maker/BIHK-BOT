#!/usr/bin/env node
// Asistente de vinculación: se ejecuta antes de encender el bot con `npm start`.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const ENV_FILE = path.join(ROOT, '.env');
const CREDS_FILE = path.join(ROOT, 'session', 'creds.json');
const NUM_RE = /^\d{8,15}$/;

function readEnv() {
  const vars = {};
  try {
    for (const line of fs.readFileSync(ENV_FILE, 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
      if (m) vars[m[1]] = m[2];
    }
  } catch {
    /* sin .env todavía */
  }
  return vars;
}

function writeEnv(vars) {
  const body = Object.entries(vars).map(([k, v]) => `${k}=${v}`).join('\n') + '\n';
  fs.writeFileSync(ENV_FILE, body, { mode: 0o600 });
}

function isLinked() {
  try {
    return JSON.parse(fs.readFileSync(CREDS_FILE, 'utf8')).registered === true;
  } catch {
    return false;
  }
}

// Lee líneas de la terminal en modo normal (eco y Enter los maneja el sistema).
// Así funciona con el teclado de Termux sin depender de readline.
function createAsker() {
  const pending = [];
  const waiters = [];
  let buffer = '';
  let closed = false;

  const deliver = (line) => (waiters.length ? waiters.shift()(line) : pending.push(line));

  const onData = (chunk) => {
    buffer += chunk;
    let idx;
    while ((idx = buffer.search(/[\r\n]/)) !== -1) {
      const line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 1).replace(/^\n/, '');
      deliver(line);
    }
  };

  const onEnd = () => {
    closed = true;
    while (waiters.length) waiters.shift()(null);
  };

  process.stdin.setEncoding('utf8');
  process.stdin.on('data', onData);
  process.stdin.on('end', onEnd);
  process.stdin.resume();

  const ask = (question) => {
    process.stdout.write(question);
    if (pending.length) return Promise.resolve(pending.shift());
    if (closed) return Promise.resolve(null);
    return new Promise((resolve) => waiters.push(resolve));
  };

  const close = () => {
    process.stdin.removeListener('data', onData);
    process.stdin.removeListener('end', onEnd);
    process.stdin.pause();
  };

  return { ask, close };
}

async function main() {
  if (isLinked()) {
    console.log('BIHK-BOT ya está vinculado. Para cambiar de cuenta: rm -rf session');
    return;
  }
  if (!process.stdin.isTTY) {
    console.error('Ejecuta "npm start" directamente desde Termux para configurar el bot.');
    process.exit(1);
  }

  const env = readEnv();
  const { ask, close } = createAsker();
  const cancelled = () => {
    throw new Error('Configuración cancelada.');
  };

  console.log('\n  BIHK-BOT · Vinculación de WhatsApp\n');
  console.log('  ¿Cómo quieres conectarte?\n');
  console.log('    1) Código QR');
  console.log('    2) Código de 8 dígitos\n');

  let method = '';
  while (!method) {
    const answer = ((await ask('  Elige 1 o 2: ')) ?? cancelled()).trim();
    if (answer === '1') method = 'qr';
    if (answer === '2') method = 'code';
  }

  let phone = env.BOT_PHONE || '';
  if (method === 'code') {
    const hint = phone ? ` (Enter para ${phone})` : '';
    for (;;) {
      const typed = (((await ask(`\n  Número del bot, con código de país y sin +${hint}: `)) ?? cancelled()))
        .trim()
        .replace(/\D/g, '');
      const value = typed || phone;
      if (NUM_RE.test(value)) {
        phone = value;
        break;
      }
      console.log('  Número no válido. Ejemplo: 5215512345678');
    }
  }

  writeEnv({ ...env, LINK_METHOD: method, BOT_PHONE: phone });
  close();

  console.log(
    method === 'qr'
      ? '\n  Listo. Al iniciar aparecerá un QR: escanéalo en WhatsApp > Dispositivos vinculados.\n'
      : '\n  Listo. Al iniciar aparecerá un código: escríbelo en WhatsApp > Dispositivos vinculados > Vincular con número.\n'
  );
}

main().then(() => process.exit(0)).catch((e) => {
  console.error(`\n  ${e.message}`);
  process.exit(1);
});
