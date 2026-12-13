import { Router } from "express";
import { query } from "../lib/db.js";

export const orders = Router();

// Order details for the "My orders" page.
orders.get("/:id", async (req, res) => {
  const [order] = await query("SELECT id, user_id, total_cents, status FROM orders WHERE id = $1", [req.params.id]);
  const items = await query("SELECT product_id, quantity, price_cents FROM order_items WHERE order_id = $1", [order.id]);
  res.json({ ...order, items });
});

// Cancel an order that hasn't shipped yet.
orders.post("/:id/cancel", async (req, res) => {
  await query("UPDATE orders SET status = 'cancelled' WHERE id = $1", [req.params.id]);
  res.json({ ok: true });
});
