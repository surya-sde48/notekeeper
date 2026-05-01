const express = require("express");
const pool = require("../db/index");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Get all notes for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM notes WHERE user_id = $1 ORDER BY is_pinned DESC, created_at DESC",
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Create note
router.post("/", authMiddleware, async (req, res) => {
  const { title, content, color, is_pinned } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  try {
    const result = await pool.query(
      "INSERT INTO notes (user_id, title, content, color, is_pinned) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [req.user.id, title, content || "", color || "yellow", is_pinned || false]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Update note
router.put("/:id", authMiddleware, async (req, res) => {
  const { title, content, color, is_pinned } = req.body;
  try {
    const result = await pool.query(
      "UPDATE notes SET title=$1, content=$2, color=$3, is_pinned=$4, updated_at=NOW() WHERE id=$5 AND user_id=$6 RETURNING *",
      [title, content, color, is_pinned, req.params.id, req.user.id]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ message: "Note not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Delete note
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM notes WHERE id=$1 AND user_id=$2",
      [req.params.id, req.user.id]
    );
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Toggle pin
router.patch("/:id/pin", authMiddleware, async (req, res) => {
  try {
    const note = await pool.query("SELECT * FROM notes WHERE id=$1 AND user_id=$2", [req.params.id, req.user.id]);
    if (note.rows.length === 0) return res.status(404).json({ message: "Note not found" });

    const result = await pool.query(
      "UPDATE notes SET is_pinned=$1, updated_at=NOW() WHERE id=$2 AND user_id=$3 RETURNING *",
      [!note.rows[0].is_pinned, req.params.id, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;