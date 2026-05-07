import express from "express";

import {
  authMiddleware,
  requireRole
} from "../middleware/authMiddleware.js";

import {
  createStudent,
  listStudents,
  getStudentById,
  updateStudent,
  deleteStudent
} from "../controllers/student.controller.js";

const router = express.Router();

// GET all students
router.get(
  "/",
  authMiddleware,
  listStudents
);

// CREATE student (admin only)
router.post(
  "/",
  authMiddleware,
  requireRole("admin"),
  createStudent
);

// GET student by ID
router.get(
  "/:id",
  authMiddleware,
  getStudentById
);

// UPDATE student (admin only)
router.put(
  "/:id",
  authMiddleware,
  requireRole("admin"),
  updateStudent
);

// DELETE student (admin only)
router.delete(
  "/:id",
  authMiddleware,
  requireRole("admin"),
  deleteStudent
);

export default router;