🎙️ File: /lib/prompts/transcribePrompt.ts

This handles audio/video transcription prompts for Gemini.

// lib/prompts/transcribePrompt.ts

export const buildTranscriptionPrompt = (context: string) => `
You are an expert transcription assistant. Transcribe the following audio or video content with full fidelity.
Include punctuation and paragraphs for readability. Do not summarize; return the full transcript.

${context}
`;