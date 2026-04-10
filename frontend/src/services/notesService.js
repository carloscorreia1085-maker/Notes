const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const getHeaders = () => {
  const token = localStorage.getItem('access_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const notesService = {
  async getActiveNotes(userId) {
    const res = await fetch(`${API_URL}/notes/active/${userId}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch active notes');
    return res.json();
  },

  async getArchivedNotes(userId) {
    const res = await fetch(`${API_URL}/notes/archived/${userId}`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch archived notes');
    return res.json();
  },

  async createNote(noteData) {
    const res = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(noteData),
    });
    if (!res.ok) throw new Error('Failed to create note');
    return res.json();
  },

  async updateNote(noteId, data) {
    const res = await fetch(`${API_URL}/notes/${noteId}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Failed to update note');
    return res.json();
  },

  async toggleArchive(noteId, isArchived) {
    const res = await fetch(`${API_URL}/notes/${noteId}/archive`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ archive: isArchived }),
    });
    if (!res.ok) throw new Error('Failed to toggle archive');
    return res.json();
  },

  async deleteNote(noteId) {
    const res = await fetch(`${API_URL}/notes/${noteId}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete note');
  },
};

export const categoriesService = {
  async getAll() {
    const res = await fetch(`${API_URL}/categories`, { headers: getHeaders() });
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  async create(name) {
    const res = await fetch(`${API_URL}/categories`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error('Failed to create category');
    return res.json();
  },

  async update(id, name) {
    const res = await fetch(`${API_URL}/categories/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error('Failed to update category');
    return res.json();
  },

  async remove(id) {
    const res = await fetch(`${API_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete category');
  },

  async addToNote(noteId, categoryId) {
    const res = await fetch(`${API_URL}/categories/note/${noteId}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ categoryId }),
    });
    if (!res.ok) throw new Error('Failed to add category to note');
    return res.json();
  },

  async removeFromNote(noteId, categoryId) {
    const res = await fetch(`${API_URL}/categories/note/${noteId}/${categoryId}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    if (!res.ok) throw new Error('Failed to remove category from note');
  },
};

