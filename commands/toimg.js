import { download, pickMedia, webpToPng } from '../lib/media.js';

export default {
  name: 'toimg',
  desc: 'Convierte un sticker en imagen',
  usage: '(responde a un sticker)',
  async run(ctx) {
    const found = pickMedia(ctx, 'stickerMessage');
    if (!found) return ctx.reply(`Responde a un sticker con ${ctx.prefix}toimg`);
    const buf = await download(ctx.sock, found);
    await ctx.send({ image: await webpToPng(buf), caption: 'Imagen del sticker' });
  }
};
