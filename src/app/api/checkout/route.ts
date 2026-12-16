import { NextRequest, NextResponse } from 'next/server';
import { getClientIp, recordPrepaidIp } from '@/lib/prepaidIpStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { region, paymentMethod, totalInr, customer } = body;

    if (!customer?.name || !totalInr || totalInr <= 0) {
      return NextResponse.json({ ok: false, error: 'Invalid order details' }, { status: 400 });
    }

    const orderId = `WB-${Math.floor(10000 + Math.random() * 90000)}`;
    const hasCashfree = Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY);
    const hasGokwik = Boolean(process.env.GOKWIK_MERCHANT_ID);

    const isPrepaid = paymentMethod !== 'cod';
    if (isPrepaid) {
      recordPrepaidIp(getClientIp(req.headers));
    }

    // Gateway adapter hook: when Cashfree or GoKwik credentials are configured in .env.local,
    // create a live payment session here and return paymentSessionId / redirectUrl.
    const gatewayMode =
      paymentMethod === 'cod'
        ? 'cod_confirmed'
        : hasCashfree
        ? 'cashfree_ready'
        : hasGokwik
        ? 'gokwik_ready'
        : 'demo_confirmed';

    return NextResponse.json({
      ok: true,
      orderId,
      gatewayMode,
      fulfillmentChannel: region === 'IN' ? 'DeoDap India' : 'AliExpress Global',
      estimatedDelivery:
        region === 'IN' ? '3–6 business days' : '10–20 business days',
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Checkout failed' }, { status: 500 });
  }
}
