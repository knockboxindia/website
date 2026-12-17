import React from 'react';
import { STORE_CONFIG } from '@/config/store';
import { PolicyShell } from '@/components/PolicyShell';

export const metadata = { title: 'Returns & Refunds Policy' };

export default function ReturnsPolicyPage() {
  return (
    <PolicyShell
      title="Returns & Refunds"
      subtitle="7-day return & replacement policy from the date of delivery."
      activeHref="/policies/returns"
    >
      <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-4 text-sm text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">Return Window &amp; Unboxing Video</h2>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            All return or replacement requests must be appealed within{' '}
            <strong className="text-slate-900">7 days of delivery</strong> by emailing{' '}
            <strong className="text-slate-900">{STORE_CONFIG.supportEmail}</strong> or messaging
            WhatsApp <strong className="text-slate-900">{STORE_CONFIG.supportPhone}</strong>.
          </li>
          <li>
            <strong className="text-slate-900">Mandatory Unboxing Video:</strong> A continuous,
            unedited unboxing video clearly showing the shipping label and product condition is{' '}
            <strong className="text-slate-900">required</strong> to claim a return or replacement
            for a broken, damaged, defective, missing, or wrong item.
          </li>
          <li>
            Items returned for non-defect reasons must be unused, unwashed, and in their original
            packaging with all accessories included.
          </li>
        </ul>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-2.5 text-sm text-slate-600">
          <h2 className="text-base font-bold text-slate-900">Return Shipping Cost</h2>
          <p>
            <strong className="text-slate-900">Our Fault (Damaged / Wrong / Non-Delivery):</strong>{' '}
            {STORE_CONFIG.legalName} ({STORE_CONFIG.name}) bears the full return shipping cost.
          </p>
          <p>
            <strong className="text-slate-900">Customer Return / Change of Mind:</strong> The
            customer is responsible for bearing the return shipping cost.
          </p>
        </div>

        <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-2.5 text-sm text-slate-600">
          <h2 className="text-base font-bold text-slate-900">Refunds &amp; Cancellations</h2>
          <p>
            <strong className="text-slate-900">Refund Initiation:</strong> Refunds are initiated
            within <strong className="text-slate-900">24 hours of receiving</strong> the returned
            item.
          </p>
          <p>
            <strong className="text-slate-900">Refund Method:</strong> Online / prepaid orders
            (UPI, Cards, Netbanking, Wallets) are refunded back to the{' '}
            <strong className="text-slate-900">original payment source</strong> (typically credited
            by your bank within 5–7 business days). COD refunds are issued via UPI or bank
            transfer.
          </p>
          <p>
            <strong className="text-slate-900">Failed Transactions:</strong> If an amount is
            debited during a failed online transaction, it is automatically reversed to your
            original payment source within 5–7 business days.
          </p>
          <p>
            <strong className="text-slate-900">Cancellations:</strong> Orders may be cancelled
            before dispatch by contacting {STORE_CONFIG.supportEmail} or WhatsApp{' '}
            {STORE_CONFIG.supportPhone}.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-1.5 text-sm text-slate-600">
        <h2 className="text-base font-bold text-slate-900">Return Address</h2>
        <p>
          {STORE_CONFIG.legalName} ({STORE_CONFIG.name}) — {STORE_CONFIG.businessAddress}
        </p>
      </div>
    </PolicyShell>
  );
}
