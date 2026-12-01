import { randomInt } from 'crypto';

export default {
  name: 'dado',
  desc: 'Tira un dado (por defecto de 6 caras)',
  usage: '[caras]',
  async run(ctx) {
    const caras = Number(ctx.args[0] || 6);
    if (!Number.isInteger(caras) || caras < 2 || caras > 1000) {
      return ctx.reply(`Uso: ${ctx.prefix}dado [2-1000]`);
    }
    await ctx.reply(`🎲 Salió *${randomInt(1, caras + 1)}* (de ${caras})`);
  }
};
