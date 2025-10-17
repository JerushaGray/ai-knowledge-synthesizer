🧠 File: /lib/geminiClient.ts
// lib/geminiClient.ts
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai"; // Vercel AI SDK

// Load from environment variable
const gemini = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_API_KEY!,
});

/**
 * Use Gemini 2.5-flash model by default.
 * This is fast, accurate, and cost-efficient for summarization/transcription.
 */
export const geminiFlash = gemini("models/gemini-2.5-flash");