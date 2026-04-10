import React, { useState, useEffect, useCallback } from 'react';
import { notesService, categoriesService } from './services/notesService';
import NoteCard from './components/NoteCard';
import NoteModal from './components/NoteModal';
import CategoryManager from './components/CategoryManager';
import { useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import './index.css';
const VIEWS = {
  ACTIVE: 'active',
  ARCHIVED: 'archived',
};

function App() {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [view, setView] = useState(VIEWS.ACTIVE);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState(null);
  const [modal, setModal] = useState(null); // null | 'create' | noteObject (for edit)
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // null | note_id
  const [toast, setToast] = useState(null);
  const { user, logout, loading: authLoading } = useAuth();

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    try {
      const data = view === VIEWS.ACTIVE
        ? await notesService.getActiveNotes(user.userId)
        : await notesService.getArchivedNotes(user.userId);
      setNotes(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      showToast('⚠️ Could not load notes. Check your USER_ID and backend.');
    } finally {
      setLoading(false);
    }
  }, [view]);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await categoriesService.getAll();
      setCategories(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => { fetchNotes(); }, [fetchNotes]);
  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const handleCreate = async ({ title, details, categoryIds }) => {
    try {
      const newNote = await notesService.createNote({ title, details, userId: user.userId });
      
      if (categoryIds && categoryIds.length > 0) {
        for (const catId of categoryIds) {
          await categoriesService.addToNote(newNote.note_id, catId);
        }
      }

      setModal(null);
      fetchNotes();
      showToast('✨ Note created!');
    } catch (e) {
      showToast('❌ Failed to create note.');
    }
  };

  const handleEdit = async ({ title, details, categoryIds }) => {
    try {
      await notesService.updateNote(modal.note_id, { title, details });
      
      const currentCatIds = modal.notecategories?.map(nc => nc.category_id) || [];
      const toAdd = categoryIds?.filter(id => !currentCatIds.includes(id)) || [];
      const toRemove = currentCatIds.filter(id => !(categoryIds || []).includes(id));
      
      for (const catId of toAdd) {
        await categoriesService.addToNote(modal.note_id, catId);
      }
      for (const catId of toRemove) {
        await categoriesService.removeFromNote(modal.note_id, catId);
      }

      setModal(null);
      fetchNotes();
      showToast('💾 Note updated!');
    } catch (e) {
      showToast('❌ Failed to update note.');
    }
  };

  const handleDelete = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = async () => {
    try {
      await notesService.deleteNote(deleteConfirm);
      setDeleteConfirm(null);
      fetchNotes();
      showToast('🗑️ Note deleted.');
    } catch (e) {
      showToast('❌ Failed to delete note.');
    }
  };

  const handleArchive = async (id, status) => {
    try {
      await notesService.toggleArchive(id, status);
      fetchNotes();
      showToast(status ? '📥 Note archived.' : '📤 Note unarchived.');
    } catch (e) {
      showToast('❌ Failed to archive note.');
    }
  };

  // Filter notes by search and category
  const filteredNotes = notes.filter((note) => {
    const matchSearch =
      note.title?.toLowerCase().includes(search.toLowerCase()) ||
      note.note_details?.toLowerCase().includes(search.toLowerCase());

    const matchCategory = filterCategory
      ? note.notecategories?.some((nc) => nc.category_id === filterCategory)
      : true;

    return matchSearch && matchCategory;
  });

  const isEditing = modal && typeof modal === 'object';

  if (authLoading) {
    return <div className="loading" style={{ height: '100vh' }}><div className="spinner" /></div>;
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <>
      <div className="app-bg" />
      <div className="app-container">
        <div className="layout">
          {/* === SIDEBAR === */}
          <aside className="sidebar">
            <div className="sidebar-logo">
              <h2>📝 NoteFlow</h2>
              <p>Hello, @{user.username}</p>
              <button onClick={logout} className="btn btn-ghost btn-sm" style={{ marginTop: '8px', width: '100%', justifyContent: 'center' }}>
                🚪 Logout
              </button>
            </div>

            <span className="sidebar-section">Views</span>
            <div
              className={`sidebar-item ${view === VIEWS.ACTIVE ? 'active' : ''}`}
              onClick={() => { setView(VIEWS.ACTIVE); setFilterCategory(null); }}
            >
              <span className="icon">⚡</span> Active Notes
              <span className="sidebar-badge">
                {view === VIEWS.ACTIVE ? filteredNotes.length : ''}
              </span>
            </div>
            <div
              className={`sidebar-item ${view === VIEWS.ARCHIVED ? 'active' : ''}`}
              onClick={() => { setView(VIEWS.ARCHIVED); setFilterCategory(null); }}
            >
              <span className="icon">📦</span> Archived
            </div>

            {categories.length > 0 && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: '16px', marginTop: '12px' }}>
                  <span className="sidebar-section" style={{ marginTop: 0, paddingRight: 0 }}>Filter by Tag</span>
                  <button className="btn btn-ghost" style={{ padding: '2px 8px', fontSize: '10px' }} onClick={() => setShowCategoryManager(true)}>
                    ⚙️ Manage
                  </button>
                </div>
                <div
                  className={`category-chip-sidebar ${!filterCategory ? 'active' : ''}`}
                  onClick={() => setFilterCategory(null)}
                >
                  <span>🏷️ All Tags</span>
                </div>
                {categories.map((cat) => (
                  <div
                    key={cat.category_id}
                    className={`category-chip-sidebar ${filterCategory === cat.category_id ? 'active' : ''}`}
                    onClick={() => setFilterCategory(cat.category_id)}
                  >
                    <span>#{cat.category_name}</span>
                  </div>
                ))}
              </>
            )}
            
            {categories.length === 0 && (
              <div style={{ marginTop: '12px', padding: '0 16px' }}>
                <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setShowCategoryManager(true)}>
                  + Add Categories
                </button>
              </div>
            )}
          </aside>

          {/* === MAIN CONTENT === */}
          <main className="main">
            <div className="page-header">
              <div>
                <h1 className="page-title">
                  {view === VIEWS.ACTIVE ? '⚡ Active Notes' : '📦 Archived Notes'}
                </h1>
                <p className="page-subtitle">
                  {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''} found
                </p>
              </div>
              {view === VIEWS.ACTIVE && (
                <button className="btn btn-primary" onClick={() => setModal('create')}>
                  + New Note
                </button>
              )}
            </div>

            {/* Search Bar */}
            <div className="search-bar">
              <span>🔍</span>
              <input
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Notes Grid */}
            {loading ? (
              <div className="loading">
                <div className="spinner" />
                <span>Loading your notes...</span>
              </div>
            ) : filteredNotes.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  {search ? '🔍' : view === VIEWS.ACTIVE ? '📝' : '📦'}
                </div>
                <h3>
                  {search ? 'No notes match your search' : view === VIEWS.ACTIVE ? 'No active notes yet' : 'No archived notes'}
                </h3>
                <p>
                  {!search && view === VIEWS.ACTIVE && 'Click "+ New Note" to get started!'}
                </p>
              </div>
            ) : (
              <div className="notes-grid">
                {filteredNotes.map((note) => (
                  <NoteCard
                    key={note.note_id}
                    note={note}
                    onDelete={handleDelete}
                    onArchive={handleArchive}
                    onEdit={(n) => setModal(n)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* === MODAL === */}
      {modal && (
        <NoteModal
          note={isEditing ? modal : null}
          categories={categories}
          onClose={() => setModal(null)}
          onSave={isEditing ? handleEdit : handleCreate}
        />
      )}

      {/* === CATEGORY MANAGER MODAL === */}
      {showCategoryManager && (
        <CategoryManager
          categories={categories}
          onCategoriesChange={() => {
            fetchCategories();
            fetchNotes(); // also fetch notes since names could have changed or been deleted
          }}
          onClose={() => setShowCategoryManager(false)}
        />
      )}

      {/* === DELETE CONFIRM MODAL === */}
      {deleteConfirm && (
        <div className="modal-overlay">
          <div className="modal glass-card" style={{ maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
            <h2 className="modal-title" style={{ justifyContent: 'center' }}>Delete Note</h2>
            <p style={{ color: 'var(--text-muted)' }}>Are you sure you want to delete this note? This action cannot be undone.</p>
            <div className="modal-actions" style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
              <button className="btn btn-ghost" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={confirmDelete}>
                🗑️ Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === TOAST === */}
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

export default App;
