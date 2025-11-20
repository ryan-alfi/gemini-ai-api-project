import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.post("/generate-text", async (request, response) => {
  const { prompt } = request.body;

  try {
    const res = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
    });
    response.status(200).json({ result: res.text });
  } catch (e) {
    console.log(e);
    response.status(500).json({ message: e.message });
  }
});
