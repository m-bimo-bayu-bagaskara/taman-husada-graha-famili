import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, CheckCircle, AlertCircle, X, Leaf } from "lucide-react";
import { EmailInputProps } from "./types";

const EmailInput = React.forwardRef<HTMLInputElement, EmailInputProps>(
    (
        {
            id,
            name,
            label,
            value = "",
            placeholder = "Enter your email...",
            disabled = false,
            readOnly = false,
            required = false,
            error,
            hint,
            className = "",
            containerClassName = "",
            labelClassName = "",
            inputClassName = "",
            onChange,
            onBlur,
            onFocus,
            onClear,
            clearable = true,
            size = "md",
            validateEmail = true,
            suggestions = [],
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [showSuggestions, setShowSuggestions] = useState(false);
        const inputId = id || `email-input-${name}`;

        const hasContent =
            value !== undefined && value !== "" && value !== null;
        const showClearButton =
            clearable && hasContent && !disabled && !readOnly;

        // Email validation
        const emailValidation = useMemo(() => {
            if (!validateEmail || !value) {
                return { isValid: null, message: "" };
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const isValid = emailRegex.test(String(value));

            return {
                isValid,
                message: isValid
                    ? "Valid email format"
                    : "Please enter a valid email address",
            };
        }, [value, validateEmail]);

        // Filter suggestions based on current input
        const filteredSuggestions = useMemo(() => {
            if (!value || !suggestions.length) return [];

            const stringValue = String(value);
            const domain = stringValue.includes("@")
                ? stringValue.split("@")[1]
                : "";
            const localPart = stringValue.includes("@")
                ? stringValue.split("@")[0]
                : stringValue;

            return suggestions
                .filter(
                    (suggestion) =>
                        suggestion
                            .toLowerCase()
                            .includes(String(value).toLowerCase()) ||
                        (!domain && suggestion.includes("@"))
                )
                .slice(0, 5);
        }, [value, suggestions]);

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            setShowSuggestions(true);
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

        const handleClear = () => {
            if (onChange) {
                const syntheticEvent = {
                    target: { value: "" },
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(syntheticEvent);
            }
            onClear?.();
        };

        const handleSuggestionClick = (suggestion: string) => {
            if (onChange) {
                const syntheticEvent = {
                    target: { value: suggestion },
                } as React.ChangeEvent<HTMLInputElement>;
                onChange(syntheticEvent);
            }
            setShowSuggestions(false);
        };

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "h-9",
                input: "text-sm py-1.5 px-3 pl-10 pr-10",
                icon: "w-4 h-4",
                label: "text-xs",
            },
            md: {
                container: "h-11",
                input: "text-sm py-2.5 px-3.5 pl-10 pr-10",
                icon: "w-5 h-5",
                label: "text-sm",
            },
            lg: {
                container: "h-12",
                input: "text-base py-3 px-4 pl-12 pr-12",
                icon: "w-6 h-6",
                label: "text-base",
            },
        };

        const currentSize = sizeConfig[size];

        // Determine validation state
        const isValid = emailValidation.isValid;
        const validationError =
            validateEmail && isValid === false
                ? emailValidation.message
                : error;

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
                                validationError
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
                            <Mail className="w-3 h-3 text-emerald-500" />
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
                                    ? validationError
                                        ? "border-red-400 bg-red-50/30 shadow-red-100"
                                        : isValid === true
                                        ? "border-emerald-400 bg-emerald-50/30 shadow-emerald-100"
                                        : "border-blue-400 bg-blue-50/30 shadow-blue-100"
                                    : validationError
                                    ? "border-red-300 hover:border-red-400"
                                    : isValid === true
                                    ? "border-emerald-300 hover:border-emerald-400"
                                    : hasContent
                                    ? "border-gray-300 hover:border-emerald-300"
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
                        {/* Mail Icon */}
                        <div className="absolute left-3 flex items-center pointer-events-none z-10">
                            <Mail
                                className={`
                                ${currentSize.icon}
                                ${
                                    validationError
                                        ? "text-red-500"
                                        : isValid === true
                                        ? "text-emerald-500"
                                        : "text-gray-400"
                                }
                            `}
                            />
                        </div>

                        {/* Input Field */}
                        <input
                            ref={ref}
                            id={inputId}
                            name={name}
                            type="email"
                            value={value}
                            onChange={onChange}
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            disabled={disabled}
                            readOnly={readOnly}
                            placeholder={placeholder}
                            required={required}
                            autoComplete="email"
                            className={`
                                block w-full font-medium text-gray-800 
                                bg-transparent border-0 focus:outline-none focus:ring-0
                                placeholder:text-gray-400 placeholder:font-normal
                                disabled:bg-transparent disabled:text-gray-500 disabled:cursor-not-allowed
                                ${currentSize.input}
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
                            {/* Clear button */}
                            <AnimatePresence>
                                {showClearButton && (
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

                            {/* Validation icon */}
                            <AnimatePresence>
                                {hasContent && !showClearButton && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className="pointer-events-none"
                                    >
                                        {isValid === true ? (
                                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                                        ) : isValid === false ? (
                                            <AlertCircle className="w-4 h-4 text-red-500" />
                                        ) : null}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>

                    {/* Email Suggestions */}
                    <AnimatePresence>
                        {showSuggestions && filteredSuggestions.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="absolute z-50 w-full mt-1 bg-white border border-emerald-200 rounded-xl shadow-lg max-h-40 overflow-y-auto"
                            >
                                {filteredSuggestions.map(
                                    (suggestion, index) => (
                                        <motion.button
                                            key={suggestion}
                                            type="button"
                                            onClick={() =>
                                                handleSuggestionClick(
                                                    suggestion
                                                )
                                            }
                                            className="w-full px-4 py-2 text-left text-sm hover:bg-emerald-50 focus:bg-emerald-50 focus:outline-none transition-colors"
                                            whileHover={{ x: 4 }}
                                        >
                                            <div className="flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-emerald-500" />
                                                <span>{suggestion}</span>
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
                    {(validationError || hint) && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="mt-2"
                        >
                            {validationError ? (
                                <div className="flex items-center gap-1.5 text-sm text-red-600">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    <span>{validationError}</span>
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

                {/* Success message for valid email */}
                <AnimatePresence>
                    {isValid === true && !validationError && !hint && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="mt-2"
                        >
                            <div className="flex items-center gap-1.5 text-sm text-emerald-600">
                                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                                <span>Valid email format</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        );
    }
);

EmailInput.displayName = "EmailInput";
export default EmailInput;
