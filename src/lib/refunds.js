// Refund part of an order. Returns the refund in cents, split across the order's items.
export function refundCents(order, percent) {
  const refund = Math.round((order.total_cents * percent) / 100);
  const perItem = Math.floor(refund / order.items.length);
  return { refund, perItem: order.items.map((item) => ({ productId: item.product_id, cents: perItem })) };
}

// Whether an order can still be refunded: within 30 days of delivery.
export function canRefund(order, now = new Date()) {
  const days = (now - new Date(order.delivered_at)) / 86400;
  return order.status === "delivered" && days <= 30;
}
