export const COMPANY = {
  name: 'NexoraTech Pvt. Ltd.',
  brand: 'NexoraTech',
  product: 'FULL SOLUTION',
  tagline: 'Smart Technology. Smarter Business Growth.',
  positioning: 'Complete Real Estate Business Management Platform',
  website: 'www.nexoratechpvtltd.com',
  websiteUrl: 'https://www.nexoratechpvtltd.com',
  email: 'info@nexoratechpvtltd.com',
  phone: '+91 7542812664',
  phoneIntl: '+917542812664',
  regFee: 99,
  minUsers: 5,
};

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#modules' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const PLANS = [
  {
    id: 'monthly',
    name: '1 Month Plan',
    perUser: 1299,
    period: 'per month',
    total: 1299,
    perMonthCost: 1299,
    duration: '1 month',
    save: null as number | null,
    cta: 'Pay ₹1,299 for 1 Month',
    popular: false,
  },
  {
    id: 'quarterly',
    name: '3 Months Plan',
    perUser: 3999,
    period: 'for 3 months',
    total: 3999,
    perMonthCost: 1333,
    duration: '3 months',
    save: 198,
    cta: 'Get 3 Month Plan',
    popular: true,
  },
  {
    id: 'yearly',
    name: '12 Months Plan',
    perUser: 12999,
    period: 'for 12 months',
    total: 12999,
    perMonthCost: 1083,
    duration: '12 months',
    save: 2592,
    cta: 'Get 12 Month Plan',
    popular: false,
  },
  {
    id: 'lifetime-basic',
    name: 'Lifetime Plan',
    perUser: 299000,
    period: 'one-time',
    total: 299000,
    perMonthCost: 299000,
    duration: 'lifetime',
    save: null as number | null,
    cta: 'Buy Lifetime Plan',
    popular: false,
    unlimited: true,
    lifetime: true,
  },

  {
    id: 'lifetime-pro',
    name: 'Lifetime Plan Pro',
    perUser: 379000,
    period: 'one-time',
    total: 379000,
    perMonthCost: 379000,
    duration: 'lifetime Access & Mobile App',
    save: null as number | null,
    cta: 'Buy Lifetime Plan Pro',
    description: 'Automation & Commission Management',
    popular: false,
    unlimited: true,
    lifetime: true,
  },
];

// Compute sale and regular prices for display (regular = sale + 4999)
for (const p of PLANS) {
  // salePrice: current total
  // regularPrice: higher crossed-out price shown in UI
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  p.salePrice = p.total;
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore
  p.regularPrice = p.total + 4999;
}
