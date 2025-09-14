import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search as SearchIcon,
    X,
    Filter,
    AlertCircle,
    Leaf,
    Loader2,
} from "lucide-react";
import { SearchInputProps } from "./types";

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
    (
        {
            id,
            name,
            label,
            value = "",
            onChange,
            onBlur,
            onFocus,
            onSearch,
            onClear,
            placeholder = "Search...",
            disabled = false,
            readOnly = false,
            required = false,
            error,
            hint,
            className = "",
            containerClassName = "",
            labelClassName = "",
            inputClassName = "",
            searchDelay = 300,
            showSearchButton = false,
            clearOnSearch = false,
            suggestions = [],
            onSuggestionSelect,
            size = "md",
            loading = false,
            clearable = true,
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [internalValue, setInternalValue] = useState(
            value?.toString() || ""
        );
        const [showSuggestions, setShowSuggestions] = useState(false);
        const [searchTimeout, setSearchTimeout] =
            useState<NodeJS.Timeout | null>(null);

        const inputId = id || `search-input-${name}`;
        const hasContent = internalValue !== "";

        // Debounced search
        const debouncedSearch = useCallback(
            (searchValue: string) => {
                if (searchTimeout) {
                    clearTimeout(searchTimeout);
                }

                const timeout = setTimeout(() => {
                    onSearch?.(searchValue);
                    if (clearOnSearch) {
                        setInternalValue("");
                    }
                }, searchDelay);

                setSearchTimeout(timeout);
            },
            [onSearch, searchDelay, clearOnSearch, searchTimeout]
        );

        const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.value;
            setInternalValue(newValue);
            onChange?.(e);

            // Auto-search on type
            if (newValue.trim() && !showSearchButton) {
                debouncedSearch(newValue);
            }

            // Show suggestions
            if (suggestions.length > 0 && newValue.trim()) {
                setShowSuggestions(true);
            } else {
                setShowSuggestions(false);
            }
        };

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            if (suggestions.length > 0 && internalValue.trim()) {
                setShowSuggestions(true);
            }
            onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            // Delay to allow suggestion clicks
            setTimeout(() => {
                setFocused(false);
                setShowSuggestions(false);
            }, 150);
            onBlur?.(e);
        };

        const handleSearch = () => {
            if (internalValue.trim()) {
                onSearch?.(internalValue);
                if (clearOnSearch) {
                    setInternalValue("");
                }
                setShowSuggestions(false);
            }
        };

        const handleClear = () => {
            setInternalValue("");
            setShowSuggestions(false);
            onClear?.();

            if (onChange) {
                const syntheticEvent = {
                    target: { value: "" },
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(syntheticEvent);
            }
        };

        const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") {
                e.preventDefault();
                handleSearch();
            } else if (e.key === "Escape") {
                setShowSuggestions(false);
                (e.target as HTMLInputElement).blur();
            }
        };

        const handleSuggestionClick = (suggestion: string) => {
            setInternalValue(suggestion);
            setShowSuggestions(false);
            onSuggestionSelect?.(suggestion);

            if (onChange) {
                const syntheticEvent = {
                    target: { value: suggestion },
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(syntheticEvent);
            }
        };

        // Filter suggestions
        const filteredSuggestions = suggestions
            .filter((suggestion) =>
                suggestion.toLowerCase().includes(internalValue.toLowerCase())
            )
            .slice(0, 5);

        // Update internal value when prop changes
        useEffect(() => {
            setInternalValue(value?.toString() || "");
        }, [value]);

        // Cleanup timeout on unmount
        useEffect(() => {
            return () => {
                if (searchTimeout) {
                    clearTimeout(searchTimeout);
                }
            };
        }, [searchTimeout]);

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "h-9",
                input: "text-sm py-1.5 px-3",
                icon: "w-4 h-4",
                label: "text-xs",
                button: "px-3 py-1.5",
            },
            md: {
                container: "h-11",
                input: "text-sm py-2.5 px-3.5",
                icon: "w-5 h-5",
                label: "text-sm",
                button: "px-4 py-2.5",
            },
            lg: {
                container: "h-12",
                input: "text-base py-3 px-4",
                icon: "w-6 h-6",
                label: "text-base",
                button: "px-5 py-3",
            },
        };

        const currentSize = sizeConfig[size];

        return (
            <motion.div
                className={`relative ${containerClassName} ${className}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {label && (
                    <motion.label
                        htmlFor={inputId}
                        className={`
                            block font-medium mb-2 transition-all duration-200
                            ${currentSize.label}
                            ${
                                error
                                    ? "text-red-700"
                                    : focused
                                    ? "text-emerald-700"
                                    : "text-gray-700"
                            }
                            ${labelClassName}
                        `}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        <span className="flex items-center gap-1">
                            <SearchIcon className="w-3 h-3 text-emerald-500" />
                            {label}
                            {required && (
                                <span className="text-red-500 ml-1">*</span>
                            )}
                        </span>
                    </motion.label>
                )}

                <div className="relative">
                    <motion.div
                        className={`
                            relative flex items-center w-full rounded-xl border-2
                            bg-white/80 backdrop-blur-sm shadow-sm
                            transition-all duration-300 ease-out
                            ${currentSize.container}
                            ${
                                focused
                                    ? error
                                        ? "border-red-400 bg-red-50/30 shadow-red-100"
                                        : "border-emerald-400 bg-emerald-50/30 shadow-emerald-100"
                                    : error
                                    ? "border-red-300 hover:border-red-400"
                                    : hasContent
                                    ? "border-emerald-300 hover:border-emerald-400"
                                    : "border-gray-200 hover:border-emerald-300"
                            }
                            ${
                                disabled
                                    ? "bg-gray-50 border-gray-200 cursor-not-allowed"
                                    : "hover:shadow-md"
                            }
                        `}
                        whileHover={!disabled ? { scale: 1.01 } : {}}
                        whileTap={!disabled ? { scale: 0.99 } : {}}
                    >
                        {/* Search Icon */}
                        <div className="absolute left-3 flex items-center pointer-events-none z-10">
                            {loading ? (
                                <Loader2
                                    className={`${currentSize.icon} text-emerald-500 animate-spin`}
                                />
                            ) : (
                                <SearchIcon
                                    className={`
                                    ${currentSize.icon}
                                    ${
                                        error
                                            ? "text-red-500"
                                            : focused || hasContent
                                            ? "text-emerald-500"
                                            : "text-gray-400"
                                    }
                                `}
                                />
                            )}
                        </div>

                        {/* Input Field */}
                        <input
                            ref={ref}
                            id={inputId}
                            name={name}
                            type="text"
                            value={internalValue}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            onKeyDown={handleKeyDown}
                            disabled={disabled}
                            readOnly={readOnly}
                            placeholder={placeholder}
                            required={required}
                            autoComplete="off"
                            className={`
                                block w-full font-medium text-gray-800 
                                bg-transparent border-0 focus:outline-none focus:ring-0
                                placeholder:text-gray-400 placeholder:font-normal
                                disabled:bg-transparent disabled:text-gray-500 disabled:cursor-not-allowed
                                ${currentSize.input}
                                pl-10
                                ${
                                    showSearchButton
                                        ? clearable && hasContent
                                            ? "pr-20"
                                            : "pr-16"
                                        : clearable && hasContent
                                        ? "pr-10"
                                        : "pr-3"
                                }
                                ${inputClassName}
                            `}
                            {...Object.fromEntries(
                                Object.entries(props).filter(
                                    ([key]) => !["prefix"].includes(key)
                                )
                            )}
                        />

                        {/* Right side elements */}
                        <div className="absolute right-3 flex items-center gap-1">
                            {/* Clear Button */}
                            <AnimatePresence>
                                {clearable && hasContent && !loading && (
                                    <motion.button
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        type="button"
                                        onClick={handleClear}
                                        className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                                        tabIndex={-1}
                                    >
                                        <X className="w-3 h-3" />
                                    </motion.button>
                                )}
                            </AnimatePresence>

                            {/* Search Button */}
                            {showSearchButton && (
                                <motion.button
                                    type="button"
                                    onClick={handleSearch}
                                    disabled={
                                        disabled ||
                                        !internalValue.trim() ||
                                        loading
                                    }
                                    className={`
                                        ${
                                            currentSize.button
                                        } rounded-lg font-medium transition-all duration-200
                                        flex items-center gap-1
                                        ${
                                            disabled ||
                                            !internalValue.trim() ||
                                            loading
                                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                                : "bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-md"
                                        }
                                    `}
                                    whileHover={
                                        !disabled &&
                                        internalValue.trim() &&
                                        !loading
                                            ? { scale: 1.02 }
                                            : {}
                                    }
                                    whileTap={
                                        !disabled &&
                                        internalValue.trim() &&
                                        !loading
                                            ? { scale: 0.98 }
                                            : {}
                                    }
                                >
                                    <SearchIcon className="w-4 h-4" />
                                    Search
                                </motion.button>
                            )}
                        </div>
                    </motion.div>

                    {/* Suggestions Dropdown */}
                    <AnimatePresence>
                        {showSuggestions && filteredSuggestions.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="absolute z-50 w-full mt-1 bg-white border border-emerald-200 rounded-xl shadow-lg max-h-60 overflow-y-auto"
                            >
                                <div className="p-2 border-b border-emerald-100">
                                    <p className="text-xs text-emerald-600 font-medium">
                                        Suggestions
                                    </p>
                                </div>
                                {filteredSuggestions.map(
                                    (suggestion, index) => (
                                        <motion.button
                                            key={`${suggestion}-${index}`}
                                            type="button"
                                            onClick={() =>
                                                handleSuggestionClick(
                                                    suggestion
                                                )
                                            }
                                            className="w-full px-4 py-3 text-left text-sm hover:bg-emerald-50 focus:bg-emerald-50 focus:outline-none transition-colors"
                                            whileHover={{ x: 4 }}
                                        >
                                            <div className="flex items-center gap-2">
                                                <SearchIcon className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                                                <span className="text-gray-800">
                                                    {suggestion}
                                                </span>
                                            </div>
                                        </motion.button>
                                    )
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Error/Hint Message */}
                <AnimatePresence>
                    {(error || hint) && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="mt-2"
                        >
                            {error ? (
                                <div className="flex items-center gap-1.5 text-sm text-red-600">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    <span>{error}</span>
                                </div>
                            ) : hint ? (
                                <div className="flex items-center gap-1.5 text-sm text-emerald-600/80">
                                    <Leaf className="w-3 h-3 flex-shrink-0" />
                                    <span>{hint}</span>
                                </div>
                            ) : null}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        );
    }
);

SearchInput.displayName = "SearchInput";
export default SearchInput;
