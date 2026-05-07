import Internship from "../models/internship.js";
import Company from "../models/company.js";

export const seedInternships = async () => {
  try {
    console.log("🌱 Seeding internships...");

    // prevent duplicates
    const existing = await Internship.count();
    if (existing > 0) {
      console.log("⚠️ Internships already exist, skipping seed");
      return;
    }

    // get all companies (better than one)
    const companies = await Company.findAll();

    if (companies.length === 0) {
      console.log("❌ No company found");
      return;
    }

    const internships = [
      {
        title: "Frontend Developer Intern",
        description: "Work with React and UI components",
        requirements: "HTML, CSS, JS",
        location: "Kigali",
        duration: "3 months",
        deadline: new Date("2026-12-31"),
        companyId: companies[0].id
      },
      {
        title: "Backend Developer Intern",
        description: "Work with Node.js APIs",
        requirements: "Node.js, Express, MySQL",
        location: "Remote",
        duration: "6 months",
        deadline: new Date("2026-12-31"),
        companyId: companies[0].id
      }
    ];

    await Internship.bulkCreate(internships);

    console.log("✅ Internships seeded successfully");
  } catch (error) {
    console.error("❌ Internship seed failed:", error);
  }
};
seedInternships();