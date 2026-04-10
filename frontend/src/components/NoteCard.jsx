import React from 'react';

const NoteCard = ({ note, onDelete, onArchive, onEdit }) => {
  const formattedDate = new Date(note.note_date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  const categories = note.notecategories?.map(nc => nc.category) || [];

  return (
    <div className="glass-card note-card">
      {/* Top gradient bar on hover via CSS */}

      <div>
        <div className="note-card-title">{note.title}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
          <span className="note-card-date">📅 {formattedDate}</span>
          {note.is_archived && <span className="archived-badge">Archived</span>}
        </div>
      </div>

      <p className="note-card-body">{note.note_details}</p>

      {categories.length > 0 && (
        <div className="note-card-categories">
          {categories.map(cat => (
            <span key={cat.category_id} className="category-chip">
              🏷️ {cat.category_name}
            </span>
          ))}
        </div>
      )}

      <div className="note-card-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(note)}>
          ✏️ Edit
        </button>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => onArchive(note.note_id, !note.is_archived)}
        >
          {note.is_archived ? '📤 Unarchive' : '📥 Archive'}
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(note.note_id)}>
          🗑️ Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;
