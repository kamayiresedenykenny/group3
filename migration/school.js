import sequelize from "../config/sequelize.js";
import School from "../models/school.js";

export const createSchoolsTable = async () => {
  await sequelize.authenticate();
  await School.sync({ alter: true, logging: false });
  console.log("Schools table synced successfully");
};

export const runSchoolMigration = async () => {
  try {
    console.log("Running school migration...");
    await createSchoolsTable();
    console.log("School migration completed");
  } catch (error) {
    console.error("School migration failed:", error.message);
    throw error;
  }
};