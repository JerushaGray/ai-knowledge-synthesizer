// app/material/[id]/page.tsx
import { supabase } from "@/lib/supabaseClient";
import { transcribeMaterial, summarizeMaterial } from "./actions";
import type { Material } from "@/types/material";
import { revalidatePath } from "next/cache";
import Link from "next/link";

export default async function MaterialDetail({ params }: { params: { id: string } }) {
  const { data: material, error } = await supabase
    .from("materials")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !material) {
    console.error(error);
    return (
      <div className="p-6">
        <Link href="/" className="text-blue-600 underline mb-4 block">
          ← Back to Dashboard
        </Link>
        <p className="text-red-600">Material not found.</p>
      </div>
    );
  }

  async function handleTranscribe() {
    "use server";
    await transcribeMaterial(material.id, material.storage_path || material.source_url || "");
    revalidatePath(`/material/${material.id}`);
  }

  async function handleSummarize() {
    "use server";
    await summarizeMaterial(material.id, material.transcript || "");
    revalidatePath(`/material/${material.id}`);
  }

  return (
    <div className="space-y-6 p-6">
      <Link href="/" className="text-blue-600 underline block">
        ← Back to Dashboard
      </Link>

      <div>
        <h1 className="text-2xl font-semibold mb-2">{material.title}</h1>
        <p className="text-sm text-gray-500">
          {material.type.toUpperCase()} • {new Date(material.uploaded_at).toLocaleString()}
        </p>
      </div>

      {/* --- ACTION BUTTONS --- */}
      <form action={handleTranscribe}>
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 mr-3"
        >
          Transcribe
        </button>
      </form>

      <form action={handleSummarize}>
        <button
          type="submit"
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          Summarize
        </button>
      </form>

      {/* --- TRANSCRIPT --- */}
      <section>
        <h2 className="font-semibold text-lg mb-1">Transcript</h2>
        {material.transcript ? (
          <div className="bg-gray-50 border rounded-md p-3 whitespace-pre-wrap text-sm">
            {material.transcript}
          </div>
        ) : (
          <p className="text-gray-400 italic">No transcript yet. Try transcribing first.</p>
        )}
      </section>

      {/* --- SUMMARY --- */}
      <section>
        <h2 className="font-semibold text-lg mb-1">Summary</h2>
        {material.summary ? (
          <div className="bg-gray-50 border rounded-md p-3 whitespace-pre-wrap text-sm">
            {material.summary}
          </div>
        ) : (
          <p className="text-gray-400 italic">No summary yet. Try summarizing after transcription.</p>
        )}
      </section>

      {/* --- TAGS & TOPICS --- */}
      {(material.tags?.length || material.topics?.length) && (
        <section>
          <h2 className="font-semibold text-lg mb-2">Metadata</h2>
          {material.topics?.length > 0 && (
            <div className="mb-2">
              <p className="font-medium text-sm text-gray-700 mb-1">Topics:</p>
              <div className="flex flex-wrap gap-1">
                {material.topics.map((topic, i) => (
                  <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {material.tags?.length > 0 && (
            <div>
              <p className="font-medium text-sm text-gray-700 mb-1">Tags:</p>
              <div className="flex flex-wrap gap-1">
                {material.tags.map((tag, i) => (
                  <span key={i} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* --- EXPORT --- */}
      {material.summary && (
        <form action={`/api/export?id=${material.id}`} method="get">
          <button
            type="submit"
            className="mt-4 px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 text-sm"
          >
            Export Summary (.txt)
          </button>
        </form>
      )}
    </div>
  );
}
