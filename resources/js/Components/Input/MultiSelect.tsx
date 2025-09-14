import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronDown,
    X,
    Check,
    Plus,
    Search,
    AlertCircle,
    Leaf,
    Layers,
} from "lucide-react";
import { MultiSelectProps, SelectOption } from "./types";

const MultiSelectInput = React.forwardRef<HTMLInputElement, MultiSelectProps>(
    (
        {
            id,
            name,
            label,
            value = [],
            onChange,
            options = [],
            placeholder = "Select options...",
            allowCreate = false,
            searchable = true,
            clearable = true,
            loading = false,
            disabled = false,
            readOnly = false,
            required = false,
            error,
            hint,
            className = "",
            containerClassName = "",
            labelClassName = "",
            inputClassName = "",
            size = "md",
            maxSelections = 10,
            closeOnSelect = false,
            validate,
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [searchValue, setSearchValue] = useState("");
        const [showDropdown, setShowDropdown] = useState(false);
        const [selectedIndex, setSelectedIndex] = useState(-1);
        const [validationError, setValidationError] = useState("");

        const inputRef = useRef<HTMLInputElement>(null);
        const dropdownRef = useRef<HTMLDivElement>(null);
        const inputId = id || `multi-select-input-${name}`;

        // Get selected options
        const selectedOptions = options.filter((option) =>
            value.includes(option.value)
        );

        // Filter available options
        const filteredOptions = useCallback(() => {
            let filtered = options.filter(
                (option) => !value.includes(option.value)
            );

            if (searchValue.trim() && searchable) {
                filtered = filtered.filter(
                    (option) =>
                        option.label
                            .toLowerCase()
                            .includes(searchValue.toLowerCase()) ||
                        (option.description &&
                            typeof option.description === "string" &&
                            option.description
                                .toLowerCase()
                                .includes(searchValue.toLowerCase()))
                );
            }

            // Add create option if allowed
            const createOption: SelectOption[] = [];
            if (
                allowCreate &&
                searchValue.trim() &&
                !options.some(
                    (opt) =>
                        opt.label.toLowerCase() === searchValue.toLowerCase()
                ) &&
                !value.includes(searchValue.trim())
            ) {
                const validationResult = validate
                    ? validate(searchValue)
                    : true;
                if (validationResult === true) {
                    createOption.push({
                        value: searchValue.trim(),
                        label: `Create "${searchValue.trim()}"`,
                        isNew: true,
                    });
                    setValidationError("");
                } else if (typeof validationResult === "string") {
                    setValidationError(validationResult);
                }
            }

            return [...createOption, ...filtered];
        }, [options, value, searchValue, searchable, allowCreate, validate]);

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            setShowDropdown(true);
            props.onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(false);
            setTimeout(() => {
                setShowDropdown(false);
                setSearchValue("");
                setSelectedIndex(-1);
            }, 150);
            props.onBlur?.(e);
        };

        const handleInputClick = () => {
            if (!disabled && !readOnly) {
                setShowDropdown(!showDropdown);
                inputRef.current?.focus();
            }
        };

        const handleOptionSelect = (option: SelectOption) => {
            if (value.length >= maxSelections) {
                setValidationError(
                    `Maximum ${maxSelections} selections allowed`
                );
                return;
            }

            const newValue = [...value, option.value];
            onChange?.(newValue);
            setSearchValue("");
            setValidationError("");

            if (closeOnSelect) {
                setShowDropdown(false);
            }
        };

        const handleOptionRemove = (optionValue: string | number) => {
            const newValue = value.filter((v) => v !== optionValue);
            onChange?.(newValue);
        };

        const handleClearAll = (e: React.MouseEvent) => {
            e.stopPropagation();
            onChange?.([]);
            setSearchValue("");
            setValidationError("");
        };

        const handleKeyDown = (e: React.KeyboardEvent) => {
            const filtered = filteredOptions();

            switch (e.key) {
                case "Enter":
                    e.preventDefault();
                    if (selectedIndex >= 0 && filtered[selectedIndex]) {
                        handleOptionSelect(filtered[selectedIndex]);
                    }
                    break;
                case "ArrowDown":
                    e.preventDefault();
                    setSelectedIndex((prev) =>
                        prev < filtered.length - 1 ? prev + 1 : 0
                    );
                    break;
                case "ArrowUp":
                    e.preventDefault();
                    setSelectedIndex((prev) =>
                        prev > 0 ? prev - 1 : filtered.length - 1
                    );
                    break;
                case "Escape":
                    setShowDropdown(false);
                    inputRef.current?.blur();
                    break;
                case "Backspace":
                    if (!searchValue && value.length > 0) {
                        handleOptionRemove(value[value.length - 1]);
                    }
                    break;
            }
        };

        // Close dropdown when clicking outside
        useEffect(() => {
            const handleClickOutside = (event: MouseEvent) => {
                if (
                    dropdownRef.current &&
                    !dropdownRef.current.contains(event.target as Node)
                ) {
                    setShowDropdown(false);
                }
            };

            document.addEventListener("mousedown", handleClickOutside);
            return () =>
                document.removeEventListener("mousedown", handleClickOutside);
        }, []);

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "min-h-9",
                input: "text-sm py-1.5 px-3",
                icon: "w-4 h-4",
                label: "text-xs",
                option: "px-3 py-2 text-sm",
                tag: "px-2 py-0.5 text-xs",
            },
            md: {
                container: "min-h-11",
                input: "text-sm py-2.5 px-3.5",
                icon: "w-5 h-5",
                label: "text-sm",
                option: "px-4 py-3 text-sm",
                tag: "px-2 py-1 text-xs",
            },
            lg: {
                container: "min-h-12",
                input: "text-base py-3 px-4",
                icon: "w-6 h-6",
                label: "text-base",
                option: "px-4 py-3 text-base",
                tag: "px-3 py-1 text-sm",
            },
        };

        const currentSize = sizeConfig[size];
        const hasValue = value.length > 0;
        const currentError = error || validationError;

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
                                currentError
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
                            <Layers className="w-3 h-3 text-emerald-500" />
                            {label}
                            {required && (
                                <span className="text-red-500 ml-1">*</span>
                            )}
                        </span>
                    </motion.label>
                )}

                <div ref={dropdownRef} className="relative">
                    <motion.div
                        className={`
                            relative flex flex-wrap items-center w-full rounded-xl border-2
                            bg-white/80 backdrop-blur-sm shadow-sm cursor-pointer
                            transition-all duration-300 ease-out gap-1 p-2
                            ${currentSize.container}
                            ${
                                focused || showDropdown
                                    ? currentError
                                        ? "border-red-400 bg-red-50/30 shadow-red-100"
                                        : "border-emerald-400 bg-emerald-50/30 shadow-emerald-100"
                                    : currentError
                                    ? "border-red-300 hover:border-red-400"
                                    : hasValue
                                    ? "border-emerald-300 hover:border-emerald-400"
                                    : "border-gray-200 hover:border-emerald-300"
                            }
                            ${
                                disabled
                                    ? "bg-gray-50 border-gray-200 cursor-not-allowed"
                                    : "hover:shadow-md"
                            }
                        `}
                        onClick={handleInputClick}
                        whileHover={!disabled ? { scale: 1.01 } : {}}
                        whileTap={!disabled ? { scale: 0.99 } : {}}
                    >
                        {/* Selected Tags */}
                        <AnimatePresence>
                            {selectedOptions.map((option) => (
                                <motion.span
                                    key={option.value}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className={`
                                        inline-flex items-center gap-1 rounded-lg font-medium
                                        bg-emerald-100 text-emerald-800 border border-emerald-200
                                        ${currentSize.tag}
                                    `}
                                >
                                    <span className="truncate max-w-32">
                                        {option.label}
                                    </span>
                                    {!disabled && !readOnly && (
                                        <motion.button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleOptionRemove(
                                                    option.value
                                                );
                                            }}
                                            className="rounded-full p-0.5 hover:bg-emerald-200 transition-colors"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <X className="w-3 h-3" />
                                        </motion.button>
                                    )}
                                </motion.span>
                            ))}
                        </AnimatePresence>

                        {/* Input */}
                        <div className="flex-1 min-w-24 flex items-center">
                            <input
                                ref={inputRef}
                                id={inputId}
                                name={name}
                                type="text"
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                onBlur={handleBlur}
                                onFocus={handleFocus}
                                onKeyDown={handleKeyDown}
                                placeholder={hasValue ? "" : placeholder}
                                disabled={disabled}
                                readOnly={readOnly}
                                className={`
                                    w-full font-medium text-gray-800 
                                    bg-transparent border-0 focus:outline-none focus:ring-0
                                    placeholder:text-gray-400 placeholder:font-normal
                                    disabled:bg-transparent disabled:text-gray-500 disabled:cursor-not-allowed
                                    ${currentSize.input.replace(
                                        /p[xy]-\d+\.\d+|\d+/g,
                                        ""
                                    )}
                                    ${inputClassName}
                                `}
                            />

                            {/* Hidden input for form submission */}
                            <input
                                ref={ref}
                                type="hidden"
                                name={name}
                                value={value.join(",")}
                            />
                        </div>

                        {/* Right Icons */}
                        <div className="flex items-center gap-1">
                            {/* Counter */}
                            {hasValue && (
                                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                    {value.length}
                                </span>
                            )}

                            {/* Clear All Button */}
                            <AnimatePresence>
                                {clearable &&
                                    hasValue &&
                                    !disabled &&
                                    !loading && (
                                        <motion.button
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            type="button"
                                            onClick={handleClearAll}
                                            className="p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                                            tabIndex={-1}
                                        >
                                            <X className="w-4 h-4" />
                                        </motion.button>
                                    )}
                            </AnimatePresence>

                            {/* Dropdown Arrow */}
                            <motion.div
                                animate={{ rotate: showDropdown ? 180 : 0 }}
                                transition={{ duration: 0.2 }}
                                className={`${currentSize.icon} text-gray-400`}
                            >
                                <ChevronDown />
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Dropdown */}
                    <AnimatePresence>
                        {showDropdown && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className="absolute z-50 w-full mt-2 bg-white border border-emerald-200 rounded-xl shadow-xl max-h-60 overflow-y-auto"
                            >
                                {loading ? (
                                    <div className="p-4 text-center text-gray-500">
                                        <div className="flex items-center justify-center gap-2">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-emerald-500"></div>
                                            Loading options...
                                        </div>
                                    </div>
                                ) : filteredOptions().length > 0 ? (
                                    <div className="py-1">
                                        {/* Selection limit warning */}
                                        {value.length >= maxSelections && (
                                            <div className="p-3 bg-amber-50 border-b border-amber-200">
                                                <p className="text-xs text-amber-700">
                                                    Maximum {maxSelections}{" "}
                                                    selections reached
                                                </p>
                                            </div>
                                        )}

                                        {filteredOptions().map(
                                            (option, index) => (
                                                <motion.button
                                                    key={`${option.value}-${index}`}
                                                    type="button"
                                                    onClick={() =>
                                                        handleOptionSelect(
                                                            option
                                                        )
                                                    }
                                                    disabled={
                                                        value.length >=
                                                            maxSelections &&
                                                        !option.isNew
                                                    }
                                                    className={`
                                                    w-full text-left transition-all duration-200 flex items-center gap-2
                                                    ${currentSize.option}
                                                    ${
                                                        index === selectedIndex
                                                            ? "bg-emerald-100 text-emerald-800"
                                                            : "text-gray-700 hover:bg-emerald-50"
                                                    }
                                                    ${
                                                        option.disabled ||
                                                        (value.length >=
                                                            maxSelections &&
                                                            !option.isNew)
                                                            ? "opacity-50 cursor-not-allowed"
                                                            : ""
                                                    }
                                                `}
                                                    whileHover={
                                                        !option.disabled &&
                                                        !(
                                                            value.length >=
                                                                maxSelections &&
                                                            !option.isNew
                                                        )
                                                            ? { x: 4 }
                                                            : {}
                                                    }
                                                >
                                                    {option.isNew ? (
                                                        <Plus className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                                    ) : (
                                                        <div className="w-4 h-4 flex-shrink-0 rounded border border-gray-300 flex items-center justify-center">
                                                            <Check className="w-3 h-3 text-emerald-600 opacity-0" />
                                                        </div>
                                                    )}

                                                    <div className="flex-1 min-w-0">
                                                        <div className="font-medium text-gray-800 truncate">
                                                            {option.label}
                                                        </div>
                                                        {option.description && (
                                                            <div className="text-xs text-gray-500 truncate">
                                                                {
                                                                    option.description
                                                                }
                                                            </div>
                                                        )}
                                                    </div>
                                                </motion.button>
                                            )
                                        )}
                                    </div>
                                ) : (
                                    <div className="p-4 text-center text-gray-500">
                                        <Search className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                                        No options available
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Error/Hint Message */}
                <AnimatePresence>
                    {(currentError || hint) && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="mt-2"
                        >
                            {currentError ? (
                                <div className="flex items-center gap-1.5 text-sm text-red-600">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    <span>{currentError}</span>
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

MultiSelectInput.displayName = "MultiSelectInput";
export default MultiSelectInput;
