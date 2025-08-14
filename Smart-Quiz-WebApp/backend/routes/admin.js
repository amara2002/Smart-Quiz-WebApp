import Admin from "./models/Admin.js";

// Admin login
app.post("/api/admin/login", async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(400).json({ error: "Admin not found" });

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) return res.status(400).json({ error: "Invalid password" });

  const token = jwt.sign({ id: admin._id, username: admin.username, role: "admin" }, JWT_SECRET, { expiresIn: "1d" });
  res.json({ token, username: admin.username });
});

// Protected admin dashboard
app.get("/api/admin/students", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Forbidden" });
  const students = await User.find().select("-password");
  res.json(students);
});
