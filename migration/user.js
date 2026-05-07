import sequelize from "../config/sequelize.js";
import User from "../models/user.js";

export const createUsersTable = async () => {
  await sequelize.authenticate();
  await User.sync({ alter: true, logging: false });
  console.log("Users table synced successfully");
};

export const runUserMigration = async () => {
  try {
    console.log("Running user migration...");
    await createUsersTable();
    console.log("User migration completed");
  } catch (error) {
    console.error("User migration failed:", error.message);
    throw error;
  }
};