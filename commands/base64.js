export default {
  name: 'base64',
  desc: 'Codifica o decodifica texto en Base64',
  usage: 'enc|dec <texto>',
  async run(ctx) {
    const mode = (ctx.args[0] || '').toLowerCase();
    const text = ctx.args.slice(1).join(' ');
    if (!['enc', 'dec'].includes(mode) || !text) {
      return ctx.reply(`Uso: ${ctx.prefix}base64 enc|dec <texto>`);
    }
    if (text.length > 1000) return ctx.reply('Texto muy largo (máx. 1000 caracteres).');

    if (mode === 'enc') {
      return ctx.reply(`🔤 ${Buffer.from(text, 'utf8').toString('base64')}`);
    }
    if (!/^[A-Za-z0-9+/=]+$/.test(text)) return ctx.reply('Eso no parece Base64 válido.');
    return ctx.reply(`🔤 ${Buffer.from(text, 'base64').toString('utf8')}`);
  }
};
