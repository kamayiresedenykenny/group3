import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import AppError from "../utils/AppError.js";
import User from "../models/user.js";
import config from "../config/config.js";

function signToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
}

export async function register(req, res, next) {
  try {
    const { role, email, password, name } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) throw new AppError("Email exists", 409);

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      role,
      email,
      password: hashed,
      name
    });

    res.status(201).json({
      success: true,
      user
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;

   const user = await User.findOne({ where: { email } });
if (!user) {
  throw new AppError("Invalid credentials", 401);
}
const hashedPassword = await bcrypt.hash(password, 10);
   const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) {
  throw new AppError("Invalid credentials", 401);
}
    res.json({
      success: true,
      token: signToken(user),
      user
    });
  } catch (err) {
    next(err);
  }
}