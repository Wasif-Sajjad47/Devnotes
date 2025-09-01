"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MarkdownEditor from "../components/MarkdownEditor"; // <- use relative import if @ alias is flaky

export default function AddNoteForm() {
  // Local form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState(""); // <- this will receive Markdown from the editor
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  // Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert("Title and content are required");
      return;
    }

    try {
      setIsSaving(true);

      // POST to your API (expects a JSON body)
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || "Failed to save note");
      }

      // Clear form
      setTitle("");
      setContent("");

      // Re-fetch the notes list (Server Components will refetch)
      router.refresh();
    } 
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    catch (err: any) {
      console.error(err);
      alert(err.message || "Something went wrong");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Title input */}
      <input
        type="text"
        className="w-full border rounded p-2"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Markdown editor controls the 'content' state via onChange */}
      <MarkdownEditor initialValue={content} onChange={setContent} />

      {/* Submit */}
      <button
        type="submit"
        disabled={isSaving}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-60"
      >
        {isSaving ? "Saving..." : "Save Note"}
      </button>
    </form>
  );
}
