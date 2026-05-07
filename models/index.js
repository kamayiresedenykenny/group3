import sequelize from "../config/sequelize.js";

import Student from "./student.js";
import School from "./school.js";
import Company from "./company.js";
import Internship from "./internship.js";
import Application from "./application.js";
import User from "./user.js";

// =====================
// ASSOCIATIONS
// =====================

// School → Student (1:M)
School.hasMany(Student, { foreignKey: "schoolId" });
Student.belongsTo(School, { foreignKey: "schoolId" });

// Company → Internship (1:M)
Company.hasMany(Internship, { foreignKey: "companyId" });
Internship.belongsTo(Company, { foreignKey: "companyId" });

// Student → Application (1:M)
Student.hasMany(Application, { foreignKey: "studentId" });
Application.belongsTo(Student, { foreignKey: "studentId" });

// Internship → Application (1:M)
Internship.hasMany(Application, { foreignKey: "internshipId" });
Application.belongsTo(Internship, { foreignKey: "internshipId" });

// Company → Application (1:M)
Company.hasMany(Application, { foreignKey: "companyId" });
Application.belongsTo(Company, { foreignKey: "companyId" });

// =====================
// DB SYNC HELPER
// =====================

export const syncDb = async ({ force = false } = {}) => {
  await sequelize.sync({ alter: false, force });
};

// =====================
// EXPORT MODELS
// =====================

export {
  sequelize,
  Student,
  School,
  Company,
  Internship,
  Application,
  User
};