import React, { Suspense } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { PRODUCTS, searchProducts } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';

export const metadata = {
  title: 'Search',
};

const SUGGESTIONS = ['Thigh Trainer', 'Web Shooter', 'Fitness', 'Toys'];

async function SearchResults({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = '' } = await searchParams;
  const results = searchProducts(q);

  return (
    <div className="space-y-8">
      {/* Search Header */}
      <div className="bg-[#F7F8FA] border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {q ? `Search results for “${q}”` : 'Search winkbox'}
          </h1>
          <p className="text-sm text-slate-500">
            {results.length} {results.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        <form action="/search" method="GET" className="flex flex-col sm:flex-row gap-2.5 max-w-2xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search products, categories, or features..."
              className="w-full bg-white border border-slate-300 rounded-full pl-11 pr-4 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#3F769A]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#1C3454] hover:bg-[#152842] text-white text-sm font-bold rounded-full transition-colors cursor-pointer"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-medium">Try:</span>
          {SUGGESTIONS.map((term) => (
            <Link
              key={term}
              href={`/search?q=${encodeURIComponent(term)}`}
              className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-[#1C3454] hover:text-[#1C3454] transition-colors"
            >
              {term}
            </Link>
          ))}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="space-y-8">
          <div className="p-8 rounded-3xl border border-slate-200 bg-white text-center space-y-3">
            <p className="text-base font-bold text-slate-900">
              No matching products found for “{q}”
            </p>
            <p className="text-sm text-slate-500">
              Check your spelling or explore our current bestsellers below.
            </p>
            <Link
              href="/collections/all"
              className="inline-block px-6 py-2.5 bg-[#1C3454] text-white text-sm font-bold rounded-full hover:bg-[#152842] transition-colors"
            >
              Browse All Products
            </Link>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-extrabold text-slate-900">Popular on winkbox</h2>
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          className={`grid gap-6 sm:gap-8 ${
            results.length === 1
              ? 'max-w-md'
              : results.length === 2
                ? 'md:grid-cols-2'
                : 'sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Suspense fallback={<div className="text-sm text-slate-500">Searching...</div>}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
