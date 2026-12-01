import OpenAI from "openai";
import { questionBank } from "../data/questions.js";

const allowed = ["frontend", "fullstack", "behavioral"];
const client = () => process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateQuestion(req, res) {
  const category = allowed.includes(req.body.category) ? req.body.category : "frontend";
  const level = ["beginner", "intermediate", "advanced"].includes(req.body.level) ? req.body.level : "intermediate";
  try {
    const ai = client();
    if (!ai) {
      const pool = questionBank[category];
      return res.json({ question: pool[Math.floor(Math.random() * pool.length)], source: "sample" });
    }
    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      messages: [
        { role: "system", content: "You are a thoughtful technical interviewer. Return exactly one concise, realistic interview question and no preamble." },
        { role: "user", content: `Create one ${level} ${category} interview question for an early-career software developer.` }
      ],
      temperature: 0.7
    });
    res.json({ question: response.choices[0]?.message?.content?.trim(), source: "ai" });
  } catch (error) {
    res.status(502).json({ message: "AI question generation failed. Check the server API configuration." });
  }
}

export async function evaluateAnswer(req, res) {
  const { question, answer, category = "frontend" } = req.body;
  if (!question?.trim() || !answer?.trim()) return res.status(400).json({ message: "Question and answer are required." });
  try {
    const ai = client();
    if (!ai) {
      const words = answer.trim().split(/\s+/).length;
      const score = Math.max(35, Math.min(85, 45 + Math.round(words / 5)));
      return res.json({ score, feedback: "Good start. Make your answer stronger by explaining the reasoning, giving a concrete example and mentioning trade-offs.", strengths: ["You attempted the question", "You provided an explanation"], improvements: ["Add a practical example", "Explain why you chose this approach", "Mention edge cases"], source: "sample" });
    }
    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Evaluate an early-career developer's interview answer fairly and constructively. Return JSON with score (integer 0-100), feedback (2-4 sentences), strengths (array of strings), improvements (array of strings). Do not reward length alone." },
        { role: "user", content: JSON.stringify({ category, question, answer }) }
      ],
      temperature: 0.3
    });
    const result = JSON.parse(response.choices[0].message.content);
    res.json({ score: Math.max(0, Math.min(100, Number(result.score) || 0)), feedback: result.feedback || "", strengths: result.strengths || [], improvements: result.improvements || [], source: "ai" });
  } catch {
    res.status(502).json({ message: "AI evaluation failed. Check the server API configuration." });
  }
}
