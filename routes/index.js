import express from "express";

import studentRoutes from "./student.routes.js";
import schoolRoutes from "./school.routes.js";
import companyRoutes from "./company.routes.js";
import internshipRoutes from "./internship.routes.js";
import applicationRoutes from "./application.routes.js";
import adminRoutes from "./admin.routes.js";
import authRoutes from "./auth.routes.js";

const router = express.Router();


router.use("/auth", authRoutes);
router.use("/students", studentRoutes);
router.use("/schools", schoolRoutes);
router.use("/companies", companyRoutes);
router.use("/internships", internshipRoutes);
router.use("/applications", applicationRoutes);
router.use("/admin", adminRoutes);

export default router;