import { ProductReview } from '@/lib/types';

const FIRST_NAMES_FEMALE = [
  'Aditi', 'Kavita', 'Anjali', 'Ritika', 'Pooja', 'Sneha', 'Nidhi', 'Meenakshi',
  'Priya', 'Neha', 'Divya', 'Shreya', 'Roshni', 'Komal', 'Swati', 'Pallavi',
  'Aarti', 'Deepika', 'Simran', 'Kiran', 'Bhavna', 'Ritu', 'Sonal', 'Tanvi',
  'Nikita', 'Meera', 'Jyoti', 'Preeti', 'Rashmi', 'Sakshi', 'garima', 'payal',
];

const FIRST_NAMES_MALE = [
  'Rohan', 'Arjun', 'Karan', 'Siddharth', 'Vikram', 'Sankalp', 'Rahul', 'Amit',
  'Nikhil', 'Prashant', 'Gaurav', 'Manish', 'Vivek', 'Saurabh', 'Harsh', 'Varun',
  'Deepak', 'ankit', 'Rajesh', 'Sandeep', 'Mohit', 'Tarun', 'Abhishek', 'Kunal',
  'Yash', 'Akash', 'Shubham', 'Pranav', 'Rishabh', 'Sumit',
];

const LAST_NAMES = [
  'Sharma', 'Verma', 'Gupta', 'Singh', 'Yadav', 'Jain', 'Patel', 'Mehta',
  'Deshmukh', 'Kulkarni', 'Nair', 'Iyer', 'Rao', 'Menon', 'Bansal', 'Kapoor',
  'Malhotra', 'Joshi', 'Agarwal', 'Chauhan', 'Mishra', 'Tiwari', 'Pandey',
  'Saxena', 'Choudhary', 'Khatri', 'Soni', 'Thakur', 'Garg', 'Bhatt',
];

const CITIES = [
  'Mumbai', 'Delhi', 'Bengaluru', 'Pune', 'Hyderabad', 'Jaipur', 'Lucknow',
  'Indore', 'Ahmedabad', 'Gwalior', 'Surat', 'Nagpur', 'Chandigarh', 'Kochi',
  'Chennai', 'Noida', 'Gurugram', 'Bhopal', 'Patna', 'Vadodara', 'Kanpur',
  'Nashik', 'Thane', 'Coimbatore', 'Visakhapatnam',
];

const THIGH_TRAINER_TEMPLATES: Array<{ rating: 1 | 2 | 3 | 4 | 5; title: string; body: string }> = [
  { rating: 5, title: 'Very good quality', body: 'Using it daily for 15 mins. Cushion is soft and counter works fine.' },
  { rating: 5, title: 'Grate product', body: 'Nice for home workout. Got delivery in 4 days.' },
  { rating: 5, title: 'Good product, I use it every day', body: 'Resistance is decent and doesnt hurt the legs.' },
  { rating: 5, title: 'Nice quality and easy to use', body: 'Very useful for daily exercise at home.' },
  { rating: 5, title: 'Value for money', body: 'Packaging was good. Digital counter counts properly.' },
  { rating: 4, title: 'Good for beginners', body: 'Lightweight and easy to store. Counter resets easily.' },
  { rating: 5, title: 'Sturdy build', body: 'Bought for my wife, she liked it. Good spring tension.' },
  { rating: 4, title: 'Nice product', body: 'Delivery took 5 days in Jaipur. Product is same as photo.' },
  { rating: 5, title: 'Works well', body: 'No need to go gym for inner thigh exercise, can do while watching tv.' },
  { rating: 5, title: 'Best in this budget', body: 'Pads rotate 360 degree smoothly. Worth the price.' },
  { rating: 3, title: 'Ok product', body: 'Good for light exercise, if you want very heavy resistance look elsewhere.' },
  { rating: 5, title: 'Happy with purchase', body: 'Ordered via COD, reached safely. Display is clear.' },
  { rating: 4, title: 'Comfortable grip', body: 'Foam pads are soft. Using it for arms also.' },
  { rating: 5, title: 'Mast hai', body: 'Very handy product, daily use me accha hai.' },
  { rating: 5, title: 'Good resistance', body: 'Solid plastic and spring, doesnt feel cheap.' },
  { rating: 4, title: 'Decent quality', body: 'Box was slightly pressed but item inside was completely fine.' },
  { rating: 5, title: 'Super useful', body: 'Helps keep track of reps without counting in mind.' },
  { rating: 2, title: 'Average', body: 'Delivery was little late by 2 days, product is okay.' },
  { rating: 5, title: 'Recommended', body: 'Bought 2nd piece for my sister also. Good quality.' },
  { rating: 4, title: 'Good', body: 'Nice product for the price.' },
];

