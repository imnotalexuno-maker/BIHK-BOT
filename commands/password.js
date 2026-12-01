import { randomInt } from 'crypto';

const CHARS = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%&*-_';

export default {
  name: 'password',
  desc: 'Genera una contraseña segura (solo en privado)',
  usage: '[longitud]',
  async run(ctx) {
    if (ctx.isGroup) return ctx.reply('Pídelo en privado. No compartas contraseñas en grupos.');
    const length = Number(ctx.args[0] || 16);
    if (!Number.isInteger(length) || length < 8 || length > 64) {
      return ctx.reply(`Uso: ${ctx.prefix}password [8-64]`);
    }
    let out = '';
    for (let i = 0; i < length; i++) out += CHARS[randomInt(CHARS.length)];
    await ctx.reply(`🔐 ${out}\n\nBórrala del chat después de usarla.`);
  }
};
