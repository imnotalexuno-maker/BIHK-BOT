import { spawn } from 'child_process';
import { mkdtemp, readFile, rm, writeFile } from 'fs/promises';
import os from 'os';
import path from 'path';
import pino from 'pino';
import { downloadMediaMessage } from '@whiskeysockets/baileys';

const silent = pino({ level: 'silent' });
export const MAX_INPUT_BYTES = 16 * 1024 * 1024; // 16 MB de entrada
const MAX_STICKER_BYTES = 1000 * 1024; // WhatsApp acepta stickers pequeños

const VF_BASE =
  'scale=512:512:force_original_aspect_ratio=decrease,' +
  'pad=512:512:(ow-iw)/2:(oh-ih)/2:color=0x00000000,format=rgba';
const VF_ANIM = `fps=15,${VF_BASE}`;

// Carpeta temporal que siempre se borra al terminar.
async function withTemp(fn) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'bihk-'));
  try {
    return await fn(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

// ffmpeg sin shell: los argumentos van como lista, nunca concatenados.
function ffmpeg(args, timeout = 60_000) {
  return new Promise((resolve, reject) => {
    const p = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', ...args], {
      stdio: ['ignore', 'ignore', 'ignore']
    });
    const timer = setTimeout(() => p.kill('SIGKILL'), timeout);
    p.on('error', (e) => {
      clearTimeout(timer);
      reject(new Error(e.code === 'ENOENT' ? 'Falta ffmpeg (pkg install ffmpeg)' : 'Error de ffmpeg'));
    });
    p.on('close', (code) => {
      clearTimeout(timer);
      code === 0 ? resolve() : reject(new Error('No pude convertir el archivo'));
    });
  });
}

// Descarga un media del mensaje directo o del mensaje citado.
export function pickMedia(ctx, type) {
  if (ctx.content?.[type]) return { key: ctx.m.key, message: ctx.content };
  if (ctx.quoted?.[type]) {
    const ci = ctx.contextInfo;
    return {
      key: { remoteJid: ctx.jid, id: ci.stanzaId, participant: ci.participant, fromMe: false },
      message: ctx.quoted
    };
  }
  return null;
}

export async function download(sock, msg) {
  return downloadMediaMessage(msg, 'buffer', {}, { logger: silent, reuploadRequest: sock.updateMediaMessage });
}

// Video -> WebP animado (el formato WebP no lleva pista de audio).
export async function videoToSticker(buf) {
  return withTemp(async (dir) => {
    const input = path.join(dir, 'in.mp4');
    const output = path.join(dir, 'out.webp');
    await writeFile(input, buf);
    for (const q of [60, 40, 20]) {
      await ffmpeg(['-t', '8', '-i', input, '-an', '-vf', VF_ANIM,
        '-c:v', 'libwebp', '-q:v', String(q), '-loop', '0', '-preset', 'picture', '-y', output]);
      const out = await readFile(output);
      if (out.length <= MAX_STICKER_BYTES) return out;
    }
    throw new Error('El sticker quedó muy pesado. Usa un video más corto.');
  });
}

// Audio del video -> Ogg/Opus (nota de voz). Devuelve null si el video no tiene audio.
export async function videoToAudio(buf) {
  return withTemp(async (dir) => {
    const input = path.join(dir, 'in.mp4');
    const output = path.join(dir, 'out.ogg');
    await writeFile(input, buf);
    try {
      await ffmpeg(['-t', '8', '-i', input, '-vn', '-c:a', 'libopus', '-b:a', '32k',
        '-ac', '1', '-ar', '48000', '-y', output]);
      const out = await readFile(output);
      return out.length ? out : null;
    } catch {
      return null;
    }
  });
}

// Imagen -> WebP estático.
export async function imageToSticker(buf) {
  return withTemp(async (dir) => {
    const input = path.join(dir, 'in.img');
    const output = path.join(dir, 'out.webp');
    await writeFile(input, buf);
    await ffmpeg(['-i', input, '-vf', VF_BASE, '-frames:v', '1',
      '-c:v', 'libwebp', '-q:v', '80', '-y', output]);
    return readFile(output);
  });
}

// Sticker -> PNG (primer cuadro si es animado).
export async function webpToPng(buf) {
  return withTemp(async (dir) => {
    const input = path.join(dir, 'in.webp');
    const output = path.join(dir, 'out.png');
    await writeFile(input, buf);
    await ffmpeg(['-i', input, '-frames:v', '1', '-y', output]);
    return readFile(output);
  });
}
