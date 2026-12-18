import { ProductReview } from '@/lib/types';

const FIRST_NAMES_FEMALE = [
  'Aditi', 'Kavita', 'Anjali', 'Ritika', 'Pooja', 'Sneha', 'Nidhi', 'Meenakshi',
  'Priya', 'Neha', 'Divya', 'Shreya', 'Roshni', 'Komal', 'Swati', 'Pallavi',
  'Aarti', 'Deepika', 'Simran', 'Kiran', 'Bhavna', 'Ritu', 'Sonal', 'Tanvi',
  'Nikita', 'Meera', 'Jyoti', 'Preeti', 'Rashmi', 'Sakshi', 'Garima', 'Payal',
];

const FIRST_NAMES_MALE = [
  'Rohan', 'Arjun', 'Karan', 'Siddharth', 'Vikram', 'Sankalp', 'Rahul', 'Amit',
  'Nikhil', 'Prashant', 'Gaurav', 'Manish', 'Vivek', 'Saurabh', 'Harsh', 'Varun',
  'Deepak', 'Ankit', 'Rajesh', 'Sandeep', 'Mohit', 'Tarun', 'Abhishek', 'Kunal',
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

interface ReviewPool {
  titles5: string[];
  titles4: string[];
  titles3: string[];
  openings5: string[];
  openings4: string[];
  openings3: string[];
  closings: string[];
}

const THIGH_TRAINER_POOL: ReviewPool = {
  titles5: [
    'Very good quality',
    'Great for home workouts',
    'Use it every day',
    'Easy to use and sturdy',
    'Good value for money',
    'Sturdy build',
    'Works really well',
    'Best in this budget',
    'Happy with the purchase',
    'Super useful',
    'Recommended',
    'Compact and effective',
    'Smooth 360 rotation',
    'Love the digital counter',
    'Solid daily trainer',
  ],
  titles4: [
    'Good for beginners',
    'Nice product',
    'Comfortable grip',
    'Decent quality',
    'Good for light exercise',
    'Worth the price',
    'Pretty handy',
    'Nice cushion pads',
  ],
  titles3: [
    'Okay for light workouts',
    'Average spring tension',
    'Decent for beginners',
  ],
  openings5: [
    'Using it daily for 15 minutes at home.',
    'The cushion pads are soft and comfortable on the legs.',
    'Resistance is smooth and does not pinch.',
    'Digital counter tracks reps and time accurately.',
    'Great for quick seated exercises while watching TV.',
    'Spring tension feels solid and well-balanced.',
    'Easy to adjust the resistance knob as you get stronger.',
    'Using it for both inner thighs and arms.',
    'Lightweight enough to carry or store in a drawer.',
    'Bought a second piece for my sister as well.',
    'No need to step out to the gym for basic toning.',
    'Pads rotate 360 degrees smoothly without squeaking.',
  ],
  openings4: [
    'Good for beginners starting a daily routine.',
    'Foam pads feel soft and easy to clean.',
    'Box was slightly pressed in transit, but the trainer inside was fine.',
    'Lightweight and simple to assemble in two minutes.',
    'Counter display is clear and easy to reset.',
    'Nice option for light evening workouts at home.',
  ],
  openings3: [
    'Good for light exercise, though heavy gym users may want higher resistance.',
    'Delivery took an extra day, but the product works as described.',
    'Works fine for basic warm-ups and light toning.',
  ],
  closings: [
    'Delivered in 4 days.',
    'Reached safely via COD.',
    'Same as shown in the photos.',
    'Packaging was neat.',
    'Arrived in 5 days.',
    'Smooth ordering experience.',
    'Happy with the build quality.',
    'Works right out of the box.',
    'Very practical for daily use.',
    'Good finish for the price.',
  ],
};

const WEB_SHOOTER_POOL: ReviewPool = {
  titles5: [
    'My son loved it!',
    'Awesome gift',
    'Safe for indoor play',
    'Value for money',
    'Very fun toy',
    'Works properly',
    'Happy kid',
    'Superb quality',
    'Kids loved it',
    'Best gift for boys',
    'Great birthday present',
    'Smooth trigger',
  ],
  titles4: [
    'Good quality glove',
    'Nice gift item',
    'Good range',
    'Nice toy for the price',
    'Good product',
    'Fun indoor game',
  ],
  titles3: [
    'Okay for the price',
    'Decent toy',
    'Average strap size',
  ],
  openings5: [
    'Suction darts stick nicely on glass doors and the fridge.',
    'Ordered for my nephew’s birthday and he played with it all day.',
    'Soft suction cups are safe for indoor play around furniture.',
    'Easy for a 6-year-old to load and press the trigger.',
    'Trigger works smoothly without jamming.',
    'Better build than local market versions and holds firmly on the wrist.',
    'Kids love wearing the matching glove for role-play.',
    'Shoots cleanly across the room without needing batteries.',
    'Adjustable Velcro strap fits small wrists comfortably.',
  ],
  openings4: [
    'Strap is adjustable and the launcher shoots well.',
    'Great as a birthday return gift or weekend surprise.',
    'Suction cups stick best on smooth tiles and glass.',
    'Nice toy that works right out of the box.',
    'Good range for indoor target games.',
  ],
  openings3: [
    'Plastic is decent; glove is slightly loose for a 4-year-old.',
    'One dart tip was slightly bent in packing, rest work fine.',
    'Fun for short play sessions on smooth surfaces.',
  ],
  closings: [
    'Delivered in 4 days via COD.',
    'Reached in 3 days with neat packing.',
    'Same as shown in the pictures.',
    'Kids haven’t taken it off since morning.',
    'Arrived on time in 5 days.',
    'Good packaging and fast dispatch.',
    'Worth it for active play.',
    'Easy to use straight away.',
  ],
};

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
  pool: ReviewPool,
  mostlyFemale: boolean,
  photos: string[]
): ProductReview[] {
  const rand = seededRandom(seed);
  const reviews: ProductReview[] = [];
  const usedBodies = new Set<string>();
  const baseTime = new Date('2026-12-10').getTime();

  for (let i = 0; i < count; i++) {
    const useFemale = mostlyFemale ? rand() < 0.78 : rand() < 0.45;
    const firstPool = useFemale ? FIRST_NAMES_FEMALE : FIRST_NAMES_MALE;
    const first = firstPool[Math.floor(rand() * firstPool.length)];
    const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)];
    const city = CITIES[Math.floor(rand() * CITIES.length)];

    const roll = rand();
    const rating: 3 | 4 | 5 = roll < 0.72 ? 5 : roll < 0.93 ? 4 : 3;

    const titleList =
      rating === 5 ? pool.titles5 : rating === 4 ? pool.titles4 : pool.titles3;
    const openingList =
      rating === 5 ? pool.openings5 : rating === 4 ? pool.openings4 : pool.openings3;

    const title = titleList[i % titleList.length];

    // Pick a unique opening + closing combination so no two reviews share the same body
    let body = '';
    for (let attempt = 0; attempt < 40; attempt++) {
      const opening = openingList[(i + attempt) % openingList.length];
      const closing = pool.closings[Math.floor(rand() * pool.closings.length)];
      const candidate = `${opening} ${closing}`;
      if (!usedBodies.has(candidate)) {
        body = candidate;
        usedBodies.add(candidate);
        break;
      }
    }
    if (!body) {
      const opening = openingList[i % openingList.length];
      const closing = pool.closings[i % pool.closings.length];
      body = `${opening} ${closing} (${city})`;
    }

    const daysAgo = Math.floor(rand() * 90) + 1;
    const date = new Date(baseTime - daysAgo * 86400000).toISOString().slice(0, 10);

    reviews.push({
      id: `${prefix}-${i + 1}`,
      author: `${first} ${last}`,
      location: city,
      rating,
      date,
      title,
      body,
      verified: rand() < 0.92,
    });
  }

  reviews.sort((a, b) => b.date.localeCompare(a.date));

  if (photos.length > 0) {
    let photoIdx = 0;
    for (let i = 0; i < reviews.length && photoIdx < photos.length; i++) {
      if (reviews[i].rating >= 4) {
        reviews[i].photoUrl = photos[photoIdx++];
      }
    }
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
  105,
  1042,
  THIGH_TRAINER_POOL,
  true,
  THIGH_TRAINER_REVIEW_PHOTOS
);

export const WEB_SHOOTER_REVIEWS = buildReviews(
  'ws',
  105,
  2089,
  WEB_SHOOTER_POOL,
  false,
  WEB_SHOOTER_REVIEW_PHOTOS
);
