'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand & Address */}
        <div className="space-y-4">
          <div className="bg-white inline-block px-3 py-1.5 rounded-lg">
            <img src="/logo-dark.png" alt="winkbox" className="h-6 w-auto" />
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            {STORE_CONFIG.tagline} Quality-checked everyday products with transparent delivery across India & worldwide.
          </p>
          <div className="space-y-2 text-xs text-slate-400">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#3F769A] shrink-0 mt-0.5" />
              <span>{STORE_CONFIG.businessAddress}</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#3F769A] shrink-0" />
              <a href={`mailto:${STORE_CONFIG.supportEmail}`} className="hover:text-white">
                {STORE_CONFIG.supportEmail}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#3F769A] shrink-0" />
              <a href={`tel:${STORE_CONFIG.supportPhone.replace(/\s+/g, '')}`} className="hover:text-white">
                {STORE_CONFIG.supportPhone}
              </a>
            </p>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
            Shop
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/collections/all" className="hover:text-white transition-colors">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/collections/bestsellers" className="hover:text-white transition-colors">
                Bestsellers
              </Link>
            </li>
            <li>
              <Link href="/collections/fitness" className="hover:text-white transition-colors">
                Fitness
              </Link>
            </li>
            <li>
              <Link href="/collections/toys-gadgets" className="hover:text-white transition-colors">
                Toys & Gadgets
              </Link>
            </li>
            <li>
              <Link href="/products/thigh-trainer" className="hover:text-white transition-colors">
                Thigh Trainer
              </Link>
            </li>
            <li>
              <Link href="/products/web-shooter" className="hover:text-white transition-colors">
                Web Shooter
              </Link>
            </li>
          </ul>
        </div>

        {/* Support & Policies */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
            Support & Policies
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About winkbox
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/policies/shipping" className="hover:text-white transition-colors">
                Shipping Policy
              </Link>
            </li>
            <li>
              <Link href="/policies/returns" className="hover:text-white transition-colors">
                Returns & Refunds
              </Link>
            </li>
            <li>
              <Link href="/policies/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/policies/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
            Stay Updated
          </h3>
          <p className="text-sm text-slate-400 mb-3">
            New product drops and store updates straight to your inbox.
          </p>
          {subscribed ? (
            <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium bg-emerald-950/50 border border-emerald-800 rounded-lg p-3">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Subscribed! Thanks for joining winkbox.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
              />
              <button
                type="submit"
                className="bg-[#3F769A] text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-[#336180] transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-slate-400">
            © 2026 {STORE_CONFIG.name}. All rights reserved.{' '}
            <span className="text-slate-500">· Operated by {STORE_CONFIG.legalName}</span>
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-slate-300 mr-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Payment Method:
            </span>
            <span className="px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200 font-medium">
              Cash on Delivery (COD)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
