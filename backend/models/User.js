import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  weeklyGoal: { type: Number, default: 3, min: 1, max: 20 }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
