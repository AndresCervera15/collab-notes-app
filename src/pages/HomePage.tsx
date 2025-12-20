import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { nanoid } from "nanoid";
import { Note } from "../types";
import { storage } from "../utils";
import { NoteCard } from "../components/NoteCard";
import { Modal } from "../components/Modal";
import { Button } from "../components/Button";

export const HomePage = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState<Note[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const savedNotes = storage.getNotes();
    if (savedNotes.length === 0) {
      const initialNotes: Note[] = [
        {
          id: nanoid(),
          title: "Welcome to Notes App",
          content:
            "This is a simple collaborative notes application. Create, edit, and delete notes easily.",
          createdAt: Date.now(),
          updatedAt: Date.now(),
        },
      ];
      setNotes(initialNotes);
      storage.saveNotes(initialNotes);
    } else {
      setNotes(savedNotes);
    }
  }, []);

  const createNote = () => {
    if (!newTitle.trim()) return;

    const newNote: Note = {
      id: nanoid(),
      title: newTitle,
      content: "",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    const updated = [newNote, ...notes];
    setNotes(updated);
    storage.saveNotes(updated);
    setNewTitle("");
    setShowModal(false);
    navigate(`/editor/${newNote.id}`);
  };

  const deleteNote = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    setNotes(updated);
    storage.saveNotes(updated);
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">📝 Notes</h1>
          <Button onClick={() => setShowModal(true)}>+ New Note</Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {notes.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-xl font-semibold mb-2">No notes yet</h2>
            <p className="text-gray-500 mb-6">
              Create your first note to get started
            </p>
            <Button onClick={() => setShowModal(true)}>+ Create Note</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onOpen={() => navigate(`/editor/${note.id}`)}
                onDelete={() => setDeleteId(note.id)}
              />
            ))}
          </div>
        )}
      </main>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Create Note"
      >
        <input
          type="text"
          placeholder="Note title"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && createNote()}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          autoFocus
        />
        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button onClick={createNote} disabled={!newTitle.trim()}>
            Create
          </Button>
        </div>
      </Modal>

      <Modal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        title="Delete Note?"
      >
        <p className="text-gray-600 mb-6">This action cannot be undone.</p>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={() => setDeleteId(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => deleteId && deleteNote(deleteId)}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};
