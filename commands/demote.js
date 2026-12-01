import { findMember, isAdminIn } from '../lib/group.js';
import { jidToNumber } from '../lib/security.js';

export default {
  name: 'demote',
  desc: 'Quita admin a un miembro',
  usage: '@tag (o responde)',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const target = ctx.mentions[0] || ctx.contextInfo.participant;
    if (!target) return ctx.reply(`Uso: ${ctx.prefix}demote @usuario`);
    const num = jidToNumber(target);
    if (!findMember(ctx.group, num)) return ctx.reply('Esa persona no está en el grupo.');
    if (!isAdminIn(ctx.group, num)) return ctx.reply('Esa persona no es admin.');
    await ctx.sock.groupParticipantsUpdate(ctx.jid, [target], 'demote');
    await ctx.reply('⬇️ Ya no es admin del grupo.');
  }
};
