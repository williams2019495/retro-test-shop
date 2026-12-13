import express from "express";
import { products } from "./routes/products.js";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/products", products);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`shop listening on ${port}`));
