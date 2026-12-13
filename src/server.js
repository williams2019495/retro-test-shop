import express from "express";
import { products } from "./routes/products.js";
import { checkout } from "./routes/checkout.js";

const app = express();
app.use(express.json());
app.use("/products", products);
app.use("/checkout", checkout);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`shop listening on ${port}`));
