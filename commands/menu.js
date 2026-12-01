export default {
  name: 'menu',
  desc: 'Lista de comandos',
  async run(ctx) {
    const p = ctx.prefix;
    const visible = [...ctx.commands.values()].filter((c) =>
      c.principal ? ctx.isPrincipal : c.admin || c.groupAdmin ? ctx.isAdmin || c.groupAdmin : true
    );
    const line = (c) => `┃ ${p}${c.name}${c.usage ? ' ' + c.usage : ''}\n┃   ↳ ${c.desc}`;
    const block = (title, list) => (list.length ? `\n┏━━ ${title} ━━\n${list.map(line).join('\n┃\n')}\n┗━━━━━━━━━━━━\n` : '');

    const general = visible.filter((c) => !c.admin && !c.principal && !c.group);
    const grupos = visible.filter((c) => c.group && !c.admin && !c.principal);
    const admin = visible.filter((c) => c.admin || c.principal);

    await ctx.reply(
      `🤖 *BIHK-BOT*  ·  prefijo \`${p}\`\n` +
      block('🧰 General', general) +
      block('👥 Grupos', grupos) +
      block('🛡️ Admin', admin)
    );
  }
};
