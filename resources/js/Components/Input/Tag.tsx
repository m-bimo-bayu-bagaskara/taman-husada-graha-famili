"use client";

import type React from "react";
import { useState, useRef, useEffect, useCallback } from "react";
import { X, Plus, AlertCircle } from "lucide-react";
import { TagInputProps, TagOption } from "./types";

const TagInput: React.FC<TagInputProps> = ({
    label,
    value = [],
    onChange,
    options = [],
    placeholder = "Type and press Enter to add tags...",
    error,
    hint,
    maxTags,
    allowCreate = true,
    className = "",
    required = false,
    disabled = false,
    size = "md",
    variant = "default",
    name,
    id,
    onBlur,
    onFocus,
    minLength = 1,
    maxLength = 50,
    validateTag,
}) => {
    const [inputValue, setInputValue] = useState("");
    const [isInputFocused, setIsInputFocused] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState<TagOption[]>([]);
    const [selectedIndex, setSelectedIndex] = useState(-1);
    const [validationError, setValidationError] = useState<string>("");
    const [isMouseDownOnDropdown, setIsMouseDownOnDropdown] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Get selected tags with their labels
    const selectedTags = value.map((val) => {
        const existingOption = options.find((opt) => opt.value === val);
        if (existingOption) {
            return existingOption;
        }
        // For new tags that are strings
        return {
            value: val,
            label: String(val),
            isNew: true,
        };
    });

    // Validate tag function
    const validateTagInput = useCallback(
        (input: string): string => {
            const trimmedInput = input.trim();

            if (trimmedInput.length < minLength) {
                return `Tag must be at least ${minLength} characters`;
            }

            if (trimmedInput.length > maxLength) {
                return `Tag must be no more than ${maxLength} characters`;
            }

            if (validateTag) {
                const validationResult = validateTag(trimmedInput);
                if (typeof validationResult === "string") {
                    return validationResult;
                } else if (!validationResult) {
                    return "Invalid tag format";
                }
            }

            return "";
        },
        [minLength, maxLength, validateTag]
    );
    // Filter options based on input
    const filterOptions = useCallback(
        (input: string) => {
            const trimmedInput = input.trim();

            // Filter existing options that match input and aren't already selected
            const filtered = trimmedInput
                ? options.filter(
                      (option) =>
                          option.label
                              .toLowerCase()
                              .includes(trimmedInput.toLowerCase()) &&
                          !value.includes(option.value)
                  )
                : [];

            // Validate input for new tags
            let currentValidationError = "";
            if (allowCreate && trimmedInput) {
                currentValidationError = validateTagInput(trimmedInput);

                // Add create option if validation passes and tag doesn't exist
                if (
                    !currentValidationError &&
                    !options.some(
                        (opt) =>
                            opt.label.toLowerCase() ===
                            trimmedInput.toLowerCase()
                    ) &&
                    !value.includes(trimmedInput)
                ) {
                    filtered.unshift({
                        value: trimmedInput,
                        label: `Create "${trimmedInput}"`,
                        isNew: true,
                    });
                }
            }

            return { filtered, validationError: currentValidationError };
        },
        [options, value, allowCreate, validateTagInput]
    );

    // Update filtered options when input changes
    useEffect(() => {
        const { filtered, validationError: newValidationError } =
            filterOptions(inputValue);
        setFilteredOptions(filtered);
        setValidationError(newValidationError);
        setSelectedIndex(-1);
    }, [inputValue, filterOptions]);

    const addTag = (tagValue: number | string, isNew = false) => {
        // Check max tags limit
        if (maxTags && value.length >= maxTags) {
            setValidationError(`Maximum ${maxTags} tags allowed`);
            return;
        }

        // Check if tag already exists
        if (value.includes(tagValue)) {
            setValidationError("Tag already exists");
            return;
        }

        // Validate new tags
        if (isNew && typeof tagValue === "string") {
            const validationResult = validateTagInput(tagValue);
            if (validationResult) {
                setValidationError(validationResult);
                return;
            }
        }

        const newValues = [...value, tagValue];
        onChange?.(newValues);
        setInputValue("");
        setSelectedIndex(-1);
        setValidationError("");

        // Re-focus input after adding tag
        setTimeout(() => {
            inputRef.current?.focus();
        }, 0);
    };

    const removeTag = (tagValue: number | string) => {
        const newValues = value.filter((v) => v !== tagValue);
        onChange?.(newValues);
        setValidationError("");
    };

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        switch (e.key) {
            case "Enter":
                e.preventDefault();
                if (validationError) return;

                if (selectedIndex >= 0 && filteredOptions[selectedIndex]) {
                    const selected = filteredOptions[selectedIndex];
                    addTag(selected.value, selected.isNew);
                } else if (allowCreate && inputValue.trim()) {
                    addTag(inputValue.trim(), true);
                }
                break;

            case "ArrowDown":
                e.preventDefault();
                if (filteredOptions.length > 0) {
                    setSelectedIndex((prev) =>
                        prev < filteredOptions.length - 1 ? prev + 1 : 0
                    );
                }
                break;

            case "ArrowUp":
                e.preventDefault();
                if (filteredOptions.length > 0) {
                    setSelectedIndex((prev) =>
                        prev > 0 ? prev - 1 : filteredOptions.length - 1
                    );
                }
                break;

            case "Backspace":
                if (!inputValue && value.length > 0) {
                    removeTag(value[value.length - 1]);
                }
                break;

            case "Escape":
                setSelectedIndex(-1);
                setValidationError("");
                inputRef.current?.blur();
                break;
        }
    };

    const handleOptionMouseDown = (e: React.MouseEvent) => {
        // Prevent the input from losing focus when clicking on dropdown
        e.preventDefault();
        setIsMouseDownOnDropdown(true);
    };

    const handleOptionClick = (option: TagOption) => {
        addTag(option.value, option.isNew);
        setIsMouseDownOnDropdown(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputValue(newValue);

        // Clear validation error when user starts typing (but don't clear immediately)
        if (validationError && newValue.trim().length >= minLength) {
            setValidationError("");
        }
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        setIsInputFocused(true);
        onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        // Don't blur if we're clicking on the dropdown
        if (isMouseDownOnDropdown) {
            e.preventDefault();
            inputRef.current?.focus();
            setIsMouseDownOnDropdown(false);
            return;
        }

        // Delay to allow option clicks to process
        setTimeout(() => {
            if (!isMouseDownOnDropdown) {
                setIsInputFocused(false);
                setSelectedIndex(-1);
                onBlur?.(e);
            }
        }, 150);
    };

    // Click outside to close dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsInputFocused(false);
                setSelectedIndex(-1);
                setIsMouseDownOnDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const sizeClasses = {
        sm: "text-sm px-2 py-1.5 min-h-[32px]",
        md: "text-sm px-3 py-2 min-h-[40px]",
        lg: "text-base px-4 py-3 min-h-[48px]",
    };

    const tagSizeClasses = {
        sm: "text-xs px-1.5 py-0.5",
        md: "text-sm px-2 py-1",
        lg: "text-sm px-3 py-1.5",
    };

    const currentError = error || validationError;
    const shouldShowDropdown = isInputFocused && filteredOptions.length > 0;

    return (
        <div className={`space-y-2 ${className}`}>
            {label && (
                <label
                    htmlFor={id}
                    className="block text-sm font-medium text-gray-700"
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="relative" ref={containerRef}>
                <div
                    className={`
                        flex flex-wrap items-center gap-1.5 w-full rounded-lg border transition-all duration-200
                        ${
                            isInputFocused
                                ? "border-emerald-500 ring-2 ring-emerald-500/20"
                                : currentError
                                ? "border-red-500"
                                : "border-gray-300 hover:border-gray-400"
                        }
                        ${
                            variant === "outlined"
                                ? "bg-transparent"
                                : "bg-white"
                        }
                        ${sizeClasses[size]}
                        ${
                            disabled
                                ? "bg-gray-100 cursor-not-allowed opacity-60"
                                : "cursor-text"
                        }
                    `}
                    onClick={() => !disabled && inputRef.current?.focus()}
                >
                    {/* Render selected tags */}
                    {selectedTags.map((tag) => (
                        <span
                            key={String(tag.value)}
                            className={`
                                inline-flex items-center gap-1 rounded-md font-medium transition-all duration-200
                                ${
                                    tag.isNew
                                        ? "bg-amber-100 text-amber-800 border border-amber-200 hover:bg-amber-200"
                                        : "bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200"
                                }
                                ${tagSizeClasses[size]}
                                ${disabled ? "opacity-60" : ""}
                            `}
                        >
                            {tag.isNew && (
                                <Plus className="w-3 h-3 flex-shrink-0" />
                            )}
                            <span className="truncate max-w-[150px]">
                                {tag.isNew
                                    ? tag.label
                                          .replace(/^Create "/, "")
                                          .replace(/"$/, "")
                                    : tag.label}
                            </span>
                            {!disabled && (
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeTag(tag.value);
                                    }}
                                    className={`
                                        ml-1 rounded-full p-0.5 transition-colors flex-shrink-0
                                        ${
                                            tag.isNew
                                                ? "hover:bg-amber-300 text-amber-600 hover:text-amber-800"
                                                : "hover:bg-emerald-300 text-emerald-600 hover:text-emerald-800"
                                        }
                                    `}
                                    aria-label={`Remove ${tag.label}`}
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            )}
                        </span>
                    ))}

                    {/* Input field */}
                    <input
                        ref={inputRef}
                        type="text"
                        id={id}
                        name={name}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleInputKeyDown}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        placeholder={value.length === 0 ? placeholder : ""}
                        disabled={
                            disabled ||
                            (maxTags ? value.length >= maxTags : false)
                        }
                        className="flex-1 min-w-[120px] outline-none bg-transparent text-gray-900 placeholder-gray-500 disabled:cursor-not-allowed"
                        autoComplete="off"
                        spellCheck="false"
                    />

                    {/* Tag counter */}
                    {maxTags && (
                        <span
                            className={`text-xs flex-shrink-0 ${
                                value.length >= maxTags
                                    ? "text-red-500"
                                    : "text-gray-400"
                            }`}
                        >
                            {value.length}/{maxTags}
                        </span>
                    )}
                </div>

                {/* Dropdown options */}
                {shouldShowDropdown && (
                    <div
                        ref={dropdownRef}
                        className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto"
                        onMouseDown={handleOptionMouseDown}
                    >
                        {filteredOptions.map((option, index) => (
                            <button
                                key={String(option.value)}
                                type="button"
                                onClick={() => handleOptionClick(option)}
                                className={`
                                    w-full px-3 py-2 text-left text-sm transition-colors
                                    ${
                                        index === selectedIndex
                                            ? "bg-emerald-100 text-emerald-900"
                                            : "text-gray-700 hover:bg-gray-50"
                                    }
                                    ${option.isNew ? "font-medium" : ""}
                                `}
                            >
                                <div className="flex items-center gap-2">
                                    {option.isNew && (
                                        <Plus className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                                    )}
                                    <span className="truncate">
                                        {option.label}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Error message */}
            {currentError && (
                <p className="text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{currentError}</span>
                </p>
            )}

            {/* Hint message */}
            {hint && !currentError && (
                <p className="text-sm text-gray-500">{hint}</p>
            )}
        </div>
    );
};

export default TagInput;
