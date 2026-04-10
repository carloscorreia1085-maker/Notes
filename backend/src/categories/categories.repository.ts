import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CategoriesRepository {
  constructor(private prisma: PrismaService) {}

  async createCategory(category_name: string) {
    return this.prisma.category.create({
      data: { category_name },
    });
  }

  async getAllCategories() {
    return this.prisma.category.findMany();
  }

  async deleteCategory(category_id: number) {
    return this.prisma.category.delete({
      where: { category_id },
    });
  }

  async Categoryupdate(category_id: number, category_name: string) {
    return this.prisma.category.update({
      where: { category_id },
      data: { category_name },
    });
  }

  async addCategoryToNote(noteId: string, categoryId: number) {
    return this.prisma.notecategories.create({
      data: { note_id: noteId, category_id: categoryId },
    });
  }

  async removeCategoryFromNote(noteId: string, categoryId: number) {
    return this.prisma.notecategories.delete({
      where: { note_id_category_id: { note_id: noteId, category_id: categoryId } },
    });
  }
}