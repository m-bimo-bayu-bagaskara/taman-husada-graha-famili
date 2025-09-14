import React, { useState, forwardRef } from "react";
import { TextAreaProps } from "./types";

const TextareaInput = forwardRef<HTMLTextAreaElement, TextAreaProps>(
    (
        {
            id,
            name,
            label,
            value = "",
            placeholder,
            error,
            hint,
            required = false,
            disabled = false,
            readOnly = false,
            rows = 4,
            maxLength,
            resizable = true,
            className = "",
            onChange,
            onBlur,
            onFocus,
            onKeyDown,
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const inputId = id || `textarea-${name}`;

        // Determine if textarea has content for styling
        const hasContent =
            value !== undefined && value !== "" && value !== null;

        const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
            setFocused(true);
            onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
            setFocused(false);
            onBlur?.(e);
        };

        // Calculate character count percentage for the progress bar
        const charCount = value ? value.toString().length : 0;
        const charPercentage = maxLength ? (charCount / maxLength) * 100 : 0;

        // Determine color for character counter
        const getCounterColor = () => {
            if (!maxLength) return "text-emerald-600";
            if (charCount > maxLength * 0.9) return "text-amber-600";
            if (charCount > maxLength * 0.75) return "text-emerald-600";
            return "text-emerald-500/70";
        };

        return (
            <div className={`${className}`}>
                {label && (
                    <label
                        htmlFor={inputId}
                        className={`block text-sm font-medium mb-1.5 transition-colors duration-200 
                    ${
                        error
                            ? "text-red-700"
                            : focused
                            ? "text-emerald-600"
                            : "text-emerald-800"
                    }`}
                    >
                        {label}{" "}
                        {required && <span className="text-red-500">*</span>}
                    </label>
                )}

                <div
                    className={`
                relative rounded-md border shadow-sm transition duration-200
                ${focused ? "ring-2" : ""}
                ${
                    error
                        ? "border-red-300 bg-red-50/30 focus-within:border-red-500 focus-within:ring-red-200"
                        : focused
                        ? "border-emerald-500 bg-emerald-50/50 ring-emerald-200"
                        : hasContent
                        ? "border-emerald-300 bg-white hover:border-emerald-400"
                        : "border-emerald-200 bg-white hover:border-emerald-300"
                }
                ${disabled ? "bg-gray-50 border-gray-200" : ""}
            `}
                >
                    <textarea
                        ref={ref}
                        id={inputId}
                        name={name}
                        value={value || ""}
                        onChange={onChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        rows={rows}
                        maxLength={maxLength}
                        placeholder={placeholder}
                        disabled={disabled}
                        readOnly={readOnly}
                        required={required}
                        className={`
                        block w-full py-2.5 px-3.5 text-gray-800 sm:text-sm
                        rounded-md bg-transparent focus:outline-none
                        placeholder:text-gray-400
                        disabled:text-gray-500 disabled:cursor-not-allowed
                        ${resizable ? "resize-y" : "resize-none"}
                    `}
                        {...props}
                    />

                    {/* Character Counter with Progress Bar */}
                    {maxLength && (
                        <div className="px-2 pb-1">
                            <div className="flex justify-end items-center mt-1 space-x-2">
                                <div className="h-1 bg-gray-200 rounded-full flex-grow max-w-[100px]">
                                    <div
                                        className={`h-1 rounded-full transition-all duration-300 ${
                                            charCount > maxLength
                                                ? "bg-red-500"
                                                : charCount > maxLength * 0.9
                                                ? "bg-amber-500"
                                                : "bg-emerald-500"
                                        }`}
                                        style={{
                                            width: `${Math.min(
                                                charPercentage,
                                                100
                                            )}%`,
                                        }}
                                    />
                                </div>
                                <span
                                    className={`text-xs ${getCounterColor()} ${
                                        charCount > maxLength
                                            ? "font-medium"
                                            : ""
                                    }`}
                                >
                                    {charCount}
                                    {charCount > maxLength ? "/" : "•"}
                                    {maxLength}
                                </span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Error or hint */}
                {(error || hint) && (
                    <div className="mt-1.5 text-sm">
                        {error ? (
                            <p className="text-red-600">{error}</p>
                        ) : hint ? (
                            <p className="text-emerald-600/80">{hint}</p>
                        ) : null}
                    </div>
                )}
            </div>
        );
    }
);

TextareaInput.displayName = "TextareaInput";
export default TextareaInput;
