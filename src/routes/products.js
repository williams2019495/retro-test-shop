import { Router } from "express";
import { query } from "../lib/db.js";

export const products = Router();

products.get("/", async (_req, res) => {
  res.json(await query("SELECT id, name, price_cents FROM products ORDER BY name"));
});

products.get("/:id", async (req, res) => {
  const [product] = await query("SELECT id, name, price_cents FROM products WHERE id = $1", [req.params.id]);
  if (!product) return res.status(404).json({ error: "not found" });
  res.json(product);
});
