import React, { ReactNode } from "react";

export interface BaseStateProps {
    className?: string;
    containerClassName?: string;
    children?: ReactNode;
}

export interface EmptyStateProps {
    title?: string;
    description?: string | ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    image?: string;
    size?: "sm" | "md" | "lg" | "xl";
    variant?:
        | "default"
        | "primary"
        | "secondary"
        | "warning"
        | "danger"
        | "success"
        | "minimal";
    animated?: boolean;
    showBackground?: boolean;
    className?: string;
    containerClassName?: string;
    children?: ReactNode;
}

export interface ErrorStateProps extends BaseStateProps {
    title?: string;
    description?: string | ReactNode;
    error?: Error | string;
    icon?: ReactNode;
    action?: ReactNode;
    retryAction?: () => void;
    retryText?: string;
    showDetails?: boolean;
    size?: "sm" | "md" | "lg";
}

export interface LoadingStateProps extends BaseStateProps {
    title?: string;
    description?: string | ReactNode;
    type?: "spinner" | "dots" | "bars" | "pulse";
    size?: "sm" | "md" | "lg";
    color?: "primary" | "secondary" | "gray";
}

export interface NoDataStateProps {
    title?: string;
    description?: string | ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    createAction?: () => void;
    createText?: string;
    refreshAction?: () => void;
    refreshText?: string;
    searchAction?: () => void;
    searchText?: string;
    variant?: "default" | "empty" | "error" | "search";
    size?: "sm" | "md" | "lg";
    animated?: boolean;
    showBackground?: boolean;
    className?: string;
    containerClassName?: string;
    children?: ReactNode;
}

export interface SearchEmptyStateProps extends BaseStateProps {
    title?: string;
    description?: string | ReactNode;
    searchTerm?: string;
    icon?: ReactNode;
    clearAction?: () => void;
    clearText?: string;
    suggestions?: string[];
    onSuggestionClick?: (suggestion: string) => void;
    size?: "sm" | "md" | "lg";
}

export interface ConnectionErrorStateProps extends BaseStateProps {
    title?: string;
    description?: string | ReactNode;
    icon?: ReactNode;
    retryAction?: () => void;
    retryText?: string;
    isRetrying?: boolean;
    size?: "sm" | "md" | "lg";
}

export interface MaintenanceStateProps extends BaseStateProps {
    title?: string;
    description?: string | ReactNode;
    icon?: ReactNode;
    estimatedTime?: string;
    contactInfo?: ReactNode;
    size?: "sm" | "md" | "lg";
}
