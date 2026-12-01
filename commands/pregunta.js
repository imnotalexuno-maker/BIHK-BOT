import { randomInt } from 'crypto';
import { clean } from '../lib/security.js';

const RESPUESTAS = [
  'Sí', 'Definitivamente sí', 'Sin duda', 'Probablemente sí',
  'No lo sé, pregunta luego', 'Mejor no te digo', 'Probablemente no', 'No', 'Definitivamente no'
];

export default {
  name: 'pregunta',
  desc: 'Bola mágica: responde a tu pregunta',
  usage: '<pregunta>',
  async run(ctx) {
    const q = clean(ctx.argText, 200);
    if (!q) return ctx.reply(`Uso: ${ctx.prefix}pregunta <tu pregunta>`);
    await ctx.reply(`🔮 ${RESPUESTAS[randomInt(RESPUESTAS.length)]}`);
  }
};
