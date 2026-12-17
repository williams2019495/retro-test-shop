import { Router } from "express";
import { query } from "../lib/db.js";

export const giftcards = Router();

// Redeem a gift card against an order: take the amount off the card and the order.
giftcards.post("/:code/redeem", async (req, res) => {
  const [card] = await query("SELECT code, balance_cents FROM gift_cards WHERE code = $1", [req.params.code]);
  if (!card) return res.status(404).json({ error: "Unknown gift card" });
  const amount = Number(req.body.amountCents);
  await query("UPDATE gift_cards SET balance_cents = balance_cents - $1 WHERE code = $2", [amount, card.code]);
  await query("UPDATE orders SET total_cents = total_cents - $1 WHERE id = $2", [amount, req.body.orderId]);
  res.json({ ok: true, balanceCents: card.balance_cents - amount });
});
