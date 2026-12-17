import { Router } from "express";

export const loginReturn = Router();

// After signing in, send the customer back to where they came from.
loginReturn.get("/", (req, res) => {
  res.redirect(String(req.query.next ?? "/"));
});
