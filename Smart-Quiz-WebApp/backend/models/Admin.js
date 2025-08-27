import express from "express";
import Student from "../models/Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = express.Router();
export let quizOpen = false; // quiz status
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

// Admin login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (username !== process.env.ADMIN_USER || password !== process.env.ADMIN_PASS) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "1d" });
    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

// Create student
router.post("/create-student", async (req, res) => {
  try {
    const { fullName, rollNumber, email, username } = req.body;
    const hashedPassword = await bcrypt.hash(email, 10); // default password = email

    const student = new Student({
      fullName,
      rollNumber,
      username: username || rollNumber,
      email,
      password: hashedPassword,
    });

    await student.save();
    res.json({ message: "Student created successfully", student });
  } catch (err) {
    res.status(400).json({ error: "Username or Roll Number already exists" });
  }
});

// Get all students
router.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch students" });
  }
});

// Update student info
router.put("/students/:id", async (req, res) => {
  try {
    const { fullName, rollNumber, username, email } = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { fullName, rollNumber, username, email },
      { new: true }
    );
    res.json({ message: "Student updated successfully", student: updatedStudent });
  } catch (err) {
    res.status(500).json({ error: "Failed to update student", details: err.message });
  }
});

// Quiz control
router.get("/quiz-status", (req, res) => res.json({ open: quizOpen }));

router.post("/toggle-quiz", (req, res) => {
  const { open } = req.body;
  quizOpen = open;
  res.json({ open: quizOpen });
});

export default router;
