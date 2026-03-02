// import { pdf } from "pdf-parse";
// import { chunkText } from "../utils/chunkText.js";
// import { embedAndStore } from "../services/qdrantService.js";

// export const uploadPdf = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No PDF uploaded" });
//     }

//     const buffer = req.file.buffer;
//     const pdfData = await pdfParse(buffer);

//     const text = pdfData.text;

//     // 1. Chunk the text
//     const chunks = chunkText(text);

//     // 2. Store in Qdrant
//     await embedAndStore(chunks, req.file.originalname);

//     return res.json({
//       success: true,
//       message: "PDF indexed successfully!",
//       totalChunks: chunks.length,
//     });

//   } catch (error) {
//     console.error("Upload Error:", error);
//     return res.status(500).json({ success: false, error: error.message });
//   }
// };


// import pkg from "pdf-parse";
// const pdfParse = pkg;

// import { chunkText } from "../utils/chunkText.js";
// import { embedAndStore } from "../services/qdrantService.js";

// export const uploadPdf = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "No PDF uploaded" });
//     }

//     const buffer = req.file.buffer;
//     const pdfData = await pdfParse(buffer);

//     const text = pdfData.text;

//     const chunks = chunkText(text);

//     await embedAndStore(chunks, req.file.originalname);

//     return res.json({
//       success: true,
//       message: "PDF indexed successfully!",
//       totalChunks: chunks.length
//     });

//   } catch (error) {
//     console.error("Upload Error:", error);
//     return res.status(500).json({ success: false, error: error.message });
//   }
// };



import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

import { chunkText } from "../utils/chunkText.js";
import { embedAndStore } from "../services/qdrantService.js";

export const uploadPdf = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No PDF uploaded" });
    }

    const buffer = req.file.buffer;

    const pdfData = await pdfParse(buffer); // ← now works!
    const text = pdfData.text;

    const chunks = chunkText(text);

    await embedAndStore(chunks, req.file.originalname);
    

    res.json({
      success: true,
      message: "PDF indexed successfully!",
      totalChunks: chunks.length,
    });

  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};
