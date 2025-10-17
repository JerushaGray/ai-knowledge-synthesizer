🧠 AI Knowledge Synthesizer (MVP)

An AI-powered workspace for organizing and synthesizing mixed-media research content.
Upload or link audio, video, text, or articles → transcribe → summarize → export structured insights.

Built with:

Next.js 15 (App Router)

Supabase (DB + storage)

Gemini 2.5-flash via Vercel AI SDK

⚡ Features

✅ Upload or link materials (audio, video, text, or URLs)
✅ Manual AI transcription (Gemini 2.5-flash)
✅ AI summarization + metadata extraction
✅ Dashboard view of all materials
✅ Export summaries as .txt
✅ Built for single-user MVP (no auth)

🧩 Tech Stack
Layer	Tech
Frontend	Next.js 15 (App Router, Server Actions, Tailwind UI)
Backend	Supabase (Postgres + Storage)
AI Models	Gemini 2.5-flash (Vercel AI SDK)
Styling	Tailwind CSS
Deployment	Vercel / Supabase cloud⚙️ Local Setup
1️⃣ Clone + Install
git clone https://github.com/yourusername/ai-knowledge-synthesizer
cd ai-knowledge-synthesizer
npm install

2️⃣ Configure Environment Variables

Create .env.local at the project root:

NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT.supabase.co"
SUPABASE_SERVICE_ROLE_KEY="YOUR_SUPABASE_SERVICE_ROLE_KEY"
GOOGLE_API_KEY="YOUR_GEMINI_API_KEY"


Get Supabase keys from Project Settings → API

Get a Gemini API key from makersuite.google.com
 or your Google Cloud console.

3️⃣ Initialize Database

Run the provided schema + seed in your Supabase SQL Editor:

-- /supabase/schema.sql
-- /supabase/seed.sql


Verify that:

Table materials exists

Bucket materials is created under Storage

4️⃣ Run Dev Server
npm run dev


Visit ➜ http://localhost:3000

🧭 Folder Overview
/
├── app/
│   ├── page.tsx               # Dashboard
│   ├── upload/page.tsx        # Upload new material
│   ├── material/[id]/page.tsx # Detail view
│   ├── api/export/route.ts    # Export summaries
│
├── components/                # UI building blocks
├── lib/                       # Gemini + Supabase clients + prompts
├── supabase/                  # schema.sql + seed.sql
├── types/                     # TypeScript definitions
├── utils/                     # Server helpers (upload, export)
├── .env.local                 # API keys + environment vars

🧠 How It Works

Upload or link a file → stored in Supabase.

Transcribe with Gemini 2.5-flash → transcript saved in DB.

Summarize + extract topics/tags → stored alongside transcript.

Dashboard displays summaries + metadata.

Export summaries to .txt or copy to clipboard.

🚀 Deployment

Deploy frontend via Vercel

Connect Supabase backend

Add the same .env variables in Vercel → Project Settings → Environment Variables

Redeploy to apply.

🧩 Next Up (Optional Enhancements)

🧠 Semantic linking with pgvector embeddings

👥 Supabase Auth for multi-user workspaces

🗺️ Knowledge Graph View (topic clusters & relationships)

🔍 Search by tags / topics

🧑‍💻 Credits

Created with ❤️ using V0.dev + Supabase + Gemini 2.5-flash
Prompt-crafted by Code with AI V0 Prompt Forge