import express from "express";

import {
  authMiddleware,
  requireRole
} from "../middleware/authMiddleware.js";

import {
  createSchool,
  listSchools,
  getSchoolById,
  updateSchool,
  deleteSchool
} from "../controllers/school.controller.js";

const router = express.Router();

// GET all schools
router.get(
  "/",
  authMiddleware,
  listSchools
);

// CREATE school (admin only)
router.post(
  "/",
  authMiddleware,
  requireRole("admin"),
  createSchool
);

// GET school by ID
router.get(
  "/:id",
  authMiddleware,
  getSchoolById
);

// UPDATE school (admin only)
router.put(
  "/:id",
  authMiddleware,
  requireRole("admin"),
  updateSchool
);

// DELETE school (admin only)
router.delete(
  "/:id",
  authMiddleware,
  requireRole("admin"),
  deleteSchool
);

export default router;