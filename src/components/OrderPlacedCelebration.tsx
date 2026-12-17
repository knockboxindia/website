'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  QrCode,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';

const CONFETTI_PARTICLES = [
  { tx: '-56px', ty: '-44px', rot: '-25deg', color: 'bg-emerald-400', size: 'w-2.5 h-2.5' },
  { tx: '58px', ty: '-40px', rot: '35deg', color: 'bg-amber-400', size: 'w-2 h-2' },
  { tx: '-68px', ty: '8px', rot: '-45deg', color: 'bg-sky-400', size: 'w-2 h-2' },
  { tx: '70px', ty: '12px', rot: '50deg', color: 'bg-rose-400', size: 'w-2.5 h-2.5' },
  { tx: '-42px', ty: '52px', rot: '-60deg', color: 'bg-violet-400', size: 'w-2 h-2' },
  { tx: '46px', ty: '48px', rot: '65deg', color: 'bg-emerald-500', size: 'w-2 h-2' },
  { tx: '0px', ty: '-66px', rot: '15deg', color: 'bg-amber-300', size: 'w-2.5 h-2.5' },
  { tx: '-26px', ty: '-58px', rot: '-15deg', color: 'bg-[#3F769A]', size: 'w-2 h-2' },
  { tx: '28px', ty: '-58px', rot: '20deg', color: 'bg-pink-400', size: 'w-2 h-2' },
];

export interface OrderConfirmationResult {
  orderId: string;
  estimatedDelivery: string;
  totalPaidInr: number;
  method: string;
}

export function OrderPlacedCelebration({
  orderResult,
  formattedTotal,
  onUpgradedToPrepaid,
  onClose,
  compact = false,
}: {
  orderResult: OrderConfirmationResult;
  formattedTotal: string;
  onUpgradedToPrepaid: () => void;
  onClose?: () => void;
  compact?: boolean;
}) {
  const [showUpiScreenshot, setShowUpiScreenshot] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [paymentReceivedPopup, setPaymentReceivedPopup] = useState(false);

  const isCod = orderResult.method === 'cod';
  const whatsappText = encodeURIComponent(
    `Hi winkbox! I'd like to track my order ${orderResult.orderId}.`
  );
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${whatsappText}`;

  // Gateway hook: once UPI screenshot is open, replace this simulated auto-capture
  // with a real gateway payment-status poll / webhook listener when live.
  useEffect(() => {
    if (!showUpiScreenshot || capturing || paymentReceivedPopup) return;

    const timer = setTimeout(async () => {
      setCapturing(true);
      try {
        const res = await fetch('/api/prepaid-unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderId: orderResult.orderId }),
        });
        if (res.ok) {
          setShowUpiScreenshot(false);
          setPaymentReceivedPopup(true);
          onUpgradedToPrepaid();
        }
      } finally {
        setCapturing(false);
      }
    }, 3500);

    return () => clearTimeout(timer);
  }, [showUpiScreenshot, capturing, paymentReceivedPopup, orderResult.orderId, onUpgradedToPrepaid]);

  return (
    <>
      <div
        className={`bg-white rounded-2xl border border-slate-200 text-center space-y-4 ${
          compact ? 'p-5 my-1' : 'p-7 sm:p-8 max-w-xl mx-auto'
        }`}
      >
        {/* Animated Celebration Badge */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <span className="absolute inset-1 rounded-full bg-emerald-400/25 animate-order-ring" />
          <span className="absolute inset-0 rounded-full bg-emerald-100/60 animate-ping [animation-duration:2s]" />

          {CONFETTI_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              style={
                {
                  '--tx': p.tx,
                  '--ty': p.ty,
                  '--rot': p.rot,
                } as React.CSSProperties
              }
              className={`absolute rounded-full ${p.color} ${p.size} animate-confetti-dot`}
            />
          ))}

          <div className="relative w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center shadow-sm animate-order-pop">
            <CheckCircle2 className="w-9 h-9" />
          </div>
        </div>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
            <Sparkles className="w-3 h-3" /> Confirmed
          </div>
          <h2
            className={`font-extrabold text-slate-900 tracking-tight ${
              compact ? 'text-xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            Order Placed!
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Order <strong className="text-[#1C3454]">{orderResult.orderId}</strong> ·{' '}
            <strong className="uppercase">{orderResult.method}</strong> ·{' '}
            <strong className="text-slate-800">{formattedTotal}</strong>
          </p>
        </div>

        {isCod ? (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
              {STORE_CONFIG.paymentGatewayEnabled
                ? 'Please keep cash ready at delivery. Want to pay online instead?'
                : `Your COD order is confirmed! Expect delivery in ${orderResult.estimatedDelivery}. Please keep ${formattedTotal} ready at delivery.`}
            </div>

            {STORE_CONFIG.paymentGatewayEnabled &&
              (showUpiScreenshot ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-center">
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-900">
                    <span className="inline-flex items-center gap-1.5">
                      <QrCode className="w-4 h-4 text-[#1C3454]" />
                      Scan &amp; Pay via UPI
                    </span>
                    <span>{formattedTotal}</span>
                  </div>

                  {/* Direct UPI QR Screenshot */}
                  <div className="w-44 h-44 mx-auto rounded-2xl border-2 border-slate-200 bg-white flex flex-col items-center justify-center gap-2 shadow-sm">
                    <QrCode className="w-28 h-28 text-[#1C3454]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      winkbox@upi
                    </span>
                  </div>

                  <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-[#1C3454]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>
                      {capturing
                        ? 'Capturing payment...'
                        : 'Waiting for UPI payment — auto-confirms once paid'}
                    </span>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowUpiScreenshot(true)}
                  className="w-full py-3 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <QrCode className="w-4 h-4" />
                  Pay Now via UPI
                </button>
              ))}

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-white text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Track Order on WhatsApp
            </a>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
              Your order is confirmed! Expect delivery within{' '}
              <strong className="text-slate-900">{orderResult.estimatedDelivery}</strong>.
            </div>

            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-white text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Track Order on WhatsApp
              </a>

              <Link
                href="/collections/vip-20"
                onClick={onClose}
                className="w-full py-3 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Tag className="w-4 h-4" />
                Explore More Products (20% Off)
              </Link>
            </div>
          </div>
        )}

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-slate-400 hover:text-slate-700 pt-1"
          >
            Close
          </button>
        )}
      </div>

      {/* Payment Received Popup Modal */}
      {paymentReceivedPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/65 backdrop-blur-[2px]"
            onClick={() => setPaymentReceivedPopup(false)}
          />
          <div className="relative w-full max-w-sm bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-4 shadow-2xl animate-order-pop">
            <button
              type="button"
              aria-label="Close popup"
              onClick={() => setPaymentReceivedPopup(false)}
              className="absolute right-4 top-4 p-1 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl font-extrabold text-slate-900">
                Payment Received!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                We&apos;ve received <strong className="text-slate-900">{formattedTotal}</strong> for order{' '}
                <strong className="text-[#1C3454]">{orderResult.orderId}</strong>. Expect your order within{' '}
                <strong className="text-slate-900">3–5 business days</strong>.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <Link
                href="/collections/vip-20"
                onClick={() => {
                  setPaymentReceivedPopup(false);
                  onClose?.();
                }}
                className="w-full py-3 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2"
              >
                <Tag className="w-4 h-4" />
                Unlock Your 20% Off Collection
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-white text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Track Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
