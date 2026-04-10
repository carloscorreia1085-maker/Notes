import { Injectable } from '@nestjs/common';
import { CategoriesRepository } from './categories.repository';

@Injectable()
export class CategoriesService {
  constructor(private repository: CategoriesRepository) {}

  async getAll() {
    return this.repository.getAllCategories();
  }

  async create(name: string) {
    return this.repository.createCategory(name);
  }

  async remove(id: number) {
    return this.repository.deleteCategory(id);
  }

  async update(id: number, name: string) {
    return this.repository.Categoryupdate(id, name);
  }

  async addToNote(noteId: string, categoryId: number) {
    return this.repository.addCategoryToNote(noteId, categoryId);
  }

  async removeFromNote(noteId: string, categoryId: number) {
    return this.repository.removeCategoryFromNote(noteId, categoryId);
  }
}
