import express from "express";
import Question from "../models/Question.js";
import { quizOpen } from "./admin.js";

const router = express.Router();

// Get questions (only if quiz is open)
router.get("/", (req, res) => {
  if (!quizOpen) return res.status(403).json({ error: "Quiz is not open" });

  Question.find()
    .then((questions) => res.json(questions))
    .catch((err) => res.status(500).json({ error: err.message }));
});

// Add question
router.post("/", async (req, res) => {
  try {
    const question = new Question(req.body);
    await question.save();
    res.json(question);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update question
router.put("/:id", async (req, res) => {
  try {
    const updated = await Question.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete question
router.delete("/:id", async (req, res) => {
  try {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: "Question deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
