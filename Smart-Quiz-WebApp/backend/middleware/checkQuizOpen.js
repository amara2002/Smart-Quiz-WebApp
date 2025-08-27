import QuizControl from "../models/QuizControl.js";

export const checkQuizOpen = async (req, res, next) => {
  try {
    const quiz = await QuizControl.findOne();
    if (!quiz) return res.status(400).json({ error: "Quiz schedule not set by admin" });

    const now = new Date();

    if (now < quiz.startTime) return res.status(403).json({ error: "Quiz has not started yet" });
    if (now > quiz.endTime) return res.status(403).json({ error: "Quiz has ended" });

    next(); // quiz is open
  } catch (err) {
    res.status(500).json({ error: "Failed to check quiz status", details: err.message });
  }
};
