import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const runRag = async (question, context) => {
  const prompt = `
You are an AI assistant. Use ONLY the context below to answer the question.

CONTEXT:
${context}

QUESTION:
${question}

ANSWER:
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
  });

  return response.choices[0].message.content;
};
