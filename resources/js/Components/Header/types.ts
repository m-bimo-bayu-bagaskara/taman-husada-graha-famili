import { ReactNode } from "react";

export interface HeaderAction {
    label: string;
    href?: string;
    onClick?: () => void;
    icon?: ReactNode;
    variant?: "primary" | "secondary" | "danger" | "success" | "warning";
    method?: "get" | "post" | "put" | "patch" | "delete";
    disabled?: boolean;
    loading?: boolean;
    className?: string;
}

export interface HeaderBreadcrumb {
    label: string;
    href?: string;
    active?: boolean;
}

export interface HeaderProps {
    title: string;
    description?: string;
    icon?: ReactNode;
    actions?: HeaderAction[];
    breadcrumbs?: HeaderBreadcrumb[];
    variant?:
        | "default"
        | "emerald"
        | "blue"
        | "purple"
        | "orange"
        | "red"
        | "indigo";
    size?: "sm" | "md" | "lg";
    showBackground?: boolean;
    className?: string;
    children?: ReactNode;
}
