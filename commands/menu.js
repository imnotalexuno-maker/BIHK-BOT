import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BANNER_FILE = path.join(ROOT, 'assets', 'banner.mp4');
const VERSION = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;

// Video del banner: se lee una vez. Si falta, el menú se envía solo como texto.
let banner;
function getBanner() {
  if (banner === undefined) {
    try {
      banner = fs.readFileSync(BANNER_FILE);
    } catch {
      banner = null;
    }
  }
  return banner;
}

const SECTIONS = [
  ['🧰', 'Utilidades', ['clima', 'cripto', 'traducir', 'wiki', 'qr', 'calc', 'hora', 'password', 'base64']],
  ['🎨', 'Stickers', ['sticker', 'sticker-audio', 'toimg']],
  ['🎮', 'Diversión', ['dado', 'moneda', 'pregunta', 'chiste', 'encuesta']],
  ['🤖', 'Inteligencia artificial', ['ia']],
  ['👥', 'Grupos', ['ginfo', 'tagall', 'hidetag', 'kick', 'add', 'promote', 'demote', 'grupo', 'link', 'antilink']],
  ['🛡️', 'Admin del bot', ['prefix', 'status', 'admin']],
  ['ℹ️', 'General', ['menu', 'ping', 'id']]
];

export default {
  name: 'menu',
  desc: 'Muestra este menú',
  async run(ctx) {
    const p = ctx.prefix;
    const visible = (c) => (c.principal ? ctx.isPrincipal : c.admin || c.groupAdmin ? ctx.isAdmin || c.groupAdmin : true);
    const all = [...ctx.commands.values()].filter(visible);

    const lines = [
      '╭─────────────────────╮',
      `│  🤖 *BIHK-BOT*  v${VERSION}`,
      `│  ⌨️ Prefijo: \`${p}\``,
      '╰─────────────────────╯',
      ''
    ];

    const used = new Set();
    for (const [icon, title, names] of SECTIONS) {
      const items = names.map((n) => ctx.commands.get(n)).filter((c) => c && all.includes(c));
      if (!items.length) continue;
      lines.push(`┏━━ ${icon} *${title}*`);
      for (const c of items) {
        used.add(c.name);
        lines.push(`┃ ▸ *${p}${c.name}*${c.usage ? ' ' + c.usage : ''}`);
        lines.push(`┃    ${c.desc}`);
      }
      lines.push('┗━━━━━━━━━━━━━━━━━━━━');
      lines.push('');
    }

    const others = all.filter((c) => !used.has(c.name));
    if (others.length) {
      lines.push('┏━━ ✨ *Otros*');
      for (const c of others) lines.push(`┃ ▸ *${p}${c.name}* — ${c.desc}`);
      lines.push('┗━━━━━━━━━━━━━━━━━━━━');
      lines.push('');
    }

    lines.push(`_Escribe ${p}menu para volver a ver esta lista._`);
    const text = lines.join('\n');

    const video = getBanner();
    if (video) {
      await ctx.send({ video, gifPlayback: true, caption: text });
    } else {
      await ctx.reply(text);
    }
  }
};
