import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const pincode = req.nextUrl.searchParams.get('pincode')?.trim() ?? '';

  if (!/^\d{6}$/.test(pincode)) {
    return NextResponse.json(
      { ok: false, error: 'Please enter a valid 6-digit pincode' },
      { status: 400 }
    );
  }

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`, {
      next: { revalidate: 86400 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: 'Unable to fetch pincode details' },
        { status: 502 }
      );
    }

    const data = await res.json();
    const entry = Array.isArray(data) ? data[0] : null;
    const postOffice =
      entry?.Status === 'Success' && Array.isArray(entry.PostOffice)
        ? entry.PostOffice[0]
        : null;

    if (!postOffice) {
      return NextResponse.json(
        { ok: false, error: 'Pincode not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      ok: true,
      city: postOffice.District || postOffice.Block || postOffice.Name || '',
      state: postOffice.State || '',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to look up pincode' },
      { status: 500 }
    );
  }
}
