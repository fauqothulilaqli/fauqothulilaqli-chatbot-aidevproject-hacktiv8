import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv"

dotenv.config();

const API_KEY= process.env.API_KEY;

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({
    apiKey: API_KEY
});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Hallo apakabar?",
  });
  console.log(response.text);
}

main();