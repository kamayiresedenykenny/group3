import express from "express";

import {
  authMiddleware,
  requireRole
} from "../middleware/authMiddleware.js";

import {
  createCompany,
  listCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany
} from "../controllers/company.controller.js";

const router = express.Router();

// GET all companies
router.get(
  "/",
  authMiddleware,
  listCompanies
);

// CREATE company (admin only)
router.post(
  "/",
  authMiddleware,
  requireRole("admin"),
  createCompany
);

// GET company by ID
router.get(
  "/:id",
  authMiddleware,
  getCompanyById
);

// UPDATE company (admin only)
router.put(
  "/:id",
  authMiddleware,
  requireRole("admin"),
  updateCompany
);

// DELETE company (admin only)
router.delete(
  "/:id",
  authMiddleware,
  requireRole("admin"),
  deleteCompany
);

export default router;