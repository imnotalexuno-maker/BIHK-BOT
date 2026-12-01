export default {
  name: 'id',
  desc: 'Muestra el ID del chat y tu número',
  async run(ctx) {
    await ctx.reply(`🆔 Chat: ${ctx.jid}\n📱 Tu número: ${ctx.senderNum}`);
  }
};
