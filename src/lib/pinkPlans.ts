/** Active Salon public catalogue, verified 2027-01-01. Run npm run check:pricing to detect drift. */
export interface PinkPlan {
  planKey: string;
  name: string;
  price: number;
  validityDays: number;
  branches: number;
  staff: number;
  trialDays: number;
  features: string[];
  popular?: boolean;
  ctaLabel: string;
  ctaHref: string;
}

export const PINK_PLANS: PinkPlan[] = [
  {
    "planKey": "START",
    "name": "Starter",
    "price": 29,
    "validityDays": 28,
    "branches": 1,
    "staff": 2,
    "trialDays": 90,
    "features": [],
    "popular": false,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://pink.bmspros.com.au/login"
  },
  {
    "planKey": "PRO",
    "name": "PRO",
    "price": 59,
    "validityDays": 28,
    "branches": 1,
    "staff": 6,
    "trialDays": 90,
    "features": [],
    "popular": true,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://pink.bmspros.com.au/login"
  },
  {
    "planKey": "KING",
    "name": "King",
    "price": 99,
    "validityDays": 28,
    "branches": 1,
    "staff": 10,
    "trialDays": 90,
    "features": [],
    "popular": false,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://pink.bmspros.com.au/login"
  },
  {
    "planKey": "POR+SEO",
    "name": "Pro+ Google Map SEO",
    "price": 199,
    "validityDays": 28,
    "branches": 1,
    "staff": 6,
    "trialDays": 0,
    "features": [],
    "popular": true,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://pink.bmspros.com.au/login"
  },
  {
    "planKey": "KING+SEO",
    "name": "KING+ Google Map SEO",
    "price": 299,
    "validityDays": 28,
    "branches": 1,
    "staff": 10,
    "trialDays": 0,
    "features": [],
    "popular": true,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://pink.bmspros.com.au/login"
  }
];

export function formatAud(amount: number): string {
  return `AU$${amount.toLocaleString("en-AU")}`;
}
