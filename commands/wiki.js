import { getJSON } from '../lib/http.js';
import { clean } from '../lib/security.js';

export default {
  name: 'wiki',
  desc: 'Resumen de Wikipedia en español',
  usage: '<tema>',
  async run(ctx) {
    const tema = clean(ctx.argText, 80);
    if (!tema) return ctx.reply(`Uso: ${ctx.prefix}wiki <tema>`);

    let d;
    try {
      d = await getJSON(`https://es.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(tema.replace(/ /g, '_'))}`);
    } catch {
      return ctx.reply('No encontré ese tema.');
    }
    if (!d.extract) return ctx.reply('No encontré ese tema.');
    const link = d.content_urls?.desktop?.page ? `\n\n${d.content_urls.desktop.page}` : '';
    await ctx.reply(`📚 *${d.title}*\n${d.extract.slice(0, 700)}${link}`);
  }
};
