import express from "express";

import { register, login } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// REGISTER user
router.post("/register", register);

// LOGIN user
router.post("/login", login);

// GET current user
router.get("/me", authMiddleware, (req, res) => {
  return res.json({
    success: true,
    user: req.user
  });
});

export default router;