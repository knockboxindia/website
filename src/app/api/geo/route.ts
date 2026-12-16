import { NextRequest, NextResponse } from 'next/server';

function countryCodeToFlag(code: string): string {
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt(0)));
}

function countryCodeToName(code: string): string {
  try {
    const display = new Intl.DisplayNames(['en'], { type: 'region' });
    return display.of(code.toUpperCase()) || code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

export async function GET(req: NextRequest) {
  const countryHeader =
    req.headers.get('x-vercel-ip-country') ||
    req.headers.get('cf-ipcountry') ||
    req.headers.get('x-country-code') ||
    '';

  const country = countryHeader.trim().toUpperCase();

  if (country && /^[A-Z]{2}$/.test(country) && country !== 'XX' && country !== 'T1') {
    return NextResponse.json({
      source: 'ip-header',
      country,
      countryName: countryCodeToName(country),
      countryFlag: countryCodeToFlag(country),
      region: country === 'IN' ? 'IN' : 'GLOBAL',
    });
  }

  return NextResponse.json({
    source: 'fallback',
    country: null,
    countryName: null,
    countryFlag: null,
    region: null,
  });
}
