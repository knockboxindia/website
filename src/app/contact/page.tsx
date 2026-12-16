'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState('Order Status & Tracking');

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F7F8FA] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-3">
          <nav className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-700">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-700 font-medium">Contact Support</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            We’re here to help
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl">
            Questions about an order, delivery window, or replacement? Reach out and our team
            will reply within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid lg:grid-cols-12 gap-10">
        {/* Left: Support Info & Self-Service */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl border border-slate-200/80 bg-white space-y-4">
            <h2 className="text-base font-bold text-slate-900">Direct Support</h2>
            <div className="space-y-3.5 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#3F769A] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Email</p>
                  <a
                    href={`mailto:${STORE_CONFIG.supportEmail}`}
                    className="font-semibold text-[#1C3454] hover:underline"
                  >
                    {STORE_CONFIG.supportEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#3F769A] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${STORE_CONFIG.supportPhone.replace(/\s+/g, '')}`}
                    className="font-semibold text-[#1C3454] hover:underline"
                  >
                    {STORE_CONFIG.supportPhone}
                  </a>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Order tracking updates are sent on WhatsApp after order placement.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#3F769A] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">Support Hours</p>
                  <p className="font-medium text-slate-800">{STORE_CONFIG.supportHours}</p>
                  <p className="text-xs text-emerald-700 font-semibold mt-0.5">
                    {STORE_CONFIG.responseCommitment}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#3F769A] shrink-0 mt-1" />
                <div>
                  <p className="text-xs text-slate-400 font-medium">
                    Registered Office &amp; Grievance Officer
                  </p>
                  <p className="font-medium text-slate-800">
                    {STORE_CONFIG.legalName} · {STORE_CONFIG.businessAddress}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Grievance Officer: {STORE_CONFIG.grievanceOfficer.name} (
                    {STORE_CONFIG.grievanceOfficer.phone})
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200/80 bg-[#F7F8FA] space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Quick Self-Service
            </h2>
            <div className="space-y-2 text-sm">
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  'Hi winkbox, I need help with my order.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/80 hover:border-[#1C3454] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 font-semibold text-slate-800">
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  Order Updates on WhatsApp
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>
              <Link
                href="/policies/returns"
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/80 hover:border-[#1C3454] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 font-semibold text-slate-800">
                  <RotateCcw className="w-4 h-4 text-[#3F769A]" />
                  7-Day Returns &amp; Refunds
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
              <Link
                href="/policies/shipping"
                className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200/80 hover:border-[#1C3454] transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 font-semibold text-slate-800">
                  <Truck className="w-4 h-4 text-[#3F769A]" />
                  Shipping &amp; Delivery Windows
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white shadow-2xs">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">Message Received</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thanks for reaching out about <strong>{topic}</strong>. Our support team has
                  logged your inquiry and will reply to your email within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:border-[#1C3454] cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-5"
              >
                <h2 className="text-lg font-extrabold text-slate-900">Send us a message</h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aarav Sharma"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">Topic</label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
                    >
                      <option>Order Status &amp; Tracking</option>
                      <option>Return or Replacement</option>
                      <option>Product Question</option>
                      <option>Payment / COD Inquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Order ID (optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. WB-10482"
                      className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700">Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Share any details that will help us assist you faster..."
                    className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#1C3454] text-white text-sm font-bold hover:bg-[#152842] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
