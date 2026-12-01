export default {
  name: 'grupo',
  desc: 'Abre o cierra el grupo para escribir',
  usage: 'abrir|cerrar',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const sub = (ctx.args[0] || '').toLowerCase();
    if (!['abrir', 'cerrar'].includes(sub)) return ctx.reply(`Uso: ${ctx.prefix}grupo abrir|cerrar`);
    // abrir = todos escriben; cerrar = solo admins escriben
    await ctx.sock.groupSettingUpdate(ctx.jid, sub === 'abrir' ? 'not_announcement' : 'announcement');
    await ctx.reply(sub === 'abrir' ? '🔓 Grupo abierto: todos pueden escribir.' : '🔒 Grupo cerrado: solo admins escriben.');
  }
};
