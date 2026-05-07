import jwt from "jsonwebtoken";
import config from "../config/config.js";
import AppError from "../utils/appError.js";

/**
 * AUTH MIDDLEWARE
 */
export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Missing or invalid Authorization header", 401);
    }

    const token = authHeader.split(" ")[1];

    const payload = jwt.verify(token, config.jwt.secret);

    req.user = {
      id: payload.sub,
      role: payload.role
    };

    next();

  } catch (error) {
    return next(new AppError("Invalid/expired token", 401));
  }
};

/**
 * ROLE BASED ACCESS CONTROL
 */
export const requireRole = (...roles) => {
  return (req, res, next) => {
    try {
      if (!req.user?.role) {
        throw new AppError("Unauthorized", 401);
      }

      if (!roles.includes(req.user.role)) {
        throw new AppError("Forbidden", 403);
      }

      next();

    } catch (error) {
      next(error);
    }
  };
};