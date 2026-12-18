import { CurrencyCode, ProductCategory, TemplateSectionConfig } from '@/lib/types';

export const STORE_CONFIG = {
  name: 'winkbox',
  legalName: 'Sanskar Yadav',
  tagline: 'Smart everyday finds, delivered honestly.',
  supportEmail: 'support@winkbox.co',
  supportPhone: '+91 7828394797',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917828394797',
  prepaidDiscountPercent: 20,
  supportHours: 'Mon–Sat, 10:00 AM – 7:00 PM IST',
  responseCommitment: 'Replies within 24 hours',
  businessAddress: '82 A, Galaxy Homes, Indore, Madhya Pradesh 452020, India',
  grievanceOfficer: {
    name: 'Sanskar Yadav',
    email: 'support@winkbox.co',
    phone: '+91 7828394797',
  },
  jurisdiction: 'Indore, Madhya Pradesh, India',
  firstOrderCode: 'WINK10',
  firstOrderDiscountPercent: 10,
  // Flip to true once Cashfree / GoKwik is live to restore UPI, Cards, Netbanking & Wallets
  paymentGatewayEnabled: false,
  announcement: {
    indiaText: 'Free Delivery • Cash on Delivery available',
    globalText: 'Free Worldwide Shipping • 7-Day Easy Returns',
  },
  freeShippingThresholdInr: {
    IN: 0,
    GLOBAL: 0,
  },
  standardShippingInr: {
    IN: 0,
    GLOBAL: 0,
  },
};

export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; symbol: string; rateFromInr: number; label: string }
> = {
  INR: { code: 'INR', symbol: '₹', rateFromInr: 1, label: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', rateFromInr: 0.012, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rateFromInr: 0.011, label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rateFromInr: 0.0095, label: 'GBP (£)' },
};

export const CATEGORIES: Array<{
  slug: string;
  name: ProductCategory;
  description: string;
}> = [
    { slug: 'fitness', name: 'Fitness', description: 'At-home training gear built for daily consistency.' },
    { slug: 'toys-gadgets', name: 'Toys & Gadgets', description: 'Fun, interactive wrist launchers and gifts.' },
  ];

export const AUTOMATED_COLLECTIONS = [
  { slug: 'all', name: 'All Products', description: 'Currently featured products on winkbox.' },
  { slug: 'bestsellers', name: 'Bestsellers', description: 'Most popular finds on winkbox.' },
];

export const PRODUCT_TEMPLATE_SECTIONS: TemplateSectionConfig[] = [
  { id: 'breadcrumbs', label: 'Breadcrumbs', enabled: true },
  { id: 'gallery', label: 'Image Gallery', enabled: true },
  { id: 'header_meta', label: 'Title, Rating & Price', enabled: true },
  { id: 'variants_quantity', label: 'Variant & Quantity Selector', enabled: true },
  { id: 'add_to_cart', label: 'Add to Cart (Sticky Mobile)', enabled: true },
  { id: 'benefits', label: '3 Key Benefits', enabled: true },
  { id: 'trust_strip', label: 'Trust Strip', enabled: true },
  { id: 'shipping_returns', label: 'Shipping & Returns Summary', enabled: true },
  { id: 'description_specs', label: 'Description & Specs', enabled: true },
  { id: 'faq', label: 'Product FAQ', enabled: true },
  { id: 'reviews', label: 'Verified Customer Reviews', enabled: true },
  { id: 'bundles', label: 'Quantity Tiers & Bundles', enabled: true },
  { id: 'related_recent', label: 'Related & Recently Viewed', enabled: true },
];
