import { Router } from "express";
import fs from "node:fs/promises";
import path from "node:path";

export const avatars = Router();

// Save the uploaded picture under its own file name.
avatars.post("/", express_raw(), async (req, res) => {
  const file = path.join("public/avatars", String(req.query.name));
  await fs.writeFile(file, req.body);
  res.json({ url: "/" + file });
});

function express_raw() {
  return (req, _res, next) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => { req.body = Buffer.concat(chunks); next(); });
  };
}
