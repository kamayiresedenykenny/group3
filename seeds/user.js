import bcrypt from "bcrypt";
import User from "../models/user.js";

export const seedUsers = async () => {
  try {
    console.log("🌱 Seeding users...");

    // prevent duplicates
    const existing = await User.count();
    if (existing > 0) {
      console.log("⚠️ Users already exist, skipping seed");
      return;
    }

    const passwordHash = await bcrypt.hash("123456", 10);

    const users = [
      {
        name: "Admin User",
        email: "admin@example.com",
        password: passwordHash,
        role: "admin"
      },
      {
        name: "Student User",
        email: "student@example.com",
        password: passwordHash,
        role: "student"
      },
      {
        name: "Company User",
        email: "company@example.com",
        password: passwordHash,
        role: "company"
      }
    ];

    await User.bulkCreate(users);

    console.log("✅ Users seeded successfully");
  } catch (error) {
    console.error("❌ User seed failed:", error);
  }
};
seedUsers();