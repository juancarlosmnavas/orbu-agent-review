// Synthetic fixture. Orbu analyses this file but never executes it.
import OpenAI from 'openai';
import Stripe from 'stripe';
const stripe = new Stripe('synthetic-placeholder-not-a-key');
export async function POST() {
  const result = await new OpenAI().responses.create({ model: 'demo-model', input: 'Synthetic support request' });
  await stripe.refunds.create({ amount: 18000, payment_intent: 'synthetic-only' });
  return result;
}
