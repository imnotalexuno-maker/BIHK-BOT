import { getJSON } from '../lib/http.js';

export default {
  name: 'chiste',
  desc: 'Chiste aleatorio (en inglés)',
  async run(ctx) {
    const d = await getJSON('https://icanhazdadjoke.com/');
    await ctx.reply(`😂 ${String(d.joke || 'Sin chiste hoy').slice(0, 500)}`);
  }
};