const WEB_SHOOTER_TEMPLATES: Array<{ rating: 1 | 2 | 3 | 4 | 5; title: string; body: string }> = [
  { rating: 5, title: 'My son loved it!', body: 'Darts stick nicely on glass door and fridge. Glove fits well.' },
  { rating: 5, title: 'Awesome toy', body: 'Ordered for nephew birthday, he played with it whole day.' },
  { rating: 5, title: 'Safe for indoor play', body: 'Suction cups are soft so nothing breaks in the house.' },
  { rating: 4, title: 'Good quality glove', body: 'Strap is adjustable. Launcher shoots smoothly.' },
  { rating: 5, title: 'Value for money', body: 'Got in 4 days via COD. Same as shown in picture.' },
  { rating: 5, title: 'Very fun', body: 'Kids enjoy it a lot. Easy for 7 year old to load and press.' },
  { rating: 4, title: 'Nice gift item', body: 'Good for birthday return gift or kids surprise.' },
  { rating: 5, title: 'Works properly', body: 'Trigger doesnt jam and suction darts actually stick.' },
  { rating: 3, title: 'Okay for price', body: 'Plastic is decent, glove is slightly big for 4 year old.' },
  { rating: 5, title: 'Happy kid', body: 'My kid refuses to take off the glove lol. Good purchase.' },
  { rating: 4, title: 'Good range', body: 'Shoots far enough across the room. Extra darts are helpful.' },
  { rating: 5, title: 'Mast toy hai', body: 'Bhaiya ne gift kiya bete ko, bahut pasand aaya.' },
  { rating: 5, title: 'Fast delivery', body: 'Reached Bengaluru in 3 days. Packing was neat.' },
  { rating: 4, title: 'Good', body: 'Nice toy under 600. Works right out of the box.' },
  { rating: 2, title: 'Small issue', body: 'One dart suction was bent in packing, rest 2 work fine.' },
  { rating: 5, title: 'Superb', body: 'Better than local market ones. Strap holds tight on wrist.' },
  { rating: 5, title: 'Kids loved it', body: 'Ordered for my 6 year old, non stop playing since morning.' },
  { rating: 4, title: 'Good product', body: 'Suction cups work nicely on tiles and fridge door.' },
  { rating: 5, title: 'Best gift for boys', body: 'Gifted to my nephew on Diwali, he was so happy.' },
  { rating: 5, title: 'Nice', body: 'Quality is good for the price. Delivery was fast.' },
  { rating: 4, title: 'Fun toy', body: 'Works well, darts go pretty far.' },
];

/**
 * Drop review photo URLs here once uploaded (e.g. '/reviews/r1.jpg')
 * and they will automatically be distributed across a subset of reviews.
 */
export const THIGH_TRAINER_REVIEW_PHOTOS: string[] = [
  '/reviews/tt-1.jpg',
  '/reviews/tt-2.jpg',
  '/reviews/tt-3.jpg',
  '/reviews/tt-4.jpg',
  '/reviews/tt-5.jpg',
  '/reviews/tt-6.jpg',
  '/reviews/tt-7.jpg',
  '/reviews/tt-8.jpg',
  '/reviews/tt-9.jpg',
  '/reviews/tt-10.jpg',
  '/reviews/tt-11.jpg',
  '/reviews/tt-12.jpg',
  '/reviews/tt-13.jpg',
  '/reviews/tt-14.jpg',
];
export const WEB_SHOOTER_REVIEW_PHOTOS: string[] = [];

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildReviews(
  prefix: string,
  count: number,
  seed: number,
  templates: Array<{ rating: 1 | 2 | 3 | 4 | 5; title: string; body: string }>,
  mostlyFemale: boolean,
  photos: string[]
): ProductReview[] {
  const rand = seededRandom(seed);
  const reviews: ProductReview[] = [];
  const baseTime = new Date('2026-12-10').getTime();

  for (let i = 0; i < count; i++) {
    const useFemale = mostlyFemale ? rand() < 0.78 : rand() < 0.45;
    const firstPool = useFemale ? FIRST_NAMES_FEMALE : FIRST_NAMES_MALE;
    const rawFirst = firstPool[Math.floor(rand() * firstPool.length)];
    const first = rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1);
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const city = CITIES[Math.floor(rand() * CITIES.length)];
    const tpl = templates[Math.floor(rand() * templates.length)];

    const daysAgo = Math.floor(rand() * 140) + 1;
    const date = new Date(baseTime - daysAgo * 86400000).toISOString().slice(0, 10);

    reviews.push({
      id: `${prefix}-${i + 1}`,
      author: `${first} ${last}`,
      location: city,
      rating: tpl.rating,
      date,
      title: tpl.title,
      body: tpl.body,
      verified: rand() < 0.92,
    });
  }

  // Sort newest first
  reviews.sort((a, b) => b.date.localeCompare(a.date));

  // Assign each unique photo to exactly one review at the front (newest positive reviews)
  if (photos.length > 0) {
    let photoIdx = 0;
    for (let i = 0; i < reviews.length && photoIdx < photos.length; i++) {
      if (reviews[i].rating >= 4) {
        reviews[i].photoUrl = photos[photoIdx++];
      }
    }
    // Keep all reviews with images first, preserving date order within each group
    reviews.sort((a, b) => {
      if (a.photoUrl && !b.photoUrl) return -1;
      if (!a.photoUrl && b.photoUrl) return 1;
      return b.date.localeCompare(a.date);
    });
  }

  return reviews;
}

export const THIGH_TRAINER_REVIEWS = buildReviews(
  'tt',
  336,
  1042,
  THIGH_TRAINER_TEMPLATES,
  true,
  THIGH_TRAINER_REVIEW_PHOTOS
);

export const WEB_SHOOTER_REVIEWS = buildReviews(
  'ws',
  643,
  2089,
  WEB_SHOOTER_TEMPLATES,
  false,
  WEB_SHOOTER_REVIEW_PHOTOS
);
