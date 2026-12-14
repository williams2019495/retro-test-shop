// Subscription plans shown on the pricing page.
// Basic costs $10 a month and Pro costs $25 a month; yearly billing gets two months free.
export const PLANS = {
  basic: { monthlyDollars: 10 },
  pro: { monthlyDollars: 25 },
};

// "$10/month" or "$100/year" (10 months' price for 12).
export function planPriceLabel(plan, yearly) {
  const p = PLANS[plan];
  return yearly ? `$${p.monthlyDollars * 10}/year` : `$${p.monthlyDollars}/month`;
}

// Upgrading from Basic to Pro mid-month charges the difference: $25 - $10 = $15.
export function upgradeChargeDollars(from, to) {
  return PLANS[to].monthlyDollars - PLANS[from].monthlyDollars;
}
