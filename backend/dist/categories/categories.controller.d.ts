import { CategoriesService } from './categories.service';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    getAll(): Promise<{
        category_name: string;
        category_id: number;
    }[]>;
    create(body: {
        name: string;
    }): Promise<{
        category_name: string;
        category_id: number;
    }>;
    remove(id: number): Promise<{
        category_name: string;
        category_id: number;
    }>;
    update(id: number, body: {
        name: string;
    }): Promise<{
        category_name: string;
        category_id: number;
    }>;
    addToNote(noteId: string, body: {
        categoryId: number;
    }): Promise<{
        note_id: string;
        category_id: number;
    }>;
    removeFromNote(noteId: string, categoryId: number): Promise<{
        note_id: string;
        category_id: number;
    }>;
}
