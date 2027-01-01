/**
 * BMS Pro Trade subscription plans for the portfolio pricing showcase.
 * Snapshot of the active public catalogue (trade.bmspros.com.au /api/packages/public), verified 2027-01-01.
 * Run npm run check:pricing to detect drift. No processor claims are inferred.
 * Extend via BluePricingSection `plans` prop - do not invent tiers.
 */

export type BillingCycle = "weekly" | "monthly" | "custom";

/** SMS pack bundled with a subscription or sold as a top-up */
export interface BlueSmsPack {
  name: string;
  quota: number | string;
  priceLabel: string;
  features: string[];
}

export interface BluePlan {
  /** Stable key from Firestore / product catalog, e.g. SOLO */
  planKey: string;
  name: string;
  description: string;
  /** Display price, e.g. "AU$99/28-day" */
  price: number;
  priceLabel: string;
  /** Human billing line, e.g. "Weekly • 7-day renewal" */
  billingLabel: string;
  billingCycle: BillingCycle;
  /** Renewal period in days when known */
  validityDays?: number;
  staff: number | "Unlimited";
  branches?: number | "Unlimited";
  features: string[];
  popular?: boolean;
  trialDays?: number;
  /** SMS included with this subscription (if any) */
  bundledSms?: BlueSmsPack;
  ctaLabel?: string;
  ctaHref?: string;
}

const LIVE_SUBSCRIBE_URL = "https://trade.bmspros.com.au";

/** Active public plans for BMS Pro Trade */
export const BLUE_PLANS: BluePlan[] = [
  {
    "planKey": "SOLO",
    "name": "Starter",
    "description": "For starting a trade business.",
    "price": 29,
    "priceLabel": "AU$29/28-day",
    "billingLabel": "Renews every 28 days",
    "billingCycle": "monthly",
    "validityDays": 28,
    "staff": 5,
    "features": [
      "Unlimited Job Cards",
      "Invoice & Quotation",
      "Inventory Management",
      "Customer Management",
      "Reporting & Analytics"
    ],
    "popular": false,
    "trialDays": 28,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://trade.bmspros.com.au"
  },
  {
    "planKey": "START",
    "name": "Trade Pro",
    "description": "For growing trade teams.",
    "price": 99,
    "priceLabel": "AU$99/28-day",
    "billingLabel": "Renews every 28 days",
    "billingCycle": "monthly",
    "validityDays": 28,
    "staff": 10,
    "features": [
      "Unlimited Job Cards",
      "Invoice & Quotation",
      "Inventory Management",
      "Customer Management",
      "Reporting & Analytics"
    ],
    "popular": false,
    "trialDays": 28,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://trade.bmspros.com.au"
  },
  {
    "planKey": "50",
    "name": "BMS Pro Trade – 50 Staff Package",
    "description": "For larger teams of up to 50 staff.",
    "price": 299,
    "priceLabel": "AU$299/28-day",
    "billingLabel": "Renews every 28 days",
    "billingCycle": "monthly",
    "validityDays": 28,
    "staff": 50,
    "features": [
      "Unlimited Job Cards",
      "Invoice & Quotation",
      "Inventory Management",
      "Customer Management",
      "Reporting & Analytics"
    ],
    "popular": false,
    "trialDays": 30,
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://trade.bmspros.com.au"
  }
];

/** Optional standalone SMS top-ups - only populate when real packs are provided */
export const BLUE_SMS_TOPUPS: BlueSmsPack[] = [];

export function formatStaffLabel(value: number | "Unlimited"): string {
  if (value === "Unlimited") return "Unlimited staff";
  return value === 1 ? "1 Staff" : `${value} Staff`;
}
