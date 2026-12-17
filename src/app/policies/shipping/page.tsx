import React from 'react';
import { STORE_CONFIG } from '@/config/store';
import { PolicyShell } from '@/components/PolicyShell';

export const metadata = { title: 'Shipping Policy' };

export default function ShippingPolicyPage() {
  return (
    <PolicyShell
      title="Shipping Policy"
      subtitle="Free shipping, zero COD fees, and honest delivery windows."
      activeHref="/policies/shipping"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-3">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
            India Domestic
          </span>
          <h2 className="text-lg font-bold text-slate-900">India Domestic Orders</h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p>
              <strong className="text-slate-900">Shipping &amp; COD Fee:</strong> Free shipping on
              all orders with zero Cash on Delivery (COD) charges.
            </p>
            <p>
              <strong className="text-slate-900">Dispatch Time:</strong> 1–2 business days from
              our Indian fulfillment partners.
            </p>
            <p>
              <strong className="text-slate-900">Estimated Delivery:</strong> 3–6 business days
              across metro &amp; tier-1 cities; 5–8 business days for remote PIN codes.
            </p>
          </div>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-3">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
            International
          </span>
          <h2 className="text-lg font-bold text-slate-900">Global Orders</h2>
          <div className="space-y-2 text-sm text-slate-600">
            <p>
              <strong className="text-slate-900">Shipping Fee:</strong> Free worldwide shipping.
            </p>
            <p>
              <strong className="text-slate-900">Dispatch Time:</strong> 2–4 business days.
            </p>
            <p>
              <strong className="text-slate-900">Estimated Delivery:</strong> 10–20 business days
              via international post depending on destination customs clearance.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-2.5 text-sm text-slate-600">
        <h2 className="text-base font-bold text-slate-900">
          Order Updates, Delays &amp; Lost Shipments
        </h2>
        <p>
          Order confirmation and shipment tracking updates are shared directly on{' '}
          <strong className="text-slate-900">WhatsApp ({STORE_CONFIG.supportPhone})</strong> after
          you place your order.
        </p>
        <p>
          If your order is delayed beyond the estimated delivery window or appears lost in transit,
          email <strong className="text-slate-900">{STORE_CONFIG.supportEmail}</strong> or message
          WhatsApp <strong className="text-slate-900">{STORE_CONFIG.supportPhone}</strong> for a
          prompt resolution or free replacement.
        </p>
      </div>
    </PolicyShell>
  );
}
