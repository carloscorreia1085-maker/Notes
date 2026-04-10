import React, { useState } from 'react';

const NoteModal = ({ note, categories = [], onClose, onSave }) => {
  const [title, setTitle] = useState(note?.title || '');
  const [details, setDetails] = useState(note?.note_details || '');
  
  const initialCategoryIds = note?.notecategories?.map(nc => nc.category_id) || [];
  const [selectedCategories, setSelectedCategories] = useState(initialCategoryIds);
  
  const isEdit = !!note;

  const toggleCategory = (catId) => {
    setSelectedCategories(prev => 
      prev.includes(catId) ? prev.filter(id => id !== catId) : [...prev, catId]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;
    onSave({ title: title.trim(), details: details.trim(), categoryIds: selectedCategories });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? '✏️ Edit Note' : '✨ New Note'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              className="form-input"
              placeholder="Give your note a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea
              className="form-textarea"
              placeholder="Write your thoughts here..."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={6}
              required
            />
          </div>

          {categories.length > 0 && (
            <div className="form-group">
              <label className="form-label">Categories (Tags)</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {categories.map(cat => (
                  <button
                    type="button"
                    key={cat.category_id}
                    onClick={() => toggleCategory(cat.category_id)}
                    className="category-chip"
                    style={{
                      cursor: 'pointer',
                      border: selectedCategories.includes(cat.category_id) ? '1px solid #c4b5fd' : '1px solid var(--border)',
                      background: selectedCategories.includes(cat.category_id) ? 'rgba(168,85,247,0.3)' : 'var(--glass)',
                      color: selectedCategories.includes(cat.category_id) ? '#fff' : 'var(--text-muted)'
                    }}
                  >
                    {cat.category_name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? '💾 Save Changes' : '✨ Create Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NoteModal;
