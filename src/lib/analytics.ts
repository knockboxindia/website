export type MetaEventName =
  | 'PageView'
  | 'ViewContent'
  | 'AddToCart'
  | 'InitiateCheckout'
  | 'Purchase';

export interface MetaEventPayload {
  content_ids?: string[];
  content_name?: string;
  content_category?: string;
  content_type?: 'product' | 'product_group';
  currency?: string;
  value?: number;
  num_items?: number;
  order_id?: string;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

function generateEventId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

/**
 * Fires both client-side Meta Pixel (if loaded) and server-side Meta CAPI
 * with a shared event_id for automatic deduplication.
 */
export function trackMetaEvent(
  eventName: MetaEventName,
  payload: MetaEventPayload = {}
): void {
  if (typeof window === 'undefined') return;
  const eventId = generateEventId();

  if (typeof window.fbq === 'function') {
    window.fbq('track', eventName, payload, { eventID: eventId });
  }

  // Fire-and-forget server-side CAPI call
  fetch('/api/meta-capi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      eventName,
      eventId,
      eventSourceUrl: window.location.href,
      customData: payload,
    }),
    keepalive: true,
  }).catch(() => {
    // Non-blocking analytics
  });
}
