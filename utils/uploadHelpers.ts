// utils/uploadHelpers.ts
"use server";

import { supabase } from "@/lib/supabaseClient";

export async function uploadMaterial({
  file,
  link,
  title,
  type,
}: {
  file: File | null;
  link: string;
  title: string;
  type: "audio" | "video" | "text" | "link";
}) {
  try {
    let storagePath: string | null = null;
    let source_url: string | null = null;

    // 1️⃣ Handle file upload
    if (file) {
      const { data, error } = await supabase.storage
        .from("materials")
        .upload(`${Date.now()}_${file.name}`, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) throw error;
      storagePath = data.path;
    }

    // 2️⃣ Handle link input
    if (type === "link" && link) {
      source_url = link;
    }

    // 3️⃣ Insert metadata into materials table
    const { error: insertError } = await supabase.from("materials").insert([
      {
        title,
        type,
        storage_path: storagePath,
        source_url,
      },
    ]);

    if (insertError) throw insertError;
    return { ok: true };
  } catch (e) {
    console.error("Upload error:", e);
    return { ok: false };
  }
}
