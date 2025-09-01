"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { AnimatePresence, motion } from "framer-motion";

type Note = { id: number; title: string; content: string };

export default function NotesPage() {
  // --- state
  const [notes, setNotes] = useState<Note[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [newNote, setNewNote] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState("");

  // --- load notes
  useEffect(() => {
    fetch("/api/notes")
      .then((r) => r.json())
      .then(setNotes)
      .catch((e) => console.error("Failed to fetch notes", e));
  }, []);

  // --- create
  async function addNote() {
    if (!newTitle.trim() && !newNote.trim()) return;

    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle.trim(), content: newNote.trim() }),
    });

    if (!res.ok) {
      console.error("Failed to create note");
      return;
    }

    const created: Note = await res.json();
    setNotes([created, ...notes]); // prepend
    setNewTitle("");
    setNewNote("");
  }

  // --- update (content only for now)
  async function saveEdit(id: number) {
    if (!editContent.trim()) return;

    const res = await fetch(`/api/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: editContent.trim() }),
    });

    if (!res.ok) {
      console.error("Failed to update note");
      return;
    }

    const updated: Note = await res.json();
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
    setEditingId(null);
    setEditContent("");
  }

  // --- delete
  async function deleteNote(id: number) {
    const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
    if (!res.ok) {
      console.error("Failed to delete note");
      return;
    }
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold tracking-tight mb-6">
        <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
          My Notes
        </span>
      </h1>

      {/* Composer */}
      <div className="bg-white border shadow-sm rounded-2xl p-5 mb-8">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Enter note title"
          className="border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-lg w-full p-2 mb-3 outline-none"
        />

        <textarea
          rows={4}
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write your note in markdown..."
          className="border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-lg w-full p-2 mb-3 outline-none"
        />

        <button
          onClick={addNote}
          disabled={!newTitle.trim() && !newNote.trim()}
          className="bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Note
        </button>
      </div>

      {/* Notes list */}
      <ul className="space-y-4">
        <AnimatePresence>
          {notes.map((note) => {
            const isEditing = editingId === note.id;

            return (
              <motion.li
                key={note.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25 }}
                className="bg-white border shadow-sm rounded-2xl p-5 hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <h2 className="text-lg font-semibold mb-2">
                  {note.title || "Untitled"}
                </h2>

                {isEditing ? (
                  <textarea
                    rows={4}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 rounded-lg w-full p-2 outline-none"
                    placeholder="Edit note content…"
                  />
                ) : (
                  <div className="prose prose-sm max-w-none text-gray-700">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {note.content}
                    </ReactMarkdown>
                  </div>

                )}

                <div className="flex items-center gap-4 mt-4">
                  {isEditing ? (
                    <>
                      <button
                        onClick={() => saveEdit(note.id)}
                        className="px-3 py-1.5 rounded-lg bg-green-600 text-white hover:bg-green-700 transition"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null);
                          setEditContent("");
                        }}
                        className="px-3 py-1.5 rounded-lg bg-gray-200 text-gray-800 hover:bg-gray-300 transition"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        setEditingId(note.id);
                        setEditContent(note.content);
                      }}
                      className="px-3 py-1.5 rounded-lg text-blue-700 bg-blue-50 hover:bg-blue-100 transition"
                    >
                      Edit
                    </button>
                  )}

                  <button
                    onClick={() => deleteNote(note.id)}
                    className="px-3 py-1.5 rounded-lg text-red-700 bg-red-50 hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}
