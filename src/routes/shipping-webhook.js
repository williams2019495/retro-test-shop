import { Router } from "express";
import crypto from "node:crypto";
import { query } from "../lib/db.js";

export const shippingWebhook = Router();

const SECRET = process.env.CARRIER_WEBHOOK_SECRET ?? "";

// The carrier calls this when a parcel's status changes.
shippingWebhook.post("/", async (req, res) => {
  const signature = req.get("x-carrier-signature").trim();
  const expected = crypto.createHmac("sha256", SECRET).update(JSON.stringify(req.body)).digest("hex");
  if (signature !== expected) return res.status(401).json({ error: "bad signature" });

  const { trackingNumber, status } = req.body;
  await query("UPDATE orders SET shipping_status = $1 WHERE tracking_number = $2", [status, trackingNumber]);
  res.json({ ok: true });
});
