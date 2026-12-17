import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';

const POLICY_LINKS = [
  { href: '/policies/shipping', label: 'Shipping Policy' },
  { href: '/policies/returns', label: 'Returns & Refunds' },
  { href: '/policies/privacy', label: 'Privacy Policy' },
  { href: '/policies/terms', label: 'Terms of Service' },
];

export function PolicyShell({
  title,
  subtitle,
  activeHref,
  children,
}: {
  title: string;
  subtitle: string;
  activeHref: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FA] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-4">
          <nav className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-700">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-700 font-medium">{title}</span>
          </nav>

          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">{subtitle}</p>
            <p className="text-xs text-slate-400 mt-2">Last updated: December 17, 2026</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {POLICY_LINKS.map((link) => {
              const isActive = link.href === activeHref;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    isActive
                      ? 'bg-[#1C3454] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#1C3454]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        <div className="space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
          {children}
        </div>

        <div className="p-6 rounded-2xl bg-[#F7F8FA] border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#3F769A]" />
              Still have questions?
            </p>
            <p className="text-xs text-slate-600">
              Write to {STORE_CONFIG.supportEmail} — {STORE_CONFIG.responseCommitment}.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1C3454] text-white text-xs font-bold hover:bg-[#152842] transition-colors shrink-0"
          >
            Contact Support <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
