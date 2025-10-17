// components/MaterialCard.tsx
"use client";

import Link from "next/link";
import type { Material } from "@/types/material";

export default function MaterialCard({ material }: { material: Material }) {
  const { id, title, type, summary, uploaded_at, tags } = material;

  const date = new Date(uploaded_at).toLocaleDateString();

  return (
    <Link
      href={`/material/${id}`}
      className="block border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-500">{type.toUpperCase()}</span>
        <span className="text-xs text-gray-400">{date}</span>
      </div>

      <h2 className="font-semibold text-gray-900 mb-2 line-clamp-1">{title}</h2>

      {summary ? (
        <p className="text-sm text-gray-700 line-clamp-3 mb-3">{summary}</p>
      ) : (
        <p className="text-sm italic text-gray-400 mb-3">No summary yet</p>
      )}

      {tags && tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.slice(0, 4).map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}
