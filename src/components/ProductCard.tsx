'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getAverageRating } from '@/data/products';
import { Product } from '@/lib/types';

export function ProductCard({ product }: { product: Product }) {
  const { format, addItem } = useStore();
  const [added, setAdded] = useState(false);

  const discountPercent =
    product.compareAtPriceInr && product.compareAtPriceInr > product.priceInr
      ? Math.round(
          ((product.compareAtPriceInr - product.priceInr) / product.compareAtPriceInr) * 100
        )
      : 0;

  const { average, count } = getAverageRating(product);
  const secondaryImage = product.images[1];

  const handleQuickAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      variantId: product.variants?.[0]?.id,
      variantLabel: product.variants?.[0]?.label,
      priceInr: product.variants?.[0]?.priceInr ?? product.priceInr,
      compareAtPriceInr:
        product.variants?.[0]?.compareAtPriceInr ?? product.compareAtPriceInr,
      image: product.images[0].url,
      quantity: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="group bg-white border border-slate-200/75 rounded-3xl overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 ease-out">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] sm:aspect-square bg-[#F7F8FA] overflow-hidden block"
      >
        <img
          src={product.images[0].url}
          alt={product.images[0].alt}
          className={`w-full h-full object-cover transition-all duration-500 ease-out ${
            secondaryImage
              ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
              : 'group-hover:scale-[1.03]'
          }`}
        />
        {secondaryImage && (
          <img
            src={secondaryImage.url}
            alt={secondaryImage.alt}
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
          />
        )}

        {discountPercent > 0 && (
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#1C3454] text-[11px] font-bold tracking-wide shadow-2xs">
            {discountPercent}% Off
          </span>
        )}
      </Link>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {product.category}
          </span>
          {count > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{average}</span>
              <span className="text-slate-400">({count})</span>
            </span>
          )}
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="text-lg font-bold text-slate-900 hover:text-[#1C3454] transition-colors leading-snug tracking-[-0.01em]"
        >
          {product.title}
        </Link>

        <p className="text-sm text-slate-500 mt-1.5 line-clamp-2 flex-1 leading-relaxed">
          {product.subtitle}
        </p>

        <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">
              {format(product.priceInr)}
            </span>
            {product.compareAtPriceInr && product.compareAtPriceInr > product.priceInr && (
              <span className="text-sm text-slate-400 line-through">
                {format(product.compareAtPriceInr)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`pressable inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer shrink-0 ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1C3454] hover:bg-[#152842] text-white'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
