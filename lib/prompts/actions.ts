⚙️ File: /app/material/[id]/actions.ts

This is where your server actions live for both transcription and summarization.
Each action:

Fetches the file/transcript from Supabase

Sends it to Gemini via Vercel AI SDK

Updates Supabase with the results

// app/material/[id]/actions.ts
"use server";

import { geminiFlash } from "@/lib/geminiClient";
import { buildTranscriptionPrompt } from "@/lib/prompts/transcribePrompt";
import { buildSummarizationPrompt } from "@/lib/prompts/summarizePrompt";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // use service key for server-side updates
);

// Transcribe file manually triggered by user
export async function transcribeMaterial(materialId: string, fileUrl: string) {
  const prompt = buildTranscriptionPrompt(`File URL: ${fileUrl}`);
  const { text } = await geminiFlash.generateText({ prompt });

  await supabase
    .from("materials")
    .update({ transcript: text })
    .eq("id", materialId);

  return { transcript: text };
}

// Summarize + extract metadata
export async function summarizeMaterial(materialId: string, transcript: string) {
  const prompt = buildSummarizationPrompt(transcript);
  const { text } = await geminiFlash.generateText({ prompt });

  // Parse JSON safely
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = { summary: text, topics: [], tags: [], entities: [] };
  }

  await supabase
    .from("materials")
    .update({
      summary: parsed.summary,
      topics: parsed.topics,
      tags: parsed.tags,
      entities: parsed.entities,
    })
    .eq("id", materialId);

  return parsed;
}