import { getBuffer } from '../lib/http.js';
import { clean } from '../lib/security.js';

export default {
  name: 'qr',
  desc: 'Crea un código QR',
  usage: '<texto o enlace>',
  async run(ctx) {
    const texto = clean(ctx.argText, 300);
    if (!texto) return ctx.reply(`Uso: ${ctx.prefix}qr <texto o enlace>`);
    const img = await getBuffer(`https://api.qrserver.com/v1/create-qr-code/?size=512x512&data=${encodeURIComponent(texto)}`);
    await ctx.send({ image: img, caption: '🔳 QR listo' });
  }
};
