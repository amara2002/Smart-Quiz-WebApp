// backend/models/Student.js
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  fullName: String,
  username: { type: String, unique: true },
  rollNumber: String,
  password: String
});

export default mongoose.model("Student", studentSchema);
