import express from "express";
import { products } from "./routes/products.js";

const app = express();
app.use(express.json());
app.use("/products", products);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`shop listening on ${port}`));
