import React, { useState, useEffect } from "react";

const COLORS = ["yellow", "green", "blue", "pink", "purple"];

export default function NoteModal({ note, onSave, onClose }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    color: "yellow",
    is_pinned: false,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    if (note) {
      setForm({
        title: note.title || "",
        content: note.content || "",
        color: note.color || "yellow",
        is_pinned: note.is_pinned || false,
      });
    }
  }, [note]);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.title.trim()) return setError("Title is required");
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{note ? "Edit Note" : "New Note"}</h2>
          <button className="btn btn-ghost" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={submit}>
          <div className="form-field">
            <label>Color Label</label>
            <div className="color-picker">
              {COLORS.map(c => (
                <button
                  type="button"
                  key={c}
                  className={`color-dot ${c} ${form.color === c ? "selected" : ""}`}
                  onClick={() => setForm({ ...form, color: c })}
                  title={c}
                />
              ))}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              className="input"
              value={form.title}
              onChange={change}
              placeholder="Note title"
            />
            {error && <span className="error-text">{error}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              name="content"
              className="input textarea"
              value={form.content}
              onChange={change}
              placeholder="Write your note here..."
            />
            <p className="enc-note">🔒 Content will be encrypted with AES-256 before saving</p>
          </div>

          <div className="form-field" style={{ flexDirection: "row", alignItems: "center", gap: ".75rem" }}>
            <input
              type="checkbox"
              id="is_pinned"
              checked={form.is_pinned}
              onChange={e => setForm({ ...form, is_pinned: e.target.checked })}
              style={{ width: "18px", height: "18px" }}
            />
            <label htmlFor="is_pinned" style={{ cursor: "pointer" }}>📌 Pin this note</label>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {note ? "Save Changes" : "Create Note"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}