// app/upload/page.tsx
import UploadForm from "@/components/UploadForm";
import Link from "next/link";

export default function UploadPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6 p-6">
      <Link href="/" className="text-blue-600 underline block">
        ← Back to Dashboard
      </Link>

      <h1 className="text-2xl font-semibold">Upload or Link Material</h1>
      <p className="text-gray-600 text-sm">
        Upload audio, video, or text files, or paste a URL to a resource you want to process.
      </p>

      <UploadForm />
    </div>
  );
}
