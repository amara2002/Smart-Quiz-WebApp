import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// ---------------- MONGODB CONNECTION ----------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB connection error:", err));

// ---------------- SCHEMAS ----------------
const studentSchema = new mongoose.Schema({
  fullName: String,
  username: { type: String, unique: true },
  rollNumber: String,
  password: String,
  score: { type: Number, default: 0 },
  date: { type: Date, default: Date.now }
});

const Student = mongoose.model("Student", studentSchema);

const adminSchema = new mongoose.Schema({
  username: String,
  password: String
});

const Admin = mongoose.model("Admin", adminSchema);

const questionSchema = new mongoose.Schema({
  question: String,
  options: [String],
  answer: String
});

const Question = mongoose.model("Question", questionSchema);

// ---------------- ROUTES ----------------

// Student registration
app.post("/api/register", async (req, res) => {
  try {
    const { fullName, username, rollNumber, password, email } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const student = new Student({ fullName, username, rollNumber, password: hashedPassword });
    await student.save();
    res.json({ message: "Registration successful" });
  } catch (err) {
    res.status(400).json({ error: "Registration failed", details: err.message });
  }
});

// Student login
app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const student = await Student.findOne({ username });
    if (!student) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: student._id, role: "student" }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ message: "Login successful", token });
  } catch (err) {
    res.status(500).json({ error: "Login failed", details: err.message });
  }
});

// Fetch questions
app.get("/api/questions", async (req, res) => {
  try {
    const questions = await Question.find();
    res.json(questions);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});

// Submit student score
app.post("/api/score", async (req, res) => {
  try {
    const { username, score } = req.body;
    if (!username || score === undefined) return res.status(400).json({ error: "Username and score required" });

    const student = await Student.findOne({ username });
    if (!student) return res.status(400).json({ error: "Student not found" });

    student.score = score;
    student.date = new Date();
    await student.save();
    res.json({ message: "Score saved successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save score", details: err.message });
  }
});

// Admin login
app.post("/api/admin/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(400).json({ error: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    const token = jwt.sign({ id: admin._id, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ message: "Admin login successful", token });
  } catch (err) {
    res.status(500).json({ error: "Admin login failed", details: err.message });
  }
});

// Fetch all student scores (Admin)
app.get("/api/scores", async (req, res) => {
  const students = await Student.find().select("-password");
  res.json(students);
});

// ---------------- SERVER START ----------------
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
