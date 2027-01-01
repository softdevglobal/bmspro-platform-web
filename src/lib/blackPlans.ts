/**
 * BMS Pro Workshop subscription plans for the portfolio pricing showcase.
 * Snapshot of the active public catalogue (black.bmspros.com.au /api/packages/public), verified 2027-01-01.
 * Run npm run check:pricing to detect drift.
 * Swap or extend via BlackPricingSection `plans` prop when Firestore sync is wired.
 */

export type BillingCycle = "weekly" | "monthly" | "custom";

export interface BlackPlan {
  /** Stable key from Firestore / product catalog */
  planKey: string;
  name: string;
  /** Short positioning line shown under the plan name */
  description: string;
  /** Display price, e.g. "AU$99/28-day" */
  price: number;
  validityDays: number;
  priceLabel: string;
  /** Human billing line, e.g. "Monthly • 28-day renewal" */
  billingLabel: string;
  branches: number | "Unlimited";
  staff: number | "Unlimited";
  features: string[];
  popular?: boolean;
  trialDays?: number;
  billingCycle: BillingCycle;
  /** Primary CTA label */
  ctaLabel?: string;
  /** Where Subscribe should send visitors */
  ctaHref?: string;
}

/** Optional SMS add-ons - visually secondary to subscription tiers */
export interface SmsPack {
  name: string;
  credits: number | string;
  priceLabel: string;
}

const LIVE_SUBSCRIBE_URL = "https://black.bmspros.com.au";

/** Active public plans for BMS Pro Workshop */
export const BLACK_PLANS: BlackPlan[] = [
  {
    "planKey": "PRO WORK ONLINE",
    "name": "PRO Workshop online booking",
    "description": "Online booking and workshop software.",
    "price": 99,
    "priceLabel": "AU$99/28-day",
    "billingLabel": "Renews every 28 days",
    "validityDays": 28,
    "branches": 1,
    "staff": 5,
    "features": [
      "24/7 online booking form",
      "Customer booking confirmation SMS",
      "Appointment reminder SMS",
      "Job request management",
      "Customer and vehicle details capture",
      "Additional work request SMS",
      "Pickup-ready SMS",
      "Google review request SMS",
      "Basic staff scheduling and attendance",
      "Extra SMS available as top-up",
      "100 SMS included",
      "No receptionist included"
    ],
    "popular": true,
    "trialDays": 28,
    "billingCycle": "monthly",
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://black.bmspros.com.au"
  },
  {
    "planKey": "WEEK",
    "name": "Mechanic Pro Front Desk",
    "description": "Receptionist service and workshop software.",
    "price": 399,
    "priceLabel": "AU$399/7-day",
    "billingLabel": "Renews every 7 days",
    "validityDays": 7,
    "branches": 1,
    "staff": 5,
    "features": [
      "Mechanic Pro Front Desk includes both the receptionist service and the workshop software.",
      "We answer your calls when you’re busy, make bookings, get additional work approvals while the vehicle is on the hoist, call customers for pickup, and give you software to track bookings, staff attendance, approvals, customer notes, and daily activity.",
      "You stay on the tools — we handle the front desk and give you the system to manage it."
    ],
    "popular": false,
    "trialDays": 14,
    "billingCycle": "weekly",
    "ctaLabel": "View plan & sign up",
    "ctaHref": "https://black.bmspros.com.au"
  }
];

/** @deprecated Use BLACK_PLANS - kept as alias for earlier scaffold imports */
export const PLACEHOLDER_BLACK_PLANS = BLACK_PLANS;

export const PLACEHOLDER_SMS_PACKS: SmsPack[] = [];

export function formatLimit(value: number | "Unlimited"): string {
  return value === "Unlimited" ? "Unlimited" : String(value);
}

export function formatBranchStaffLabel(
  kind: "branch" | "staff",
  value: number | "Unlimited"
): string {
  if (value === "Unlimited") {
    return kind === "branch" ? "Unlimited branches" : "Unlimited staff";
  }
  const noun =
    kind === "branch"
      ? value === 1
        ? "Branch"
        : "Branches"
      : value === 1
        ? "Staff"
        : "Staff";
  return `${value} ${noun}`;
}
