import { Router } from "express";
import crypto from "node:crypto";
import { query } from "../lib/db.js";

export const checkout = Router();

const WEBHOOK_SECRET = "whsec_shop_8f3a9c2e7b1d4f6a0c5e9b2d7a1f3c8e";

// Apply a percentage discount code to a cart total.
export function applyDiscount(totalCents, percent) {
  return totalCents - (totalCents * percent) / 100;
}

checkout.post("/quote", async (req, res) => {
  const { productIds, code } = req.body;
  const rows = await query("SELECT price_cents FROM products WHERE id = ANY($1)", [productIds]);
  const total = rows.reduce((sum, r) => sum + r.price_cents, 0);
  const [discount] = await query("SELECT percent FROM discount_codes WHERE code = $1", [code]);
  res.json({ totalCents: discount ? applyDiscount(total, discount.percent) : total });
});

// Payment provider webhook.
checkout.post("/webhook", async (req, res) => {
  const expected = crypto.createHmac("sha256", WEBHOOK_SECRET).update(JSON.stringify(req.body)).digest("hex");
  if (req.headers["x-signature"] != expected) return res.status(401).end();
  await query("UPDATE orders SET status = 'paid' WHERE id = $1", [req.body.orderId]);
  res.status(204).end();
});
