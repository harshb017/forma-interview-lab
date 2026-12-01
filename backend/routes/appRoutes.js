import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { createSession, listSessions, dashboard } from "../controllers/sessionController.js";
import { questionBank } from "../data/questions.js";
const router = Router();
router.use(protect);
router.get("/dashboard", dashboard);
router.get("/questions", (req, res) => {
  const category = ["frontend", "fullstack", "behavioral"].includes(req.query.category) ? req.query.category : "frontend";
  res.json({ questions: questionBank[category] });
});
router.post("/sessions", createSession);
router.get("/sessions", listSessions);
export default router;
