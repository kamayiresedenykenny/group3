import bcrypt from "bcrypt";
import Student from "../models/student.js";
import User from "../models/user.js";
import School from "../models/school.js";

export const seedStudents = async () => {
  try {
    console.log("🌱 Seeding students...");

    // prevent duplicates
    const existing = await Student.count();
    if (existing > 0) {
      console.log("⚠️ Students already exist, skipping seed");
      return;
    }

    const school = await School.findOne();

    if (!school) {
      console.log("❌ No school found, skipping student seed");
      return;
    }

    const user = await User.create({
      name: "Student One",
      email: "student1@test.com",
      password: await bcrypt.hash("123456", 10),
      role: "student"
    });

    await Student.create({
      userId: user.id,
      schoolId: school.id,
      phone: "0780000000",
      fieldOfStudy: "Software Engineering",
      cv: "cv.pdf"
    });

    console.log("✅ Student seeded successfully");
  } catch (error) {
    console.error("❌ Student seed failed:", error);
  }
};
seedStudents();