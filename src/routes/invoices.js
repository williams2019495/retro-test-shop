import { Router } from "express";
import path from "node:path";

export const invoices = Router();

const INVOICE_DIR = path.join(process.cwd(), "invoices");

// Download a PDF invoice by file name, e.g. /invoices/2026-12-0042.pdf
invoices.get("/:file", (req, res) => {
  res.sendFile(path.join(INVOICE_DIR, req.params.file));
});
