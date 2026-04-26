import { NextResponse } from 'next/server';

import { Client, Environment } from 'square';
import { randomUUID } from 'crypto';

export async function POST(req: Request) {
  try {
    const { amount, name, email } = await req.json();

    // ─── Validation ───────────────────────────────────────────────
    if (!amount || amount < 5 || amount > 1000) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }
    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email required' }, { status: 400 });
    }

    // ─── Square Client Setup ──────────────────────────────────────
    const client = new Client({
      accessToken: process.env.SQUARE_ACCESS_TOKEN!,
      environment:
        process.env.SQUARE_ENVIRONMENT === 'production' || process.env.NODE_ENV === 'production'
          ? Environment.Production
          : Environment.Sandbox,
    });

    const { result } = await client.checkoutApi.createPaymentLink({
      idempotencyKey: randomUUID(),
      order: {
        locationId: process.env.SQUARE_LOCATION_ID!,
        lineItems: [
          {
            name: 'Rose Queen Payment',
            quantity: '1',
            basePriceMoney: {
              amount: BigInt(Math.round(amount * 100)),
              currency: 'USD',
            },
          },
        ],
      },
      checkoutOptions: {
        allowTipping: false,
        redirectUrl: `${process.env.NEXT_PUBLIC_URL}/payment/success`,
      },
      prePopulatedData: {
        buyerEmail: email,
      },
    });

    return NextResponse.json({
      paymentLink: result.paymentLink?.url,
      invoiceId: result.paymentLink?.id,
    });
  } catch (err: any) {
    console.error('Payment creation error:', err);
    return NextResponse.json(
      { error: 'Failed to create payment', details: err.message, errors: err.errors },
      { status: 500 }
    );
  }
}
