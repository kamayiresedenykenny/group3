import Company from "../models/company.js";
import User from "../models/user.js";

export const seedCompanies = async () => {
  try {
    console.log("🌱 Seeding companies...");

    // check if already seeded
    const existing = await Company.count();
    if (existing > 0) {
      console.log("⚠️ Companies already exist, skipping seed");
      return;
    }

    // get all company users (not just one)
    const users = await User.findAll({
      where: { role: "company" }
    });

    if (users.length === 0) {
      console.log("❌ No company users found");
      return;
    }

    const companies = users.map((user, index) => ({
      userId: user.id,
      name: `Tech Corp ${index + 1}`,
      description: "Software development company",
      location: "Kigali",
      isApproved: true
    }));

    await Company.bulkCreate(companies);

    console.log("✅ Companies seeded successfully");
  } catch (error) {
    console.error("❌ Company seed failed:", error);
  }
};
seedCompanies();