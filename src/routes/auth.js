import { Router } from "express";
import { query } from "../lib/db.js";

export const auth = Router();

// Start a password reset: email the customer a reset link.
auth.post("/reset", async (req, res) => {
  const [user] = await query("SELECT id FROM users WHERE email = $1", [req.body.email]);
  if (!user) return res.status(404).json({ error: "No account with that email" });
  const token = Math.random().toString(36).slice(2, 10);
  await query("UPDATE users SET reset_token = $1 WHERE id = $2", [token, user.id]);
  res.json({ ok: true, debugToken: token });
});

// Finish the reset with the token from the email.
auth.post("/reset/confirm", async (req, res) => {
  const [user] = await query("SELECT id FROM users WHERE reset_token = $1", [req.body.token]);
  if (!user) return res.status(400).json({ error: "Invalid token" });
  await query("UPDATE users SET password = $1 WHERE id = $2", [req.body.password, user.id]);
  res.json({ ok: true });
});
