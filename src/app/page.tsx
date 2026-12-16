import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Check,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { THIGH_TRAINER_REVIEWS, WEB_SHOOTER_REVIEWS } from '@/data/reviews';
import { STORE_CONFIG } from '@/config/store';
import { FormattedPrice } from '@/components/FormattedPrice';
import { ProductCard } from '@/components/ProductCard';

const CATEGORY_CARDS = [
  {
    slug: 'fitness',
    eyebrow: 'Home Training',
    title: 'Fitness & Recovery',
    description: 'Compact, smart resistance gear built for 10-minute daily routines.',
    image: '/products/thigh-trainer-exercises.jpg',
    alt: 'Fitness and home training collection',
  },
  {
    slug: 'toys-gadgets',
    eyebrow: 'Gifts & Play',
    title: 'Toys & Gadgets',
    description: 'Interactive wrist launchers and crowd-pleasing gift finds.',
    image: '/products/web-shooter-surfaces.jpg',
    alt: 'Toys and interactive gadgets collection',
  },
  {
    slug: 'bestsellers',
    eyebrow: 'Most Popular',
    title: 'Bestsellers',
    description: 'Top-rated picks loved by customers across India.',
    image: '/products/thigh-trainer-counter.jpg',
    alt: 'winkbox bestsellers',
  },
];

const WHY_POINTS = [
  {
    title: 'Quality-Checked Dispatch',
    body: 'Every unit is inspected before packing so it arrives ready to use out of the box.',
  },
  {
    title: 'Honest Delivery Windows',
    body: '3–6 business days across Indian metros and free global shipping.',
  },
  {
    title: 'Free Cash on Delivery',
    body: 'Pay at your doorstep with zero shipping cost and zero extra COD charges.',
  },
  {
    title: 'Human Support in 24h',
    body: 'Real assistance via email for order updates, replacements, and returns.',
  },
];

