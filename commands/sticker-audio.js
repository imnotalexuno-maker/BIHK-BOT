import { withStickerMetadata } from '../lib/exif.js';
import { MAX_INPUT_BYTES, download, pickMedia, videoToAudio, videoToSticker } from '../lib/media.js';

// WhatsApp no tiene una API pública para stickers con sonido, así que se envían dos mensajes:
// el sticker animado y el audio como nota de voz.
export default {
  name: 'sticker-audio',
  desc: 'Video a sticker animado y su audio como nota de voz (máx. 8 s)',
  usage: '(en el pie de un video o respondiendo a uno)',
  async run(ctx) {
    const found = pickMedia(ctx, 'videoMessage');
    if (!found) {
      return ctx.reply(`Envía un video con ${ctx.prefix}sticker-audio en el pie, o responde a un video con ${ctx.prefix}sticker-audio`);
    }
    const buf = await download(ctx.sock, found);
    if (buf.length > MAX_INPUT_BYTES) return ctx.reply('El video es muy grande (máx. 16 MB).');

    const webp = await videoToSticker(buf);
    await ctx.send({ sticker: withStickerMetadata(webp) });

    const audio = await videoToAudio(buf);
    if (audio) {
      await ctx.send({ audio, mimetype: 'audio/ogg; codecs=opus', ptt: true });
    } else {
      await ctx.reply('Este video no tiene audio; solo se envió el sticker.');
    }
  }
};
