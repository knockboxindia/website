import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { THIGH_TRAINER_REVIEWS, WEB_SHOOTER_REVIEWS } from '@/data/reviews';
import { ProductCard } from '@/components/ProductCard';

export default function HomePage() {
  const thighTrainer = PRODUCTS[0];
  const webShooter = PRODUCTS[1];

  const featuredReviews = [
    {
      review: THIGH_TRAINER_REVIEWS[0],
      productTitle: thighTrainer.title,
      productSlug: thighTrainer.slug,
    },
    {
      review: WEB_SHOOTER_REVIEWS[0],
      productTitle: webShooter.title,
      productSlug: webShooter.slug,
    },
    {
      review: THIGH_TRAINER_REVIEWS[4],
      productTitle: thighTrainer.title,
      productSlug: thighTrainer.slug,
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. Brand Editorial Hero */}
      <section className="relative bg-gradient-to-b from-[#13263E] to-[#1C3454] text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-6 animate-enter">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-300/90">
              winkbox
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold text-white tracking-[-0.025em] leading-[1.06]">
              Everyday essentials, delivered honestly.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
              Thoughtful home fitness and interactive gear — with free shipping and zero-fee Cash
              on Delivery across India.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/collections/all"
                className="pressable inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#1C3454] text-sm font-bold hover:bg-slate-100 shadow-lg shadow-black/15"
              >
                Shop All
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/collections/bestsellers"
                className="pressable inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 hover:text-white"
              >
                Explore Bestsellers
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden bg-white/5 border border-white/10 shadow-2xl aspect-[16/10]">
              <img
                src="/home/hero-lifestyle.jpg"
                alt="winkbox curated everyday home and fitness essentials"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Products */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3F769A]">
              Collection
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-[-0.02em] mt-1">
              Featured Products
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="pressable text-sm font-semibold text-[#1C3454] hover:text-[#3F769A] inline-flex items-center gap-1"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. Editorial Spotlights */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16 sm:pb-24 space-y-16 sm:space-y-24">
        {/* Chapter 1: Fitness */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Link
              href={`/products/${thighTrainer.slug}`}
              className="pressable group block aspect-[4/3] rounded-3xl overflow-hidden bg-[#F7F8FA] border border-slate-200/70"
            >
              <img
                src="/home/spotlight-fitness.jpg"
                alt="Minimalist home workout setup"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
            </Link>
          </div>
          <div className="lg:col-span-6 lg:pl-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3F769A]">
              Home Fitness
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-[-0.02em] leading-[1.12]">
              Ten minutes a day, right in your living room.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-md">
              Built with a digital rep counter and 360° rotating pads, the Thigh Trainer makes
              consistent lower-body and arm toning effortless without bulky gym gear.
            </p>
            <div className="pt-1">
              <Link
                href={`/products/${thighTrainer.slug}`}
                className="pressable inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C3454] text-white text-sm font-bold hover:bg-[#152842]"
              >
                Shop Thigh Trainer <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Chapter 2: Play & Gifting */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-6 lg:pr-6 space-y-5 order-2 lg:order-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3F769A]">
              Gifts &amp; Play
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-[-0.02em] leading-[1.12]">
              Screen-free action that gets kids moving.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed max-w-md">
              Lightweight, battery-free, and fitted with soft natural-latex suction darts, the Hero
              Wrist Web Shooter turns any room or backyard into an adventure.
            </p>
            <div className="pt-1">
              <Link
                href={`/products/${webShooter.slug}`}
                className="pressable inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C3454] text-white text-sm font-bold hover:bg-[#152842]"
              >
                Shop Web Shooter <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <Link
              href={`/products/${webShooter.slug}`}
              className="pressable group block aspect-[4/3] rounded-3xl overflow-hidden bg-[#F7F8FA] border border-slate-200/70"
            >
              <img
                src="/home/spotlight-play.jpg"
                alt="Hero wrist web shooter in active play"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Quiet Brand Promise */}
      <section className="bg-[#F7F8FA] border-y border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 lg:pr-4 space-y-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3F769A]">
                Why winkbox
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-[-0.02em] leading-[1.1]">
                Built for daily use. Backed by honest service.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-md">
                Every unit is inspected before dispatch, shipped free across India, and supported
                by real people within 24 hours.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-slate-200">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#1C3454] tracking-tight">
                  3–6 Days
                </p>
                <p className="text-xs text-slate-500 mt-1">India delivery</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#1C3454] tracking-tight">
                  ₹0 Fee
                </p>
                <p className="text-xs text-slate-500 mt-1">Shipping &amp; COD</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#1C3454] tracking-tight">
                  7 Days
                </p>
                <p className="text-xs text-slate-500 mt-1">Easy replacement</p>
              </div>
            </div>

            <div>
              <Link
                href="/about"
                className="pressable inline-flex items-center gap-1.5 text-sm font-bold text-[#1C3454] hover:text-[#3F769A]"
              >
                Read our story <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-slate-200/70 shadow-sm">
              <img
                src="/products/thigh-trainer-counter.jpg"
                alt="Smart digital counter close-up"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Customer Reviews */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#3F769A]">
            Reviews
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-[-0.02em] mt-1">
            From Customers Across India
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {featuredReviews.map(({ review, productTitle, productSlug }) => (
            <div
              key={review.id}
              className="bg-white border border-slate-200/75 rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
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

                <div>
                  <h3 className="text-sm font-bold text-slate-900">{review.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    “{review.body}”
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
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
    </div>
  );
}
