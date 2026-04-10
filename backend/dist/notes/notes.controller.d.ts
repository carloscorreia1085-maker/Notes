import { NotesService } from './notes.service';
export declare class NotesController {
    private readonly notesService;
    constructor(notesService: NotesService);
    create(body: {
        title: string;
        details: string;
        userId: string;
    }): Promise<{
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
    update(id: string, body: {
        title: string;
        details: string;
    }): Promise<{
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
    archive(id: string, body: {
        archive: boolean;
    }): Promise<{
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
    remove(id: string): Promise<{
        note_id: string;
        note_details: string | null;
        note_date: Date | null;
        title: string | null;
        extra_info: import("@prisma/client/runtime/library").JsonValue | null;
        user_id: string | null;
        is_archived: boolean;
    }>;
}
