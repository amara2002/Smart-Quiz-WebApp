// backend/models/QuizControl.js
import mongoose from "mongoose";

const quizControlSchema = new mongoose.Schema({
  startTime: {
    type: Date,
    required: true,
  },
  endTime: {
    type: Date,
    required: true,
  }
}, { timestamps: true }); // optional: tracks createdAt and updatedAt

export default mongoose.model("QuizControl", quizControlSchema);
