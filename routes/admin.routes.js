import express from "express";

import {
  authMiddleware,
  requireRole
} from "../middleware/authMiddleware.js";

import { adminLanding } from "../controllers/admin.controller.js";

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  requireRole("admin"),
  adminLanding
);

export default router;