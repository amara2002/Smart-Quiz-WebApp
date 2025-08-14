import User from "./models/User.js";
import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

// Student registration
app.post("/api/student/register", async (req, res) => {
  const { username, rollNumber, password } = req.body;
  try {
    const user = new User({ username, rollNumber, password });
    await user.save();
    res.json({ message: "Student registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "Username or Roll Number already exists" });
  }
});

// Student login
app.post("/api/student/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ error: "User not found" });

  const isMatch = await user.comparePassword(password);
  if (!isMatch) return res.status(400).json({ error: "Invalid password" });

  const token = jwt.sign({ id: user._id, username: user.username, role: "student" }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, username: user.username, rollNumber: user.rollNumber });
});
