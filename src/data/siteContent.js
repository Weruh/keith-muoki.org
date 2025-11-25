export const products = [
  {
    title: 'Become the Best Version of Yourself',
    description: 'Resource cheat sheet packed with aligned practices to unlock your next level.',
    image: 'resource-medium.png',
    priceKes: 500,
    priceUsd: 4,
  },
  {
    title: 'Debt Free Living',
    description: '6-week video course to rebuild mindset resilience and purpose.',
    image: 'debt.jpg',
    priceKes: 500,
    priceUsd: 4,
  },
  {
    title: 'Secrets to Lasting Wealth',
    description: 'Executive training for founders scaling across African markets.',
    image: 'wealth.jpg',
    priceKes: 500,
    priceUsd: 4,
  },
];

export const coachingPackages = [
  {
    name: '30 Mins Quick Clarity Call',
    duration: '30 minutes',
    description: 'A focused 30-minute clarity call with Keith Muoki.',
    priceLabel: 'KES 3,000',
    priceKes: '3,000',
    priceUsd: '23',
    image: 'new30minutes.png',
    calendlyLink: 'https://calendly.com/keithmuoki/30-min-clarity-session',
    paystackLink: 'https://paystack.com/buy/private-1-on-1-clarity-session-30-minutes-xtfxuw',
    features: [
      'This session is designed for quick breakthroughs, clarity, or direction-setting. Whether you are struggling with a relationship issue, business decision, or mindset block, you\'ll walk away with a clear next step and practical biblical-metaphysical insight you can apply immediately.',
    ],
  },
  {
    name: '1 Hour Breakthrough Hour',
    duration: '60 minutes',
    description: 'A full 60-minute breakthrough coaching session with Keith Muoki.',
    priceLabel: 'KES 5,000',
    priceKes: '5,000',
    priceUsd: '38',
    image: 'new 1hour.png',
    calendlyLink: 'https://calendly.com/keithmuoki/1-hour-breakthrough-session',
    paystackLink: 'https://paystack.com/buy/private-1-on-1-transformation-session-nhnhie',
    features: [
      'This session is designed for deep transformation in relationships, mindset, business, or spirituality. We\'ll identify hidden patterns, break limitations, and create a clear roadmap forward. Expect clarity, biblical-metaphysical insight, and practical strategies you can apply immediately.',
    ],
  },
];

export const events = [
  {
    title: 'Uganda Immersion',
    date: '14 Feb 2026',
    city: 'Kampala',
    summary: 'Private roundtable for founders scaling conscious enterprises.',
    waitlistLink: 'https://keithmuoki.com/waitlist/uganda',
  },
  {
    title: 'South Africa Transformation Summit',
    date: '28 Mar 2026',
    city: 'Johannesburg',
    summary: 'Full-day summit on wealth, relationships, and spiritual mastery.',
    waitlistLink: 'https://keithmuoki.com/waitlist/south-africa',
  },
  {
    title: 'Ghana Legacy Circle',
    date: '25 Apr 2026',
    city: 'Accra',
    summary: 'Intimate mastermind for high-impact leaders cultivating legacy.',
    waitlistLink: 'https://keithmuoki.com/waitlist/ghana',
  },
];

export const galleryImages = [
  'IMG-20251004-WA0087.jpg',
  'IMG-20251004-WA0088.jpg',
  'IMG-20251004-WA0089.jpg',
  'IMG-20251004-WA0090.jpg',
  'IMG-20251004-WA0091.jpg',
  'IMG-20251004-WA0092.jpg',
  
];

export const reviews = [
  {
    name: 'Aisha Mwangi',
    createdAt: 'Nov 2025',
    message: 'Keith\'s coaching brought clarity to my financial roadmap fast. I feel equipped to build wealth without losing purpose.',
  },
  {
    name: 'Daniel Okoye',
    createdAt: 'Oct 2025',
    message: 'The Masterclass felt like a spiritual reset. I left with new rituals for relationships, money, and leadership.',
  },
  {
    name: 'Chimamanda Abena',
    createdAt: 'Oct 2025',
    message: 'The momentum pod kept me accountable and inspired. Coaching with Keith creates measurable shifts every session.',
  },
];

export const whatsappLink = 'https://wa.me/254705960183?text=Hi%20Keith%2C%20I%27m%20ready%20for%20my%20transformation%20journey%21';
export const mapEmbedUrl = 'https://www.google.com/maps?q=Kujua%20Point%20LLC%20La%20Marina%20Road%20Marina%20Creek%20Mtwapa%20Kenya&output=embed';
export const masterclassTitle = 'How to Find Love After 35 years. Without Chasing, Settling for less, or Losing Yourself';
export const masterclassLink = 'https://paystack.shop/masterclasses';

const MASTERCLASS_WEEKDAY = 5; // Friday when using getUTCDay()
const MASTERCLASS_HOUR_UTC = 17;
const MASTERCLASS_MINUTE_UTC = 0;
const MASTERCLASS_OFFSET_MS = 3 * 60 * 60 * 1000; // EAT is UTC+3

export const getNextMasterclassTimestamp = () => {
  const nowUtcMs = Date.now();
  const nowEAT = new Date(nowUtcMs + MASTERCLASS_OFFSET_MS);
  const currentEATDay = nowEAT.getUTCDay();
  let daysAhead = (MASTERCLASS_WEEKDAY - currentEATDay + 7) % 7;
  const candidate = new Date(nowEAT.getTime() + daysAhead * 24 * 60 * 60 * 1000);
  candidate.setUTCHours(MASTERCLASS_HOUR_UTC, MASTERCLASS_MINUTE_UTC, 0, 0);
  if (candidate.getTime() <= nowUtcMs) {
    candidate.setTime(candidate.getTime() + 7 * 24 * 60 * 60 * 1000);
  }
  return candidate.getTime();
};
