import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Banknote,
  Clock,
  Mail,
  MapPin,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';

export const metadata = {
  title: 'About Us',
  description:
    'Learn about winkbox — curated everyday home fitness and interactive products with fast India dispatch and transparent policies.',
};

const PILLARS = [
  {
    icon: PackageCheck,
    title: 'Quality-Checked',
    body: 'Every product is inspected for build quality, finish, and completeness before dispatch.',
  },
  {
    icon: Truck,
    title: 'Fast Domestic Dispatch',
    body: 'India orders ship within 1–2 business days for 3–6 day delivery across major cities.',
  },
  {
    icon: Banknote,
    title: 'Free Shipping & COD',
    body: 'Free delivery across India with Cash on Delivery and zero extra COD charges.',
  },
  {
    icon: RotateCcw,
    title: '7-Day Easy Replacement',
    body: 'If something arrives damaged or defective, our support team sorts it out quickly.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F7F8FA] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-4">
          <nav className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-700">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-700 font-medium">About Us</span>
          </nav>

          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#3F769A]">
            Our Story
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight max-w-3xl leading-[1.1]">
            Practical everyday finds, delivered honestly.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            <strong>winkbox</strong> was built around a straightforward idea: useful products
            shouldn’t come with inflated brand markups or vague shipping promises.
          </p>
        </div>
      </section>

      {/* 4 Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F7F8FA] border border-slate-200/80 text-[#1C3454] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F7F8FA] rounded-3xl p-6 sm:p-10 border border-slate-200/80">
          <div className="lg:col-span-5 aspect-square rounded-2xl overflow-hidden bg-white border border-slate-200/70">
            <img
              src="/products/thigh-trainer-lifestyle.jpg"
              alt="winkbox everyday fitness product in use"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3F769A]">
              How We Curate
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Fewer products, vetted properly.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Instead of listing thousands of unverified items, we focus on a tight catalog of
              high-utility finds across home fitness, interactive gifts, and daily essentials.
              Operated by <strong>{STORE_CONFIG.legalName}</strong>, India orders are dispatched
              domestically for 3–6 business day delivery with free shipping and Cash on Delivery
              (zero COD fee), while international orders ship with free global delivery.
            </p>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-2.5 text-sm text-slate-700">
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#3F769A] shrink-0" />
                <span>
                  <strong>Support:</strong>{' '}
                  <a
                    href={`mailto:${STORE_CONFIG.supportEmail}`}
                    className="text-[#1C3454] hover:underline"
                  >
                    {STORE_CONFIG.supportEmail}
                  </a>{' '}
                  · {STORE_CONFIG.supportPhone}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#3F769A] shrink-0" />
                <span>
                  <strong>Hours:</strong> {STORE_CONFIG.supportHours} ({STORE_CONFIG.responseCommitment})
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#3F769A] shrink-0 mt-0.5" />
                <span>
                  <strong>Business Address:</strong> {STORE_CONFIG.legalName},{' '}
                  {STORE_CONFIG.businessAddress}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>7-Day Return &amp; Replacement Policy (unboxing video required for defects)</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C3454] text-white text-sm font-bold hover:bg-[#152842] transition-colors"
              >
                Shop All Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-300 text-slate-800 text-sm font-bold hover:border-[#1C3454] transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
