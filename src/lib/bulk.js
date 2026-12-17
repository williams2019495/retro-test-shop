/** Price after the bulk discount: 2% off for every 10 items, in cents. */
export function bulkPrice(unitCents, quantity) {
  const percent = Math.floor(quantity / 10) * 2;
  return Math.round(unitCents * quantity * (1 - percent / 100));
}
