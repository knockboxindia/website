'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Banknote,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Eye,
  Loader2,
  Lock,
  MapPin,
  Minus,
  Plus,
  QrCode,
  ShieldCheck,
  ShoppingCart,
  Wallet,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { useStore } from '@/context/StoreContext';
import { trackMetaEvent } from '@/lib/analytics';
import { collectCheckoutTelemetry } from '@/lib/clientTelemetry';
import { OrderPlacedCelebration } from '@/components/OrderPlacedCelebration';

type CheckoutStep = 'mobile' | 'address' | 'payment' | 'confirmed';
type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'wallet' | 'cod';

export function QuickCheckoutModal() {
  const {
    region,
    currency,
    cart,
    cartCount,
    subtotalInr,
    shippingInr,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    clearCart,
    format,
  } = useStore();

  const [step, setStep] = useState<CheckoutStep>('mobile');
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [showQr, setShowQr] = useState(false);

  // Step 1: Mobile
  const [phone, setPhone] = useState('');
  const [orderUpdates, setOrderUpdates] = useState(true);

  // Step 2: Address
  const [houseNumber, setHouseNumber] = useState('');
  const [detailedAddress, setDetailedAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [pincode, setPincode] = useState('');
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeError, setPincodeError] = useState('');
  const [city, setCity] = useState('');
  const [stateRegion, setStateRegion] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('United States');

  // Step 3: Payment
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<{
    orderId: string;
    estimatedDelivery: string;
    totalPaidInr: number;
    method: PaymentMethod;
  } | null>(null);

  const compareSubtotalInr = cart.reduce(
    (sum, item) => sum + (item.compareAtPriceInr ?? item.priceInr) * item.quantity,
    0
  );
  const totalSavingsInr = Math.max(0, compareSubtotalInr - subtotalInr);
  const finalTotalInr = Math.max(0, subtotalInr + shippingInr);

  useEffect(() => {
    if (isCartOpen && cart.length > 0 && step !== 'confirmed') {
      trackMetaEvent('InitiateCheckout', {
        content_ids: cart.map((i) => i.productId),
        currency: 'INR',
        value: finalTotalInr,
        num_items: cartCount,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCartOpen]);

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

  if (!isCartOpen) return null;

  const closeAndReset = () => {
    setCartOpen(false);
    if (step === 'confirmed') {
      setStep('mobile');
      setOrderResult(null);
    }
  };

  const handleMobileContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (region === 'IN' && phone.replace(/\D/g, '').length < 10) return;
    setStep('address');
  };

  const handleAddressContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const formattedAddress = [
    houseNumber.trim(),
    detailedAddress.trim(),
    landmark.trim() ? `Near ${landmark.trim()}` : '',
  ]
    .filter(Boolean)
    .join(', ');

  const handlePlaceOrder = async (method: PaymentMethod) => {
    if (cart.length === 0 || submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region,
          currency,
          paymentMethod: method,
          sourceFlow: 'QuickCheckoutModal',
          subtotalInr,
          discountInr: 0,
          promoCode: '',
          shippingInr,
          totalInr: finalTotalInr,
          items: cart,
          customer: {
            name,
            email: email.trim() || undefined,
            phone,
            whatsappUpdates: orderUpdates,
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
          num_items: cartCount,
          order_id: data.orderId,
        });
        setOrderResult({
          orderId: data.orderId,
          estimatedDelivery: data.estimatedDelivery,
          totalPaidInr: finalTotalInr,
          method,
        });
        clearCart();
        setStep('confirmed');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px]"
        onClick={closeAndReset}
      />

      <div className="relative w-full sm:max-w-[440px] bg-[#F7F8FA] rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Top Security Header */}
        <div className="bg-white px-4 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'address' || step === 'payment' ? (
              <button
                type="button"
                aria-label="Go back"
                onClick={() => setStep(step === 'payment' ? 'address' : 'mobile')}
                className="p-1 -ml-1 text-slate-700 hover:text-slate-900 rounded-full hover:bg-slate-100"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : null}
            <img src="/logo-dark.png" alt="winkbox" className="h-5 w-auto" />
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
              Secured Checkout <Lock className="w-3.5 h-3.5 text-slate-600" />
            </span>
            <button
              type="button"
              onClick={closeAndReset}
              aria-label="Close checkout"
              className="p-1 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Highlight Strip */}
        {step !== 'confirmed' && (
          <div className="bg-[#1C3454] text-white text-[11px] font-semibold py-1.5 px-4 text-center">
            {region === 'IN'
              ? STORE_CONFIG.paymentGatewayEnabled
                ? 'Online UPI Payments for fastest dispatch 🚀'
                : 'Cash on Delivery available · Ships in 24 hrs 🚀'
              : 'Tracked Worldwide Delivery · 100% Secured'}
          </div>
        )}

        {/* Main Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
          {step === 'confirmed' && orderResult ? (
            <OrderPlacedCelebration
              compact
              orderResult={orderResult}
              formattedTotal={format(orderResult.totalPaidInr)}
              onUpgradedToPrepaid={() =>
                setOrderResult((prev) =>
                  prev ? { ...prev, method: 'upi' } : prev
                )
              }
              onClose={closeAndReset}
            />
          ) : cart.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-700">Your cart is empty.</p>
              <Link
                href="/collections/all"
                onClick={closeAndReset}
                className="inline-block px-5 py-2.5 rounded-xl bg-[#1C3454] text-white text-xs font-bold"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <>
              {/* Collapsible Order Summary Card */}
              <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSummaryExpanded((v) => !v)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-4 h-4 text-slate-600 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-slate-900">Order Summary</p>
                      {totalSavingsInr > 0 && (
                        <span className="inline-block mt-0.5 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          {format(totalSavingsInr)} saved so far
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <p className="text-[11px] text-slate-500">
                        {cartCount} {cartCount === 1 ? 'item' : 'items'}
                      </p>
                      <div className="flex items-baseline gap-1.5">
                        {compareSubtotalInr > subtotalInr && (
                          <span className="text-[11px] text-slate-400 line-through">
                            {format(compareSubtotalInr)}
                          </span>
                        )}
                        <span className="text-sm font-extrabold text-slate-900">
                          {format(finalTotalInr)}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        summaryExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {summaryExpanded && (
                  <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 space-y-2.5">
                    {cart.map((item) => (
                      <div
                        key={`${item.productId}-${item.variantId ?? 'd'}`}
                        className="flex items-center gap-3"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {item.title}
                          </p>
                          <p className="text-xs font-bold text-[#1C3454]">
                            {format(item.priceInr * item.quantity)}
                          </p>
                        </div>
                        <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1, item.variantId)
                            }
                            className="p-1 text-slate-600"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1, item.variantId)
                            }
                            className="p-1 text-slate-600"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* STEP 1: MOBILE NUMBER */}
              {step === 'mobile' && (
                <form id="step-mobile-form" onSubmit={handleMobileContinue} className="space-y-3.5">
                  {/* Mobile Input Card */}
                  <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3">
                    <p className="text-sm font-bold text-slate-900">
                      {region === 'IN' ? 'Enter mobile to continue' : 'Enter email to continue'}
                    </p>

                    {region === 'IN' ? (
                      <div className="flex items-center border border-slate-300 rounded-xl px-3.5 py-2.5 focus-within:border-[#1C3454]">
                        <span className="text-sm font-semibold text-slate-700 pr-2.5 border-r border-slate-200">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          placeholder="Enter 10 digit mobile number"
                          className="flex-1 pl-3 text-sm text-slate-900 focus:outline-none"
                        />
                      </div>
                    ) : (
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#1C3454]"
                      />
                    )}
                  </div>

                  {/* Trust Badges */}
                  <div className="py-2 flex items-center justify-center gap-5 text-[10px] text-slate-500 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-slate-600" /> PCI DSS Certified
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5 text-slate-600" /> Secured Payments
                    </span>
                  </div>

                  <label className="flex items-center gap-2 text-xs text-slate-700 px-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={orderUpdates}
                      onChange={(e) => setOrderUpdates(e.target.checked)}
                      className="rounded border-slate-300 accent-[#1C3454]"
                    />
                    <span>Send order tracking updates</span>
                  </label>
                </form>
              )}

              {/* STEP 2: DELIVERY ADDRESS */}
              {step === 'address' && (
                <form
                  id="step-address-form"
                  onSubmit={handleAddressContinue}
                  className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3.5"
                >
                  <p className="text-sm font-bold text-slate-900">Shipping Address</p>

                  <input
                    type="text"
                    required
                    value={houseNumber}
                    onChange={(e) => setHouseNumber(e.target.value)}
                    placeholder="House / Flat / Floor No. *"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                  />

                  <input
                    type="text"
                    required
                    value={detailedAddress}
                    onChange={(e) => setDetailedAddress(e.target.value)}
                    placeholder="Street, Area, Colony *"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                  />

                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Landmark (optional)"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                  />

                  <div className="space-y-1">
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
                        placeholder={region === 'IN' ? 'Pincode (6 digits) *' : 'Postal Code *'}
                        className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454] pr-9"
                      />
                      {pincodeLoading && (
                        <Loader2 className="w-4 h-4 text-[#1C3454] animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
                      )}
                    </div>
                    {pincodeError && (
                      <p className="text-[11px] text-amber-600 px-1">{pincodeError}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City *"
                      className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                    />
                    {region === 'IN' ? (
                      <input
                        type="text"
                        required
                        value={stateRegion}
                        onChange={(e) => setStateRegion(e.target.value)}
                        placeholder="State *"
                        className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                      />
                    ) : (
                      <input
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="Country *"
                        className="border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                      />
                    )}
                  </div>

                  <p className="text-sm font-bold text-slate-900 pt-1">Customer Information</p>

                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name *"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email (optional, for order updates)"
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#1C3454]"
                  />
                </form>
              )}

              {/* STEP 3: PAYMENT OPTIONS */}
              {step === 'payment' && (
                <div className="space-y-3">
                  {/* Deliver To Summary */}
                  <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-slate-600 mt-0.5 shrink-0" />
                        <div className="text-xs space-y-0.5">
                          <p className="font-bold text-slate-900">Deliver To {name}</p>
                          <p className="text-slate-600">
                            {formattedAddress}, {city} {region === 'IN' ? stateRegion : country},{' '}
                            {pincode}
                          </p>
                          {(phone || email) && (
                            <p className="text-slate-500">
                              {phone ? `+91 ${phone}` : ''}
                              {phone && email ? ' · ' : ''}
                              {email}
                            </p>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep('address')}
                        className="px-2.5 py-1 rounded-lg border border-slate-300 text-[11px] font-bold text-slate-700 hover:border-[#1C3454]"
                      >
                        Change
                      </button>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-emerald-700 font-semibold">
                        Estimated Delivery: {region === 'IN' ? '3–5 business days' : '10–18 business days'}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold text-[10px]">
                        {shippingInr === 0 ? 'FREE' : format(shippingInr)}
                      </span>
                    </div>
                  </div>

                  {/* Payment Options */}
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-1">
                    Payment Options
                  </p>

                  {/* Saved payment gateway layout — restored automatically when STORE_CONFIG.paymentGatewayEnabled is true */}
                  {STORE_CONFIG.paymentGatewayEnabled && region === 'IN' && (
                    <div className="bg-white rounded-2xl border border-slate-200/90 p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <QrCode className="w-4 h-4 text-[#1C3454]" />
                          <span className="text-sm font-extrabold text-slate-900">UPI</span>
                        </div>
                        <span className="text-sm font-extrabold text-slate-900">
                          {format(finalTotalInr)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setShowQr((v) => !v)}
                          className="w-24 h-24 rounded-xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center gap-1 text-[11px] font-bold text-slate-700 hover:border-[#1C3454] shrink-0"
                        >
                          {showQr ? (
                            <QrCode className="w-14 h-14 text-[#1C3454]" />
                          ) : (
                            <>
                              <Eye className="w-4 h-4" />
                              <span>Show QR</span>
                            </>
                          )}
                        </button>
                        <div className="flex-1 space-y-2">
                          <p className="text-xs font-medium text-slate-600">
                            Scan QR or tap below to pay via any UPI App
                          </p>
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() => handlePlaceOrder('upi')}
                            className="w-full py-2.5 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-xs font-bold transition-colors"
                          >
                            {submitting ? 'Processing...' : `Pay ${format(finalTotalInr)} via UPI`}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Cards, Netbanking, Wallets & COD */}
                  <div className="space-y-2">
                    {STORE_CONFIG.paymentGatewayEnabled && (
                      <>
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => handlePlaceOrder('card')}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-4 py-3 flex items-center justify-between transition-colors"
                        >
                          <div className="flex items-center gap-3 text-left">
                            <CreditCard className="w-4 h-4 shrink-0" />
                            <div>
                              <p className="text-xs font-bold">Debit / Credit Cards</p>
                              <p className="text-[10px] text-emerald-100">
                                Visa, Mastercard, RuPay
                              </p>
                            </div>
                          </div>
                          <span className="text-xs font-extrabold inline-flex items-center gap-1">
                            {format(finalTotalInr)} <ChevronRight className="w-4 h-4" />
                          </span>
                        </button>

                        {region === 'IN' && (
                          <>
                            <button
                              type="button"
                              disabled={submitting}
                              onClick={() => handlePlaceOrder('netbanking')}
                              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-4 py-3 flex items-center justify-between transition-colors"
                            >
                              <div className="flex items-center gap-3 text-left">
                                <Building2 className="w-4 h-4 shrink-0" />
                                <div>
                                  <p className="text-xs font-bold">Netbanking</p>
                                  <p className="text-[10px] text-emerald-100">All Major Banks</p>
                                </div>
                              </div>
                              <span className="text-xs font-extrabold inline-flex items-center gap-1">
                                {format(finalTotalInr)} <ChevronRight className="w-4 h-4" />
                              </span>
                            </button>

                            <button
                              type="button"
                              disabled={submitting}
                              onClick={() => handlePlaceOrder('wallet')}
                              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-4 py-3 flex items-center justify-between transition-colors"
                            >
                              <div className="flex items-center gap-3 text-left">
                                <Wallet className="w-4 h-4 shrink-0" />
                                <div>
                                  <p className="text-xs font-bold">Wallets</p>
                                  <p className="text-[10px] text-emerald-100">
                                    Amazon Pay, Paytm, PhonePe
                                  </p>
                                </div>
                              </div>
                              <span className="text-xs font-extrabold inline-flex items-center gap-1">
                                {format(finalTotalInr)} <ChevronRight className="w-4 h-4" />
                              </span>
                            </button>
                          </>
                        )}
                      </>
                    )}

                    {(region === 'IN' || !STORE_CONFIG.paymentGatewayEnabled) && (
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => handlePlaceOrder('cod')}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-4 py-3 flex items-center justify-between transition-colors"
                      >
                        <div className="flex items-center gap-3 text-left">
                          <Banknote className="w-4 h-4 shrink-0" />
                          <div>
                            <p className="text-xs font-bold">Cash on Delivery (COD)</p>
                            <p className="text-[10px] text-slate-300">
                              Pay cash or UPI at your doorstep
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold inline-flex items-center gap-1">
                          {format(finalTotalInr)} <ChevronRight className="w-4 h-4" />
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Bottom Action Footer for Step 1 & Step 2 */}
        {cart.length > 0 && (step === 'mobile' || step === 'address') && (
          <div className="bg-white border-t border-slate-200 px-4 py-3.5 space-y-2">
            <button
              type="submit"
              form={step === 'mobile' ? 'step-mobile-form' : 'step-address-form'}
              className="w-full py-3 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-sm font-bold transition-colors"
            >
              Continue
            </button>
            <p className="text-[10px] text-center text-slate-400">
              By proceeding, you agree to winkbox’s{' '}
              <Link href="/policies/terms" onClick={closeAndReset} className="underline">
                Terms
              </Link>
              ,{' '}
              <Link href="/policies/privacy" onClick={closeAndReset} className="underline">
                Privacy Policy
              </Link>
              , and{' '}
              <Link href="/policies/returns" onClick={closeAndReset} className="underline">
                Returns Policy
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
