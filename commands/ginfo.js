export default {
  name: 'ginfo',
  desc: 'Información del grupo',
  group: true,
  async run(ctx) {
    const g = ctx.group;
    await ctx.reply(
      `👥 *${g.subject}*\n` +
      `Miembros: ${g.members.length}\n` +
      `Admins: ${g.admins}\n` +
      `ID: ${ctx.jid}`
    );
  }
};
