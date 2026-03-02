import { QdrantClient } from "@qdrant/js-client-rest";
import { embedText } from "../utils/embeddings.js";
import dotenv from "dotenv";
dotenv.config();

const client = new QdrantClient({
  url: process.env.QDRANT_URL,
  apiKey: process.env.QDRANT_API_KEY,
});

export const embedAndStore = async (chunks, pdfName) => {
  // Ensure collection exists
  await client.ensureCollection("pdf_collection", {
    vectors: { size: 1536, distance: "Cosine" },
  });

  const points = [];

  for (let i = 0; i < chunks.length; i++) {
    const vector = await embedText(chunks[i]);

    points.push({
      id: Date.now() + i,
      vector,
      payload: {
        text: chunks[i],
        pdfName,
        chunkIndex: i,
      },
    });
  }

  // Insert into Qdrant
  await client.upsert("pdf_collection", {
    points,
  });
};

export const searchQdrant = async (query) => {
  const queryEmbedding = await embedText(query);

  const result = await client.search("pdf_collection", {
    vector: queryEmbedding,
    limit: 5,
  });

  return result.map((r) => r.payload.text).join("\n");
};
