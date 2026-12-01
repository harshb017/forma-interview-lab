import Session from "../models/Session.js";

export async function createSession(req, res) {
  try {
    const { title, category, durationMinutes, score, question, answer, feedback, strengths, improvements } = req.body;
    const session = await Session.create({ user: req.userId, title, category, durationMinutes, score, question, answer, feedback, strengths, improvements });
    res.status(201).json({ session });
  } catch { res.status(400).json({ message: "Could not save this session. Check the submitted details." }); }
}

export async function listSessions(req, res) {
  const sessions = await Session.find({ user: req.userId }).sort({ createdAt: -1 }).limit(30);
  res.json({ sessions });
}

export async function dashboard(req, res) {
  const sessions = await Session.find({ user: req.userId }).sort({ createdAt: -1 });
  const total = sessions.length;
  const average = total ? Math.round(sessions.reduce((sum, s) => sum + s.score, 0) / total) : 0;
  const minutes = sessions.reduce((sum, s) => sum + s.durationMinutes, 0);
  const user = await (await import("../models/User.js")).default.findById(req.userId);
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const thisWeek = sessions.filter(s => s.createdAt >= weekAgo).length;
  res.json({ stats: { total, average, minutes, thisWeek, weeklyGoal: user?.weeklyGoal || 3 }, sessions: sessions.slice(0, 3) });
}
