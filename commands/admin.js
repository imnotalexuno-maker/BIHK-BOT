import * as cfg from '../lib/config.js';
import { jidToNumber } from '../lib/security.js';

export default {
  name: 'admin',
  desc: 'Agregar, quitar o listar admins',
  usage: 'add|del|list [número o @tag]',
  principal: true,
  async run(ctx) {
    const [sub, target] = ctx.args;

    if (sub === 'list') {
      const list = cfg.get().admins;
      return ctx.reply(
        list.length ? `Admins extra:\n${list.map((n) => '• ' + n).join('\n')}` : 'No hay admins extra. Solo tú eres admin.'
      );
    }

    const num = ctx.mentions[0] ? jidToNumber(ctx.mentions[0]) : (target || '').replace(/\D/g, '');
    if (!['add', 'del'].includes(sub) || !/^\d{8,15}$/.test(num)) {
      return ctx.reply(`Uso: ${ctx.prefix}admin add|del <número o @tag>`);
    }
    if (num === ctx.senderNum) return ctx.reply('Ese número es el dueño del bot.');

    const ok = sub === 'add' ? cfg.addAdmin(num) : cfg.delAdmin(num);
    return ctx.reply(ok ? `✅ Admin ${sub === 'add' ? 'agregado' : 'quitado'}: ${num}` : 'No hubo cambios.');
  }
};
