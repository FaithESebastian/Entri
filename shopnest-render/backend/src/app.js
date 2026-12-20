import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFound.js";
import authRouter from "./routes/auth.js";
import ordersRouter from "./routes/orders.js";
import productsRouter from "./routes/products.js";

const app = express();
const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://shopnestcart.netlify.app",
  ...(process.env.CLIENT_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean),
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      const error = new Error("Origin is not allowed by CORS.");
      error.statusCode = 403;
      error.errorCode = "FORBIDDEN";
      callback(error);
    },
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/", (request, response) => {
  response.json({
    success: true,
    message: "ShopNest API is running",
    endpoints: {
      health: "GET /api/health",
      auth: [
        "POST /api/auth/register",
        "POST /api/auth/login",
        "GET /api/auth/me",
      ],
      products: [
        "GET /api/products?category=&maxPrice=",
        "GET /api/products/:id",
        "POST /api/products (admin)",
        "PUT /api/products/:id (admin)",
        "DELETE /api/products/:id (admin)",
      ],
      orders: [
        "POST /api/orders",
        "GET /api/orders/my",
        "GET /api/orders/:id",
        "GET /api/orders (admin)",
        "PUT /api/orders/:id/status (admin)",
      ],
    },
  });
});

app.get("/api/health", (request, response) => {
  const connected = mongoose.connection.readyState === 1;
  response.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "unavailable",
    database: connected ? mongoose.connection.name : "disconnected",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
