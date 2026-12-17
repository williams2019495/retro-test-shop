import { Router } from "express";
import { query } from "../lib/db.js";

export const orderSearch = Router();

// Support staff look up orders by part of the customer's name.
orderSearch.get("/", async (req, res) => {
  const name = String(req.query.name ?? "");
  const rows = await query(
    `SELECT o.id, o.total_cents, u.name FROM orders o JOIN users u ON u.id = o.user_id WHERE u.name ILIKE '%${name}%' ORDER BY o.created_at DESC LIMIT 50`,
  );
  res.json(rows);
});
