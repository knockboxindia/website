'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const COOKIE_KEY = 'winkbox_cookie_consent_v1';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore
    }
  }, []);

  if (!visible) return null;

  const accept = (choice: 'all' | 'essential') => {
    try {
      localStorage.setItem(COOKIE_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40 bg-white border border-slate-200 shadow-xl rounded-2xl p-4 flex flex-col gap-3">
      <p className="text-xs text-slate-600 leading-relaxed">
        We use cookies to remember your cart, currency preference, and measure storefront performance. See our{' '}
        <Link href="/policies/privacy" className="underline text-[#1C3454] font-medium">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => accept('essential')}
          className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => accept('all')}
          className="px-3.5 py-1.5 text-xs font-semibold bg-[#1C3454] text-white rounded-lg hover:bg-[#152842]"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
