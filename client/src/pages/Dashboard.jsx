import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";
import { encrypt, decrypt } from "../utils/encryption";

export default function Dashboard() {
  const { token, user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [toast, setToast] = useState("");

  const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { Authorization: `Bearer ${token}` }
  });

  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const fetchNotes = useCallback(async () => {
    try {
      const res = await api.get("/notes");
      const decrypted = res.data.map(note => ({
        ...note,
        content: decrypt(note.content)
      }));
      setNotes(decrypted);
    } catch (err) {
      showToast("Failed to load notes");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);

  const handleSave = async (noteData) => {
    const payload = { ...noteData, content: encrypt(noteData.content) };
    try {
      if (editNote) {
        await api.put(`/notes/${editNote.id}`, payload);
        showToast("Note updated ✓");
      } else {
        await api.post("/notes", payload);
        showToast("Note created ✓");
      }
      fetchNotes();
    } catch {
      showToast("Failed to save note");
    }
    setModalOpen(false);
    setEditNote(null);
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      showToast("Note deleted");
      fetchNotes();
    } catch {
      showToast("Failed to delete note");
    }
  };

  const handlePin = async (id) => {
    try {
      await api.patch(`/notes/${id}/pin`);
      fetchNotes();
    } catch {
      showToast("Failed to pin note");
    }
  };

  const handleEdit = (note) => {
    setEditNote(note);
    setModalOpen(true);
  };

  const pinned = notes.filter(n => n.is_pinned);
  const unpinned = notes.filter(n => !n.is_pinned);

  return (
    <>
      <Navbar />
      <main className="dashboard">
        <div className="container">
          <div className="dash-header">
            <div>
              <h1>Your Workspace</h1>
              <p>👋 Welcome back, {user?.username}! All notes are AES-256 encrypted.</p>
            </div>
            <button className="btn btn-primary" onClick={() => { setEditNote(null); setModalOpen(true); }}>
              + New Note
            </button>
          </div>

          {loading ? (
            <div className="empty-state"><h3>Loading notes...</h3></div>
          ) : notes.length === 0 ? (
            <div className="empty-state">
              <h3>🔐 No notes yet</h3>
              <p>Click "New Note" to create your first encrypted note.</p>
            </div>
          ) : (
            <>
              {pinned.length > 0 && (
                <div style={{ marginBottom: "2rem" }}>
                  <p className="section-label">📌 Pinned</p>
                  <div className="notes-grid">
                    {pinned.map(note => (
                      <NoteCard key={note.id} note={note} onEdit={handleEdit} onDelete={handleDelete} onPin={handlePin} />
                    ))}
                  </div>
                </div>
              )}
              {unpinned.length > 0 && (
                <div>
                  {pinned.length > 0 && <p className="section-label">All Notes</p>}
                  <div className="notes-grid">
                    {unpinned.map(note => (
                      <NoteCard key={note.id} note={note} onEdit={handleEdit} onDelete={handleDelete} onPin={handlePin} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {modalOpen && (
        <NoteModal
          note={editNote}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditNote(null); }}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}