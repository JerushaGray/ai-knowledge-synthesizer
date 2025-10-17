🧩 File: /supabase/seed.sql
-- =========================================================
-- SEED DATA for AI Knowledge Synthesizer MVP
-- This populates the materials table with example entries
-- =========================================================

-- Example 1: Audio Lecture (pre-transcribed)
insert into public.materials (
  title, type, source_url, transcript, summary, topics, tags, entities
) values (
  'AI in Education - Lecture 1',
  'audio',
  'https://example.com/audio/ai-lecture.mp3',
  'Today we discuss how AI models like Gemini and ChatGPT are transforming personalized learning. Key points include adaptive assessments, intelligent tutoring, and automated grading systems.',
  'This lecture explores how generative AI is reshaping education through adaptive learning, content generation, and student feedback loops.',
  array['AI in education', 'personalized learning', 'automation'],
  array['AI', 'education', 'adaptive', 'chatbots', 'Gemini'],
  '[{"name":"Gemini","type":"model"},{"name":"ChatGPT","type":"model"}]'::jsonb
);

-- Example 2: Research Article
insert into public.materials (
  title, type, source_url, summary, topics, tags, entities
) values (
  'Cognitive Load in Multimedia Learning',
  'text',
  'https://example.com/articles/cognitive-load',
  'An article explaining how multimedia design impacts human cognition and learning efficiency. It introduces the split-attention effect and offers design recommendations.',
  array['Cognitive load', 'multimedia learning', 'instructional design'],
  array['cognition', 'learning', 'psychology', 'education', 'design'],
  '[{"name":"John Sweller","type":"person"}]'::jsonb
);

-- Example 3: Video Explainer
insert into public.materials (
  title, type, source_url, summary, topics, tags, entities
) values (
  'Neural Networks Explained Visually',
  'video',
  'https://youtube.com/watch?v=dQw4w9WgXcQ',
  'A video explaining the basic structure of neural networks using visual analogies. Covers input layers, weights, activation functions, and backpropagation.',
  array['Neural networks', 'machine learning', 'visual explanation'],
  array['AI', 'deep learning', 'tutorial', 'video'],
  '[{"name":"Geoffrey Hinton","type":"person"}]'::jsonb
);

-- Example 4: Raw Upload (no transcript or summary yet)
insert into public.materials (
  title, type, storage_path
) values (
  'Interview with AI Researcher',
  'audio',
  'materials/interview_ai_researcher.mp3'
);

🧠 How to Use

Open your Supabase dashboard → SQL Editor.

Paste the script above into a new query tab.

Click Run.

Visit your dashboard page in V0.dev — you’ll now see seeded entries!