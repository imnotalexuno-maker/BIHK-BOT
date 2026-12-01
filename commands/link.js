export default {
  name: 'link',
  desc: 'Enlace de invitación del grupo',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const code = await ctx.sock.groupInviteCode(ctx.jid);
    await ctx.reply(`🔗 https://chat.whatsapp.com/${code}`);
  }
};
