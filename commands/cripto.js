import { getJSON } from '../lib/http.js';

export default {
  name: 'cripto',
  desc: 'Precio de una cripto en USD y MXN',
  usage: '[id]',
  async run(ctx) {
    const id = (ctx.args[0] || 'bitcoin').toLowerCase();
    if (!/^[a-z0-9-]{1,40}$/.test(id)) {
      return ctx.reply(`Uso: ${ctx.prefix}cripto <id>\nEj: ${ctx.prefix}cripto bitcoin`);
    }
    const data = await getJSON(`https://api.coingecko.com/api/v3/simple/price?ids=${id}&vs_currencies=usd,mxn`);
    const p = data[id];
    if (!p) return ctx.reply(`No encontré "${id}". Usa el id de CoinGecko (ej: bitcoin, ethereum).`);
    await ctx.reply(
      `💰 *${id}*\nUSD: $${Number(p.usd).toLocaleString('en-US')}\nMXN: $${Number(p.mxn).toLocaleString('en-US')}`
    );
  }
};
