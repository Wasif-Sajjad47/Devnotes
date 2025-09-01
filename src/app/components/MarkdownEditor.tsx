"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownEditor({
  initialValue = "",
  onChange,
}: {
  initialValue?: string;
  onChange: (value: string) => void;
}) {
  const [value, setValue] = useState(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    onChange(newValue);
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Input */}
      <textarea
        className="w-full h-64 p-2 border rounded font-mono text-sm"
        value={value}
        onChange={handleChange}
        placeholder="Write your note in Markdown..."
      />

      {/* Preview */}
      <div className="prose dark:prose-invert p-2 border rounded overflow-y-auto h-64">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown>
      </div>
    </div>
  );
}
