// Notifica a todos sin mostrar las menciones en el texto.
export default {
  name: 'hidetag',
  desc: 'Notifica a todos sin mostrar menciones',
  usage: '<texto> (o responde a un mensaje)',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const q = ctx.quoted;
    const quotedText = q?.conversation || q?.extendedTextMessage?.text || q?.imageMessage?.caption || q?.videoMessage?.caption || '';
    const text = (ctx.argText || quotedText).slice(0, 1000);
    if (!text) return ctx.reply(`Uso: ${ctx.prefix}hidetag <texto> o responde a un mensaje`);
    await ctx.send({ text, mentions: ctx.group.members.map((x) => x.jid) });
  }
};
