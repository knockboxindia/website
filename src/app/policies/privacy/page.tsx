import React from 'react';
import { STORE_CONFIG } from '@/config/store';
import { PolicyShell } from '@/components/PolicyShell';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPolicyPage() {
  return (
    <PolicyShell
      title="Privacy Policy"
      subtitle={`How ${STORE_CONFIG.legalName} (${STORE_CONFIG.name}) collects, uses, and protects your information.`}
      activeHref="/policies/privacy"
    >
      <div className="p-6 rounded-2xl border border-slate-200 bg-white space-y-4 text-sm text-slate-600">
        <h2 className="text-lg font-bold text-slate-900">Information We Collect</h2>
        <p>
          <strong className="text-slate-900">
            {STORE_CONFIG.legalName} (operating {STORE_CONFIG.name})
          </strong>{' '}
          collects only the details necessary to process and deliver your order, including your
          name, phone number, email address (optional for domestic COD), and shipping address,
          along with basic device/browser cookies used for cart persistence and storefront
          analytics.
        </p>

        <h2 className="text-lg font-bold text-slate-900 pt-2">
          Payment Security &amp; Data Sharing
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-slate-900">Payment Gateways:</strong> Online payments are
            processed securely through PCI-DSS compliant third-party payment aggregators. We do not
            collect, process, or store your card numbers, CVVs, netbanking credentials, or UPI
            PINs on our servers.
          </li>
          <li>
            <strong className="text-slate-900">Logistics &amp; Fulfillment Partners:</strong> Your
            name, phone number, and delivery address are shared with courier partners solely to
            deliver your order and send WhatsApp/SMS delivery updates.
          </li>
          <li>
            <strong className="text-slate-900">Analytics &amp; Advertising:</strong> We may use
            Meta Pixel and Conversions API (CAPI) to measure storefront performance. You can
            choose &ldquo;Essential Only&rdquo; in our cookie banner at any time.
          </li>
          <li>We never sell or rent your personal contact details to third-party marketers.</li>
        </ul>

        <h2 className="text-lg font-bold text-slate-900 pt-2">
          Data Requests &amp; Grievance Officer
        </h2>
        <p>
          To request access, correction, or deletion of your data, contact{' '}
          <strong className="text-slate-900">{STORE_CONFIG.supportEmail}</strong>.
        </p>
        <p>
          <strong className="text-slate-900">Grievance Officer:</strong>{' '}
          {STORE_CONFIG.grievanceOfficer.name} · {STORE_CONFIG.grievanceOfficer.email} ·{' '}
          {STORE_CONFIG.grievanceOfficer.phone}
        </p>
        <p>
          <strong className="text-slate-900">Registered Address:</strong>{' '}
          {STORE_CONFIG.businessAddress}
        </p>
      </div>
    </PolicyShell>
  );
}
