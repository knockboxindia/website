import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { Lock, Sparkles, Tag } from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { PRODUCTS } from '@/data/products';
import { getClientIp, isPrepaidIpUnlocked } from '@/lib/prepaidIpStore';
import { ProductCard } from '@/components/ProductCard';

export const metadata: Metadata = {
  title: 'Prepaid Exclusive 20% Off',
  description: 'Special 20% off collection unlocked for prepaid winkbox customers.',
  robots: { index: false, follow: false },
};

async function VipCollectionContent() {
  const reqHeaders = await headers();
  const clientIp = getClientIp(reqHeaders);
  const unlocked = isPrepaidIpUnlocked(clientIp);

  if (!unlocked) {
    return (
      <section className="max-w-xl mx-auto px-4 py-16 sm:py-24 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
          <Lock className="w-7 h-7" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Prepaid Exclusive Collection
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          This special {STORE_CONFIG.prepaidDiscountPercent}% off collection is only visible after completing a prepaid order.
        </p>
        <Link
          href="/collections/all"
          className="inline-block px-6 py-3 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-sm font-bold transition-colors"
        >
          Browse All Products
        </Link>
      </section>
    );
  }

  const multiplier = 1 - STORE_CONFIG.prepaidDiscountPercent / 100;
  const discountedProducts = PRODUCTS.map((product) => ({
    ...product,
    compareAtPriceInr: product.priceInr,
    priceInr: Math.round(product.priceInr * multiplier),
    badge: `${STORE_CONFIG.prepaidDiscountPercent}% OFF VIP`,
  }));

  return (
    <div className="bg-white">
      <section className="bg-[#1C3454] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Prepaid VIP Reward Unlocked
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-2.5">
            <Tag className="w-7 h-7 text-emerald-300 shrink-0" />
            <span>{STORE_CONFIG.prepaidDiscountPercent}% Off Selected Finds</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl">
            Thank you for paying online! Enjoy an exclusive {STORE_CONFIG.prepaidDiscountPercent}% discount on these selected products — unlocked only for you.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {discountedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function VipCollectionPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
          Checking your VIP access...
        </div>
      }
    >
      <VipCollectionContent />
    </Suspense>
  );
}
