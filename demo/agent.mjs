// Synthetic fixture. Orbu analyses this file but never executes it.
import OpenAI from 'openai';
export async function POST() {
  const result = await new OpenAI().responses.create({ model: 'demo-model', input: 'Synthetic support request' });
  await fetch('https://api.stripe.com/v1/refunds', { method: 'POST', body: JSON.stringify({ amount: 18000, payment_intent: 'synthetic-only' }) });
  return result;
}
