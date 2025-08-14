// backend/routes/admin.js
const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Static admin credentials for testing
const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = jwt.sign({ username }, "secret_key", { expiresIn: "1h" });
    return res.json({ token });
  } else {
    return res.status(401).json({ message: "Invalid username or password" });
  }
});

module.exports = router;
