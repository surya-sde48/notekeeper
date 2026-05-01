import React from "react";

export default function NoteCard({ note, onEdit, onDelete, onPin }) {
  const date = new Date(note.created_at).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });

  return (
    <article className={`note-card ${note.color || "yellow"}`} onClick={() => onEdit(note)}>
      <div className="note-card-header">
        <h3 className="note-title">{note.title}</h3>
        {note.is_pinned && <span className="pin-badge">📌</span>}
      </div>

      {note.content && (
        <p className="note-content">{note.content}</p>
      )}

      <div className="note-footer">
        <div>
          <p className="note-date">{date}</p>
          <span className="encrypted-badge">🔒 AES-256</span>
        </div>
        <div className="note-actions" onClick={e => e.stopPropagation()}>
          <button
            className="icon-btn"
            title={note.is_pinned ? "Unpin" : "Pin"}
            onClick={() => onPin(note.id)}
          >
            {note.is_pinned ? "📍" : "📌"}
          </button>
          <button
            className="icon-btn"
            title="Edit"
            onClick={() => onEdit(note)}
          >
            ✏️
          </button>
          <button
            className="icon-btn"
            title="Delete"
            onClick={() => onDelete(note.id)}
          >
            🗑️
          </button>
        </div>
      </div>
    </article>
  );
}