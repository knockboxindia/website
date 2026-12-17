import fs from 'node:fs';
import path from 'node:path';

export interface OrderSheetRecord {
  orderId: string;
  timestampIst: string;
  timestampIso: string;
  sourceFlow: string;
  status: string;
  paymentMethod: string;
  gatewayMode: string;
  region: string;
  currency: string;
  subtotalInr: number;
  discountInr: number;
  promoCode: string;
  shippingInr: number;
  totalInr: number;
  itemsSummary: string;
  itemsCount: number;
  itemsJson: string;
  fulfillmentChannel: string;
  estimatedDelivery: string;

  // Customer & Shipping
  name: string;
  phone: string;
  whatsappUpdates: string;
  email: string;
  houseNumber: string;
  detailedAddress: string;
  landmark: string;
  address: string;
  city: string;
  stateRegion: string;
  pincode: string;
  country: string;

  // Network & Edge Geo
  ipAddress: string;
  forwardedFor: string;
  geoCountry: string;
  geoRegion: string;
  geoCity: string;
  geoPostal: string;
  geoLatitude: string;
  geoLongitude: string;
  serverUserAgent: string;
  acceptLanguage: string;
  serverReferer: string;
  serverOrigin: string;

  // Client Device & Browser
  deviceType: string;
  os: string;
  browser: string;
  platform: string;
  language: string;
  timezone: string;
  screenResolution: string;
  viewportSize: string;
  pixelRatio: string;
  touchSupport: string;
  deviceMemoryGb: string;
  cpuCores: string;
  connectionType: string;
  clientUserAgent: string;

  // Attribution & Ad Tracking
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  fbclid: string;
  gclid: string;
  fbp: string;
  fbc: string;
  landingUrl: string;
  checkoutUrl: string;
  initialReferrer: string;
  referrer: string;
}

export const ORDER_SHEET_HEADERS: Array<{
  key: keyof OrderSheetRecord;
  label: string;
}> = [
  { key: 'orderId', label: 'Order ID' },
  { key: 'timestampIst', label: 'Order Time (IST)' },
  { key: 'timestampIso', label: 'Order Time (UTC ISO)' },
  { key: 'sourceFlow', label: 'Checkout Flow' },
  { key: 'status', label: 'Order Status' },
  { key: 'paymentMethod', label: 'Payment Method' },
  { key: 'gatewayMode', label: 'Gateway Mode' },
  { key: 'region', label: 'Region' },
  { key: 'currency', label: 'Display Currency' },
  { key: 'subtotalInr', label: 'Subtotal (INR)' },
  { key: 'discountInr', label: 'Discount (INR)' },
  { key: 'promoCode', label: 'Promo Code' },
  { key: 'shippingInr', label: 'Shipping (INR)' },
  { key: 'totalInr', label: 'Total (INR)' },
  { key: 'itemsSummary', label: 'Items Summary' },
  { key: 'itemsCount', label: 'Total Qty' },
  { key: 'itemsJson', label: 'Items JSON' },
  { key: 'fulfillmentChannel', label: 'Fulfillment Channel' },
  { key: 'estimatedDelivery', label: 'Estimated Delivery' },

  { key: 'name', label: 'Customer Name' },
  { key: 'phone', label: 'Phone / WhatsApp' },
  { key: 'whatsappUpdates', label: 'WhatsApp Opt-in' },
  { key: 'email', label: 'Email' },
  { key: 'houseNumber', label: 'House / Flat No.' },
  { key: 'detailedAddress', label: 'Street / Area' },
  { key: 'landmark', label: 'Landmark' },
  { key: 'address', label: 'Full Address' },
  { key: 'city', label: 'City' },
  { key: 'stateRegion', label: 'State' },
  { key: 'pincode', label: 'PIN / Postal Code' },
  { key: 'country', label: 'Country' },

  { key: 'ipAddress', label: 'IP Address' },
  { key: 'forwardedFor', label: 'X-Forwarded-For' },
  { key: 'geoCountry', label: 'Geo Country (Edge)' },
  { key: 'geoRegion', label: 'Geo State/Region (Edge)' },
  { key: 'geoCity', label: 'Geo City (Edge)' },
  { key: 'geoPostal', label: 'Geo Postal (Edge)' },
  { key: 'geoLatitude', label: 'Geo Latitude' },
  { key: 'geoLongitude', label: 'Geo Longitude' },
  { key: 'serverUserAgent', label: 'Server User-Agent' },
  { key: 'acceptLanguage', label: 'Accept-Language' },
  { key: 'serverReferer', label: 'Server Referer' },
  { key: 'serverOrigin', label: 'Server Origin' },

  { key: 'deviceType', label: 'Device Type' },
  { key: 'os', label: 'OS' },
  { key: 'browser', label: 'Browser' },
  { key: 'platform', label: 'Platform' },
  { key: 'language', label: 'Browser Language' },
  { key: 'timezone', label: 'Timezone' },
  { key: 'screenResolution', label: 'Screen Resolution' },
  { key: 'viewportSize', label: 'Viewport Size' },
  { key: 'pixelRatio', label: 'Device Pixel Ratio' },
  { key: 'touchSupport', label: 'Touch Support' },
  { key: 'deviceMemoryGb', label: 'Device RAM' },
  { key: 'cpuCores', label: 'CPU Cores' },
  { key: 'connectionType', label: 'Network Type' },
  { key: 'clientUserAgent', label: 'Client User-Agent' },

  { key: 'utmSource', label: 'UTM Source' },
  { key: 'utmMedium', label: 'UTM Medium' },
  { key: 'utmCampaign', label: 'UTM Campaign' },
  { key: 'utmContent', label: 'UTM Content' },
  { key: 'utmTerm', label: 'UTM Term' },
  { key: 'fbclid', label: 'fbclid' },
  { key: 'gclid', label: 'gclid' },
  { key: 'fbp', label: '_fbp Cookie' },
  { key: 'fbc', label: '_fbc Cookie' },
  { key: 'landingUrl', label: 'Landing URL' },
  { key: 'checkoutUrl', label: 'Checkout URL' },
  { key: 'initialReferrer', label: 'Initial Referrer' },
  { key: 'referrer', label: 'Checkout Referrer' },
];

const BACKUP_FILE = path.join('/tmp', 'winkbox-orders-backup.jsonl');

function writeLocalBackup(record: OrderSheetRecord): void {
  try {
    fs.appendFileSync(BACKUP_FILE, `${JSON.stringify(record)}\n`, 'utf8');
  } catch {
    // Ignore write errors in read-only serverless filesystems
  }
}

export async function appendOrderToGoogleSheet(
  record: OrderSheetRecord
): Promise<{ synced: boolean; error?: string }> {
  writeLocalBackup(record);

  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return { synced: false, error: 'GOOGLE_SHEETS_WEBHOOK_URL not configured' };
  }

  const headers = ORDER_SHEET_HEADERS.map((col) => col.label);
  const row = ORDER_SHEET_HEADERS.map((col) => record[col.key] ?? '');

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: process.env.GOOGLE_SHEETS_SECRET?.trim() || '',
        insertAtTop: true,
        headers,
        row,
        record,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return { synced: false, error: `Webhook HTTP ${res.status}: ${text}` };
    }

    return { synced: true };
  } catch (err) {
    return {
      synced: false,
      error: err instanceof Error ? err.message : 'Google Sheets webhook failed',
    };
  }
}
