import sequelize from "../config/sequelize.js";
import Student from "../models/student.js";

export const createStudentsTable = async () => {
  await sequelize.authenticate();
  await Student.sync({ alter: true, logging: false });
  console.log("Students table synced successfully");
};

export const runStudentMigration = async () => {
  try {
    console.log("Running student migration...");
    await createStudentsTable();
    console.log("Student migration completed");
  } catch (error) {
    console.error("Student migration failed:", error.message);
    throw error;
  }
};