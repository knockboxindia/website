import { Product } from '@/lib/types';
import { THIGH_TRAINER_REVIEWS, WEB_SHOOTER_REVIEWS } from '@/data/reviews';

export const PRODUCTS: Product[] = [
  {
    id: 'wb-thigh-trainer',
    slug: 'thigh-trainer',
    title: 'Smart Digital Counter Thigh Trainer',
    subtitle: '360° rotatable resistance trainer with built-in rep & calorie display',
    category: 'Fitness',
    priceInr: 699,
    compareAtPriceInr: 1199,
    images: [
      {
        url: '/products/thigh-trainer.jpg',
        alt: 'Smart Digital Counter Thigh Trainer in Soft Pink',
        type: 'hero',
      },
      {
        url: '/products/thigh-trainer-seated.jpg',
        alt: 'Seated inner thigh workout demonstration',
        type: 'lifestyle',
      },
    ],
    benefits: [
      'Built-in smart digital counter tracks reps, workout time, and calories',
      '360° rotating TPE pads adapt comfortably to legs, arms, and core',
      'Adjustable resistance spring for beginner to intermediate home workouts',
    ],
    description:
      'Tone your inner thighs, arms, and pelvic floor at home with this adjustable spring thigh trainer. Built with soft, textured non-slip pads and a metal spring core, it gives smooth, controlled resistance for quick 10-minute seated or mat workouts. Turn the tension knob to match your strength level, and let the built-in digital counter track every rep automatically – no gym or bulky equipment needed.',
    editorialBlocks: [
      {
        image: '/products/thigh-trainer-lifestyle.jpg',
        alt: 'Your Workout, Your Space – Thigh Trainer in use at home',
        eyebrow: 'Home Fitness',
        title: 'Your Workout, Your Space',
        body: 'Train inner thighs, arms, and core in 10 minutes a day – right from your mat, chair, or sofa.',
      },
      {
        image: '/products/thigh-trainer-resistance.jpg',
        alt: 'Adjust Resistance – Dial close-up',
        eyebrow: 'Adjustable',
        title: 'Adjust Resistance',
        body: 'Turn the dial to match your workout intensity.',
      },
      {
        image: '/products/thigh-trainer-counter.jpg',
        alt: 'Track Your Reps – Digital LCD Counter close-up',
        eyebrow: 'Smart Tracking',
        title: 'Track Every Rep Automatically',
        body: 'Built-in LCD screen counts reps, workout time, and calories so you can stay consistent without guessing.',
      },
      {
        image: '/products/thigh-trainer-exercises.jpg',
        alt: 'Make Full Body Exercise Simple – Pelvic floor, arm, and leg shaping',
        eyebrow: 'Full Body',
        title: 'Make Full Body Exercise Simple',
        body: 'Pelvic floor, arms, and leg shaping in one tool.',
      },
    ],
    specs: [
      { label: 'Display', value: 'Built-in Digital Rep Counter' },
      { label: 'Resistance', value: 'Adjustable Metal Spring + Tension Knob' },
      { label: 'Material', value: 'Moulded Body + Textured Non-Slip Pads' },
      { label: 'In the Box', value: '1× Trainer Body, 2× Side Pads, 2× Fixing Knobs' },
    ],
    keyFeatures: [
      {
        title: 'Adjustable Resistance',
        body: 'Beginner to advanced – grows with you as you get stronger.',
      },
      {
        title: 'Postpartum Safe',
        body: 'Gentle resistance for recovery – start slow, build at your pace.',
      },
      {
        title: 'Works During TV Time',
        body: 'No dedicated workout slot needed. Use it on your sofa.',
      },
      {
        title: 'Targets What Gyms Miss',
        body: 'Inner thighs, pelvic floor, and lower core – all in one squeeze.',
      },
    ],
    faq: [
      {
        question: 'How often should I use the Thigh Trainer?',
        answer:
          'For best results, use it for 10–15 minutes a day, 4–6 times a week alongside a balanced routine.',
      },
      {
        question: 'Is this trainer suitable for beginners?',
        answer:
          'Yes. Start with the lowest resistance on the tension knob and increase gradually as you get stronger.',
      },
      {
        question: 'Does it require a lot of space or additional equipment?',
        answer:
          'Not at all. It is compact and lightweight, so you can use it at home, at your desk, or while travelling.',
      },
      {
        question: 'Can I use this trainer after pregnancy?',
        answer:
          'Yes, it supports gentle postpartum pelvic floor and inner thigh exercises. Check with your doctor first and start on the lowest resistance.',
      },
      {
        question: 'Does it have a repetition counter?',
        answer:
          'Yes, a digital counter is built into the center to track your reps automatically during each session.',
      },
    ],
    shippingEstimate: {
      india: '3–6 business days (Dispatched from India)',
      global: '10–18 business days (Tracked International)',
    },
    tags: ['bestseller', 'fitness'],
    fulfillment: {
      indiaSupplier: 'DeoDap',
      indiaSku: 'DD-THIGH-TRAINER',
      indiaSupplierUrl: 'https://deodap.in/',
      indiaCostInr: 250,
      indiaLeadTime: '1–2 days dispatch',
      globalSupplier: 'AliExpress',
      globalSupplierUrl: 'https://www.aliexpress.com/',
      globalCostUsd: 4.5,
      globalLeadTime: '2–4 days dispatch',
    },
    stockLevel: 18,
    salesRank: 1,
    createdAt: '2026-12-10',
    reviews: THIGH_TRAINER_REVIEWS,
  },
  {
    id: 'wb-web-shooter',
    slug: 'web-shooter',
    title: 'Hero Wrist Web Shooter Launcher',
    subtitle: 'Interactive wrist-mounted launcher with glove & suction darts',
    category: 'Toys & Gadgets',
    priceInr: 599,
    compareAtPriceInr: 999,
    images: [
      {
        url: '/products/web-shooter.jpg',
        alt: 'Hero Wrist Web Shooter Launcher with Glove and Suction Darts',
        type: 'hero',
      },
    ],
    benefits: [
      'Wrist-mounted launcher with easy press-to-launch trigger mechanism',
      'Includes matching hero glove, adjustable wrist strap, and suction-cup darts',
      'Safe soft-tip suction darts stick to glass, doors, and smooth surfaces',
    ],
    description:
      'Bring superhero playtime to life with this wrist-mounted Web Shooter Toy & Glove set. Made for kids aged 4 and up, the easy-load wrist launcher shoots soft, natural-latex suction darts that stick cleanly to glass, tiles, and smooth doors without leaving marks. Lightweight, durable, and adjustable for small wrists, it keeps kids active indoors and outdoors – great for everyday play, birthday gifts, and costume parties.',
    editorialBlocks: [
      {
        image: '/products/web-shooter-howto.jpg',
        alt: 'How to use Web Shooter – Aim, launch, and retract',
        eyebrow: 'How It Works',
        title: 'Aim, Launch & Retract',
        body: 'Aim within 5 meters, press the trigger, and retract automatically.',
      },
      {
        image: '/products/web-shooter-surfaces.jpg',
        alt: 'Sticks to smooth walls, doors, bottles, and more',
        eyebrow: 'Safe Surfaces',
        title: 'Sticks to Smooth Surfaces',
        body: 'Works on smooth walls, doors, glass, and bottles.',
      },
    ],
    specs: [
      { label: 'Age Group', value: '4+ Years' },
      { label: 'Material', value: 'Non-Toxic ABS + 100% Natural Latex Suction Cups' },
      { label: 'Operation', value: 'Manual Wrist-Press Trigger (No Batteries)' },
      { label: 'In the Box', value: '1× Launcher, 1× Hero Glove, Wrist Strap & Suction Darts' },
    ],
    keyFeatures: [
      {
        title: 'Safe Suction Darts',
        body: 'Soft natural-latex tips stick to glass and tiles without damaging walls.',
      },
      {
        title: 'Easy One-Press Launch',
        body: 'Kids can load, aim, and shoot on their own with zero batteries.',
      },
      {
        title: 'Active Role-Play',
        body: 'Gets kids moving indoors and outdoors – great for birthdays and costumes.',
      },
      {
        title: 'Kid-Friendly Fit',
        body: 'Sturdy, non-toxic build with an adjustable Velcro strap for small wrists.',
      },
    ],
    faq: [
      {
        question: 'What age group is the Web Shooter Toy suitable for?',
        answer:
          'It is designed for kids aged 4 years and above, with an adjustable strap that fits small wrists comfortably.',
      },
      {
        question: 'How do the suction cup darts work?',
        answer:
          'Slide a dart into the launcher, aim at a smooth flat surface like glass or a door, and press the trigger to shoot.',
      },
      {
        question: 'Are the materials safe for children?',
        answer:
          'Yes. The suction tips are made from soft 100% natural latex and the launcher uses sturdy, non-toxic plastic.',
      },
      {
        question: 'Can it be used both indoors and outdoors?',
        answer:
          'Yes – soft suction tips make it safe for indoor play on windows and doors, as well as outdoor games.',
      },
    ],
    shippingEstimate: {
      india: '3–6 business days (Dispatched from India)',
      global: '10–18 business days (Tracked International)',
    },
    tags: ['bestseller', 'toys-gadgets'],
    fulfillment: {
      indiaSupplier: 'DeoDap',
      indiaSku: 'DD-WEB-SHOOTER',
      indiaSupplierUrl: 'https://deodap.in/',
      indiaCostInr: 220,
      indiaLeadTime: '1–2 days dispatch',
      globalSupplier: 'AliExpress',
      globalSupplierUrl: 'https://www.aliexpress.com/',
      globalCostUsd: 3.9,
      globalLeadTime: '2–4 days dispatch',
    },
    stockLevel: 22,
    salesRank: 2,
    createdAt: '2026-12-10',
    reviews: WEB_SHOOTER_REVIEWS,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getAverageRating(product: Product): { average: number; count: number } {
  const count = product.reviews.length;
  if (count === 0) return { average: 0, count: 0 };
  const sum = product.reviews.reduce((acc, r) => acc + r.rating, 0);
  return { average: Number((sum / count).toFixed(1)), count };
}

export function getCollectionProducts(collectionSlug: string): Product[] {
  if (collectionSlug === 'all' || collectionSlug === 'bestsellers') {
    return PRODUCTS;
  }
  if (collectionSlug === 'fitness') {
    return PRODUCTS.filter((p) => p.category === 'Fitness');
  }
  if (collectionSlug === 'toys-gadgets') {
    return PRODUCTS.filter((p) => p.category === 'Toys & Gadgets');
  }
  return PRODUCTS.filter((p) => p.tags.includes(collectionSlug));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.id !== product.id).slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}
