import jsPDF from "jspdf";

export default function NoteCard({ note, onDelete, onEdit }) {
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text(note.title, 10, 10);
    doc.text(note.category, 10, 20);
    doc.text(note.note, 10, 30);
    doc.save(`${note.title}.pdf`);
  };

  return (
    <div className="note-card" style={{ background: note.color }}>
      <h3>{note.title}</h3>
      <p>{note.note}</p>

      <button onClick={() => onEdit(note.id)}>Edit</button>
      <button onClick={() => onDelete(note.id)}>Delete</button>
      <button onClick={exportPDF}>Export PDF</button>

      {note.isPinned && <span className="pin-icon">📌</span>}
    </div>
  );
}
