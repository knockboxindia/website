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
        <h2 className="text-lg font-bold text-slate-900">1. Storefront Operator &amp; Eligibility</h2>
        <p>
          This website (<strong className="text-slate-900">{STORE_CONFIG.name}</strong>) is
          operated by <strong className="text-slate-900">{STORE_CONFIG.legalName}</strong>,
          located at {STORE_CONFIG.businessAddress}. By placing an order on this website, you
          confirm that you are at least 18 years of age or using the website under the supervision
          of a parent or legal guardian.
        </p>

        <h2 className="text-lg font-bold text-slate-900 pt-2">2. Orders, Payments &amp; Pricing</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            By placing an order, you agree to provide accurate delivery and phone/WhatsApp contact
            details so our courier partners can complete delivery smoothly.
          </li>
          <li>
            Orders can be paid via <strong className="text-slate-900">Online Payments</strong>{' '}
            (UPI, Debit/Credit Cards, Netbanking, Wallets) or{' '}
            <strong className="text-slate-900">Cash on Delivery (COD)</strong> where available. We
            reserve the right to verify or cancel incomplete, duplicate, or unconfirmed orders
            prior to dispatch.
          </li>
          <li>
            All domestic prices are listed in Indian Rupees (INR) inclusive of applicable taxes.
            International orders may be subject to local import duties or customs rules in the
            destination country.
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

        <h2 className="text-lg font-bold text-slate-900 pt-2">
          4. Intellectual Property &amp; Liability
        </h2>
        <p>
          All content, logos, product copy, and graphics on this site belong to{' '}
          {STORE_CONFIG.name} / {STORE_CONFIG.legalName} and may not be reproduced without prior
          written permission. To the maximum extent permitted by law, our liability for any order
          is limited to the amount paid for that order.
        </p>

        <h2 className="text-lg font-bold text-slate-900 pt-2">5. Governing Law</h2>
        <p>
          These terms are governed by the laws of India, and any disputes shall be subject to the
          exclusive jurisdiction of the courts in{' '}
          <strong className="text-slate-900">{STORE_CONFIG.jurisdiction}</strong>.
        </p>
      </div>
    </PolicyShell>
  );
}
