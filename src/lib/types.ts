export type RegionCode = 'IN' | 'GLOBAL';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';

export type ProductCategory = 'Fitness' | 'Toys & Gadgets';

export interface ProductVariant {
  id: string;
  label: string;
  colorHex?: string;
  priceInr?: number;
  compareAtPriceInr?: number;
  stockLevel?: number;
  sku: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  photoUrl?: string;
}

export interface ProductFulfillment {
  indiaSupplier: 'DeoDap' | 'Local';
  indiaSku: string;
  indiaSupplierUrl: string;
  indiaCostInr: number;
  indiaLeadTime: string;
  globalSupplier: 'AliExpress';
  globalSupplierUrl: string;
  globalCostUsd: number;
  globalLeadTime: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  type: 'hero' | 'lifestyle' | 'detail' | 'scale' | 'packaging';
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  priceInr: number;
  compareAtPriceInr?: number;
  images: ProductImage[];
  benefits: [string, string, string];
  description: string;
  editorialBlocks?: Array<{
    image: string;
    alt: string;
    eyebrow: string;
    title: string;
    body: string;
  }>;
  specs: Array<{ label: string; value: string }>;
  keyFeatures?: Array<{ title: string; body: string }>;
  faq: ProductFAQ[];
  shippingEstimate: {
    india: string;
    global: string;
  };
  variants?: ProductVariant[];
  tags: string[];
  fulfillment: ProductFulfillment;
  stockLevel?: number;
  salesRank?: number;
  createdAt: string;
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  variantId?: string;
  variantLabel?: string;
  priceInr: number;
  compareAtPriceInr?: number;
  image: string;
  quantity: number;
}

export type TemplateSectionId =
  | 'breadcrumbs'
  | 'gallery'
  | 'header_meta'
  | 'variants_quantity'
  | 'add_to_cart'
  | 'benefits'
  | 'trust_strip'
  | 'shipping_returns'
  | 'description_specs'
  | 'faq'
  | 'reviews'
  | 'bundles'
  | 'related_recent';

export interface TemplateSectionConfig {
  id: TemplateSectionId;
  label: string;
  enabled: boolean;
}
