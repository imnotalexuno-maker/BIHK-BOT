import { aiEnabled, askAI } from '../lib/ai.js';
import { RateLimiter, clean } from '../lib/security.js';

// Límite propio: 3 consultas por minuto por usuario, para controlar el costo de la API.
const limiter = new RateLimiter({ max: 3, windowMs: 60_000 });

export default {
  name: 'ia',
  desc: 'Pregunta a la inteligencia artificial',
  usage: '<pregunta>',
  async run(ctx) {
    if (!aiEnabled()) {
      return ctx.reply('La IA no está configurada. El dueño debe ejecutar: npm run setup:ia');
    }
    const question = clean(ctx.argText, 500);
    if (!question) return ctx.reply(`Uso: ${ctx.prefix}ia <tu pregunta>`);
    if (!limiter.allow(ctx.senderNum)) return ctx.reply('Espera un minuto antes de usar /ia otra vez.');

    const answer = await askAI(question);
    await ctx.reply(`🤖 ${answer.slice(0, 3000)}`);
  }
};
