"use client";

import { useState, useTransition } from "react";
import { uploadMaterial } from "@/utils/uploadHelpers";

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [link, setLink] = useState("");
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"audio" | "video" | "text" | "link">("text");
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await uploadMaterial({ file, link, title, type });
      if (res.ok) {
        setMessage("✅ Uploaded successfully! Redirecting...");
        window.location.href = "/";
      } else {
        setMessage("❌ Upload failed. Check console or Supabase setup.");
      }
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border rounded-lg p-6 space-y-4 shadow-sm"
    >
      <div>
        <label className="block text-sm font-medium mb-1">Title</label>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-md px-3 py-2 text-sm"
          placeholder="Enter a title"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="w-full border rounded-md px-3 py-2 text-sm"
        >
          <option value="audio">Audio</option>
          <option value="video">Video</option>
          <option value="text">Text / PDF</option>
          <option value="link">Link</option>
        </select>
      </div>

      {type === "link" ? (
        <div>
          <label className="block text-sm font-medium mb-1">Link URL</label>
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="w-full border rounded-md px-3 py-2 text-sm"
            placeholder="https://example.com"
          />
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium mb-1">Upload File</label>
          <input
            type="file"
            accept="audio/*,video/*,text/plain,application/pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full text-sm"
          />
        </div>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
      >
        {isPending ? "Uploading..." : "Upload"}
      </button>

      {message && <p className="text-sm text-gray-600">{message}</p>}
    </form>
  );
}
