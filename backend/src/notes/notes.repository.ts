import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class NotesRepository {
  constructor(private prisma: PrismaService) {}

  async createNote(userId: string, title: string, details: string) {
    return this.prisma.note.create({
      data: { title, note_details: details, user_id: userId },
      include: { notecategories: { include: { category: true } } },
    });
  }

  async findByStatus(userId: string, is_archived: boolean) {
    return this.prisma.note.findMany({
      where: { user_id: userId, is_archived },
      include: { notecategories: { include: { category: true } } },
      orderBy: { note_date: 'desc' },
    });
  }

  async findAll(userId: string) {
    return this.prisma.note.findMany({
      where: { user_id: userId },
      include: { notecategories: { include: { category: true } } },
      orderBy: { note_date: 'desc' },
    });
  }

  async updateNote(noteId: string, data: any) {
    return this.prisma.note.update({
      where: { note_id: noteId },
      data,
      include: { notecategories: { include: { category: true } } },
    });
  }

  async deleteNote(noteId: string) {
    return this.prisma.note.delete({ where: { note_id: noteId } });
  }
}
