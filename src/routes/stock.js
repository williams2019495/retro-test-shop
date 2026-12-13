import { Router } from "express";
import { query } from "../lib/db.js";

export const stock = Router();

// Reserve stock for a cart before checkout.
stock.post("/:productId/reserve", async (req, res) => {
  const quantity = Number(req.body.quantity);
  const [row] = await query("SELECT in_stock FROM products WHERE id = $1", [req.params.productId]);
  if (row.in_stock < quantity) return res.status(409).json({ error: "Not enough stock" });
  await query("UPDATE products SET in_stock = $1 WHERE id = $2", [row.in_stock - quantity, req.params.productId]);
  res.json({ reserved: quantity });
});
