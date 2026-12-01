import * as cfg from '../lib/config.js';

export default {
  name: 'prefix',
  desc: 'Ver o cambiar el prefijo de comandos',
  usage: '[nuevo]',
  admin: true,
  async run(ctx) {
    const nuevo = ctx.args[0];
    if (!nuevo) return ctx.reply(`Prefijo actual: ${ctx.prefix}`);
    if (!cfg.setPrefix(nuevo)) {
      return ctx.reply('Prefijo no válido: usa de 1 a 3 símbolos, sin letras ni números.');
    }
    return ctx.reply(`✅ Prefijo cambiado a ${cfg.get().prefix}\nEjemplo: ${cfg.get().prefix}menu`);
  }
};
