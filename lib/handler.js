import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import { normalizeMessageContent } from '@whiskeysockets/baileys';
import * as cfg from './config.js';
import { getGroup, isAdminIn } from './group.js';
import { RateLimiter, jidToNumber, markSent, wasSent } from './security.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const MAX_TEXT = 1000;
const LINK_RE = /chat\.whatsapp\.com\/[A-Za-z0-9]{10,}/i;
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

  const principal = jidToNumber(sock.user?.id); // la cuenta donde corre el bot
  if (!principal) return;

  const isGroup = jid.endsWith('@g.us');
  const fromMe = Boolean(m.key.fromMe);
  // El dueño solo usa comandos en grupos o en su chat consigo mismo
  if (fromMe && !isGroup && jidToNumber(jid) !== principal) return;

  const content = normalizeMessageContent(m.message);
  const fullText = extractText(content);
  const senderNum = fromMe ? principal : jidToNumber(m.key.participant || jid);
  const isPrincipal = fromMe || senderNum === principal;

  const send = async (msg, opts = {}) => {
    const sent = await sock.sendMessage(jid, msg, { quoted: m, ...opts });
    if (sent?.key?.id) markSent(sent.key.id);
    return sent;
  };
  const reply = (t) => send({ text: String(t).slice(0, 4000) });

  // Antilink: borra enlaces de grupos enviados por no-admins (si el bot es admin)
  if (isGroup && !isPrincipal && cfg.get().antilink[jid] && LINK_RE.test(fullText)) {
    const group = await getGroup(sock, jid).catch(() => null);
    if (group && isAdminIn(group, principal) && !isAdminIn(group, senderNum)) {
      await sock.sendMessage(jid, { delete: m.key }).catch(() => {});
      await sock.sendMessage(jid, { text: '🚫 Los enlaces de grupos están bloqueados aquí.' }).catch(() => {});
      return;
    }
  }

  const { prefix, admins } = cfg.get();
  const text = fullText.slice(0, MAX_TEXT);
  if (!text.startsWith(prefix)) return;

  const parts = text.slice(prefix.length).trim().split(/\s+/);
  const cmd = commands.get((parts[0] || '').toLowerCase());
  if (!cmd) return;
  const args = parts.slice(1);

  if (!isPrincipal && !limiter.allow(senderNum)) return; // anti-spam

  const isAdmin = isPrincipal || admins.includes(senderNum);
  if (cmd.principal && !isPrincipal) return reply('🔒 Solo el dueño del bot puede usar este comando.');
  if (cmd.admin && !isAdmin) return reply('🔒 Comando solo para admins del bot.');

  const contextInfo = contextOf(content);
  const quoted = contextInfo.quotedMessage ? normalizeMessageContent(contextInfo.quotedMessage) : null;

  const ctx = {
    sock, m, jid, isGroup, args,
    argText: args.join(' '),
    content, contextInfo, quoted,
    mentions: contextInfo.mentionedJid || [],
    senderNum, isAdmin, isPrincipal,
    prefix, commands, send, reply,
    group: null
  };

  try {
    if (cmd.group) {
      if (!isGroup) return reply('👥 Este comando solo funciona en grupos.');
      ctx.group = await getGroup(sock, jid);
      if (cmd.groupAdmin) {
        if (!isPrincipal && !isAdminIn(ctx.group, senderNum)) return reply('🔒 Solo admins del grupo.');
        if (!isAdminIn(ctx.group, principal)) return reply('⚠️ Hazme admin del grupo para usar esto.');
      }
    }
    await cmd.run(ctx);
  } catch (e) {
    console.error(`[${cmd.name}] ${e.message}`);
    await reply('⚠️ No pude completar ese comando. Intenta de nuevo.');
  }
}
