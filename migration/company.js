import sequelize from "../config/sequelize.js";
import Company from "../models/company.js";

export const createCompaniesTable = async () => {
  await sequelize.authenticate();
  await Company.sync({ alter: true, logging: false });
  console.log("Companies table synced successfully");
};

export const runCompanyMigration = async () => {
  try {
    console.log("Running company migration...");
    await createCompaniesTable();
    console.log("Company migration completed");
  } catch (error) {
    console.error("Company migration failed:", error.message);
    throw error;
  }
};