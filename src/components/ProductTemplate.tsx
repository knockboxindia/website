'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Banknote,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Target,
  Truck,
  Tv,
  ZoomIn,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { getAverageRating, getRelatedProducts } from '@/data/products';
import { trackMetaEvent } from '@/lib/analytics';
import { Product, ProductReview } from '@/lib/types';
import { ProductCard } from '@/components/ProductCard';

function UpiBadges() {
  return (
    <span className="flex items-center -space-x-1.5" aria-hidden="true">
      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center shadow-2xs">
        <svg viewBox="0 0 24 24" className="w-3 h-3 sm:w-3.5 sm:h-3.5">
          <path fill="#4285F4" d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3z" />
          <path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.4l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.9v2.6C4.6 19.8 8 22 12 22z" />
          <path fill="#FBBC05" d="M6.2 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8V7.6H2.9C2.3 8.9 2 10.4 2 12s.3 3.1.9 4.4l3.3-2.6z" />
          <path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8 2 4.6 4.2 2.9 7.6l3.3 2.6c.8-2.5 3.1-4.3 5.8-4.3z" />
        </svg>
      </span>
      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#5F259F] border border-white flex items-center justify-center text-[10px] sm:text-[11px] font-extrabold text-white shadow-2xs">
        पे
      </span>
      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center text-[6.5px] sm:text-[7px] font-black tracking-tighter text-[#002970] shadow-2xs">
        pay<span className="text-[#00BAF2]">tm</span>
      </span>
    </span>
  );
}

export function ProductTemplate({ product }: { product: Product }) {
  const { region, format, addItem, markViewed } = useStore();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [reviewZoomUrl, setReviewZoomUrl] = useState<string | null>(null);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id
  );
  const [quantity, setQuantity] = useState(1);

  // Full-width centered accordions
  const [openSection, setOpenSection] = useState<
    'description' | 'features' | 'faq' | 'returns' | null
  >('faq');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const buyNowBtnRef = useRef<HTMLButtonElement | null>(null);

  // Reviews
  const [localReviews, setLocalReviews] = useState<ProductReview[]>(product.reviews);
  const [reviewPage, setReviewPage] = useState(1);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewRating, setReviewRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewBody, setReviewBody] = useState('');

  const selectedVariant = useMemo(
    () => product.variants?.find((v) => v.id === selectedVariantId),
    [product.variants, selectedVariantId]
  );

  const unitPriceInr = selectedVariant?.priceInr ?? product.priceInr;
  const unitCompareInr = selectedVariant?.compareAtPriceInr ?? product.compareAtPriceInr;
  const discountPercent =
    unitCompareInr && unitCompareInr > unitPriceInr
      ? Math.round(((unitCompareInr - unitPriceInr) / unitCompareInr) * 100)
      : 0;

  const { average, count } = useMemo(() => {
    if (localReviews.length === 0) return getAverageRating(product);
    const sum = localReviews.reduce((acc, r) => acc + r.rating, 0);
    return {
      average: Number((sum / localReviews.length).toFixed(1)),
      count: localReviews.length,
    };
  }, [localReviews, product]);

  const related = useMemo(() => getRelatedProducts(product, 2), [product]);

  useEffect(() => {
    markViewed(product.slug);
    trackMetaEvent('ViewContent', {
      content_ids: [product.id],
      content_name: product.title,
      content_category: product.category,
      content_type: 'product',
      currency: 'INR',
      value: unitPriceInr,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    const el = buyNowBtnRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Only show sticky bar after scrolling PAST the main Buy Now button (above viewport)
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleBuyNow = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        title: product.title,
        variantId: selectedVariant?.id,
        variantLabel: selectedVariant?.label,
        priceInr: unitPriceInr,
        compareAtPriceInr: unitCompareInr,
        image: product.images[0].url,
        quantity,
      },
      true
    );
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewTitle.trim() || !reviewBody.trim()) return;
    const next: ProductReview = {
      id: `local-${Date.now()}`,
      author: reviewAuthor.trim(),
      location: reviewLocation.trim() || (region === 'IN' ? 'India' : 'Global'),
      rating: reviewRating,
      date: new Date().toISOString().slice(0, 10),
      title: reviewTitle.trim(),
      body: reviewBody.trim(),
      verified: false,
    };
    setLocalReviews((prev) => [next, ...prev]);
    setReviewAuthor('');
    setReviewLocation('');
    setReviewTitle('');
    setReviewBody('');
    setReviewFormOpen(false);
  };

  const hasMultipleImages = product.images.length > 1;

  return (
    <div className="bg-white">
      {/* 1. Above-the-Fold Product Buy Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-14">
        <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6">
          <Link href="/" className="hover:text-slate-700">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections/all" className="hover:text-slate-700">
            Shop
          </Link>
          <span>/</span>
          <span className="text-slate-700 font-medium truncate">{product.title}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-square rounded-2xl bg-[#F7F8FA] border border-slate-200/70 overflow-hidden">
              <img
                src={product.images[activeImageIdx].url}
                alt={product.images[activeImageIdx].alt}
                className="w-full h-full object-cover"
              />
              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveImageIdx((i) =>
                        i === 0 ? product.images.length - 1 : i - 1
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-slate-700 shadow-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveImageIdx((i) => (i + 1) % product.images.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-slate-700 shadow-sm"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              <button
                type="button"
                aria-label="Zoom image"
                onClick={() => setZoomOpen(true)}
                className="hidden sm:flex absolute bottom-3.5 right-3.5 p-2.5 rounded-full bg-white/90 text-slate-700 hover:bg-white shadow-sm"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {hasMultipleImages && (
              <div className="grid grid-cols-5 gap-2.5">
                {product.images.map((img, idx) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 bg-[#F7F8FA] ${idx === activeImageIdx
                      ? 'border-[#1C3454]'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                  >
                    <img src={img.url} alt={img.alt} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Conversion Buy Box */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-2.5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#1C3454] text-white text-[11px] font-bold uppercase tracking-wider">
                {product.category}
              </span>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {product.title}
              </h1>

              {count > 0 && (
                <a
                  href="#reviews"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                >
                  <span className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < Math.round(average)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300'
                          }`}
                      />
                    ))}
                  </span>
                  <span>
                    {average}/5.0 ({count} {count === 1 ? 'Review' : 'Reviews'})
                  </span>
                </a>
              )}

              {/* Price */}
              <div className="pt-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl font-extrabold text-slate-900">
                    {format(unitPriceInr)}
                  </span>
                  {unitCompareInr && unitCompareInr > unitPriceInr && (
                    <span className="text-base text-slate-400 line-through">
                      {format(unitCompareInr)}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-600 text-white text-xs font-bold">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5">Incl. of all taxes</p>
              </div>
            </div>

            {/* Variant Selector (only shown when multiple options exist) */}
            {product.variants && product.variants.length > 1 && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Option: <span className="text-slate-900">{selectedVariant?.label}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-all ${v.id === selectedVariantId
                        ? 'border-[#1C3454] bg-[#1C3454] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                        }`}
                    >
                      {v.colorHex && (
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/60"
                          style={{ backgroundColor: v.colorHex }}
                        />
                      )}
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Concise Trust Highlights */}
            <div className="rounded-xl border border-slate-200 bg-white divide-y divide-slate-100 text-xs text-slate-700">
              <div className="flex items-center gap-2.5 px-4 py-2.5">
                <Truck className="w-4 h-4 text-[#3F769A] shrink-0" />
                <span>
                  {region === 'IN'
                    ? '3–6 business day delivery across India'
                    : '10–20 business day free global delivery'}
                </span>
              </div>
              <div className="flex items-center gap-2.5 px-4 py-2.5">
                <RotateCcw className="w-4 h-4 text-[#3F769A] shrink-0" />
                <span>7-day easy replacement</span>
              </div>
              {region === 'IN' && (
                <div className="flex items-center gap-2.5 px-4 py-2.5">
                  <Banknote className="w-4 h-4 text-[#3F769A] shrink-0" />
                  <span>Free Cash on Delivery (zero COD fee)</span>
                </div>
              )}
            </div>

            {/* Quantity + Primary Add to Cart */}
            <div className="flex items-center gap-3 pt-1">
              <div className="inline-flex items-center border border-slate-300 rounded-xl bg-white h-12">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 h-full text-slate-600 hover:text-slate-900"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-3 text-sm font-bold text-slate-900">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 h-full text-slate-600 hover:text-slate-900"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                ref={buyNowBtnRef}
                type="button"
                onClick={handleBuyNow}
                className="flex-1 h-12 px-6 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-sm font-bold tracking-wider transition-colors flex items-center justify-center gap-3 shadow-sm"
              >
                <span>BUY NOW</span>
                <UpiBadges />
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Key Product Highlights */}
            <ul className="space-y-2.5 pt-2 border-t border-slate-100">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-[#3F769A]/15 text-[#1C3454] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 2. Visual Overview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
        {product.editorialBlocks && product.editorialBlocks.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-5">
            {product.editorialBlocks.map((block) => (
              <div
                key={block.image}
                className="aspect-square rounded-2xl overflow-hidden bg-[#F7F8FA] border border-slate-200/80"
              >
                <img
                  src={block.image}
                  alt={block.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-12 gap-8 items-center bg-[#F7F8FA] rounded-3xl p-6 sm:p-8 border border-slate-200/80">
            <div className="md:col-span-5 aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200/60">
              <img
                src={product.images[0].url}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
            </div>
          </div>
        )}
      </section>

      {/* 4. Warm Off-White Trust Section + Centered Accordions (Matches Reference Screenshots) */}
      <section className="bg-[#FAF9F6] border-y border-slate-200/80 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Why shop with us? */}
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Why shop with <span className="italic text-[#3F769A]">winkbox?</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200/80 px-5 py-4 flex items-center gap-4 hover:border-[#3F769A]/50 hover:shadow-sm transition-all">
              <div className="w-11 h-11 rounded-2xl bg-[#1C3454]/8 text-[#1C3454] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Fast India Dispatch</h3>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 px-5 py-4 flex items-center gap-4 hover:border-[#3F769A]/50 hover:shadow-sm transition-all">
              <div className="w-11 h-11 rounded-2xl bg-[#3F769A]/10 text-[#3F769A] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Checked Before Shipping</h3>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 px-5 py-4 flex items-center gap-4 hover:border-[#3F769A]/50 hover:shadow-sm transition-all">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Banknote className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <h3 className="text-sm font-bold text-slate-900">Zero-Risk Checkout</h3>
            </div>
          </div>

          {/* Full-Width Accordions aligned with Trust Cards */}
          <div className="w-full space-y-3">
            {/* Product Description */}
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setOpenSection(openSection === 'description' ? null : 'description')
                }
                className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-bold text-slate-900"
              >
                <span>Product description</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform ${openSection === 'description' ? 'rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'description' && (
                <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                  {product.description}
                </div>
              )}
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setOpenSection(openSection === 'features' ? null : 'features')
                }
                className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-bold text-slate-900"
              >
                <span>Key Features & Specs</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform ${openSection === 'features' ? 'rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'features' && (
                <div className="px-6 pb-6 border-t border-slate-100 pt-5 space-y-6 text-xs sm:text-sm">
                  {product.keyFeatures && product.keyFeatures.length > 0 && (
                    <div className="grid sm:grid-cols-2 gap-6">
                      {product.keyFeatures.map((feat, idx) => {
                        const Icon =
                          idx === 0
                            ? SlidersHorizontal
                            : idx === 1
                              ? HeartHandshake
                              : idx === 2
                                ? Tv
                                : Target;
                        return (
                          <div key={feat.title} className="flex items-start gap-3.5">
                            <span className="w-9 h-9 rounded-xl bg-[#F7F8FA] border border-slate-200/80 text-[#1C3454] flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" strokeWidth={1.75} />
                            </span>
                            <div className="space-y-0.5">
                              <p className="text-xs sm:text-sm font-bold text-slate-900">
                                {feat.title}
                              </p>
                              <p className="text-xs text-slate-500 leading-relaxed">
                                {feat.body}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  <div className="border-t border-slate-100 pt-4 space-y-2.5">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex justify-between py-1.5 border-b border-slate-100 last:border-0"
                      >
                        <span className="text-slate-500">{spec.label}</span>
                        <span className="font-semibold text-slate-900">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenSection(openSection === 'faq' ? null : 'faq')}
                className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-bold text-slate-900"
              >
                <span>FAQ</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform ${openSection === 'faq' ? 'rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'faq' && (
                <div className="px-6 pb-5 border-t border-slate-100 divide-y divide-slate-100">
                  {product.faq.map((item, idx) => (
                    <div key={item.question} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                        className="w-full flex items-center justify-between text-left text-xs sm:text-sm font-bold text-slate-900"
                      >
                        <span>{item.question}</span>
                        <Plus
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${openFaqIdx === idx ? 'rotate-45' : ''
                            }`}
                        />
                      </button>
                      {openFaqIdx === idx && (
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Return & Exchange */}
            <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
              <button
                type="button"
                onClick={() =>
                  setOpenSection(openSection === 'returns' ? null : 'returns')
                }
                className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-bold text-slate-900"
              >
                <span>Return & Exchange</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform ${openSection === 'returns' ? 'rotate-180' : ''
                    }`}
                />
              </button>
              {openSection === 'returns' && (
                <div className="px-6 pb-5 border-t border-slate-100 pt-4 text-sm text-slate-600 space-y-2">
                  <p>
                    Unused items in original packaging can be returned or exchanged within 7 days of delivery.
                  </p>
                  <p>
                    <Link href="/policies/returns" className="underline text-[#1C3454] font-medium">
                      View full returns policy
                    </Link>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews Section */}
      <section id="reviews" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-slate-900">
            Customer Reviews
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Rating Summary Card */}
          <div className="lg:col-span-4 p-6 rounded-2xl border border-slate-200 bg-[#F7F8FA] space-y-4">
            <div className="text-center space-y-1.5">
              <p className="text-4xl font-extrabold text-slate-900">
                {count > 0 ? `${average}/5.0` : 'New'}
              </p>
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${count > 0 && i < Math.round(average)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-slate-300'
                      }`}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500">
                {count === 0
                  ? 'No reviews yet – be the first to review'
                  : `Based on ${count} ${count === 1 ? 'review' : 'reviews'}`}
              </p>
            </div>

            {count > 0 && (
              <div className="space-y-2 pt-3 border-t border-slate-200/80 text-xs tabular-nums">
                {[5, 4, 3, 2, 1].map((star) => {
                  const starCount = localReviews.filter((r) => r.rating === star).length;
                  const pct = Math.round((starCount / count) * 100);
                  return (
                    <div key={star} className="flex items-center gap-2.5">
                      <span className="w-8 text-left text-slate-600 font-medium shrink-0">
                        {star} ★
                      </span>
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1C3454] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-9 text-right text-slate-500 shrink-0">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={() => setReviewFormOpen((v) => !v)}
              className="w-full py-2.5 rounded-xl bg-[#1C3454] text-white text-xs font-bold hover:bg-[#152842] transition-colors"
            >
              {reviewFormOpen ? 'Cancel' : 'Write a Review'}
            </button>
          </div>

          {/* Reviews Grid / Form */}
          <div className="lg:col-span-8 space-y-5">
            {reviewFormOpen && (
              <form
                onSubmit={handleReviewSubmit}
                className="p-5 rounded-2xl border border-slate-200 bg-[#F7F8FA] space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Your name"
                    className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={reviewLocation}
                    onChange={(e) => setReviewLocation(e.target.value)}
                    placeholder="City (e.g. Mumbai, IN)"
                    className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                  />
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-medium text-slate-700">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star as 1 | 2 | 3 | 4 | 5)}
                      className="p-0.5"
                    >
                      <Star
                        className={`w-5 h-5 ${star <= reviewRating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300'
                          }`}
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Review headline"
                  className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                />
                <textarea
                  required
                  rows={3}
                  value={reviewBody}
                  onChange={(e) => setReviewBody(e.target.value)}
                  placeholder="Share your experience..."
                  className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1C3454] text-white text-sm font-semibold"
                >
                  Submit Review
                </button>
              </form>
            )}

            {localReviews.length === 0 ? (
              <div className="p-8 rounded-2xl border border-dashed border-slate-200 text-center text-sm text-slate-500">
                Real reviews from verified customers will appear here after delivery.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  {localReviews
                    .slice((reviewPage - 1) * 6, reviewPage * 6)
                    .map((rev) => (
                      <div
                        key={rev.id}
                        className="p-5 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between h-full space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-emerald-700">
                            {rev.verified ? 'Verified Buyer ✓' : 'Customer'}
                          </span>
                          <span className="text-slate-400">
                            {rev.location} · {rev.date}
                          </span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star
                              key={i}
                              className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                        <p className="text-sm font-bold text-slate-900">{rev.author}</p>
                        <p className="text-xs font-semibold text-slate-700">{rev.title}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{rev.body}</p>
                        {rev.photoUrl && (
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => setReviewZoomUrl(rev.photoUrl ?? null)}
                              className="group relative rounded-lg overflow-hidden border border-slate-200 hover:border-[#1C3454] transition-colors"
                              aria-label={`View review photo by ${rev.author}`}
                            >
                              <img
                                src={rev.photoUrl}
                                alt={`Review by ${rev.author}`}
                                className="w-16 h-16 object-cover group-hover:scale-105 transition-transform"
                              />
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                </div>

                {localReviews.length > 6 && (() => {
                  const totalPages = Math.ceil(localReviews.length / 6);
                  const pages = [1, 2, 3].filter((p) => p <= totalPages);
                  return (
                    <div className="flex items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        disabled={reviewPage === 1}
                        onClick={() => setReviewPage((p) => Math.max(1, p - 1))}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:border-[#1C3454]"
                      >
                        «
                      </button>
                      {pages.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setReviewPage(p)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${reviewPage === p
                            ? 'bg-[#1C3454] text-white border-[#1C3454]'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-[#1C3454]'
                            }`}
                        >
                          {p}
                        </button>
                      ))}
                      {totalPages > 3 && (
                        <>
                          <span className="text-xs text-slate-400 px-1">...</span>
                          <button
                            type="button"
                            onClick={() => setReviewPage(totalPages)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${reviewPage === totalPages
                              ? 'bg-[#1C3454] text-white border-[#1C3454]'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-[#1C3454]'
                              }`}
                          >
                            {totalPages}
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        disabled={reviewPage === totalPages}
                        onClick={() => setReviewPage((p) => Math.min(totalPages, p + 1))}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:border-[#1C3454]"
                      >
                        »
                      </button>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6. Also on winkbox */}
      {related.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 pt-8 border-t border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Also on winkbox</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Bottom Buy Now Bar (Slides up after scrolling past main Buy Now) */}
      <div
        aria-hidden={!showStickyBar}
        className={`fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 py-3 shadow-lg transition-all duration-300 ease-out ${showStickyBar
          ? 'translate-y-0 opacity-100'
          : 'translate-y-full opacity-0 pointer-events-none'
          }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={product.images[0].url}
              alt={product.title}
              className="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {product.title}
              </p>
              <div className="flex items-baseline gap-2">
                {unitCompareInr && unitCompareInr > unitPriceInr && (
                  <span className="text-xs text-slate-400 line-through">
                    {format(unitCompareInr)}
                  </span>
                )}
                <span className="text-sm font-extrabold text-[#1C3454]">
                  {format(unitPriceInr * quantity)}
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleBuyNow}
            className="px-4 sm:px-6 py-2.5 rounded-xl bg-[#1C3454] hover:bg-[#152842] text-white text-xs sm:text-sm font-bold tracking-wider shrink-0 transition-colors inline-flex items-center gap-2.5"
          >
            <span>BUY NOW</span>
            <UpiBadges />
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Image Zoom Modal */}
      {(zoomOpen || reviewZoomUrl) && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/80 flex items-center justify-center p-4"
          onClick={() => {
            setZoomOpen(false);
            setReviewZoomUrl(null);
          }}
        >
          <img
            src={reviewZoomUrl ?? product.images[activeImageIdx].url}
            alt={reviewZoomUrl ? 'Customer review photo' : product.images[activeImageIdx].alt}
            className="max-w-full max-h-[85vh] rounded-3xl bg-white"
          />
        </div>
      )}
    </div>
  );
}
