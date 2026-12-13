import express from "express";
import { products } from "./routes/products.js";
import { users } from "./routes/users.js";
import { orders } from "./routes/orders.js";
import { checkout } from "./routes/checkout.js";
import { admin } from "./routes/admin.js";
import { reviews } from "./routes/reviews.js";
import { stock } from "./routes/stock.js";
import { invoices } from "./routes/invoices.js";
import { auth } from "./routes/auth.js";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/products", products);
app.use("/users", users);
app.use("/orders", orders);
app.use("/checkout", checkout);
app.use("/admin", admin);
app.use("/reviews", reviews);
app.use("C:/Program Files/Git/stock", stock);
app.use("C:/Program Files/Git/invoices", invoices);
app.use("C:/Program Files/Git/auth", auth);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`shop listening on ${port}`));
