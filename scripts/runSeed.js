import "dotenv/config.js";

import { seedApplications } from "../seeds/application.js";
import { seedCompanies } from "../seeds/company.js";
import { seedInternships } from "../seeds/internship.js";
import { seedSchools } from "../seeds/school.js";
import { seedStudents } from "../seeds/student.js";
import { seedUsers } from "../seeds/user.js";

/* eslint-disable no-console */

const runSeeds = async () => {
  try {
    console.log("🌱 Starting database seeding...\n");

    await seedUsers();
    await seedSchools();
    await seedStudents();
    await seedCompanies();
    await seedInternships();
    await seedApplications();

    console.log("\n🎉 All seeds completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  }
};

runSeeds();