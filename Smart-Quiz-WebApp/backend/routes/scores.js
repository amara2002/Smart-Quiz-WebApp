import express from "express";
import Score from "../models/Score.js";

const router = express.Router();

// Get all scores
router.get("/", async (req, res) => {
  try {
    const scores = await Score.find().sort({ score: -1 });
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a score
router.post("/", async (req, res) => {
  try {
    const newScore = new Score(req.body);
    await newScore.save();
    res.json(newScore);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
