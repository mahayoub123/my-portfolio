import "dotenv/config";
import { env } from "./config/env.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";

import contactRoutes from "./routes/contactRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";

import errorMiddleware from "./middleware/errorMiddleware.js";
import notFoundMiddleware from "./middleware/notFoundMiddleware.js";
import contactRateLimiter from "./middleware/rateLimitMiddleware.js";

const app = express();

// Security Middleware
app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json({ limit: "10kb" }));

// API Routes
app.use("/api/health", healthRoutes);

app.use("/api/contact", contactRateLimiter);
app.use("/api/contact", contactRoutes);

// Error Handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

// Start Server
app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});
