import { NextResponse } from 'next/server';
import crypto from 'crypto';

// Square sends webhook events to this endpoint after payment
// Set this URL in Square Dashboard → Webhooks

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('x-square-hmacsha256-signature');

    // ─── Verify Square Signature ──────────────────────────────────
    const webhookKey = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY!;
    const url = `${process.env.NEXT_PUBLIC_URL}/api/webhook`;

    const hmac = crypto.createHmac('sha256', webhookKey);
    hmac.update(url + body);
    const expectedSignature = hmac.digest('base64');

    if (signature !== expectedSignature) {
      console.error('Invalid webhook signature');
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const event = JSON.parse(body);
    console.log('Square webhook event:', event.type);

    // ─── Handle Payment Events ────────────────────────────────────
    switch (event.type) {
      case 'payment.updated': {
        const payment = event.data.object.payment;
        if (payment.status === 'COMPLETED') {
          console.log('✅ Payment completed:', payment.id, payment.amount_money);
          // TODO: Update your database here
          // await db.orders.update({ squarePaymentId: payment.id, status: 'paid' });
        }
        break;
      }

      case 'payment.failed': {
        const payment = event.data.object.payment;
        console.log('❌ Payment failed:', payment.id);
        // TODO: Handle failed payment
        break;
      }

      case 'refund.completed': {
        console.log('🔄 Refund completed');
        // TODO: Handle refund
        break;
      }

      default:
        console.log('Unhandled event type:', event.type);
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error('Webhook error:', err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 });
  }
}
