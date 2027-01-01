import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { BLUE_PLANS } from "../src/lib/bluePlans";
import { BLACK_PLANS } from "../src/lib/blackPlans";
import { PINK_PLANS } from "../src/lib/pinkPlans";
import { catalogueOfferRange } from "../src/lib/structuredData";

type PublishedPlan = { plan_key: string; name: string; price: number; validityDays?: number; billingIntervalDays?: number; staff: number; branches?: number; trialDays: number; active?: boolean; hidden?: boolean };
const sources = [
  { host: "trade", cards: BLUE_PLANS },
  { host: "black", cards: BLACK_PLANS },
  { host: "pink", cards: PINK_PLANS },
] as const;
const fixtures = process.argv[2];
for (const { host, cards } of sources) {
  const live = fixtures
    ? JSON.parse(await readFile(`${fixtures}/${host}.json`, "utf8"))
    : await (async () => {
        const response = await fetch(`https://${host}.bmspros.com.au/api/packages/public`, { signal: AbortSignal.timeout(15000) });
        assert(response.ok, `${host}: HTTP ${response.status}`);
        return response.json();
      })();
  assert(live.ok === true || live.success === true, `${host}: catalogue failed`);
  assert(Array.isArray(live.plans), `${host}: missing plans`);
  const plans = (live.plans as PublishedPlan[]).filter(p => p.active !== false && !p.hidden);
  const shape = (p: PublishedPlan) => ({ key: p.plan_key, name: p.name, price: p.price, days: p.validityDays ?? p.billingIntervalDays, staff: p.staff, branches: p.branches ?? null, trial: p.trialDays });
  const cardShape = cards.map(p => ({ key: p.planKey, name: p.name, price: p.price, days: p.validityDays, staff: p.staff, branches: p.branches ?? null, trial: p.trialDays }));
  const byKey = (a: {key:string}, b: {key:string}) => a.key.localeCompare(b.key);
  assert.deepEqual(cardShape.sort(byKey), plans.map(shape).sort(byKey), `${host}: public catalogue changed`);
  for (const plan of cards) {
    if ("priceLabel" in plan) assert.equal(plan.priceLabel, `AU$${plan.price}/${plan.validityDays}-day`, `${host}: inconsistent price label`);
    if ("billingLabel" in plan) assert.equal(plan.billingLabel, `Renews every ${plan.validityDays} days`, `${host}: inconsistent renewal`);
  }
  const range = catalogueOfferRange(cards);
  assert.deepEqual(range, {lowPrice: Math.min(...plans.map(p=>p.price)), highPrice: Math.max(...plans.map(p=>p.price)), offerCount: plans.length});
  console.log(`${host}: ${plans.length} plans match names, amount, cadence, staff, branches, trial and schema range`);
}
