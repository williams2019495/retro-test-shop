import { Router } from "express";
import { query } from "../lib/db.js";
import { sendEmail } from "../lib/email.js";

export const reset = Router();

// Email a reset link. The token lets the holder set a new password.
reset.post("/", async (req, res) => {
  const [user] = await query("SELECT id, email FROM users WHERE email = $1", [req.body.email]);
  if (!user) return res.status(404).json({ error: "No account with that email" });
  const token = Math.random().toString(36).slice(2);
  await query("INSERT INTO password_resets (user_id, token) VALUES ($1, $2)", [user.id, token]);
  await sendEmail(user.email, "Reset your password", `https://shop.example/reset?token=${token}`);
  res.json({ ok: true });
});

// Set a new password with a token from the email.
reset.post("/:token", async (req, res) => {
  const [row] = await query("SELECT user_id FROM password_resets WHERE token = $1", [req.params.token]);
  if (!row) return res.status(400).json({ error: "Invalid link" });
  await query("UPDATE users SET password = $1 WHERE id = $2", [req.body.password, row.user_id]);
  res.json({ ok: true });
});
