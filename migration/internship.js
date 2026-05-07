import sequelize from "../config/sequelize.js";
import Internship from "../models/internship.js";

export const createInternshipsTable = async () => {
  await sequelize.authenticate();
  await Internship.sync({ alter: true, logging: false });
  console.log("Internships table synced successfully");
};

export const runInternshipMigration = async () => {
  try {
    console.log("Running internship migration...");
    await createInternshipsTable();
    console.log("Internship migration completed");
  } catch (error) {
    console.error("Internship migration failed:", error.message);
    throw error;
  }
};