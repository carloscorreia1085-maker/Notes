import { NotesRepository } from './notes.repository';
export declare class NotesService {
    private repository;
    constructor(repository: NotesRepository);
    create(title: string, details: string, userId: string): Promise<{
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
    listActive(userId: string): Promise<({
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
    listArchived(userId: string): Promise<({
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
    listAll(userId: string): Promise<({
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
    update(noteId: string, title: string, details: string): Promise<{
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
    toggleArchive(noteId: string, archive: boolean): Promise<{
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
    remove(noteId: string): Promise<{
        note_id: string;
        note_details: string | null;
        note_date: Date | null;
        title: string | null;
        extra_info: import("@prisma/client/runtime/library").JsonValue | null;
        user_id: string | null;
        is_archived: boolean;
    }>;
}
