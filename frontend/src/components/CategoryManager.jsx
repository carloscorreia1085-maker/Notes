import React, { useState } from 'react';
import { categoriesService } from '../services/notesService';

const CategoryManager = ({ categories, onCategoriesChange, onClose }) => {
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);
  const [editName, setEditName] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    try {
      await categoriesService.create(newCategoryName.trim());
      setNewCategoryName('');
      onCategoriesChange();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (id) => {
    if (!editName.trim()) return;
    try {
      await categoriesService.update(id, editName.trim());
      setEditingCategory(null);
      setEditName('');
      onCategoriesChange();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await categoriesService.remove(id);
      onCategoriesChange();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal glass-card" style={{ maxWidth: '450px' }}>
        <div className="modal-header">
          <h2 className="modal-title">🏷️ Manage Categories</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleCreate} style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <input
            className="form-input"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            placeholder="New category name..."
          />
          <button type="submit" className="btn btn-primary" style={{ shrink: 0 }}>Add</button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '300px', overflowY: 'auto' }}>
          {categories.map((cat) => (
            <div key={cat.category_id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--glass)', padding: '10px 16px', borderRadius: '10px', border: '1px solid var(--border)' }}>
              {editingCategory === cat.category_id ? (
                <div style={{ display: 'flex', gap: '8px', flex: 1 }}>
                  <input
                    className="form-input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    autoFocus
                  />
                  <button className="btn btn-primary btn-sm" onClick={() => handleUpdate(cat.category_id)}>Save</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setEditingCategory(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <span style={{ fontSize: '14px' }}>{cat.category_name}</span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => { setEditingCategory(cat.category_id); setEditName(cat.category_name); }}>
                      ✏️ Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(cat.category_id)}>
                      🗑️
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
          {categories.length === 0 && (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontSize: '14px' }}>No categories created yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryManager;
