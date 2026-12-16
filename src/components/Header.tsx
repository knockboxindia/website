'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Globe, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { href: '/collections/all', label: 'Shop All' },
  { href: '/collections/fitness', label: 'Fitness' },
  { href: '/collections/toys-gadgets', label: 'Toys & Gadgets' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

const POPULAR_SEARCHES = [
  { label: 'Thigh Trainer', href: '/products/thigh-trainer' },
  { label: 'Web Shooter', href: '/products/web-shooter' },
  { label: 'Bestsellers', href: '/collections/bestsellers' },
  { label: 'Fitness', href: '/collections/fitness' },
];

export function Header() {
  const { region, setRegion, countryFlag, cartCount, setCartOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const pathname = usePathname();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    setMobileMenuOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      {/* Running Ticker Tape Announcement Bar */}
      <div className="bg-[#1C3454] text-white text-[11px] sm:text-xs py-2 overflow-hidden font-medium tracking-wide">
        <div className="ticker-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex flex-row flex-nowrap items-center shrink-0">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  className="px-5 whitespace-nowrap shrink-0 inline-flex items-center gap-2.5"
                >
                  <span>Free Delivery</span>
                  <span className="text-white/45" aria-hidden="true">
                    •
                  </span>
                  <span>
                    {region === 'IN' ? 'Cash on Delivery Available' : 'Free Worldwide Shipping'}
                  </span>
                  <span className="text-white/45" aria-hidden="true">
                    •
                  </span>
                  <span>10% Off First Order: WINK10</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden p-2 -ml-2 text-slate-700 hover:text-[#1C3454]"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link href="/" className="flex items-center shrink-0" aria-label="winkbox home">
            <img
              src="/logo-dark.png"
              alt="winkbox"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-[13px] font-semibold">
          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors py-1 border-b-2 ${
                  isActive
                    ? 'text-[#1C3454] border-[#1C3454]'
                    : 'text-slate-600 border-transparent hover:text-[#1C3454]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Utilities */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setRegion(region === 'IN' ? 'GLOBAL' : 'IN')}
            title="Switch shipping region & currency"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-slate-200 text-xs font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <span>{region === 'IN' ? countryFlag || '🇮🇳' : '🌍'}</span>
            <span>{region === 'IN' ? 'IN · ₹' : 'Global · $'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search products"
            className="p-2 text-slate-600 hover:text-[#1C3454] rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-[#1C3454] text-slate-800 hover:text-white transition-colors text-xs font-semibold cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#3F769A] text-white text-[11px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {searchOpen && (
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-4">
          <div className="max-w-xl mx-auto space-y-2.5">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Thigh Trainer, Web Shooter, gifts..."
                autoFocus
                className="flex-1 bg-white border border-slate-300 rounded-full px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
              />
              <button
                type="submit"
                className="px-5 py-2 bg-[#1C3454] text-white text-sm font-semibold rounded-full hover:bg-[#152842] transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400 font-medium">Popular:</span>
              {POPULAR_SEARCHES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  className="px-2.5 py-1 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-[#1C3454] hover:text-[#1C3454] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col p-6">
            <div className="flex items-center justify-between pb-5 border-b border-slate-100">
              <img src="/logo-dark.png" alt="winkbox" className="h-6 w-auto" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-1 py-5 text-base font-semibold text-slate-800 flex-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-2.5 rounded-lg hover:bg-slate-50"
                >
                  {item.label}
                </Link>
              ))}
              <div className="border-t border-slate-100 my-3" />
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2.5 rounded-lg hover:bg-slate-50 text-sm font-medium text-slate-600"
              >
                Contact Support
              </Link>
              <Link
                href="/policies/returns"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2.5 rounded-lg hover:bg-slate-50 text-sm font-medium text-slate-600"
              >
                7-Day Returns
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setRegion(region === 'IN' ? 'GLOBAL' : 'IN')}
              className="mt-auto w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Globe className="w-4 h-4 text-[#3F769A]" />
              <span>Region: {region === 'IN' ? 'India (INR ₹)' : 'Global (USD $)'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
