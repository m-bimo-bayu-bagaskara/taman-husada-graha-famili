import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search as SearchIcon,
    X,
    Leaf,
    TreePine,
    Flower2,
    Tag,
    Loader2,
    Filter,
    ChevronDown,
    Calendar,
    User,
    Layers,
} from "lucide-react";
import Button from "../Button/Button";
import { SearchProps, SuggestionData } from "./types";

const Search: React.FC<SearchProps> = ({
    value = "",
    placeholder = "Cari tanaman, nama ilmiah, zona...",
    onSearch,
    onClear,
    disabled = false,
    className = "",
    showClearButton = true,
    debounceMs = 300,
    showSuggestions = true,
    type = "plants",
}) => {
    const [searchValue, setSearchValue] = useState(value);
    const [isFocused, setIsFocused] = useState(false);
    const [suggestions, setSuggestions] = useState<any>({});
    const [showSuggestionDropdown, setShowSuggestionDropdown] = useState(false);
    const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
    const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(-1);

    const searchRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    // Initialize empty suggestions based on type
    const getEmptySuggestions = useCallback(() => {
        switch (type) {
            case "events":
                return {
                    events: [],
                    categories: [],
                    tags: [],
                    authors: [],
                };
            case "plants":
                return {
                    plants: [],
                    scientific_names: [],
                    zones: [],
                    tags: [],
                };
            case "zones":
                return {
                    zones: [],
                };
            default:
                return {};
        }
    }, [type]);

    // Fetch suggestions from API with abort signal
    const fetchSuggestions = useCallback(
        async (searchTerm: string) => {
            if (searchTerm.length < 2) {
                setSuggestions(getEmptySuggestions());
                setShowSuggestionDropdown(false);
                return;
            }

            // Cancel previous request
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }

            // Create new abort controller
            abortControllerRef.current = new AbortController();

            setIsLoadingSuggestions(true);
            try {
                const response = await fetch(
                    `/api/search/suggestions?q=${encodeURIComponent(
                        searchTerm
                    )}&type=${type}&limit=5`,
                    {
                        headers: {
                            Accept: "application/json",
                            "Content-Type": "application/json",
                        },
                        signal: abortControllerRef.current.signal,
                    }
                );

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();

                // Only update if not aborted
                if (!abortControllerRef.current.signal.aborted) {
                    if (data.suggestions) {
                        setSuggestions(data.suggestions);
                        setShowSuggestionDropdown(true);
                    } else {
                        setSuggestions(getEmptySuggestions());
                        setShowSuggestionDropdown(false);
                    }
                }
            } catch (error: any) {
                // Only log error if not aborted
                if (error.name !== "AbortError") {
                    console.error("Error fetching suggestions:", error);
                    setSuggestions(getEmptySuggestions());
                    setShowSuggestionDropdown(false);
                }
            } finally {
                if (!abortControllerRef.current?.signal.aborted) {
                    setIsLoadingSuggestions(false);
                }
            }
        },
        [type, getEmptySuggestions]
    );

    // Debounced search handler
    const debouncedSearch = useCallback(
        (searchTerm: string) => {
            // Clear existing timer
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }

            // Set new timer
            debounceTimerRef.current = setTimeout(() => {
                onSearch(searchTerm);
            }, debounceMs);
        },
        [onSearch, debounceMs]
    );

    // Debounced suggestions fetch
    const debouncedFetchSuggestions = useCallback(
        (searchTerm: string) => {
            // Clear existing timer for suggestions
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }

            // Set new timer for suggestions
            debounceTimerRef.current = setTimeout(() => {
                if (showSuggestions) {
                    fetchSuggestions(searchTerm);
                }
            }, debounceMs);
        },
        [showSuggestions, fetchSuggestions, debounceMs]
    );

    // Handle input change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setSearchValue(newValue);
        setSelectedSuggestionIndex(-1);

        // Only trigger search for suggestions, not actual search
        debouncedFetchSuggestions(newValue);
    };

    // Handle input blur with delay for suggestion clicks
    const handleInputBlur = () => {
        setTimeout(() => {
            setIsFocused(false);
            setShowSuggestionDropdown(false);
        }, 200);
    };

    // Handle input focus
    const handleInputFocus = () => {
        setIsFocused(true);
        if (searchValue.length >= 2 && showSuggestions) {
            setShowSuggestionDropdown(true);
        }
    };

    // Handle clear action
    const handleClear = () => {
        setSearchValue("");
        setSuggestions(getEmptySuggestions());
        setShowSuggestionDropdown(false);
        setSelectedSuggestionIndex(-1);

        // Clear any pending timers
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        onClear?.();
        onSearch("");
        inputRef.current?.focus();
    };

    // Handle suggestion click
    const handleSuggestionClick = (suggestion: string) => {
        setSearchValue(suggestion);
        setShowSuggestionDropdown(false);
        setSelectedSuggestionIndex(-1);

        // Clear debounce timer and search immediately
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        onSearch(suggestion);
    };

    // Handle search button click or Enter key
    const handleSearch = () => {
        // Clear debounce timer and search immediately
        if (debounceTimerRef.current) {
            clearTimeout(debounceTimerRef.current);
        }

        onSearch(searchValue);
        setShowSuggestionDropdown(false);
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const allSuggestions = getAllSuggestions();
        const flatSuggestions = allSuggestions.flatMap((cat) => cat.items);

        switch (e.key) {
            case "Enter":
                e.preventDefault();
                if (
                    selectedSuggestionIndex >= 0 &&
                    flatSuggestions[selectedSuggestionIndex]
                ) {
                    handleSuggestionClick(
                        flatSuggestions[selectedSuggestionIndex]
                    );
                } else {
                    handleSearch();
                }
                break;
            case "Escape":
                handleClear();
                break;
            case "ArrowDown":
                e.preventDefault();
                setSelectedSuggestionIndex((prev) =>
                    prev < flatSuggestions.length - 1 ? prev + 1 : 0
                );
                break;
            case "ArrowUp":
                e.preventDefault();
                setSelectedSuggestionIndex((prev) =>
                    prev > 0 ? prev - 1 : flatSuggestions.length - 1
                );
                break;
        }
    };

    // Sync with external value changes
    useEffect(() => {
        setSearchValue(value);
    }, [value]);

    // Handle outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target as Node)
            ) {
                setShowSuggestionDropdown(false);
                setSelectedSuggestionIndex(-1);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    const getAllSuggestions = () => {
        const allSuggestions: Array<{
            category: string;
            items: string[];
            icon: React.ReactNode;
        }> = [];

        // Handle different suggestion structures based on type
        if (type === "events") {
            if (suggestions.events?.length > 0) {
                allSuggestions.push({
                    category: "Events",
                    items: suggestions.events,
                    icon: <Calendar className="w-4 h-4" />,
                });
            }

            if (suggestions.categories?.length > 0) {
                allSuggestions.push({
                    category: "Categories",
                    items: suggestions.categories,
                    icon: <Layers className="w-4 h-4" />,
                });
            }

            if (suggestions.authors?.length > 0) {
                allSuggestions.push({
                    category: "Authors",
                    items: suggestions.authors,
                    icon: <User className="w-4 h-4" />,
                });
            }

            if (suggestions.tags?.length > 0) {
                allSuggestions.push({
                    category: "Tags",
                    items: suggestions.tags,
                    icon: <Tag className="w-4 h-4" />,
                });
            }
        } else if (type === "plants") {
            if (suggestions.plants?.length > 0) {
                allSuggestions.push({
                    category: "Tanaman",
                    items: suggestions.plants,
                    icon: <Leaf className="w-4 h-4" />,
                });
            }

            if (suggestions.scientific_names?.length > 0) {
                allSuggestions.push({
                    category: "Nama Ilmiah",
                    items: suggestions.scientific_names,
                    icon: <TreePine className="w-4 h-4" />,
                });
            }

            if (suggestions.zones?.length > 0) {
                allSuggestions.push({
                    category: "Zona",
                    items: suggestions.zones,
                    icon: <Flower2 className="w-4 h-4" />,
                });
            }

            if (suggestions.tags?.length > 0) {
                allSuggestions.push({
                    category: "Tags",
                    items: suggestions.tags,
                    icon: <Tag className="w-4 h-4" />,
                });
            }
        }

        return allSuggestions;
    };

    const hasSuggestions = getAllSuggestions().length > 0;

    return (
        <div ref={searchRef} className={`relative ${className}`}>
            {/* Main Search Container */}
            <motion.div
                className={`
                    relative group
                    ${isFocused ? "z-20" : "z-10"}
                `}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
            >
                {/* Background with Nature Gradient */}
                <div
                    className={`
                    absolute inset-0 rounded-2xl
                    bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50
                    border-2 transition-all duration-300
                    ${
                        isFocused
                            ? "border-emerald-400 shadow-lg shadow-emerald-200/50"
                            : "border-emerald-200 group-hover:border-emerald-300"
                    }
                `}
                />

                {/* Nature Pattern Overlay */}
                <div className="absolute inset-0 rounded-2xl opacity-30">
                    <div className="absolute top-2 right-4 w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
                    <div className="absolute bottom-3 left-6 w-1 h-1 bg-green-400 rounded-full animate-pulse delay-300" />
                    <div className="absolute top-4 left-16 w-1.5 h-1.5 bg-teal-300 rounded-full animate-pulse delay-700" />
                </div>

                <div className="relative flex items-center">
                    {/* Search Icon */}
                    <div className="absolute left-4 flex items-center pointer-events-none z-10">
                        <motion.div
                            animate={
                                isFocused ? { rotate: 360 } : { rotate: 0 }
                            }
                            transition={{ duration: 0.5 }}
                        >
                            <SearchIcon
                                className={`
                                w-5 h-5 transition-colors duration-200
                                ${
                                    isFocused
                                        ? "text-emerald-600"
                                        : "text-emerald-400"
                                }
                            `}
                            />
                        </motion.div>
                    </div>

                    {/* Input Field */}
                    <input
                        ref={inputRef}
                        type="text"
                        value={searchValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        onFocus={handleInputFocus}
                        onBlur={handleInputBlur}
                        placeholder={placeholder}
                        disabled={disabled}
                        className={`
                            w-full pl-12 pr-20 py-4 bg-transparent
                            text-gray-800 placeholder-emerald-400/70
                            font-medium text-base
                            focus:outline-none relative z-10
                            ${disabled ? "cursor-not-allowed opacity-60" : ""}
                        `}
                    />

                    {/* Right Side Controls */}
                    <div className="absolute right-3 flex items-center gap-2 z-10">
                        {/* Loading Indicator */}
                        <AnimatePresence>
                            {isLoadingSuggestions && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="flex items-center justify-center w-5 h-5"
                                >
                                    <Loader2 className="w-5 h-5 text-emerald-500 animate-spin" />
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Clear Button */}
                        <AnimatePresence>
                            {showClearButton && searchValue && !disabled && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                >
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        shape="pill"
                                        onClick={handleClear}
                                        className="!p-1.5 !min-w-0 hover:bg-emerald-100 flex items-center justify-center w-8 h-8"
                                        leftIcon={<X className="w-5 h-5" />}
                                        tooltip="Clear search"
                                    >
                                        <span className="sr-only">
                                            Clear search
                                        </span>
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Search Button */}
                        <Button
                            variant="primary"
                            size="sm"
                            shape="pill"
                            onClick={handleSearch}
                            disabled={disabled}
                            gradient
                            shadow
                            className="!px-4 flex items-center h-10"
                            leftIcon={<SearchIcon className="w-5 h-5" />}
                            tooltip="Search"
                        >
                            <span className="hidden sm:inline">Search</span>
                        </Button>
                    </div>
                </div>
            </motion.div>

            {/* Suggestions Dropdown - Rest of the component remains the same */}
            <AnimatePresence>
                {showSuggestions &&
                    showSuggestionDropdown &&
                    hasSuggestions && (
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 right-0 mt-2 z-50"
                            style={{
                                maxHeight: "calc(80vh - 100px)",
                                overflowY: "auto",
                            }}
                        >
                            <div className="bg-white/95 backdrop-blur-sm border border-emerald-200 rounded-2xl shadow-2xl shadow-emerald-200/20 overflow-hidden">
                                {/* Suggestions Header */}
                                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2 sticky top-0 z-10">
                                    <div className="flex items-center gap-2">
                                        <Filter className="w-4 h-4 text-white" />
                                        <span className="text-white font-medium text-sm">
                                            Search Suggestions
                                        </span>
                                    </div>
                                </div>

                                {/* Suggestions Content */}
                                <div className="max-h-80 overflow-y-auto">
                                    {getAllSuggestions().map(
                                        (category, categoryIndex) => (
                                            <div
                                                key={category.category}
                                                className="border-b border-emerald-100 last:border-b-0"
                                            >
                                                {/* Category Header - Sticky */}
                                                <div className="bg-emerald-50 px-4 py-2 border-b border-emerald-100 sticky top-10 z-10">
                                                    <div className="flex items-center gap-2">
                                                        <div className="text-emerald-600 flex items-center justify-center w-5 h-5">
                                                            {category.icon}
                                                        </div>
                                                        <span className="text-emerald-700 font-semibold text-xs uppercase tracking-wide">
                                                            {category.category}
                                                        </span>
                                                        <div className="ml-auto bg-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-medium">
                                                            {
                                                                category.items
                                                                    .length
                                                            }
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Category Items */}
                                                <div className="divide-y divide-emerald-50">
                                                    {category.items.map(
                                                        (item, itemIndex) => {
                                                            const globalIndex =
                                                                getAllSuggestions()
                                                                    .slice(
                                                                        0,
                                                                        categoryIndex
                                                                    )
                                                                    .reduce(
                                                                        (
                                                                            acc,
                                                                            cat
                                                                        ) =>
                                                                            acc +
                                                                            cat
                                                                                .items
                                                                                .length,
                                                                        0
                                                                    ) +
                                                                itemIndex;

                                                            return (
                                                                <motion.button
                                                                    key={`${category.category}-${itemIndex}`}
                                                                    onClick={() =>
                                                                        handleSuggestionClick(
                                                                            item
                                                                        )
                                                                    }
                                                                    whileHover={{
                                                                        backgroundColor:
                                                                            "rgba(16, 185, 129, 0.05)",
                                                                    }}
                                                                    className={`
                                                                        w-full text-left px-4 py-3 transition-all duration-200
                                                                        flex items-center gap-3 group
                                                                        ${
                                                                            selectedSuggestionIndex ===
                                                                            globalIndex
                                                                                ? "bg-emerald-50 border-r-2 border-emerald-400"
                                                                                : "hover:bg-emerald-25"
                                                                        }
                                                                    `}
                                                                >
                                                                    <div className="text-emerald-400 group-hover:text-emerald-600 transition-colors flex items-center justify-center w-5 h-5">
                                                                        {
                                                                            category.icon
                                                                        }
                                                                    </div>
                                                                    <span
                                                                        className={`
                                                                            text-gray-700 group-hover:text-emerald-800 transition-colors
                                                                            ${
                                                                                category.category ===
                                                                                "Nama Ilmiah"
                                                                                    ? "italic font-medium"
                                                                                    : ""
                                                                            }
                                                                            ${
                                                                                category.category ===
                                                                                "Tags"
                                                                                    ? "font-medium"
                                                                                    : ""
                                                                            }
                                                                        `}
                                                                    >
                                                                        {category.category ===
                                                                        "Tags"
                                                                            ? `#${item}`
                                                                            : item}
                                                                    </span>
                                                                    <ChevronDown className="w-3 h-3 text-emerald-300 ml-auto rotate-[-90deg] group-hover:text-emerald-500 transition-colors" />
                                                                </motion.button>
                                                            );
                                                        }
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>

                                {/* Footer - Sticky */}
                                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-4 py-2 border-t border-emerald-100 sticky bottom-0 z-10">
                                    <p className="text-xs text-emerald-600 text-center">
                                        Press{" "}
                                        <kbd className="px-1.5 py-0.5 bg-white rounded border border-emerald-200 font-mono">
                                            ↑↓
                                        </kbd>{" "}
                                        to navigate,
                                        <kbd className="px-1.5 py-0.5 bg-white rounded border border-emerald-200 font-mono ml-1">
                                            Enter
                                        </kbd>{" "}
                                        to select
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    )}
            </AnimatePresence>
        </div>
    );
};

export default Search;
