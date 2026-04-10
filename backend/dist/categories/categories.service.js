"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const categories_repository_1 = require("./categories.repository");
let CategoriesService = class CategoriesService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async getAll() {
        return this.repository.getAllCategories();
    }
    async create(name) {
        return this.repository.createCategory(name);
    }
    async remove(id) {
        return this.repository.deleteCategory(id);
    }
    async update(id, name) {
        return this.repository.Categoryupdate(id, name);
    }
    async addToNote(noteId, categoryId) {
        return this.repository.addCategoryToNote(noteId, categoryId);
    }
    async removeFromNote(noteId, categoryId) {
        return this.repository.removeCategoryFromNote(noteId, categoryId);
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [categories_repository_1.CategoriesRepository])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map