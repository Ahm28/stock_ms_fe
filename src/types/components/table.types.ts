/* eslint-disable @typescript-eslint/no-explicit-any */
type SortDirection = "ASC" | "DESC" | null;

export interface TableCompProps<T> {
    headers: TableHeaderItem<T>[];
    items?: T[];
    isLoading?: boolean;
    caption?: string;
    emptyMessage?: string;
    loadingMessage?: string;
    onRowClick?: (item: T, index: number) => void;
    rowClassName?: (item: T, index: number) => string;
    // Sorting props
    sortKey?: string;
    sortDirection?: SortDirection;
    onSort?: (key: string) => void;
    // Pagination props
    currentPage?: number;
    totalPages?: number;
    onPageChange?: (page: number) => void;
    showPagination?: boolean;
}

export interface TableHeaderItem<T = any> {
    key: string;
    label: string;
    className?: string;
    sortable?: boolean;
    align?: "left" | "center" | "right";
    width?: string;
    render: (params: {
        item: T;
        header: TableHeaderItem<T>;
        index: number;
        key: string;
    }) => React.ReactNode;
}

export interface RenderTableHeaderProps {
    headers: TableHeaderItem[];
    sortKey?: string;
    sortDirection?: SortDirection;
    onSort?: (key: string) => void;
}