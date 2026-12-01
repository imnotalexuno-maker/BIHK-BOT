import { MAX_INPUT_BYTES, download, pickMedia, videoToSticker } from '../lib/media.js';

export default {
  name: 'sticker-audio',
  desc: 'Crea un sticker animado desde un video (máx 8 s, sin audio)',
  usage: '(en el pie de un video o respondiendo a uno)',
  async run(ctx) {
    const found = pickMedia(ctx, 'videoMessage');
    if (!found) {
      return ctx.reply(`🎬 Envía un video con ${ctx.prefix}sticker-audio en el pie, o responde a un video con ${ctx.prefix}sticker-audio`);
    }
    await ctx.reply('⏳ Creando sticker...');
    const buf = await download(ctx.sock, found);
    if (buf.length > MAX_INPUT_BYTES) return ctx.reply('El video es muy grande (máx 16 MB).');
    await ctx.send({ sticker: await videoToSticker(buf) });
  }
};
