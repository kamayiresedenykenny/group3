import AppError from "../utils/appError.js";

/**
 * GLOBAL ERROR HANDLER
 */
export const errorHandler = (err, req, res, next) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;

  if (err instanceof AppError) {
    return res.status(statusCode).json({
      success: false,
      error: {
        message: err.message,
        details: err.details || null
      }
    });
  }

  // Unexpected errors
  console.error("🔥 Unexpected Error:", err);

  return res.status(statusCode).json({
    success: false,
    error: {
      message: "Internal Server Error"
    }
  });
};