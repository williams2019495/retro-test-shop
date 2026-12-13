import { Router } from "express";
import { query } from "../lib/db.js";

export const admin = Router();

// List products for the admin table, sortable by any column.
admin.get("/products", async (req, res) => {
  const columns = { name: "name", price: "price_cents" };
  const column = columns[req.query.sort] ?? "name";
  res.json(await query(`SELECT id, name, price_cents FROM products ORDER BY ${column}`));
});

// Change a product's price.
admin.post("/products/:id/price", async (req, res) => {
  await query("UPDATE products SET price_cents = $1 WHERE id = $2", [req.body.price, req.params.id]);
  res.json({ ok: true });
});
