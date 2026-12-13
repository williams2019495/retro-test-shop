import { Router } from "express";
import { query } from "../lib/db.js";

export const reviews = Router();

// Customers post a star rating and comment on a product.
reviews.post("/:productId", async (req, res) => {
  const { userId, stars, comment } = req.body;
  await query("INSERT INTO reviews (product_id, user_id, stars, comment) VALUES ($1, $2, $3, $4)", [req.params.productId, userId, stars, comment]);
  res.status(201).json({ ok: true });
});

// Average rating shown on the product page.
reviews.get("/:productId/average", async (req, res) => {
  const rows = await query("SELECT stars FROM reviews WHERE product_id = $1", [req.params.productId]);
  const average = rows.reduce((sum, r) => sum + r.stars, 0) / rows.length;
  res.send(`<p>Rated ${average.toFixed(1)} by ${rows.length} customers. Latest: ${rows[0]?.comment ?? ""}</p>`);
});
