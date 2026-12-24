import { Router } from "express";
import { query } from "../lib/db.js";

export const bundles = Router();

// Price a bundle of products, with an optional discount code, before checkout.
bundles.post("/price", async (req, res) => {
  const { productIds, code } = req.body;
  const rows = await query("SELECT price_cents FROM products WHERE id = ANY($1)", [productIds]);
  const subtotal = rows.reduce((sum, r) => sum + r.price_cents, 0);

  let totalCents = subtotal;
  if (code) {
    const [discount] = await query("SELECT percent FROM discount_codes WHERE code = $1", [code]);
    if (discount) totalCents = Math.round(subtotal * (1 - discount.percent / 100));
  }
  res.json({ subtotalCents: subtotal, totalCents });
});
