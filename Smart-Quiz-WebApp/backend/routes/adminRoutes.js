import express from "express";
import Student from "./models/Student.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// Admin creates student
router.post("/api/admin/create-student", async (req, res) => {
  try {
    const { fullName, username, rollNumber, email } = req.body;

    // Default password = email
    const hashedPassword = await bcrypt.hash(email, 10);

    const student = new Student({
      fullName,
      username,
      rollNumber,
      password: hashedPassword,
      email
    });

    await student.save();
    res.json({ message: "Student created successfully", student });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Failed to create student", details: err.message });
  }
});

export default router;
