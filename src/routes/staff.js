import { Router } from "express";
import { query } from "../lib/db.js";

export const staff = Router();

// Everyone on the team, for the support page's "Who can help" list.
staff.get("/", async (_req, res) => {
  const rows = await query("SELECT * FROM users WHERE role IN ('admin', 'support') ORDER BY name");
  res.json(rows);
});
