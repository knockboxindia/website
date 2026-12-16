import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS, getAverageRating, getProductBySlug } from '@/data/products';
import { ProductTemplate } from '@/components/ProductTemplate';

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.title,
    description: product.benefits.join(' · '),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const { average, count } = getAverageRating(product);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images.map((i) => i.url),
    sku: product.variants?.[0]?.sku ?? product.id,
    brand: { '@type': 'Brand', name: 'winkbox' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.priceInr,
      availability:
        product.stockLevel === 0
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
    },
    ...(count > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: average,
            reviewCount: count,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductTemplate product={product} />
    </>
  );
}
