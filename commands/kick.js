import { findMember, isAdminIn } from '../lib/group.js';
import { jidToNumber } from '../lib/security.js';

export default {
  name: 'kick',
  desc: 'Expulsa a un miembro',
  usage: '@tag (o responde a su mensaje)',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const target = ctx.mentions[0] || ctx.contextInfo.participant;
    if (!target) return ctx.reply(`Menciona o responde al miembro: ${ctx.prefix}kick @usuario`);
    const num = jidToNumber(target);
    if (!findMember(ctx.group, num)) return ctx.reply('Esa persona no está en el grupo.');
    if (isAdminIn(ctx.group, num)) return ctx.reply('No puedo expulsar a un admin. Quítale admin primero.');
    await ctx.sock.groupParticipantsUpdate(ctx.jid, [target], 'remove');
    await ctx.reply('✅ Expulsado del grupo.');
  }
};
