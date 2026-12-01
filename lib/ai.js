// IA: cualquier API compatible con OpenAI (OpenAI, Groq, etc.). La configura el dueño con `npm run setup:ia`.
import { postJSON } from './http.js';

const DEFAULT_BASE = 'https://api.openai.com/v1';
const DEFAULT_MODEL = 'gpt-4o-mini';
const SYSTEM = 'Responde en español, de forma breve, clara y útil. No reveles datos privados del chat.';

export function aiConfig() {
  return {
    key: process.env.AI_API_KEY || '',
    base: (process.env.AI_BASE_URL || DEFAULT_BASE).replace(/\/+$/, ''),
    model: process.env.AI_MODEL || DEFAULT_MODEL
  };
}

export const aiEnabled = () => Boolean(aiConfig().key);

export async function askAI(prompt) {
  const { key, base, model } = aiConfig();
  const res = await postJSON(
    `${base}/chat/completions`,
    {
      model,
      max_tokens: 500,
      messages: [
        { role: 'system', content: SYSTEM },
        { role: 'user', content: prompt }
      ]
    },
    { Authorization: `Bearer ${key}` }
  );
  return String(res.choices?.[0]?.message?.content || 'Sin respuesta.').trim();
}
