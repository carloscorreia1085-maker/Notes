import { Injectable } from '@nestjs/common';
import { NotesRepository } from './notes.repository';

@Injectable()
export class NotesService {
  constructor(private repository: NotesRepository) {}

  async create(title: string, details: string, userId: string) {
    return this.repository.createNote(userId, title, details);
  }

  async listActive(userId: string) {
    return this.repository.findByStatus(userId, false);
  }

  async listArchived(userId: string) {
    return this.repository.findByStatus(userId, true);
  }

  async listAll(userId: string) {
    return this.repository.findAll(userId);
  }

  async update(noteId: string, title: string, details: string) {
    return this.repository.updateNote(noteId, { title, note_details: details });
  }

  async toggleArchive(noteId: string, archive: boolean) {
    return this.repository.updateNote(noteId, { is_archived: archive });
  }

  async remove(noteId: string) {
    return this.repository.deleteNote(noteId);
  }
}
