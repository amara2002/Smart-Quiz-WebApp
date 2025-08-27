import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true },
  username: { type: String, unique: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  score: { type: Number, default: 0 },
});

export default mongoose.model("Student", StudentSchema);
