import { searchQdrant } from "../services/qdrantService.js";
import { runRag } from "../services/ragService.js";

export const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;

    const context = await searchQdrant(question);
    const answer = await runRag(question, context);

    res.json({ answer, context });

  } catch (error) {
    console.error("Chat Error:", error);
    res.status(500).json({ error: error.message });
  }
};
