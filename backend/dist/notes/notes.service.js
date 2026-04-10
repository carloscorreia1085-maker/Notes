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
exports.NotesService = void 0;
const common_1 = require("@nestjs/common");
const notes_repository_1 = require("./notes.repository");
let NotesService = class NotesService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async create(title, details, userId) {
        return this.repository.createNote(userId, title, details);
    }
    async listActive(userId) {
        return this.repository.findByStatus(userId, false);
    }
    async listArchived(userId) {
        return this.repository.findByStatus(userId, true);
    }
    async listAll(userId) {
        return this.repository.findAll(userId);
    }
    async update(noteId, title, details) {
        return this.repository.updateNote(noteId, { title, note_details: details });
    }
    async toggleArchive(noteId, archive) {
        return this.repository.updateNote(noteId, { is_archived: archive });
    }
    async remove(noteId) {
        return this.repository.deleteNote(noteId);
    }
};
exports.NotesService = NotesService;
exports.NotesService = NotesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [notes_repository_1.NotesRepository])
], NotesService);
//# sourceMappingURL=notes.service.js.map