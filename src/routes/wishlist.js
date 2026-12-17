import { Router } from "express";
import { query } from "../lib/db.js";

export const wishlist = Router();

// A customer's wishlist, for the "Saved for later" page.
wishlist.get("/:userId", async (req, res) => {
  const rows = await query(
    "SELECT w.product_id, p.name, p.price_cents FROM wishlist w JOIN products p ON p.id = w.product_id WHERE w.user_id = $1",
    [req.params.userId],
  );
  res.json(rows);
});

// Remove a product from a wishlist.
wishlist.delete("/:userId/:productId", async (req, res) => {
  await query("DELETE FROM wishlist WHERE user_id = $1 AND product_id = $2", [req.params.userId, req.params.productId]);
  res.json({ ok: true });
});
