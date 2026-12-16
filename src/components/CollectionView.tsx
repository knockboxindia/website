'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Banknote, RotateCcw, SlidersHorizontal, Truck } from 'lucide-react';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const COLLECTION_TABS = [
  { slug: 'all', label: 'All Products' },
  { slug: 'bestsellers', label: 'Bestsellers' },
  { slug: 'fitness', label: 'Fitness' },
  { slug: 'toys-gadgets', label: 'Toys & Gadgets' },
];

export function CollectionView({
  slug,
  title,
  description,
  products,
}: {
  slug: string;
  title: string;
  description: string;
  products: Product[];
}) {
  const [sort, setSort] = useState<SortOption>('featured');

  const sorted = useMemo(() => {
    const copy = [...products];
    switch (sort) {
      case 'price-asc':
        return copy.sort((a, b) => a.priceInr - b.priceInr);
      case 'price-desc':
        return copy.sort((a, b) => b.priceInr - a.priceInr);
      case 'newest':
        return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      default:
        return copy;
    }
  }, [products, sort]);

  return (
    <div className="bg-white">
      {/* Collection Header Banner */}
      <section className="bg-[#F7F8FA] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-4">
          <nav className="flex items-center gap-2 text-xs text-slate-400">
            <Link href="/" className="hover:text-slate-700">
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-700 font-medium">{title}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {title}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-xl">
                {description}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {COLLECTION_TABS.map((tab) => {
                const active = tab.slug === slug;
                return (
                  <Link
                    key={tab.slug}
                    href={`/collections/${tab.slug}`}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                      active
                        ? 'bg-[#1C3454] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-[#1C3454]'
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar & Product Grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex items-center justify-between gap-4 pb-5 mb-7 border-b border-slate-100">
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Showing <span className="font-bold text-slate-900">{sorted.length}</span>{' '}
            {sorted.length === 1 ? 'product' : 'products'}
          </p>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400 hidden sm:block" />
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-white border border-slate-300 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

        {sorted.length === 0 ? (
          <div className="text-center py-16 bg-[#F7F8FA] rounded-3xl border border-slate-200/80 space-y-3">
            <p className="text-slate-600 text-sm font-medium">
              No products found in this collection yet.
            </p>
            <Link
              href="/collections/all"
              className="inline-block px-5 py-2.5 rounded-full bg-[#1C3454] text-white text-xs font-bold"
            >
              View All Products
            </Link>
          </div>
        ) : (
          <div
            className={`grid gap-6 sm:gap-8 ${
              sorted.length === 1
                ? 'max-w-md'
                : sorted.length === 2
                  ? 'md:grid-cols-2'
                  : 'sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {sorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Storefront Assurance Bar */}
        <div className="mt-14 pt-8 border-t border-slate-200/80 grid sm:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-600">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#3F769A] shrink-0" />
            <span>Free shipping across India · 3–6 business day delivery</span>
          </div>
          <div className="flex items-center gap-3">
            <Banknote className="w-5 h-5 text-[#3F769A] shrink-0" />
            <span>Free Cash on Delivery (zero extra COD charges)</span>
          </div>
          <div className="flex items-center gap-3">
            <RotateCcw className="w-5 h-5 text-[#3F769A] shrink-0" />
            <span>7-day easy replacement &amp; refund guarantee</span>
          </div>
        </div>
      </section>
    </div>
  );
}
