import { findMember, isAdminIn } from '../lib/group.js';
import { jidToNumber } from '../lib/security.js';

export default {
  name: 'promote',
  desc: 'Da admin a un miembro',
  usage: '@tag (o responde)',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const target = ctx.mentions[0] || ctx.contextInfo.participant;
    if (!target) return ctx.reply(`Uso: ${ctx.prefix}promote @usuario`);
    const num = jidToNumber(target);
    if (!findMember(ctx.group, num)) return ctx.reply('Esa persona no está en el grupo.');
    if (isAdminIn(ctx.group, num)) return ctx.reply('Ya es admin.');
    await ctx.sock.groupParticipantsUpdate(ctx.jid, [target], 'promote');
    await ctx.reply('⬆️ Ahora es admin del grupo.');
  }
};
