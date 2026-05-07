import School from "../models/school.js";

export const seedSchools = async () => {
  try {
    console.log("🌱 Seeding schools...");

    // prevent duplicates
    const existing = await School.count();
    if (existing > 0) {
      console.log("⚠️ Schools already exist, skipping seed");
      return;
    }

    const schools = [
      {
        name: "University of Rwanda",
        location: "Kigali",
        contactEmail: "info@ur.ac.rw"
      },
      {
        name: "AUCA",
        location: "Kigali",
        contactEmail: "info@auca.ac.rw"
      }
    ];

    await School.bulkCreate(schools);

    console.log("✅ Schools seeded successfully");
  } catch (error) {
    console.error("❌ School seed failed:", error);
  }
};
seedSchools();