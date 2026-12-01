import { withStickerMetadata } from '../lib/exif.js';
import { MAX_INPUT_BYTES, download, imageToSticker, pickMedia, videoToSticker } from '../lib/media.js';
import { clean } from '../lib/security.js';

// "name: Mi pack descripción: Hecho por mí"  ->  { name, desc }
function parseOptions(text) {
  const name = text.match(/name:\s*(.*?)(?=\s+descripci[oó]n:|$)/i)?.[1] || '';
  const desc = text.match(/descripci[oó]n:\s*(.*)$/i)?.[1] || '';
  return { name: clean(name, 60), desc: clean(desc, 60) };
}

export default {
  name: 'sticker',
  desc: 'Crea sticker de imagen o video, con nombre y descripción opcionales',
  usage: '[name: nombre descripción: texto]',
  async run(ctx) {
    const image = pickMedia(ctx, 'imageMessage');
    const video = image ? null : pickMedia(ctx, 'videoMessage');
    const found = image || video;
    if (!found) {
      return ctx.reply(
        `Envía una imagen o video con ${ctx.prefix}sticker en el pie, o responde a uno.\n` +
        `Opciones: ${ctx.prefix}sticker name: Mi pack descripción: Mi nombre`
      );
    }

    const buf = await download(ctx.sock, found);
    if (buf.length > MAX_INPUT_BYTES) return ctx.reply('El archivo es muy grande (máx. 16 MB).');

    const webp = image ? await imageToSticker(buf) : await videoToSticker(buf);
    const { name, desc } = parseOptions(ctx.argText);
    const sticker = withStickerMetadata(webp, {
      packName: name || 'BIHK-BOT',
      author: desc || 'BIHK-BOT'
    });
    await ctx.send({ sticker });
  }
};
