import { clean } from '../lib/security.js';

export default {
  name: 'tagall',
  desc: 'Menciona a todos los miembros del grupo',
  usage: '[mensaje]',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const ids = ctx.group.members.map((x) => x.jid);
    const tags = ctx.group.members.map((x) => `@${x.jid.split('@')[0].split(':')[0]}`).join(' ');
    const msg = clean(ctx.argText, 500) || 'Atención a todos';
    await ctx.send({ text: `📢 *${msg}*\n\n${tags}`, mentions: ids });
  }
};
