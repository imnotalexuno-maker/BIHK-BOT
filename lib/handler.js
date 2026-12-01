import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { normalizeMessageContent } from '@whiskeysockets/baileys';
import * as cfg from './config.js';
import { RateLimiter, jidToNumber, markSent, wasSent } from './security.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAX_TEXT = 1000;
export const commands = new Map();
const limiter = new RateLimiter({ max: 5, windowMs: 10_000 });

export async function loadCommands() {
  const dir = path.join(ROOT, 'commands');
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) {
    const mod = await import(pathToFileURL(path.join(dir, file)).href);
    const cmd = mod.default;
    if (!/^[a-z][a-z0-9-]{1,20}$/.test(cmd?.name || '') || typeof cmd.run !== 'function') {
      console.error(`Comando inválido ignorado: ${file}`);
      continue;
    }
    commands.set(cmd.name, cmd);
  }
  console.log(`Comandos cargados: ${commands.size}`);
}

function extractText(c) {
  return (
    c?.conversation ||
    c?.extendedTextMessage?.text ||
    c?.imageMessage?.caption ||
    c?.videoMessage?.caption ||
    ''
  );
}

function contextOf(c) {
  return (
    c?.extendedTextMessage?.contextInfo ||
    c?.imageMessage?.contextInfo ||
    c?.videoMessage?.contextInfo ||
    {}
  );
}

export async function handleMessage(sock, m) {
  const jid = m.key?.remoteJid;
  if (!m.message || !m.key?.id || !jid || jid === 'status@broadcast') return;
  if (wasSent(m.key.id)) return; // no responder a sus propias respuestas

  const content = normalizeMessageContent(m.message);
  const text = extractText(content).slice(0, MAX_TEXT);
  const { prefix, admins } = cfg.get();
  if (!text.startsWith(prefix)) return;

  const principal = jidToNumber(sock.user?.id); // la cuenta donde corre el bot
  if (!principal) return;

  const isGroup = jid.endsWith('@g.us');
  const fromMe = Boolean(m.key.fromMe);
  // El dueño solo usa comandos en grupos o en su chat consigo mismo (no en chats con otras personas)
  if (fromMe && !isGroup && jidToNumber(jid) !== principal) return;

  const senderNum = fromMe ? principal : jidToNumber(m.key.participant || jid);
  const isPrincipal = fromMe || senderNum === principal;
  const isAdmin = isPrincipal || admins.includes(senderNum);

  const parts = text.slice(prefix.length).trim().split(/\s+/);
  const cmd = commands.get((parts[0] || '').toLowerCase());
  if (!cmd) return;
  const args = parts.slice(1);

  const send = async (msg, opts = {}) => {
    const sent = await sock.sendMessage(jid, msg, { quoted: m, ...opts });
    if (sent?.key?.id) markSent(sent.key.id);
    return sent;
  };
  const reply = (t) => send({ text: String(t).slice(0, 4000) });

  if (!isPrincipal && !limiter.allow(senderNum)) return; // anti-spam

  if (cmd.principal && !isPrincipal) return reply('🔒 Solo el dueño del bot puede usar este comando.');
  if (cmd.admin && !isAdmin) return reply('🔒 Comando solo para admins.');

  const contextInfo = contextOf(content);
  const quoted = contextInfo.quotedMessage ? normalizeMessageContent(contextInfo.quotedMessage) : null;

  const ctx = {
    sock, m, jid, isGroup, args,
    argText: args.join(' '),
    content, contextInfo, quoted,
    mentions: contextInfo.mentionedJid || [],
    senderNum, isAdmin, isPrincipal,
    prefix, commands, send, reply
  };

  try {
    await cmd.run(ctx);
  } catch (e) {
    console.error(`[${cmd.name}] ${e.message}`);
    await reply('⚠️ No pude completar ese comando. Intenta de nuevo.');
  }
}
