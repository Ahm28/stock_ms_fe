export interface PaginationInterface {
    page: string;
    limit: string;
    search: string;
}

export interface PaginationResponse<T> {
    data: T[];
    meta: {
        page: number;
        limit: number;
        totalPages: number;
        hasNext: boolean;
        hasPrevious: boolean;
    };
}