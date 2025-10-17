🧩 Supabase Schema (schema.sql)
-- ========================================================
-- SCHEMA: AI Knowledge Synthesizer MVP
-- Purpose: Store uploaded/linked materials, transcripts,
-- summaries, and metadata. Single-user, no auth required.
-- ========================================================

-- 1️⃣ Create the materials table
create table if not exists public.materials (
  id uuid primary key default uuid_generate_v4(),
  title text,
  type text check (type in ('audio', 'video', 'text', 'link')),
  source_url text,
  storage_path text,
  transcript text,
  summary text,
  topics text[],
  tags text[],
  entities jsonb,
  uploaded_at timestamptz default now()
);

comment on table public.materials is 'Stores user-uploaded or linked content, plus AI-generated transcripts and summaries.';

-- 2️⃣ Enable Row Level Security (required by Supabase)
alter table public.materials enable row level security;

-- For now, allow open access (single-user MVP)
create policy "Allow all access to materials"
  on public.materials
  for all
  using (true)
  with check (true);

-- 3️⃣ Create storage bucket for uploaded files
insert into storage.buckets (id, name, public)
values ('materials', 'materials', true)
on conflict (id) do nothing;

-- 4️⃣ Allow public read/write on the 'materials' bucket
create policy "Public read access to materials bucket"
  on storage.objects for select
  using (bucket_id = 'materials');

create policy "Public insert access to materials bucket"
  on storage.objects for insert
  with check (bucket_id = 'materials');

create policy "Public update access to materials bucket"
  on storage.objects for update
  using (bucket_id = 'materials');

create policy "Public delete access to materials bucket"
  on storage.objects for delete
  using (bucket_id = 'materials');

-- 5️⃣ Optional: Add helpful indexes for performance
create index if not exists idx_materials_type on public.materials(type);
create index if not exists idx_materials_uploaded_at on public.materials(uploaded_at desc);

-- 6️⃣ Optional: Example data seed
-- insert into materials (title, type, source_url)
-- values ('Sample Lecture', 'video', 'https://youtube.com/example');

🧠 How to Use in Supabase

Open your Supabase dashboard → SQL Editor.

Paste the full script above.

Click Run.

Confirm:

Table materials exists in public

Storage bucket materials appears under Storage

Policies are active (in RLS view)

⚠️ Notes

This setup uses open policies for simplicity. Anyone with your API key can read/write.
✅ Fine for MVP / local testing.
⚠️ When you move to multi-user, we’ll add a user_id uuid references auth.users(id) column and secure RLS policies.

entities jsonb lets you flexibly store AI-extracted entities (e.g., [{ "name": "OpenAI", "type": "org" }]).

You can extend the schema later with:

alter table materials add column embeddings vector(1536);


…to enable semantic search with pgvector.