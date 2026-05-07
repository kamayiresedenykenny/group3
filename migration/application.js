import sequelize from "../config/sequelize.js";
import Application from "../models/application.js";

export const createApplicationsTable = async () => {
  await sequelize.authenticate();
  await Application.sync({ alter: true, logging: false });
  console.log("Applications table synced successfully");
};

export const runApplicationMigration = async () => {
  try {
    console.log("Running application migration...");
    await createApplicationsTable();
    console.log("Application migration completed");
  } catch (error) {
    console.error("Application migration failed:", error.message);
    throw error;
  }
};