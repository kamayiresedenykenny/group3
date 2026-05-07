import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import AppError from "./utils/AppError.js";
import { User } from "../models/index.js";
import config from "../config/config.js";
import index from "../models/index.js";

/**
 * SIGN TOKEN
 */
function signToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role
    },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
}

/**
 * REGISTER
 */
export async function register(req, res, next) {
  try {
    const { role, email, password, name } = req.body;

    if (!role || !email || !password) {
      throw new AppError("role, email and password are required", 400);
    }

    if (!["admin", "student", "company"].includes(role)) {
      throw new AppError("Invalid role", 400);
    }

    const existing = await User.findOne({ where: { email } });

    if (existing) {
      throw new AppError("Email already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      role,
      email,
      password: hashedPassword,
      name: name || null
    });

    return res.status(201).json({
      success: true,
      token: signToken(user),
      user: {
        id: user.id,
        role: user.role,
        email: user.email,
        name: user.name
      }
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * LOGIN
 */
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError("email and password are required", 400);
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid) {
      throw new AppError("Invalid credentials", 401);
    }

    return res.json({
      success: true,
      token: signToken(user),
      user: {
        id: user.id,
        role: user.role,
        email: user.email,
        name: user.name
      }
    });
  } catch (err) {
    return next(err);
  }
}