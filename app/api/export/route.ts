// app/api/export/route.ts
import { supabase } from "@/lib/supabaseClient";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

  const { data, error } = await supabase.from("materials").select("*").eq("id", id).single();
  if (error || !data) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const text = `Title: ${data.title}\nType: ${data.type}\n\nSummary:\n${data.summary || "N/A"}\n\nTags: ${
    data.tags?.join(", ") || "N/A"
  }\nTopics: ${data.topics?.join(", ") || "N/A"}\n`;

  return new NextResponse(text, {
    headers: {
      "Content-Type": "text/plain",
      "Content-Disposition": `attachment; filename="${data.title.replace(/\s+/g, "_")}.txt"`,
    },
  });
}
