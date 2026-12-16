import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AUTOMATED_COLLECTIONS, CATEGORIES } from '@/config/store';
import { getCollectionProducts } from '@/data/products';
import { CollectionView } from '@/components/CollectionView';

function resolveCollectionMeta(slug: string) {
  const auto = AUTOMATED_COLLECTIONS.find((c) => c.slug === slug);
  if (auto) return auto;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (cat) return { slug: cat.slug, name: cat.name, description: cat.description };
  return null;
}

export async function generateStaticParams() {
  return [
    ...AUTOMATED_COLLECTIONS.map((c) => ({ slug: c.slug })),
    ...CATEGORIES.map((c) => ({ slug: c.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = resolveCollectionMeta(slug);
  if (!meta) return { title: 'Collection Not Found' };
  return { title: meta.name, description: meta.description };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = resolveCollectionMeta(slug);
  if (!meta) notFound();

  const products = getCollectionProducts(slug);
  return (
    <CollectionView
      slug={meta.slug}
      title={meta.name}
      description={meta.description}
      products={products}
    />
  );
}
