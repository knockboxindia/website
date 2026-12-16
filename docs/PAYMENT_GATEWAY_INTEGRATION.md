# Checkout & Payment Gateway Integration Guide

This document describes the current **COD-first checkout architecture** and explains how to activate a live payment gateway (Cashfree, GoKwik, Razorpay, etc.) with minimal changes.

---

## 1. Current Mode (COD Only)

Until a payment gateway is connected, online payment options are hidden behind a single feature flag:

- **Config Flag:** `STORE_CONFIG.paymentGatewayEnabled` in `src/config/store.ts` (currently `false`).
- **WhatsApp Tracking Number:** `STORE_CONFIG.whatsappNumber` in `src/config/store.ts` (defaults to `NEXT_PUBLIC_WHATSAPP_NUMBER` or `'919999999999'`).
- **Prepaid VIP Discount:** `STORE_CONFIG.prepaidDiscountPercent` in `src/config/store.ts` (currently `20`).

When `paymentGatewayEnabled` is `false`:
1. Both `src/components/QuickCheckoutModal.tsx` and `src/app/checkout/page.tsx` only display **Cash on Delivery (COD)** in the payment step.
2. The full prepaid UI layout (UPI QR + Cards + Netbanking + Wallets) is **preserved in the JSX** and automatically re-appears when `paymentGatewayEnabled` is set to `true`.

---

## 2. Checkout Flow Architecture

### A. Address & Contact Flow
Both `QuickCheckoutModal.tsx` and `src/app/checkout/page.tsx` collect:
1. **Mobile Number** (required for India; email is **optional**).
2. **Shipping Address** (in order):
   - House / Flat / Floor No. (required)
   - Street, Area, Colony (required)
   - Landmark (optional)
   - Pincode (6 digits for India) → automatically fetches **City** and **State** via `GET /api/pincode?pincode=XXXXXX` (`src/app/api/pincode/route.ts`, backed by `api.postalpincode.in`).
3. **Full Name** (required) & **Email** (optional).
4. *"Save Address As"* (`Home` / `Work`) has been removed.

### B. Order Confirmation (`src/components/OrderPlacedCelebration.tsx`)
After `POST /api/checkout` returns `{ ok: true, orderId, ... }`, both checkout flows render `<OrderPlacedCelebration />`:

- **Celebration Animation:** Pop-in checkmark, pulsing ring, and confetti burst defined in `src/app/globals.css` (`.animate-order-pop`, `.animate-order-ring`, `.animate-confetti-dot`).
- **For COD Orders (`method === 'cod'`):**
  - Displays: *"Please keep cash ready at delivery. Want to pay online instead?"*
  - **"Pay Now via UPI" button:** Opens the UPI QR / screenshot directly. Currently uses a 3.5-second simulated auto-capture timer that calls `POST /api/prepaid-unlock`, upgrades the order state to prepaid, and opens the **"Payment Received!"** popup modal.
  - **"Track Order on WhatsApp" button:** Opens `https://wa.me/<whatsappNumber>?text=...` with the order ID pre-filled.
- **For Prepaid Orders (`method !== 'cod'`):**
  - Displays: *"Your order is confirmed! Expect delivery within 3–5 business days."*
  - **"Track Order on WhatsApp"** button.
  - **"Explore More Products (20% Off)"** button linking to `/collections/vip-20`.

### C. IP-Gated 20% Off VIP Collection
- **IP Store (`src/lib/prepaidIpStore.ts`):**
  - `getClientIp(headers)` extracts the client IP from `x-forwarded-for`, `cf-connecting-ip`, or `x-real-ip` (falling back to `'local-dev'` locally).
  - `recordPrepaidIp(ip)` persists unlocked IPs in `/tmp/winkbox-prepaid-ips.json` and an in-memory `Set`.
  - `isPrepaidIpUnlocked(ip)` checks if the current visitor's IP has completed a prepaid order.
- **When IPs are recorded:**
  - `POST /api/checkout` (`src/app/api/checkout/route.ts`) calls `recordPrepaidIp` whenever `paymentMethod !== 'cod'`.
  - `POST /api/prepaid-unlock` (`src/app/api/prepaid-unlock/route.ts`) calls `recordPrepaidIp` when a COD order is upgraded via UPI.
- **Gated Collection (`src/app/collections/vip-20/page.tsx`):**
  - Reads `await headers()` inside `<Suspense>` (compatible with Next.js `cacheComponents: true`).
  - If `isPrepaidIpUnlocked(ip)` is `false`, shows a locked screen without exposing discounted items.
  - If `true`, renders `PRODUCTS` with `STORE_CONFIG.prepaidDiscountPercent` (20%) applied.

---

## 3. Step-by-Step: Enabling a Live Payment Gateway

When you are ready to integrate Cashfree, GoKwik, or Razorpay:

### Step 1: Add Environment Variables
In `.env.local` (and your hosting provider's environment settings):
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX

# Example for Cashfree
CASHFREE_APP_ID=your_app_id
CASHFREE_SECRET_KEY=your_secret_key
CASHFREE_WEBHOOK_SECRET=your_webhook_secret

# Or for GoKwik
GOKWIK_MERCHANT_ID=your_merchant_id
GOKWIK_APP_SECRET=your_app_secret
```

### Step 2: Flip the Feature Flag
In `src/config/store.ts`, set:
```ts
paymentGatewayEnabled: true,
```
This immediately restores the UPI (with QR), Cards, Netbanking, and Wallets UI in both `QuickCheckoutModal.tsx` and `src/app/checkout/page.tsx`.

### Step 3: Create Real Payment Sessions in `/api/checkout`
In `src/app/api/checkout/route.ts`:
- When `paymentMethod !== 'cod'`, call your gateway's Create Order API (e.g. Cashfree `/pg/orders`) and return `paymentSessionId` / `redirectUrl` / `upiQrData` in the JSON response.
- Do **not** call `recordPrepaidIp(...)` before payment is verified in production; move `recordPrepaidIp(...)` to your **payment verification / webhook handler** once the gateway confirms `PAYMENT_SUCCESS`.

### Step 4: Replace Simulated Auto-Capture in `OrderPlacedCelebration.tsx`
In `src/components/OrderPlacedCelebration.tsx`:
- Replace the `setTimeout` inside `useEffect` (lines ~55–75) with:
  1. Rendering the real dynamic UPI QR / gateway SDK returned by `/api/checkout` or `/api/upi-intent`.
  2. Polling a `GET /api/orders/[orderId]/status` endpoint (or listening to a gateway callback) every 2–3 seconds.
  3. Once the backend confirms `status === 'PAID'` (via gateway webhook), open `setPaymentReceivedPopup(true)` and call `onUpgradedToPrepaid()`.

### Step 5: Add a Webhook Endpoint for Verified Payment Capture
Create `src/app/api/webhooks/payment/route.ts`:
1. Verify the gateway's HMAC signature header.
2. Confirm the order amount and `orderId` match your database.
3. Mark the order as paid and call `recordPrepaidIp(customerIp)` (or store the unlocked IP in Redis/Postgres).

### Step 6: Upgrade IP Storage for Multi-Instance Production
`src/lib/prepaidIpStore.ts` currently uses `/tmp/winkbox-prepaid-ips.json`, which is ideal for single-instance/dev environments. In serverless/multi-region production (e.g. Vercel with multiple instances), swap `recordPrepaidIp` and `isPrepaidIpUnlocked` to read/write from **Redis (Upstash)** or your **database** (e.g. Supabase/Postgres) so the unlocked IP is shared across all server instances.
