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
    <div className="group bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] sm:aspect-square bg-[#F7F8FA] overflow-hidden block"
      >
        <img
          src={product.images[0].url}
          alt={product.images[0].alt}
          className={`w-full h-full object-cover transition-all duration-500 ${
            secondaryImage
              ? 'group-hover:opacity-0 group-hover:scale-[1.03]'
              : 'group-hover:scale-[1.04]'
          }`}
        />
        {secondaryImage && (
          <img
            src={secondaryImage.url}
            alt={secondaryImage.alt}
            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-500"
          />
        )}

        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
          {discountPercent > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#1C3454] text-white text-[11px] font-bold tracking-wide shadow-xs">
              Save {discountPercent}%
            </span>
          )}
          {product.tags.includes('bestseller') && (
            <span className="px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-slate-800 border border-slate-200/80 text-[11px] font-bold tracking-wide shadow-xs">
              Bestseller
            </span>
          )}
        </div>
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#3F769A]">
            {product.category}
          </span>
          {count > 0 && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{average}</span>
              <span className="text-slate-400 font-normal">({count})</span>
            </span>
          )}
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="text-base sm:text-lg font-bold text-slate-900 hover:text-[#1C3454] transition-colors leading-snug"
        >
          {product.title}
        </Link>

        <p className="text-sm text-slate-500 mt-1 line-clamp-2 flex-1">
          {product.subtitle}
        </p>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-extrabold text-slate-900">
                {format(product.priceInr)}
              </span>
              {product.compareAtPriceInr && product.compareAtPriceInr > product.priceInr && (
                <span className="text-xs sm:text-sm text-slate-400 line-through">
                  {format(product.compareAtPriceInr)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-emerald-700 font-medium mt-0.5">
              Free Delivery · COD Available
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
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
