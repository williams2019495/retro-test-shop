import { Router } from "express";
import { query } from "../lib/db.js";

export const users = Router();

// Search customers by name for the support dashboard.
users.get("/search", async (req, res) => {
  const name = req.query.name ?? "";
  const rows = await query("SELECT id, name, email FROM users WHERE name ILIKE $1 ORDER BY name LIMIT 50", [`%${name}%`]);
  res.json(rows);
});

users.get("/:id", async (req, res) => {
  const [user] = await query("SELECT id, name, email FROM users WHERE id = $1", [req.params.id]);
  if (!user) return res.status(404).json({ error: "not found" });
  res.json(user);
});
