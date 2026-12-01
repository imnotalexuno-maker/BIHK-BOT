export default {
  name: 'menu',
  desc: 'Lista de comandos',
  async run(ctx) {
    const p = ctx.prefix;
    const visible = [...ctx.commands.values()].filter((c) =>
      c.principal ? ctx.isPrincipal : c.admin ? ctx.isAdmin : true
    );
    const line = (c) => `• ${p}${c.name}${c.usage ? ' ' + c.usage : ''} — ${c.desc}`;
    const pub = visible.filter((c) => !c.admin && !c.principal);
    const adm = visible.filter((c) => c.admin || c.principal);

    let out = `*BIHK-BOT* 🤖  (prefijo: ${p})\n\n*General*\n${pub.map(line).join('\n')}`;
    if (adm.length) out += `\n\n*Admin*\n${adm.map(line).join('\n')}`;
    await ctx.reply(out);
  }
};
