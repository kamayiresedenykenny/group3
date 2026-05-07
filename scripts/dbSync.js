import "dotenv/config.js";

import { runApplicationMigration } from "../migration/application.js";
import { runCompanyMigration } from "../migration/company.js";
import { runInternshipMigration } from "../migration/internship.js";
import { runSchoolMigration } from "../migration/school.js";
import { runStudentMigration } from "../migration/student.js";
import { runUserMigration } from "../migration/user.js";

import { syncDb } from "../models/index.js";

/* eslint-disable no-console */

async function run() {
  try {
    console.log("🚀 Starting DB sync...");

    // optional global sync
    await syncDb({ force: false });

    // migrations order (IMPORTANT)
    await runUserMigration();
    await runSchoolMigration();
    await runStudentMigration();
    await runCompanyMigration();
    await runInternshipMigration();
    await runApplicationMigration();

    console.log("✅ DB sync completed successfully.");
    process.exit(0);
  } catch (err) {
    console.error("❌ DB sync failed:", err);
    process.exit(1);
  }
}

run();