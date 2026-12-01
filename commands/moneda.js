import { randomInt } from 'crypto';

export default {
  name: 'moneda',
  desc: 'Lanza una moneda',
  async run(ctx) {
    await ctx.reply(`🪙 Salió *${randomInt(2) ? 'Cara' : 'Cruz'}*`);
  }
};
