import { ReactNode } from "react";

export interface TableColumn<T = any> {
    key: string;
    title: string;
    dataIndex?: string;
    render?: (value: any, record: T, index: number) => ReactNode;
    width?: string | number;
    align?: "left" | "center" | "right";
    sortable?: boolean;
    className?: string;
    headerClassName?: string;
}

export interface TableAction<T = any> {
    key: string;
    label: string | ((record: T) => string);
    icon?: ReactNode;
    href?: string | ((record: T) => string);
    onClick?: (record: T) => void;
    variant?: "default" | "primary" | "secondary" | "danger";
    show?: (record: T) => boolean;
    method?: "get" | "post" | "put" | "patch" | "delete";
}

export interface TableProps<T = any> {
    columns: TableColumn<T>[];
    data: T[];
    loading?: boolean;
    emptyText?: string;
    emptyIcon?: ReactNode;
    rowKey?: keyof T | ((record: T) => string | number);
    onRowClick?: (record: T, index: number) => void;
    actions?: TableAction<T>[];
    actionsLabel?: string;
    actionsWidth?: string;
    className?: string;
    size?: "sm" | "md" | "lg";
    striped?: boolean;
    bordered?: boolean;
    hoverable?: boolean;
    sticky?: boolean;
}

export interface ActionButtonProps<T> {
    action: TableAction<T>;
    record: T;
}

export interface ActionDropdownProps<T> {
    actions: TableAction<T>[];
    record: T;
}

export interface SortConfig {
    key: string;
    direction: "asc" | "desc";
}
