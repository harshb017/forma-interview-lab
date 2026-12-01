import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true },
  category: { type: String, enum: ["frontend", "fullstack", "behavioral"], required: true },
  durationMinutes: { type: Number, default: 10 },
  score: { type: Number, min: 0, max: 100, default: 0 },
  question: String,
  answer: String,
  feedback: String,
  strengths: [String],
  improvements: [String]
}, { timestamps: true });

export default mongoose.model("Session", sessionSchema);
