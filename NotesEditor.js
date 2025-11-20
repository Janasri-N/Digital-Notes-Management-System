import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export default function NotesEditor() {
  const editNote = JSON.parse(localStorage.getItem("editNote"));

  const [id] = useState(editNote ? editNote.id : uuidv4());
  const [title, setTitle] = useState(editNote ? editNote.title : "");
  const [note, setNote] = useState(editNote ? editNote.note : "");
  const [category, setCategory] = useState(editNote ? editNote.category : "");
  const [color, setColor] = useState(editNote ? editNote.color : "#ffeb3b");
  const [isPinned, setIsPinned] = useState(editNote ? editNote.isPinned : false);

  useEffect(() => {
    localStorage.removeItem("editNote");
  }, []);

  const saveNote = () => {
    const notes = JSON.parse(localStorage.getItem("notes")) || [];

    const newNote = {
      id,
      title,
      note,
      category,
      color,
      isPinned,
      date: new Date().toLocaleString()
    };

    const updated = notes.filter((n) => n.id !== id);
    updated.push(newNote);

    localStorage.setItem("notes", JSON.stringify(updated));
    alert("Saved successfully!");
  };

  return (
    <div className="editor-container">
      <h2>{editNote ? "Edit Note" : "Create Note"}</h2>

      <input
        className="title-input"
        placeholder="Note Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="note-textarea"
        placeholder="Type your note here..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)} value={category}>
        <option value="">Select Category</option>
        <option>Work</option>
        <option>Personal</option>
        <option>Study</option>
        <option>Todo</option>
      </select>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <label>
        <input
          type="checkbox"
          checked={isPinned}
          onChange={() => setIsPinned(!isPinned)}
        />
        Pin Note
      </label>

      <button className="save-btn" onClick={saveNote}>
        Save Note
      </button>
    </div>
  );
}
