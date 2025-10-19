import { eq } from 'drizzle-orm';
import { db } from '@example/db';
import { examples, payments } from '@example/db/schema';
import stripe from '@/app/lib/stripe';

interface CreateCheckoutSessionRequest {
  userId: string;
  exampleId: string;
  successUrl: string;
  cancelUrl: string;
  paymentMethod: 'credit_card' | 'pix';
  currency: 'brl' | 'usd';
}

async function createCheckoutSession({
  userId,
  exampleId,
  successUrl,
  cancelUrl,
  paymentMethod,
  currency,
}: CreateCheckoutSessionRequest) {
  const example = await db
    .select()
    .from(examples)
    .where(eq(examples.id, exampleId))
    .then(rows => rows[0]);

  if (!example) {
    throw new Error('Album not found');
  }

  if (example.userId !== userId) {
    throw new Error('Example does not belong to the user');
  }

  const description = `Example: ${example.title}`;

  const amount = 1000;

  if (paymentMethod === 'credit_card') {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: currency,
            product_data: {
              name: description,
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      allow_promotion_codes: true,
      mode: 'payment',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        exampleId,
        userId,
      },
    });

    const [payment] = await db
      .insert(payments)
      .values({
        userId,
        exampleId,
        amount,
        currency,
        status: 'pending',
        paymentMethod: 'credit_card',
        paymentGateway: 'stripe',
        gatewayPaymentId: session.id,
        gatewayCheckoutUrl: session.url!,
      })
      .returning();

    return {
      payment,
      checkoutSession: session,
    };
  } else {
    throw new Error('Método de pagamento PIX não implementado ainda');
  }
}

export { createCheckoutSession };
