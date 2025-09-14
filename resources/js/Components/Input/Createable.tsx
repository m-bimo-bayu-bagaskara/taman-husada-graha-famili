"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, X, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CreatableInputProps, Option } from "./types";

export default function CreatableInput({
    name,
    label,
    placeholder = "Type to search or create...",
    value,
    onChange,
    options = [],
    error,
    hint,
    disabled = false,
    required = false,
    size = "md",
    className,
}: CreatableInputProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [filteredOptions, setFilteredOptions] = useState<Option[]>(options);
    const [dropdownPosition, setDropdownPosition] = useState<"bottom" | "top">(
        "bottom"
    );
    const inputRef = useRef<HTMLInputElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Size variants
    const sizeClasses = {
        sm: "h-8 text-sm px-3",
        md: "h-10 text-sm px-3",
        lg: "h-12 text-base px-4",
    };

    // Calculate dropdown position to avoid clipping
    const calculateDropdownPosition = () => {
        if (!containerRef.current || !dropdownRef.current) return;

        const containerRect = containerRef.current.getBoundingClientRect();
        const dropdownHeight = 240; // max-h-60 = 240px
        const viewportHeight = window.innerHeight;
        const spaceBelow = viewportHeight - containerRect.bottom;
        const spaceAbove = containerRect.top;

        // If there's not enough space below but enough above, show dropdown above
        if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
            setDropdownPosition("top");
        } else {
            setDropdownPosition("bottom");
        }
    };

    // Update input value when value prop changes
    useEffect(() => {
        const selectedOption = options.find((opt) => opt.value === value);
        setInputValue(
            selectedOption ? selectedOption.label : value ? String(value) : ""
        );
    }, [value, options]);

    // Filter options based on input
    useEffect(() => {
        if (!inputValue.trim()) {
            setFilteredOptions(options);
            return;
        }
        const filtered = options.filter((option) =>
            option.label.toLowerCase().includes(inputValue.toLowerCase())
        );
        setFilteredOptions(filtered);
    }, [inputValue, options]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Calculate position when dropdown opens
    useEffect(() => {
        if (isOpen) {
            calculateDropdownPosition();
        }
    }, [isOpen]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputValue(newValue);
        setIsOpen(true);

        const exactMatch = options.find(
            (opt) => opt.label.toLowerCase() === newValue.toLowerCase()
        );
        if (!exactMatch && newValue.trim()) {
            onChange?.(newValue);
        } else if (exactMatch) {
            onChange?.(exactMatch.value);
        } else if (!newValue.trim()) {
            onChange?.(null);
        }
    };

    const handleOptionClick = (option: Option) => {
        setInputValue(option.label);
        onChange?.(option.value);
        setIsOpen(false);
        inputRef.current?.blur();
    };

    const handleCreateNew = () => {
        if (inputValue.trim()) {
            onChange?.(inputValue.trim());
            setIsOpen(false);
            inputRef.current?.blur();
        }
    };

    const handleClear = () => {
        setInputValue("");
        onChange?.(null);
        inputRef.current?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (filteredOptions.length > 0) {
                handleOptionClick(filteredOptions[0]);
            } else if (inputValue.trim()) {
                handleCreateNew();
            }
        } else if (e.key === "Escape") {
            setIsOpen(false);
            inputRef.current?.blur();
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            setIsOpen(true);
        }
    };

    const showCreateOption =
        inputValue.trim() &&
        !filteredOptions.some(
            (opt) => opt.label.toLowerCase() === inputValue.toLowerCase()
        );

    return (
        <div className={cn("space-y-2", className)}>
            {label && (
                <label className="block text-sm font-medium text-gray-700">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <div ref={containerRef} className="relative">
                <div className="relative">
                    <input
                        ref={inputRef}
                        type="text"
                        name={name}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        onFocus={() => setIsOpen(true)}
                        placeholder={placeholder}
                        disabled={disabled}
                        className={cn(
                            "w-full border border-gray-300 rounded-lg shadow-sm",
                            "focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                            "disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed",
                            "placeholder:text-gray-400",
                            "transition-colors duration-200",
                            sizeClasses[size],
                            error &&
                                "border-red-300 focus:border-red-500 focus:ring-red-500",
                            "pr-20"
                        )}
                    />
                    {/* Clear and Dropdown buttons */}
                    <div className="absolute inset-y-0 right-0 flex items-center">
                        {inputValue && !disabled && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={() => setIsOpen(!isOpen)}
                            disabled={disabled}
                            className={cn(
                                "p-1 text-gray-400 hover:text-gray-600 transition-colors mr-2",
                                disabled && "cursor-not-allowed"
                            )}
                        >
                            <ChevronDown
                                className={cn(
                                    "w-4 h-4 transition-transform duration-200",
                                    isOpen && "transform rotate-180"
                                )}
                            />
                        </button>
                    </div>
                </div>

                {/* Dropdown with improved positioning and z-index */}
                {isOpen && !disabled && (
                    <div
                        ref={dropdownRef}
                        className={cn(
                            "fixed w-full bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-auto",
                            "z-[9999]", // Very high z-index to ensure it's above everything
                            dropdownPosition === "top"
                                ? "bottom-full mb-1"
                                : "top-full mt-1"
                        )}
                        style={{
                            left: containerRef.current?.getBoundingClientRect()
                                .left,
                            width: containerRef.current?.getBoundingClientRect()
                                .width,
                            position: "fixed",
                            ...(dropdownPosition === "top"
                                ? {
                                      bottom:
                                          window.innerHeight -
                                          (containerRef.current?.getBoundingClientRect()
                                              .top || 0) +
                                          4,
                                  }
                                : {
                                      top:
                                          (containerRef.current?.getBoundingClientRect()
                                              .bottom || 0) + 4,
                                  }),
                        }}
                    >
                        {filteredOptions.length > 0 && (
                            <div className="py-1">
                                {filteredOptions.map((option, index) => (
                                    <button
                                        key={`${option.value}-${index}`}
                                        type="button"
                                        onClick={() =>
                                            handleOptionClick(option)
                                        }
                                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 focus:bg-gray-50 transition-colors"
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Create new option */}
                        {showCreateOption && (
                            <div className="border-t border-gray-100 py-1">
                                <button
                                    type="button"
                                    onClick={handleCreateNew}
                                    className="w-full text-left px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 focus:bg-blue-50 transition-colors flex items-center space-x-2"
                                >
                                    <Plus className="w-4 h-4" />
                                    <span>Create "{inputValue}"</span>
                                </button>
                            </div>
                        )}

                        {filteredOptions.length === 0 && !showCreateOption && (
                            <div className="px-3 py-2 text-sm text-gray-500 text-center">
                                No options found
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Error message */}
            {error && (
                <p className="text-sm text-red-600 flex items-center space-x-1">
                    <span>{error}</span>
                </p>
            )}

            {/* Hint message */}
            {hint && !error && <p className="text-sm text-gray-500">{hint}</p>}
        </div>
    );
}