export default function HomePage() {
  const thighTrainer = PRODUCTS[0];
  const webShooter = PRODUCTS[1];

  const featuredReviews = [
    {
      review: THIGH_TRAINER_REVIEWS[0],
      productTitle: thighTrainer.title,
      productSlug: thighTrainer.slug,
      photo: '/reviews/tt-1.jpg',
    },
    {
      review: WEB_SHOOTER_REVIEWS[0],
      productTitle: webShooter.title,
      productSlug: webShooter.slug,
      photo: null,
    },
    {
      review: THIGH_TRAINER_REVIEWS[4],
      productTitle: thighTrainer.title,
      productSlug: thighTrainer.slug,
      photo: '/reviews/tt-2.jpg',
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. Editorial Hero */}
      <section className="relative bg-[#F7F8FA] border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-2xs text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </span>
              <span>4.8 Rated · Trusted Across India</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-slate-900 tracking-tight leading-[1.08]">
              Smart everyday finds,{' '}
              <span className="text-[#3F769A]">delivered honestly.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">
              Practical home fitness and interactive gear at fair prices — with free delivery,
              zero-fee Cash on Delivery, and 7-day easy replacement.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C3454] text-white text-sm font-bold hover:bg-[#152842] transition-colors shadow-sm"
              >
                Shop All Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/collections/bestsellers"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-bold hover:border-[#1C3454] transition-colors"
              >
                Explore Bestsellers
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                Free India Shipping
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                Cash on Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                7-Day Replacement
              </span>
            </div>
          </div>

          {/* Right: Editorial Lifestyle + Product Showcase */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <Link
              href={`/products/${thighTrainer.slug}`}
              className="col-span-7 group relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-lg transition-all min-h-[300px] sm:min-h-[380px]"
            >
              <img
                src="/products/thigh-trainer-lifestyle.jpg"
                alt={thighTrainer.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-3 bottom-3 bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 border border-slate-200/70 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#3F769A]">
                  Bestseller · {thighTrainer.category}
                </span>
                <p className="text-xs sm:text-sm font-bold text-slate-900 truncate mt-0.5">
                  {thighTrainer.title}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-extrabold text-[#1C3454]">
                    <FormattedPrice amountInr={thighTrainer.priceInr} />
                  </span>
                  <span className="text-[11px] font-semibold text-[#3F769A] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Shop <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>

            <div className="col-span-5 flex flex-col gap-4">
              <Link
                href={`/products/${webShooter.slug}`}
                className="group flex-1 relative rounded-3xl overflow-hidden bg-white border border-slate-200/80 shadow-sm hover:shadow-lg transition-all min-h-[180px]"
              >
                <img
                  src={webShooter.images[0].url}
                  alt={webShooter.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-2.5 bottom-2.5 bg-white/95 backdrop-blur-sm rounded-xl p-2.5 border border-slate-200/70 shadow-sm">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {webShooter.title}
                  </p>
                  <div className="flex items-baseline gap-1.5 mt-0.5">
                    <span className="text-xs font-extrabold text-[#1C3454]">
                      <FormattedPrice amountInr={webShooter.priceInr} />
                    </span>
                    {webShooter.compareAtPriceInr && (
                      <span className="text-[11px] text-slate-400 line-through">
                        <FormattedPrice amountInr={webShooter.compareAtPriceInr} />
                      </span>
                    )}
                  </div>
                </div>
              </Link>

              <div className="rounded-3xl bg-[#1C3454] text-white p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>FIRST ORDER OFFER</span>
                </div>
                <div className="mt-2">
                  <p className="text-sm font-extrabold leading-snug">
                    Flat {STORE_CONFIG.firstOrderDiscountPercent}% Off
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Use code <span className="font-bold text-white">{STORE_CONFIG.firstOrderCode}</span> at checkout
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Value Proposition Strip */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#1C3454] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900">Fast 3–6 Day Delivery</p>
              <p className="text-[11px] sm:text-xs text-slate-500">Free shipping across India</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#1C3454] flex items-center justify-center shrink-0">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900">Free Cash on Delivery</p>
              <p className="text-[11px] sm:text-xs text-slate-500">Zero extra COD charges</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#1C3454] flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900">7-Day Easy Returns</p>
              <p className="text-[11px] sm:text-xs text-slate-500">Quick replacement guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#1C3454] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-slate-900">Quality Checked</p>
              <p className="text-[11px] sm:text-xs text-slate-500">Inspected before dispatch</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Shop by Category */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#3F769A]">
              Browse Collections
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="text-sm font-semibold text-[#1C3454] hover:text-[#3F769A] inline-flex items-center gap-1"
          >
            View full catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group relative rounded-2xl overflow-hidden border border-slate-200/80 bg-[#F7F8FA] flex flex-col hover:border-slate-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={cat.image}
                  alt={cat.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#3F769A]">
                    {cat.eyebrow}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mt-1 group-hover:text-[#1C3454]">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1C3454] mt-4 group-hover:gap-2 transition-all">
                  Explore Collection <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="bg-[#F7F8FA] border-y border-slate-200/80 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#3F769A]">
                Customer Favorites
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
                Featured Products
              </h2>
            </div>
            <Link
              href="/collections/all"
              className="text-sm font-semibold text-[#1C3454] hover:text-[#3F769A] inline-flex items-center gap-1"
            >
              Shop all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Brand Value / Why winkbox */}
      <section className="bg-[#1C3454] text-white py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-bold uppercase tracking-widest">
              The winkbox Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Useful everyday gear. Zero inflated markups.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              We curate practical products people actually use daily — tested for build quality,
              priced fairly, and backed by transparent shipping timelines.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              {WHY_POINTS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <PackageCheck className="w-4 h-4 text-sky-300 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#1C3454] text-sm font-bold hover:bg-slate-100 transition-colors"
              >
                About winkbox <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <img
                src="/products/thigh-trainer-counter.jpg"
                alt="Digital rep counter close-up"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <img
                src="/products/web-shooter-howto.jpg"
                alt="Wrist web shooter demonstration"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <img
                src="/products/thigh-trainer-resistance.jpg"
                alt="Adjustable resistance dial"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-slate-800">
              <img
                src="/products/web-shooter-surfaces.jpg"
                alt="Suction darts sticking to smooth surfaces"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Verified Customer Reviews */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#3F769A]">
              Real Buyer Feedback
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Loved by Customers Across India
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F7F8FA] border border-slate-200 text-xs font-bold text-slate-800">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>4.8 / 5.0 Average Rating</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredReviews.map(({ review, productTitle, productSlug, photo }) => (
            <div
              key={review.id}
              className="bg-white border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-2xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <BadgeCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">{review.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    “{review.body}”
                  </p>
                </div>

                {photo && (
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                    <img
                      src={photo}
                      alt={`Customer photo by ${review.author}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-bold text-slate-900">{review.author}</p>
                  <p className="text-slate-400">{review.location}</p>
                </div>
                <Link
                  href={`/products/${productSlug}`}
                  className="font-semibold text-[#3F769A] hover:text-[#1C3454] truncate max-w-[140px]"
                >
                  {productTitle} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Bottom Promo / Help CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-[#F7F8FA] border border-slate-200/80 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3F769A]">
              First Order Perk
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Get {STORE_CONFIG.firstOrderDiscountPercent}% off with code{' '}
              <span className="text-[#1C3454] underline decoration-[#3F769A]/40">
                {STORE_CONFIG.firstOrderCode}
              </span>
            </h2>
            <p className="text-sm text-slate-600">
              Apply at checkout for instant savings. Order updates are sent directly on WhatsApp
              after you place your order.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/collections/all"
              className="px-6 py-3 rounded-full bg-[#1C3454] text-white text-sm font-bold hover:bg-[#152842] transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-bold hover:border-[#1C3454] transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
