import { Router } from "express";
import { query } from "../lib/db.js";

export const exports = Router();

// CSV of orders between two dates, for the accounting team's spreadsheet.
exports.get("/orders.csv", async (req, res) => {
  const { from, to } = req.query;
  const rows = await query(
    `SELECT o.id, u.name, u.email, o.total_cents, o.created_at FROM orders o JOIN users u ON u.id = o.user_id
     WHERE o.created_at BETWEEN '${from}' AND '${to}' ORDER BY o.created_at`,
  );
  const lines = rows.map((r) => [r.id, r.name, r.email, (r.total_cents / 100).toFixed(2), r.created_at.toISOString()].join(","));
  res.type("text/csv").send(["id,name,email,total,created_at", ...lines].join("\n"));
});
