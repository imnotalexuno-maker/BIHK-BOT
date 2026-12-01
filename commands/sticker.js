import { MAX_INPUT_BYTES, download, imageToSticker, pickMedia } from '../lib/media.js';

export default {
  name: 'sticker',
  desc: 'Convierte una imagen en sticker',
  usage: '(en el pie de una imagen o respondiendo a una)',
  async run(ctx) {
    const found = pickMedia(ctx, 'imageMessage');
    if (!found) {
      return ctx.reply(`🖼️ Envía una imagen con ${ctx.prefix}sticker en el pie, o responde a una imagen con ${ctx.prefix}sticker`);
    }
    const buf = await download(ctx.sock, found);
    if (buf.length > MAX_INPUT_BYTES) return ctx.reply('La imagen es muy grande (máx 16 MB).');
    await ctx.send({ sticker: await imageToSticker(buf) });
  }
};
