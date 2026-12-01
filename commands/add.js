import { jidToNumber } from '../lib/security.js';

export default {
  name: 'add',
  desc: 'Agrega a alguien al grupo por número',
  usage: '<número>',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const num = (ctx.args[0] || '').replace(/\D/g, '');
    if (!/^\d{8,15}$/.test(num)) return ctx.reply(`Uso: ${ctx.prefix}add 5215512345678`);
    const jid = `${num}@s.whatsapp.net`;
    const res = await ctx.sock.groupParticipantsUpdate(ctx.jid, [jid], 'add');
    const status = res?.[0]?.status;
    if (status && status !== '200') return ctx.reply('No pude agregarlo (quizá su privacidad no lo permite).');
    await ctx.reply(`✅ Agregado: ${jidToNumber(jid)}`);
  }
};
