export interface FilterOption {
    label: string;
    value: string | number;
    count?: number;
    icon?: React.ReactNode;
}

export interface FilterGroup {
    key: string;
    label: string;
    type: "select" | "multiselect" | "checkbox" | "radio" | "range" | "search";
    options: FilterOption[];
    icon?: React.ReactNode;
    placeholder?: string;
    searchable?: boolean;
    collapsible?: boolean;
    defaultCollapsed?: boolean;
}

export interface FilterProps {
    groups: FilterGroup[];
    values: Record<string, any>;
    onChange: (key: string, value: any) => void;
    onReset?: () => void;
    onApply?: () => void;
    className?: string;
    showApplyButton?: boolean;
    showResetButton?: boolean;
    showActiveFiltersCount?: boolean;
    collapsible?: boolean;
    defaultCollapsed?: boolean;
}

export interface FilterState {
    localValues: Record<string, any>;
    collapsedGroups: Set<string>;
    searchTerms: Record<string, string>;
}

export interface ActiveFilter {
    group: string;
    label: string;
    value: any;
    displayValue: string;
}
