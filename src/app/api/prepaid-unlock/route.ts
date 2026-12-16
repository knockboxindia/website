import { NextRequest, NextResponse } from 'next/server';
import { getClientIp, recordPrepaidIp } from '@/lib/prepaidIpStore';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const clientIp = getClientIp(req.headers);
    recordPrepaidIp(clientIp);

    return NextResponse.json({
      ok: true,
      orderId: typeof body.orderId === 'string' ? body.orderId : undefined,
      prepaidUnlocked: true,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Failed to confirm prepaid payment' }, { status: 500 });
  }
}
