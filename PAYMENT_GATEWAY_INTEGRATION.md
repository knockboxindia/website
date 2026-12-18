# Future Payment Gateway Integration & Approval Guide

Currently, **winkbox** operates in **COD-only mode** (`STORE_CONFIG.paymentGatewayEnabled = false`), operated individually by **Sanskar Yadav**. All online payment UI (UPI, Cards, Netbanking, Wallets, and the post-COD UPI QR upsell) is cleanly hidden until you connect a live Payment Aggregator.

When you are ready to integrate **Cashfree**, **Razorpay**, or **GoKwik** and submit for gateway approval, follow this checklist:

---

## 1. Environment Variables (`.env.local` & Hosting)
Add your live gateway credentials:
```env
CASHFREE_APP_ID=
CASHFREE_SECRET_KEY=
# or
GOKWIK_MERCHANT_ID=
```

## 2. Enable Online Payment UI
In `src/config/store.ts`:
- Flip `paymentGatewayEnabled: true`.
  - This automatically restores **UPI, Cards, Netbanking, and Wallets** in:
    - `src/components/QuickCheckoutModal.tsx`
    - `src/app/checkout/page.tsx`
- If you register an LLP / Proprietorship / Pvt Ltd in the future, update `legalName` in `src/config/store.ts` to match your PAN / GST / Incorporation Certificate **exactly**, and display it in `src/components/Footer.tsx`.

## 3. Replace Simulated Hooks with Real Gateway Verification
Before turning `paymentGatewayEnabled` to `true`:
1. **`src/app/api/checkout/route.ts`:** Create a real payment order/session with Cashfree/Razorpay and return the `paymentSessionId` / `orderToken` to the frontend, instead of `gatewayMode: 'demo_confirmed'`.
2. **Webhook Verification:** Add a payment webhook endpoint (e.g., `/api/payment-webhook`) that verifies the gateway's cryptographic signature before marking an order as `Paid` in Google Sheets.
3. **`src/components/OrderPlacedCelebration.tsx`:** Replace the simulated 3.5-second `showUpiScreenshot` / `/api/prepaid-unlock` timer with a real payment status poll or redirect to the gateway's hosted UPI/checkout session.

## 4. Policy Updates Required Before Gateway Submission
Under RBI Payment Aggregator guidelines, update these 3 policy pages before submitting for live API approval:
1. **`src/app/policies/returns/page.tsx`:**
   - Add prepaid refund turnaround time (e.g., *"Prepaid orders paid via UPI, Cards, or Netbanking are refunded to the original payment source within 5–7 business days"*).
   - Add failed-transaction refund disclosure (*"If an amount is debited during a failed transaction, it is automatically refunded by your bank/payment gateway within 5–7 business days"*).
2. **`src/app/policies/terms/page.tsx`:**
   - Update Section 2 (*Orders, COD & Pricing*) to cover both **Online Payments (UPI, Cards, Netbanking, Wallets)** and **Cash on Delivery (COD)**.
3. **`src/app/policies/privacy/page.tsx`:**
   - Add a disclosure stating that online payments are processed by **PCI-DSS compliant Payment Aggregators** and that **card numbers, CVVs, and UPI PINs are never stored** on winkbox servers.
4. **`src/components/Footer.tsx`:**
   - Update the `Payment Method` badge to show accepted online methods (`UPI`, `Visa`, `Mastercard`, `RuPay`, `COD`) and display your registered legal entity name if required by the gateway.

## 5. Domain & KYC Checklist
- Site must be live on `https://winkbox.co` (HTTPS active, no `localhost`).
- Registered address (`82 A, Galaxy Homes, Indore, Madhya Pradesh 452020, India`), `support@winkbox.co`, and `+91 7828394797` must match your KYC documents.
