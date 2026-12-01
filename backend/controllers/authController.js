import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { createToken } from "../utils/token.js";

const safeUser = (user) => ({ id: user._id, name: user.name, email: user.email, weeklyGoal: user.weeklyGoal });

export async function signup(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: "Name, email and password are required." });
    if (password.length < 8) return res.status(400).json({ message: "Password must be at least 8 characters." });
    const normalizedEmail = email.toLowerCase().trim();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: "An account with this email already exists." });
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: createToken(user._id), user: safeUser(user) });
  } catch (error) { res.status(500).json({ message: "Could not create account." }); }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase().trim() }).select("+password");
    if (!user || !await bcrypt.compare(password || "", user.password)) return res.status(401).json({ message: "Email or password is incorrect." });
    res.json({ token: createToken(user._id), user: safeUser(user) });
  } catch { res.status(500).json({ message: "Could not sign in." }); }
}

export async function me(req, res) {
  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: "Account not found." });
  res.json({ user: safeUser(user) });
}
