import express from "express";
import helmet from "helmet";
import cors from "cors";

import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";
import { rateLimiter } from "./middleware/rateLimiter.js";

import routes from "./routes/index.js";

// 🔥 FIX: make sure swagger file exists OR adjust path
import swaggerRouter from "./swagger/index.js"; // recommended safer structure

const app = express();

/**
 * SECURITY & MIDDLEWARE
 */
app.use(helmet());
app.use(cors());

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.use(rateLimiter);

/**
 * HEALTH CHECK
 */
app.get("/health", (req, res) => {
  res.json({ ok: true });
});

/**
 * ROUTES
 */
app.use("/api", routes);

/**
 * SWAGGER DOCS
 * 👉 will be available at /api-docs
 */
app.use(swaggerRouter);

/**
 * ERROR HANDLING
 */
app.use(notFoundHandler);
app.use(errorHandler);

export default app;