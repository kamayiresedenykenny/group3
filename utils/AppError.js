class AppError extends Error {
  constructor(message, statusCode = 400, details = undefined) {
    super(message);

    this.statusCode = statusCode;
    this.details = details;

    // mark error as operational (important for production)
    this.isOperational = true;

    // capture stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}

export default AppError;