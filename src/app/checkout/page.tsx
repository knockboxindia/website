'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { useStore } from '@/context/StoreContext';
import { trackMetaEvent } from '@/lib/analytics';
import { collectCheckoutTelemetry } from '@/lib/clientTelemetry';
import { OrderPlacedCelebration } from '@/components/OrderPlacedCelebration';

type PaymentMethod = 'upi' | 'card' | 'cod';

export default function CheckoutPage() {
  const {
    region,
    setRegion,
    currency,
    cart,
    subtotalInr,
    shippingInr,
    clearCart,
    format,
  } = useStore();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    STORE_CONFIG.paymentGatewayEnabled
      ? region === 'IN'
        ? 'upi'
        : 'card'
      : 'cod'
  );
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [houseNumber, setHouseNumber] = useState('');
  const [detailedAddress, setDetailedAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pincode, setPincode] = useState('');
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [country, setCountry] = useState('United States');

  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<{
    orderId: string;
    estimatedDelivery: string;
    totalPaidInr: number;
    method: PaymentMethod;
  } | null>(null);

  const discountInr = promoApplied
    ? Math.round((subtotalInr * STORE_CONFIG.firstOrderDiscountPercent) / 100)
    : 0;
  const finalTotalInr = Math.max(0, subtotalInr - discountInr + shippingInr);

  useEffect(() => {
    if (cart.length > 0) {
      trackMetaEvent('InitiateCheckout', {
        content_ids: cart.map((i) => i.productId),
        currency: 'INR',
        value: finalTotalInr,
        num_items: cart.reduce((s, i) => s + i.quantity, 0),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!STORE_CONFIG.paymentGatewayEnabled) {
      if (paymentMethod !== 'cod') setPaymentMethod('cod');
      return;
    }
    if (region === 'GLOBAL' && paymentMethod === 'cod') {
      setPaymentMethod('card');
    }
  }, [region, paymentMethod]);

  useEffect(() => {
    if (region !== 'IN') {
      setPincodeError('');
      return;
    }
    const cleanPin = pincode.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setPincodeError('');
      return;
    }

    let cancelled = false;
    setPincodeLoading(true);
    setPincodeError('');

    fetch(`/api/pincode?pincode=${cleanPin}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data.ok) {
          if (data.city) setCity(data.city);
          if (data.state) setStateRegion(data.state);
        } else {
          setPincodeError(data.error || 'Pincode not found');
        }
      })
      .catch(() => {
        if (!cancelled) setPincodeError('Could not fetch city/state');
      })
      .finally(() => {
        if (!cancelled) setPincodeLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [pincode, region]);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === STORE_CONFIG.firstOrderCode) {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid or expired discount code.');
    }
  };

  const formattedAddress = [
    houseNumber.trim(),
    detailedAddress.trim(),
    landmark.trim() ? `Near ${landmark.trim()}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region,
          currency,
          paymentMethod,
          sourceFlow: 'CheckoutPage',
          subtotalInr,
          discountInr,
          promoCode: promoApplied ? STORE_CONFIG.firstOrderCode : '',
          shippingInr,
          totalInr: finalTotalInr,
          items: cart,
          customer: {
            name,
            email: email.trim() || undefined,
            phone,
            whatsappUpdates: true,
            pincode,
            houseNumber,
            detailedAddress,
            landmark: landmark.trim() || undefined,
            address: formattedAddress,
            city,
            stateRegion,
            country: region === 'IN' ? 'India' : country,
          },
          telemetry: collectCheckoutTelemetry(),
        }),
      });
      const data = await res.json();
      if (data.ok) {
        trackMetaEvent('Purchase', {
          content_ids: cart.map((i) => i.productId),
          currency: 'INR',
          value: finalTotalInr,
          num_items: cart.reduce((s, i) => s + i.quantity, 0),
          order_id: data.orderId,
        });
        setOrderResult({
          orderId: data.orderId,
          estimatedDelivery: data.estimatedDelivery,
          totalPaidInr: finalTotalInr,
          method: paymentMethod,
        });
        clearCart();
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (orderResult) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12">
        <OrderPlacedCelebration
          orderResult={orderResult}
          formattedTotal={format(orderResult.totalPaidInr)}
          onUpgradedToPrepaid={() =>
            setOrderResult((prev) => (prev ? { ...prev, method: 'upi' } : prev))
          }
        />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="text-sm text-slate-500">
          Add products to your cart before proceeding to checkout.
        </p>
        <Link
          href="/collections/all"
          className="inline-block px-6 py-3 rounded-xl bg-[#1C3454] text-white text-sm font-bold"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-slate-200 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Guest Checkout</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            No account required · Encrypted payment processing
          </p>
        </div>
        <div className="inline-flex items-center gap-2 bg-slate-100 rounded-xl p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setRegion('IN')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              region === 'IN' ? 'bg-white text-[#1C3454] shadow-sm' : 'text-slate-600'
            }`}
          >
            India (INR)
          </button>
          <button
            type="button"
            onClick={() => setRegion('GLOBAL')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              region === 'GLOBAL' ? 'bg-white text-[#1C3454] shadow-sm' : 'text-slate-600'
            }`}
          >
            Global Shipping
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
            <h2 className="text-base font-bold text-slate-900">
              1. Delivery Details ({region === 'IN' ? 'India' : 'International'})
            </h2>

            <div className="grid sm:grid-cols-2 gap-3.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
              />
              {region === 'IN' ? (
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number (10 digits) *"
                  className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
              ) : (
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address (optional)"
                  className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
              )}
            </div>

            {region === 'IN' && (
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email (for tracking updates, optional)"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
              />
            )}

            <input
              type="text"
              required
              value={houseNumber}
              onChange={(e) => setHouseNumber(e.target.value)}
              placeholder="House / Flat / Floor No. *"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
            />

            <input
              type="text"
              required
              value={detailedAddress}
              onChange={(e) => setDetailedAddress(e.target.value)}
              placeholder="Street, Area, Colony *"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
            />

            <input
              type="text"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="Landmark (optional)"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
            />

            <div className="space-y-1">
              <div className="grid sm:grid-cols-3 gap-3.5">
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={region === 'IN' ? 6 : 12}
                    value={pincode}
                    onChange={(e) =>
                      setPincode(
                        region === 'IN'
                          ? e.target.value.replace(/\D/g, '').slice(0, 6)
                          : e.target.value
                      )
                    }
                    placeholder={region === 'IN' ? 'PIN Code (6 digits) *' : 'Postal Code *'}
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm pr-9"
                  />
                  {pincodeLoading && (
                    <Loader2 className="w-4 h-4 text-[#1C3454] animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
                  )}
                </div>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City *"
                  className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                />
                {region === 'IN' ? (
                  <input
                    type="text"
                    required
                    value={stateRegion}
                    onChange={(e) => setStateRegion(e.target.value)}
                    placeholder="State *"
                    className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                ) : (
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Country *"
                    className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
                  />
                )}
              </div>
              {pincodeError && (
                <p className="text-xs text-amber-600 px-1">{pincodeError}</p>
              )}
            </div>
          </div>

          {/* Payment Selection */}
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">2. Payment Method</h2>
              {STORE_CONFIG.paymentGatewayEnabled && (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-700 font-medium">
                  <Lock className="w-3.5 h-3.5" /> Cashfree / GoKwik Ready
                </span>
              )}
            </div>

            <div className="space-y-2.5">
              {/* Saved payment gateway layout — restored automatically when STORE_CONFIG.paymentGatewayEnabled is true */}
              {STORE_CONFIG.paymentGatewayEnabled && region === 'IN' && (
                <label
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer ${
                    paymentMethod === 'upi'
                      ? 'border-[#1C3454] bg-[#1C3454]/5'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'upi'}
                      onChange={() => setPaymentMethod('upi')}
                    />
                    <Smartphone className="w-5 h-5 text-[#3F769A]" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        UPI (GPay, PhonePe, Paytm, BHIM)
                      </p>
                      <p className="text-xs text-slate-500">
                        Instant 1-tap approval · Recommended
                      </p>
                    </div>
                  </div>
                </label>
              )}

              {STORE_CONFIG.paymentGatewayEnabled && (
                <label
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer ${
                    paymentMethod === 'card'
                      ? 'border-[#1C3454] bg-[#1C3454]/5'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <CreditCard className="w-5 h-5 text-[#3F769A]" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {region === 'IN'
                          ? 'Cards, Netbanking & Wallets'
                          : 'International Credit / Debit Card'}
                      </p>
                      <p className="text-xs text-slate-500">
                        Visa, Mastercard, RuPay & major wallets
                      </p>
                    </div>
                  </div>
                </label>
              )}

              {(region === 'IN' || !STORE_CONFIG.paymentGatewayEnabled) && (
                <label
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer ${
                    paymentMethod === 'cod'
                      ? 'border-[#1C3454] bg-[#1C3454]/5'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <Banknote className="w-5 h-5 text-[#3F769A]" />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Cash on Delivery (COD)
                      </p>
                      <p className="text-xs text-slate-500">
                        Pay in cash or UPI upon delivery
                      </p>
                    </div>
                  </div>
                </label>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 rounded-xl bg-[#1C3454] hover:bg-[#152842] disabled:opacity-60 text-white text-base font-bold transition-colors flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            {submitting
              ? 'Processing Order...'
              : `Complete Order · ${format(finalTotalInr)}`}
          </button>

          <p className="text-xs text-center text-slate-500">
            By placing this order, you agree to winkbox&apos;s{' '}
            <Link href="/policies/terms" className="underline hover:text-slate-800">
              Terms of Service
            </Link>
            ,{' '}
            <Link href="/policies/privacy" className="underline hover:text-slate-800">
              Privacy Policy
            </Link>
            , and{' '}
            <Link href="/policies/returns" className="underline hover:text-slate-800">
              Returns Policy
            </Link>
            .
          </p>
        </form>

        {/* Order Summary */}
        <aside className="lg:col-span-5">
          <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-slate-50 space-y-5 sticky top-24">
            <h2 className="text-base font-bold text-slate-900">Order Summary</h2>

            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId ?? 'd'}`}
                  className="flex items-center gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-14 h-14 rounded-lg border border-slate-200 bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      Qty: {item.quantity}
                      {item.variantLabel ? ` · ${item.variantLabel}` : ''}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-slate-900">
                    {format(item.priceInr * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo */}
            <form onSubmit={applyPromo} className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Discount code"
                className="flex-1 bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-slate-800 text-white text-xs font-semibold"
              >
                Apply
              </button>
            </form>
            {promoError && <p className="text-xs text-rose-600">{promoError}</p>}
            {promoApplied && (
              <p className="text-xs text-emerald-700 font-semibold">
                {STORE_CONFIG.firstOrderCode} applied ({STORE_CONFIG.firstOrderDiscountPercent}% off)
              </p>
            )}

            <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{format(subtotalInr)}</span>
              </div>
              {discountInr > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Discount</span>
                  <span>-{format(discountInr)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span>{shippingInr === 0 ? 'FREE' : format(shippingInr)}</span>
              </div>
              <div className="flex justify-between items-baseline text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <div>
                  <span>Total</span>
                  <span className="block text-[11px] font-normal text-slate-400">
                    Incl. of all taxes
                  </span>
                </div>
                <span>{format(finalTotalInr)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600 bg-white border border-slate-200 rounded-xl p-3">
              <Truck className="w-4 h-4 text-[#3F769A] shrink-0" />
              <span>
                Estimated Delivery:{' '}
                <strong>
                  {region === 'IN' ? '3–6 business days (India)' : '10–20 business days (Global)'}
                </strong>
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
