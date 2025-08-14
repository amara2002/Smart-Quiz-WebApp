// backend/models/Score.js
import mongoose from "mongoose";

const scoreSchema = new mongoose.Schema({
  username: String,
  rollNumber: String,
  score: Number,
  totalQuestions: Number,
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Score", scoreSchema);
