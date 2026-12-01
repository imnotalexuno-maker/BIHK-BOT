import { clean } from '../lib/security.js';

// Uso: /encuesta ¿Pregunta? | Opción 1 | Opción 2
export default {
  name: 'encuesta',
  desc: 'Crea una encuesta de WhatsApp',
  usage: '<pregunta> | <op1> | <op2> ...',
  async run(ctx) {
    const [question, ...options] = ctx.argText.split('|').map((s) => clean(s, 100)).filter(Boolean);
    if (!question || options.length < 2 || options.length > 12) {
      return ctx.reply(`Uso: ${ctx.prefix}encuesta ¿Pregunta? | Opción 1 | Opción 2`);
    }
    await ctx.send({ poll: { name: question, values: options, selectableCount: 1 } });
  }
};
