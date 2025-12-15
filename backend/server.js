import dotenv from "dotenv";
dotenv.config();
import express from "express";

import cors from "cors";

import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";



// connect to DB
import connectDB from "./config/db.js";
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// middlewares
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// static uploads folder
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes (will be added in later parts)
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import rentalRoutes from "./routes/rentalRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";

// mount routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/rentals", rentalRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/settings", settingsRoutes);

// basic root
app.get("/", (req, res) => {
  res.json({ message: "BuildPro API running" });
});

// error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(err.status || 500).json({ message: err.message || "Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
