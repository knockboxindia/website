export interface ClientTelemetry {
  deviceType: string;
  os: string;
  browser: string;
  clientUserAgent: string;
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
  checkoutUrl: string;
  referrer: string;
  landingUrl: string;
  initialReferrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  fbclid: string;
  gclid: string;
  fbp: string;
  fbc: string;
}

const ATTRIBUTION_KEY = 'winkbox_attribution_v1';

interface StoredAttribution {
  landingUrl?: string;
  initialReferrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  fbclid?: string;
  gclid?: string;
}

export function captureAttributionParams(): void {
  if (typeof window === 'undefined') return;
  try {
    const existingRaw = sessionStorage.getItem(ATTRIBUTION_KEY);
    const existing: StoredAttribution = existingRaw ? JSON.parse(existingRaw) : {};
    const params = new URLSearchParams(window.location.search);

    const next: StoredAttribution = {
      landingUrl: existing.landingUrl || window.location.href,
      initialReferrer: existing.initialReferrer || document.referrer || '',
      utmSource: params.get('utm_source') || existing.utmSource || '',
      utmMedium: params.get('utm_medium') || existing.utmMedium || '',
      utmCampaign: params.get('utm_campaign') || existing.utmCampaign || '',
      utmContent: params.get('utm_content') || existing.utmContent || '',
      utmTerm: params.get('utm_term') || existing.utmTerm || '',
      fbclid: params.get('fbclid') || existing.fbclid || '',
      gclid: params.get('gclid') || existing.gclid || '',
    };

    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors in restricted browsers
  }
}

function getCookie(name: string): string {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : '';
}

function parseUserAgent(ua: string): { deviceType: string; os: string; browser: string } {
  const lower = ua.toLowerCase();

  let deviceType = 'Desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    deviceType = 'Tablet';
  } else if (/mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(ua)) {
    deviceType = 'Mobile';
  }

  let os = 'Unknown';
  if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/windows/i.test(ua)) os = 'Windows';
  else if (/mac os x|macintosh/i.test(ua)) os = 'macOS';
  else if (/linux/i.test(ua)) os = 'Linux';

  let browser = 'Unknown';
  if (lower.includes('instagram')) browser = 'Instagram In-App';
  else if (lower.includes('fban') || lower.includes('fbav')) browser = 'Facebook In-App';
  else if (lower.includes('edg/')) browser = 'Edge';
  else if (lower.includes('opr/') || lower.includes('opera')) browser = 'Opera';
  else if (lower.includes('chrome/') && !lower.includes('edg/')) browser = 'Chrome';
  else if (lower.includes('safari/') && !lower.includes('chrome/')) browser = 'Safari';
  else if (lower.includes('firefox/')) browser = 'Firefox';

  return { deviceType, os, browser };
}

export function collectCheckoutTelemetry(): ClientTelemetry {
  if (typeof window === 'undefined') {
    return {
      deviceType: '',
      os: '',
      browser: '',
      clientUserAgent: '',
      platform: '',
      language: '',
      timezone: '',
      screenResolution: '',
      viewportSize: '',
      pixelRatio: '',
      touchSupport: '',
      deviceMemoryGb: '',
      cpuCores: '',
      connectionType: '',
      checkoutUrl: '',
      referrer: '',
      landingUrl: '',
      initialReferrer: '',
      utmSource: '',
      utmMedium: '',
      utmCampaign: '',
      utmContent: '',
      utmTerm: '',
      fbclid: '',
      gclid: '',
      fbp: '',
      fbc: '',
    };
  }

  const ua = navigator.userAgent || '';
  const { deviceType, os, browser } = parseUserAgent(ua);
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { effectiveType?: string };
    userAgentData?: { platform?: string };
  };

  let stored: StoredAttribution = {};
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (raw) stored = JSON.parse(raw);
  } catch {
    // Ignore
  }

  const params = new URLSearchParams(window.location.search);

  return {
    deviceType,
    os,
    browser,
    clientUserAgent: ua,
    platform: nav.userAgentData?.platform || navigator.platform || '',
    language: navigator.language || '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    screenResolution: `${window.screen.width}x${window.screen.height}`,
    viewportSize: `${window.innerWidth}x${window.innerHeight}`,
    pixelRatio: String(window.devicePixelRatio || 1),
    touchSupport: navigator.maxTouchPoints > 0 ? `Yes (${navigator.maxTouchPoints})` : 'No',
    deviceMemoryGb: nav.deviceMemory ? `${nav.deviceMemory} GB` : '',
    cpuCores: navigator.hardwareConcurrency ? String(navigator.hardwareConcurrency) : '',
    connectionType: nav.connection?.effectiveType || '',
    checkoutUrl: window.location.href,
    referrer: document.referrer || '',
    landingUrl: stored.landingUrl || window.location.href,
    initialReferrer: stored.initialReferrer || document.referrer || '',
    utmSource: params.get('utm_source') || stored.utmSource || '',
    utmMedium: params.get('utm_medium') || stored.utmMedium || '',
    utmCampaign: params.get('utm_campaign') || stored.utmCampaign || '',
    utmContent: params.get('utm_content') || stored.utmContent || '',
    utmTerm: params.get('utm_term') || stored.utmTerm || '',
    fbclid: params.get('fbclid') || stored.fbclid || '',
    gclid: params.get('gclid') || stored.gclid || '',
    fbp: getCookie('_fbp'),
    fbc: getCookie('_fbc'),
  };
}
