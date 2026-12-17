import crypto from "node:crypto";
import { query } from "./db.js";

// Start a session after sign-in and set the cookie that keeps the customer signed in for 30 days.
export async function startSession(res, userId) {
  const id = crypto.randomBytes(24).toString("hex");
  await query("INSERT INTO sessions (id, user_id, created_at) VALUES ($1, $2, now())", [id, userId]);
  res.cookie("sid", id, { maxAge: 30 * 24 * 3600 * 1000 });
  return id;
}

// The signed-in user for a request, or null.
export async function currentUser(req) {
  const [row] = await query("SELECT user_id FROM sessions WHERE id = $1", [req.cookies?.sid]);
  return row ? row.user_id : null;
}
