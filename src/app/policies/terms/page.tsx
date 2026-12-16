import React from 'react';
import { STORE_CONFIG } from '@/config/store';
import { PolicyShell } from '@/components/PolicyShell';

export const metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <PolicyShell
      title="Terms of Service"
      subtitle={`Terms governing orders, pricing, and use of ${STORE_CONFIG.name} (operated by ${STORE_CONFIG.legalName}).`}
      activeHref="/policies/terms"
    >
      <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-4 text-sm text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">1. Storefront Operator</h2>
        <p>
          This website (<strong className="text-slate-900">{STORE_CONFIG.name}</strong>) is
          operated by <strong className="text-slate-900">{STORE_CONFIG.legalName}</strong>,
          located at {STORE_CONFIG.businessAddress}.
        </p>

        <h2 className="text-lg font-bold text-slate-900 pt-2">2. Orders, COD &amp; Pricing</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            By placing an order, you agree to provide accurate delivery and WhatsApp/phone contact
            details so our courier partners can complete delivery smoothly.
          </li>
          <li>
            Orders are currently fulfilled via <strong className="text-slate-900">Cash on Delivery (COD)</strong>{' '}
            with free shipping and zero COD charges. We reserve the right to verify or cancel
            unconfirmed or incomplete COD orders prior to dispatch.
          </li>
          <li>
            Prices are displayed in your selected currency (INR default for India). International
            orders may be subject to local import duties or customs rules in the destination
            country.
          </li>
        </ul>

        <h2 className="text-lg font-bold text-slate-900 pt-2">3. Product Safety &amp; Usage</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-900">Hero Wrist Web Shooter Launcher:</strong> Suitable
            for ages 4+ years. Adult supervision is recommended for younger children.
          </li>
          <li>
            <strong className="text-slate-900">Smart Digital Counter Thigh Trainer:</strong>{' '}
            Designed for light-to-moderate home fitness. If you are pregnant, postpartum, or
            recovering from injury, consult a physician before starting any exercise routine.
          </li>
        </ul>

        <h2 className="text-lg font-bold text-slate-900 pt-2">4. Governing Law</h2>
        <p>
          These terms are governed by the laws of India, and any disputes shall be subject to the
          exclusive jurisdiction of the courts in{' '}
          <strong className="text-slate-900">{STORE_CONFIG.jurisdiction}</strong>.
        </p>
      </div>
    </PolicyShell>
  );
}
