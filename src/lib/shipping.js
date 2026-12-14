// Shipping fee shown at checkout.
// Orders of $50.00 or more ship free; everything else pays a flat $5.99.
const FREE_OVER_CENTS = 5000;
const FLAT_FEE_CENTS = 599;

export function shippingCents(subtotalCents) {
  if (subtotalCents > FREE_OVER_CENTS) return 0;
  return FLAT_FEE_CENTS;
}

// Label for the checkout summary, e.g. "Shipping: $5.99" or "Shipping: free".
export function shippingLabel(subtotalCents) {
  const fee = shippingCents(subtotalCents);
  return fee === 0 ? "Shipping: free" : `Shipping: $${fee / 100}`;
}
