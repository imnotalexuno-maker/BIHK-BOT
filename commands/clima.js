import { getText } from '../lib/http.js';
import { clean } from '../lib/security.js';

export default {
  name: 'clima',
  desc: 'Clima actual de una ciudad',
  usage: '<ciudad>',
  async run(ctx) {
    const city = clean(ctx.argText, 60);
    if (!/^[\p{L}\p{N} ,.'-]{2,60}$/u.test(city)) {
      return ctx.reply(`Uso: ${ctx.prefix}clima <ciudad>\nEj: ${ctx.prefix}clima Ciudad de México`);
    }
    const txt = await getText(`https://wttr.in/${encodeURIComponent(city)}?format=3&lang=es`);
    await ctx.reply(`🌤️ ${txt.trim().slice(0, 200)}`);
  }
};
