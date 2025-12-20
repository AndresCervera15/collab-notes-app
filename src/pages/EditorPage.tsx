import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { storage, formatDate } from "../utils";
import { Button } from "../components/Button";

export const EditorPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [lastSaved, setLastSaved] = useState<number>(Date.now());
  const [isBold] = useState(false);
  const [isItalic] = useState(false);

  useEffect(() => {
    const notes = storage.getNotes();
    const note = notes.find((n) => n.id === id);
    if (note) {
      setTitle(note.title);
      setContent(note.content);
      setLastSaved(note.updatedAt);
    }
  }, [id]);

  useEffect(() => {
    if (!id) return;

    const timer = setTimeout(() => {
      const notes = storage.getNotes();
      const index = notes.findIndex((n) => n.id === id);
      if (index !== -1) {
        notes[index] = {
          ...notes[index],
          title,
          content,
          updatedAt: Date.now(),
        };
        storage.saveNotes(notes);
        setLastSaved(Date.now());
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [title, content, id]);

  const applyFormat = (format: "bold" | "italic") => {
    const textarea = document.querySelector("textarea");
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = content.substring(start, end);

    if (!selectedText) return;

    let formattedText = selectedText;
    if (format === "bold") {
      formattedText = `**${selectedText}**`;
    } else if (format === "italic") {
      formattedText = `*${selectedText}*`;
    }

    const newContent =
      content.substring(0, start) + formattedText + content.substring(end);
    setContent(newContent);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <Button variant="secondary" onClick={() => navigate("/")}>
            ← Back
          </Button>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled"
            className="flex-1 text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
          />
        </div>
      </header>

      <div className="border-b border-gray-200 px-6 py-2 flex items-center gap-2">
        <button
          onClick={() => applyFormat("bold")}
          className={`px-3 py-1 rounded font-bold hover:bg-gray-100 ${
            isBold ? "bg-blue-100" : ""
          }`}
        >
          B
        </button>
        <button
          onClick={() => applyFormat("italic")}
          className={`px-3 py-1 rounded italic hover:bg-gray-100 ${
            isItalic ? "bg-blue-100" : ""
          }`}
        >
          I
        </button>
        <div className="w-px h-6 bg-gray-300 mx-2" />
        <button className="px-3 py-1 rounded hover:bg-gray-100">• List</button>
        <button className="px-3 py-1 rounded hover:bg-gray-100">1. List</button>
      </div>

      <div className="flex-1 p-6">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start typing..."
          className="w-full h-full max-w-4xl mx-auto focus:outline-none resize-none text-base leading-relaxed"
        />
      </div>

      <div className="border-t border-gray-200 px-6 py-2 bg-gray-50 text-sm text-gray-600">
        💾 Saved {formatDate(lastSaved)}
      </div>
    </div>
  );
};
