// app.js

import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js"; // Note the .js extension
import productRoutes from "./routes/products.js"; // Note the .js extension
import orderRoutes from "./routes/orders.js"; // Note the .js extension
import cors from "cors";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

// Use 'export default' instead of 'module.exports'
export default app;
