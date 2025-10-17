🧾 File: /lib/prompts/summarizePrompt.ts

This handles summarization + metadata extraction from any transcript or text.

// lib/prompts/summarizePrompt.ts

export const buildSummarizationPrompt = (transcript: string) => `
You are a research synthesis assistant. Summarize the following transcript into a structured overview.

Return a concise but comprehensive output in the following JSON format:

{
  "summary": "3-5 paragraph summary of the key ideas",
  "topics": ["main topics"],
  "tags": ["5-10 concise tags"],
  "entities": [
    { "name": "entity name", "type": "person|organization|location|concept" }
  ]
}

Transcript:
${transcript}
`;