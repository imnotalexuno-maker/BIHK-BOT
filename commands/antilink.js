import * as cfg from '../lib/config.js';

export default {
  name: 'antilink',
  desc: 'Borra enlaces de grupos enviados por no-admins',
  usage: 'on|off',
  group: true,
  groupAdmin: true,
  async run(ctx) {
    const v = (ctx.args[0] || '').toLowerCase();
    if (!['on', 'off'].includes(v)) return ctx.reply(`Uso: ${ctx.prefix}antilink on|off`);
    cfg.setAntilink(ctx.jid, v === 'on');
    await ctx.reply(`🛡️ Antilink ${v === 'on' ? 'activado' : 'desactivado'} en este grupo.`);
  }
};
