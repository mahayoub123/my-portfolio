import type { ErrorRequestHandler } from "express";
import AppError from "../utils/AppError.js";

const errorMiddleware: ErrorRequestHandler = (err, req, res, next) => {
  console.error("Server Error:", err);

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

export default errorMiddleware;
