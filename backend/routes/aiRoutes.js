import { Router } from "express";
import { generateQuestion, evaluateAnswer } from "../controllers/aiController.js";
import { protect } from "../middleware/auth.js";
const router = Router();
router.post("/question", protect, generateQuestion);
router.post("/evaluate", protect, evaluateAnswer);
export default router;
