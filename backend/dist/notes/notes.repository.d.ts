import { PrismaService } from '../prisma.service';
export declare class NotesRepository {
    private prisma;
    constructor(prisma: PrismaService);
    createNote(userId: string, title: string, details: string): Promise<{
        notecategories: ({
            category: {
                category_name: string;
                category_id: number;
            };
        } & {
            note_id: string;
            category_id: number;
        })[];
    } & {
        note_id: string;
        note_details: string | null;
        note_date: Date | null;
        title: string | null;
        extra_info: import("@prisma/client/runtime/library").JsonValue | null;
        user_id: string | null;
        is_archived: boolean;
    }>;
    findByStatus(userId: string, is_archived: boolean): Promise<({
        notecategories: ({
            category: {
                category_name: string;
                category_id: number;
            };
        } & {
            note_id: string;
            category_id: number;
        })[];
    } & {
        note_id: string;
        note_details: string | null;
        note_date: Date | null;
        title: string | null;
        extra_info: import("@prisma/client/runtime/library").JsonValue | null;
        user_id: string | null;
        is_archived: boolean;
    })[]>;
    findAll(userId: string): Promise<({
        notecategories: ({
            category: {
                category_name: string;
                category_id: number;
            };
        } & {
            note_id: string;
            category_id: number;
        })[];
    } & {
        note_id: string;
        note_details: string | null;
        note_date: Date | null;
        title: string | null;
        extra_info: import("@prisma/client/runtime/library").JsonValue | null;
        user_id: string | null;
        is_archived: boolean;
    })[]>;
    updateNote(noteId: string, data: any): Promise<{
        notecategories: ({
            category: {
                category_name: string;
                category_id: number;
            };
        } & {
            note_id: string;
            category_id: number;
        })[];
    } & {
        note_id: string;
        note_details: string | null;
        note_date: Date | null;
        title: string | null;
        extra_info: import("@prisma/client/runtime/library").JsonValue | null;
        user_id: string | null;
        is_archived: boolean;
    }>;
    deleteNote(noteId: string): Promise<{
        note_id: string;
        note_details: string | null;
        note_date: Date | null;
        title: string | null;
        extra_info: import("@prisma/client/runtime/library").JsonValue | null;
        user_id: string | null;
        is_archived: boolean;
    }>;
}
