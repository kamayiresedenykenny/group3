import express from "express";

import {
  authMiddleware,
  requireRole
} from "../middleware/authMiddleware.js";

import {
  createInternship,
  listInternships,
  getInternshipById,
  updateInternship,
  deleteInternship
} from "../controllers/internship.controller.js";

const router = express.Router();

// GET all internships
router.get(
  "/",
  authMiddleware,
  listInternships
);

// CREATE internship (company/admin only)
router.post(
  "/",
  authMiddleware,
  requireRole("company", "admin"),
  createInternship
);

// GET internship by ID
router.get(
  "/:id",
  authMiddleware,
  getInternshipById
);

// UPDATE internship (company/admin only)
router.put(
  "/:id",
  authMiddleware,
  requireRole("company", "admin"),
  updateInternship
);

// DELETE internship (company/admin only)
router.delete(
  "/:id",
  authMiddleware,
  requireRole("company", "admin"),
  deleteInternship
);

export default router;