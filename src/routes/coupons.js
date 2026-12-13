import { Router } from "express";
import { query } from "../lib/db.js";

export const coupons = Router();

// Check a coupon code at checkout.
coupons.get("/:code", async (req, res) => {
  const rows = await query("SELECT code, percent, expires_at FROM discount_codes WHERE code = $1", [req.params.code]);
  if (rows.length === 0) return res.status(404).json({ error: "Unknown code" });
  res.json(rows[0]);
});
