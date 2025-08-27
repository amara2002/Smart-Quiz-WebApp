import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Student from "./models/Student.js";
import Question from "./models/Question.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

// ---------------------
// MongoDB connection
// ---------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// ---------------------
// Quiz status
// ---------------------
let quizOpen = false;

// ---------------------
// Admin routes
// ---------------------

// Admin login
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  if (username !== process.env.ADMIN_USER || password !== process.env.ADMIN_PASS) {
    return res.status(400).json({ error: "Invalid credentials" });
  }
  const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ message: "Login successful", token });
});

// Create student
app.post("/api/admin/create-student", async (req, res) => {
  try {
    const { fullName, rollNumber, email, username } = req.body;

    const exists = await Student.findOne({ $or: [{ rollNumber }, { username }] });
    if (exists) return res.status(400).json({ error: "Roll Number or username already exists" });

    const hashedPassword = await bcrypt.hash(email, 10); // default password = email
    const student = new Student({
      fullName,
      rollNumber,
      username: username || rollNumber,
      email,
      password: hashedPassword,
      score: 0,
    });
    await student.save();
    res.json({ message: "Student created successfully", student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create student", details: err.message });
  }
});

// Get all students
app.get("/api/admin/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch students", details: err.message });
  }
});

// Update student
app.put("/api/admin/students/:id", async (req, res) => {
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

// Delete student
app.delete("/api/admin/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });

    res.json({ message: "Student deleted successfully", student });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete student", details: err.message });
  }
});

// Toggle quiz
app.get("/api/admin/quiz-status", (req, res) => res.json({ open: quizOpen }));
app.post("/api/admin/toggle-quiz", (req, res) => {
  const { open } = req.body;
  quizOpen = open;
  res.json({ open: quizOpen });
});

// ---------------------
// Student routes
// ---------------------

// Student login
app.post("/api/student/login", async (req, res) => {
  try {
    const { rollNumber, password } = req.body;
    const student = await Student.findOne({ rollNumber });
    if (!student) return res.status(400).json({ error: "Student not found" });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: student._id, role: "student" }, JWT_SECRET, { expiresIn: "1d" });

    res.json({
      message: "Login successful",
      token,
      rollNumber: student.rollNumber,
      fullName: student.fullName,
      email: student.email,
      score: student.score || 0,
    });
  } catch (err) {
    res.status(500).json({ error: "Login failed", details: err.message });
  }
});

// Change password
app.post("/api/student/change-password", async (req, res) => {
  try {
    const { rollNumber, oldPassword, newPassword } = req.body;
    const student = await Student.findOne({ rollNumber });
    if (!student) return res.status(400).json({ error: "Student not found" });

    const isMatch = await bcrypt.compare(oldPassword, student.password);
    if (!isMatch) return res.status(400).json({ error: "Old password incorrect" });

    student.password = await bcrypt.hash(newPassword, 10);
    await student.save();

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to change password", details: err.message });
  }
});

// Submit score
app.post("/api/students/:rollNumber/score", async (req, res) => {
  try {
    const { rollNumber } = req.params;
    const { score } = req.body;

    const student = await Student.findOne({ rollNumber });
    if (!student) return res.status(400).json({ error: "Student not found" });

    student.score = Number(score);
    await student.save();

    res.json({ message: "Score updated successfully", score: student.score });
  } catch (err) {
    res.status(500).json({ error: "Failed to update score", details: err.message });
  }
});

// ---------------------
// Questions routes
// ---------------------

// Get questions (only if quiz open)
app.get("/api/questions", async (req, res) => {
  try {
    if (!quizOpen) return res.status(403).json({ error: "Quiz is currently closed" });
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch questions", details: err.message });
  }
});

// Add question (admin only)
app.post("/api/admin/questions", async (req, res) => {
  try {
    const newQuestion = new Question(req.body);
    await newQuestion.save();
    res.json(newQuestion);
  } catch (err) {
    res.status(500).json({ error: "Failed to add question", details: err.message });
  }
});

// ---------------------
// Start server
// ---------------------
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
