import { NextRequest, NextResponse } from 'next/server';
import { STORE_CONFIG } from '@/config/store';
import { PRODUCTS } from '@/data/products';
import { getClientIp, recordPrepaidIp } from '@/lib/prepaidIpStore';
import { appendOrderToGoogleSheet, OrderSheetRecord } from '@/lib/googleSheets';
import { CartItem, RegionCode } from '@/lib/types';

function formatIstTimestamp(date: Date): string {
  try {
    return (
      new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(date) + ' IST'
    );
  } catch {
    return date.toISOString();
  }
}

function decodeHeader(val: string | null): string {
  if (!val) return '';
  try {
    return decodeURIComponent(val);
  } catch {
    return val;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      region = 'IN',
      currency = 'INR',
      paymentMethod = 'cod',
      sourceFlow = 'Checkout',
      promoCode = '',
      items = [],
      customer = {},
      telemetry = {},
    } = body;

    const cartItems = Array.isArray(items) ? (items as CartItem[]) : [];
    if (!customer?.name || cartItems.length === 0) {
      return NextResponse.json({ ok: false, error: 'Invalid order details' }, { status: 400 });
    }

    // Recompute prices server-side from catalog so client payloads cannot tamper with totals
    const verifiedItems: CartItem[] = [];
    let verifiedSubtotalInr = 0;

    for (const item of cartItems) {
      const qty = Math.max(1, Math.floor(Number(item.quantity) || 0));
      const product = PRODUCTS.find(
        (p) => p.id === item.productId || p.slug === item.slug
      );
      if (!product || qty <= 0) {
        return NextResponse.json({ ok: false, error: 'Invalid cart item' }, { status: 400 });
      }
      const variant = item.variantId
        ? product.variants?.find((v) => v.id === item.variantId)
        : undefined;
      const unitPriceInr = variant?.priceInr ?? product.priceInr;
      verifiedSubtotalInr += unitPriceInr * qty;
      verifiedItems.push({
        ...item,
        productId: product.id,
        slug: product.slug,
        title: product.title,
        variantLabel: variant?.label ?? item.variantLabel,
        priceInr: unitPriceInr,
        quantity: qty,
      });
    }

    const normalizedRegion: RegionCode = region === 'GLOBAL' ? 'GLOBAL' : 'IN';
    const cleanPromo = String(promoCode || '').trim().toUpperCase();
    const verifiedDiscountInr =
      cleanPromo && cleanPromo === STORE_CONFIG.firstOrderCode
        ? Math.round((verifiedSubtotalInr * STORE_CONFIG.firstOrderDiscountPercent) / 100)
        : 0;

    const freeThreshold = STORE_CONFIG.freeShippingThresholdInr[normalizedRegion];
    const verifiedShippingInr =
      freeThreshold === 0 || verifiedSubtotalInr >= freeThreshold
        ? 0
        : STORE_CONFIG.standardShippingInr[normalizedRegion];

    const verifiedTotalInr = Math.max(
      0,
      verifiedSubtotalInr - verifiedDiscountInr + verifiedShippingInr
    );

    if (verifiedTotalInr <= 0) {
      return NextResponse.json({ ok: false, error: 'Invalid order total' }, { status: 400 });
    }

    const now = new Date();
    const orderId = `WB-${Math.floor(10000 + Math.random() * 90000)}`;
    const hasCashfree = Boolean(process.env.CASHFREE_APP_ID && process.env.CASHFREE_SECRET_KEY);
    const hasGokwik = Boolean(process.env.GOKWIK_MERCHANT_ID);

    const ipAddress = getClientIp(req.headers);
    const isPrepaid = paymentMethod !== 'cod';
    if (isPrepaid) {
      recordPrepaidIp(ipAddress);
    }

    const gatewayMode =
      paymentMethod === 'cod'
        ? 'cod_confirmed'
        : hasCashfree
          ? 'cashfree_ready'
          : hasGokwik
            ? 'gokwik_ready'
            : 'demo_confirmed';

    const fulfillmentChannel = region === 'IN' ? 'DeoDap India' : 'AliExpress Global';
    const estimatedDelivery = region === 'IN' ? '3–6 business days' : '10–20 business days';

    const itemsCount = verifiedItems.reduce((sum, item) => sum + item.quantity, 0);
    const itemsSummary = verifiedItems
      .map((item) => {
        const variant = item.variantLabel ? ` (${item.variantLabel})` : '';
        return `${item.quantity}x ${item.title}${variant} @ ₹${item.priceInr}`;
      })
      .join(' | ');

    const record: OrderSheetRecord = {
      orderId,
      timestampIst: formatIstTimestamp(now),
      timestampIso: now.toISOString(),
      sourceFlow: String(sourceFlow),
      status: paymentMethod === 'cod' ? 'COD Confirmed' : 'Prepaid Initiated',
      paymentMethod: String(paymentMethod).toUpperCase(),
      gatewayMode,
      region: normalizedRegion,
      currency: String(currency),
      subtotalInr: verifiedSubtotalInr,
      discountInr: verifiedDiscountInr,
      promoCode: verifiedDiscountInr > 0 ? cleanPromo : '',
      shippingInr: verifiedShippingInr,
      totalInr: verifiedTotalInr,
      itemsSummary,
      itemsCount,
      itemsJson: JSON.stringify(verifiedItems),
      fulfillmentChannel,
      estimatedDelivery,

      name: String(customer.name || ''),
      phone: String(customer.phone || ''),
      whatsappUpdates: customer.whatsappUpdates === false ? 'No' : 'Yes',
      email: String(customer.email || ''),
      houseNumber: String(customer.houseNumber || ''),
      detailedAddress: String(customer.detailedAddress || ''),
      landmark: String(customer.landmark || ''),
      address: String(customer.address || ''),
      city: String(customer.city || ''),
      stateRegion: String(customer.stateRegion || ''),
      pincode: String(customer.pincode || ''),
      country: String(customer.country || (region === 'IN' ? 'India' : '')),

      ipAddress,
      forwardedFor: req.headers.get('x-forwarded-for') || '',
      geoCountry:
        req.headers.get('x-vercel-ip-country') || req.headers.get('cf-ipcountry') || '',
      geoRegion: decodeHeader(req.headers.get('x-vercel-ip-country-region')),
      geoCity: decodeHeader(req.headers.get('x-vercel-ip-city')),
      geoPostal: req.headers.get('x-vercel-ip-postal-code') || '',
      geoLatitude: req.headers.get('x-vercel-ip-latitude') || '',
      geoLongitude: req.headers.get('x-vercel-ip-longitude') || '',
      serverUserAgent: req.headers.get('user-agent') || '',
      acceptLanguage: req.headers.get('accept-language') || '',
      serverReferer: req.headers.get('referer') || '',
      serverOrigin: req.headers.get('origin') || '',

      deviceType: String(telemetry.deviceType || ''),
      os: String(telemetry.os || ''),
      browser: String(telemetry.browser || ''),
      platform: String(telemetry.platform || ''),
      language: String(telemetry.language || ''),
      timezone: String(telemetry.timezone || ''),
      screenResolution: String(telemetry.screenResolution || ''),
      viewportSize: String(telemetry.viewportSize || ''),
      pixelRatio: String(telemetry.pixelRatio || ''),
      touchSupport: String(telemetry.touchSupport || ''),
      deviceMemoryGb: String(telemetry.deviceMemoryGb || ''),
      cpuCores: String(telemetry.cpuCores || ''),
      connectionType: String(telemetry.connectionType || ''),
      clientUserAgent: String(telemetry.clientUserAgent || ''),

      utmSource: String(telemetry.utmSource || ''),
      utmMedium: String(telemetry.utmMedium || ''),
      utmCampaign: String(telemetry.utmCampaign || ''),
      utmContent: String(telemetry.utmContent || ''),
      utmTerm: String(telemetry.utmTerm || ''),
      fbclid: String(telemetry.fbclid || ''),
      gclid: String(telemetry.gclid || ''),
      fbp: String(telemetry.fbp || ''),
      fbc: String(telemetry.fbc || ''),
      landingUrl: String(telemetry.landingUrl || ''),
      checkoutUrl: String(telemetry.checkoutUrl || ''),
      initialReferrer: String(telemetry.initialReferrer || ''),
      referrer: String(telemetry.referrer || ''),
    };

    const sheetResult = await appendOrderToGoogleSheet(record);
    if (!sheetResult.synced) {
      console.warn('[orders] Google Sheets sync skipped/failed:', sheetResult.error);
    }

    return NextResponse.json({
      ok: true,
      orderId,
      gatewayMode,
      fulfillmentChannel,
      estimatedDelivery,
      sheetSynced: sheetResult.synced,
    });
  } catch {
    return NextResponse.json({ ok: false, error: 'Checkout failed' }, { status: 500 });
  }
}
