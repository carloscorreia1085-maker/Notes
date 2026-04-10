import { PrismaService } from '../prisma.service';
export declare class CategoriesRepository {
    private prisma;
    constructor(prisma: PrismaService);
    createCategory(category_name: string): Promise<{
        category_name: string;
        category_id: number;
    }>;
    getAllCategories(): Promise<{
        category_name: string;
        category_id: number;
    }[]>;
    deleteCategory(category_id: number): Promise<{
        category_name: string;
        category_id: number;
    }>;
    Categoryupdate(category_id: number, category_name: string): Promise<{
        category_name: string;
        category_id: number;
    }>;
    addCategoryToNote(noteId: string, categoryId: number): Promise<{
        note_id: string;
        category_id: number;
    }>;
    removeCategoryFromNote(noteId: string, categoryId: number): Promise<{
        note_id: string;
        category_id: number;
    }>;
}
