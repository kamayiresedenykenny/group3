import Application from "../models/application.js";
import Student from "../models/student.js";
import Internship from "../models/internship.js";

export const seedApplications = async () => {
  try {
    console.log("🌱 Seeding applications...");

    const students = await Student.findAll();
    const internships = await Internship.findAll();

    if (students.length === 0 || internships.length === 0) {
      console.log("❌ Missing students or internships, skipping application seed");
      return;
    }

    // prevent duplicates (important)
    const existing = await Application.count();
    if (existing > 0) {
      console.log("⚠️ Applications already exist, skipping seed");
      return;
    }

    const applications = [
      {
        studentId: students[0].id,
        internshipId: internships[0].id,
        status: "pending",
        cv: "uploads/cv/student1.pdf",
        coverLetter: "I am very interested in this internship opportunity."
      },
      {
        studentId: students[0].id,
        internshipId: internships[0].id,
        status: "accepted",
        cv: "uploads/cv/student1.pdf",
        coverLetter: "I have skills in Node.js and React."
      }
    ];

    await Application.bulkCreate(applications);

    console.log("✅ Applications seeded successfully");
  } catch (error) {
    console.error("❌ Application seed failed:", error);
  }
};
seedApplications();