export interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

export interface PaginationMeta {
    current_page: number;
    from: number;
    last_page: number;
    path: string;
    per_page: number;
    to: number;
    total: number;
}

export interface PaginationData<T = any> {
    data: T[];
    links: PaginationLink[];
    meta: PaginationMeta;
}

export interface PaginationProps {
    links: PaginationLink[];
    meta: PaginationMeta;
    preserveScroll?: boolean;
    preserveState?: boolean;
    className?: string;
}

export interface PaginationButtonProps {
    href: string;
    children: React.ReactNode;
    active?: boolean;
    disabled?: boolean;
    preserveScroll?: boolean;
    preserveState?: boolean;
    className?: string;
    title?: string;
}

export interface PerPageSelectorProps {
    currentPerPage: number;
    options?: number[];
    className?: string;
}
