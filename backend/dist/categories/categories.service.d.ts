import { CategoriesRepository } from './categories.repository';
export declare class CategoriesService {
    private repository;
    constructor(repository: CategoriesRepository);
    getAll(): Promise<{
        category_name: string;
        category_id: number;
    }[]>;
    create(name: string): Promise<{
        category_name: string;
        category_id: number;
    }>;
    remove(id: number): Promise<{
        category_name: string;
        category_id: number;
    }>;
    update(id: number, name: string): Promise<{
        category_name: string;
        category_id: number;
    }>;
    addToNote(noteId: string, categoryId: number): Promise<{
        note_id: string;
        category_id: number;
    }>;
    removeFromNote(noteId: string, categoryId: number): Promise<{
        note_id: string;
        category_id: number;
    }>;
}
