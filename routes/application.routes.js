import express from "express";

import {
  authMiddleware,
  requireRole
} from "../middleware/authMiddleware.js";

import {
  createApplication,
  listApplications,
  getApplicationById,
  updateApplication,
  deleteApplication
} from "../controllers/application.controller.js";

const router = express.Router();

// GET all applications
router.get(
  "/",
  authMiddleware,
  requireRole("admin", "company", "student"),
  listApplications
);

// CREATE application (student only)
router.post(
  "/",
  authMiddleware,
  requireRole("student"),
  createApplication
);

// GET application by ID
router.get(
  "/:id",
  authMiddleware,
  requireRole("admin", "company", "student"),
  getApplicationById
);

// UPDATE application (admin & company)
router.put(
  "/:id",
  authMiddleware,
  requireRole("admin", "company"),
  updateApplication
);

// DELETE application (admin & student)
router.delete(
  "/:id",
  authMiddleware,
  requireRole("admin", "student"),
  deleteApplication
);

export default router;