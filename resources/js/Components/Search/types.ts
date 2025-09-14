export interface SearchProps {
    value?: string;
    placeholder?: string;
    onSearch: (value: string) => void;
    onClear?: () => void;
    disabled?: boolean;
    className?: string;
    showClearButton?: boolean;
    debounceMs?: number;
    showSuggestions?: boolean;
    type?: "plants" | "events" | "zones" | "all";
}

export interface SearchState {
    searchValue: string;
    isFocused: boolean;
    suggestions: any;
    showSuggestionDropdown: boolean;
    isLoadingSuggestions: boolean;
    selectedSuggestionIndex: number;
}

export interface SuggestionData {
    plants?: string[];
    scientific_names?: string[];
    zones?: string[];
    tags?: string[];
    events?: string[];
    categories?: string[];
    authors?: string[];
}

export interface SuggestionCategory {
    category: string;
    items: string[];
    icon: React.ReactNode;
}
