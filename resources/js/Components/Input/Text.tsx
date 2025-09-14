import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, CheckCircle, AlertCircle, X, Leaf } from "lucide-react";
import { TextInputProps } from "./types";

const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
    (
        {
            id,
            name,
            label,
            value = "",
            type = "text",
            placeholder = "",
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
            icon,
            iconPosition = "left",
            loading = false,
            clearable = false,
            prefix,
            suffix,
            showPasswordToggle = true,
            size = "md",
            min,
            max,
            step,
            maxLength,
            pattern,
            autoComplete = "off",
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [showPassword, setShowPassword] = useState(false);
        const inputId = id || `text-input-${name}`;

        const hasContent =
            value !== undefined && value !== "" && value !== null;
        const showClearButton =
            clearable && hasContent && !disabled && !readOnly;

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(false);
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

        const getInputType = () => {
            if (type === "password" && showPassword) {
                return "text";
            }
            return type;
        };

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "h-9",
                input: "text-sm py-1.5 px-3",
                icon: "w-4 h-4",
                label: "text-xs",
                padding: {
                    left:
                        icon && iconPosition === "left"
                            ? "pl-8"
                            : prefix
                            ? "pl-8"
                            : "",
                    right:
                        (type === "password" && showPasswordToggle) ||
                        suffix ||
                        showClearButton
                            ? "pr-8"
                            : icon && iconPosition === "right"
                            ? "pr-8"
                            : "",
                },
            },
            md: {
                container: "h-11",
                input: "text-sm py-2.5 px-3.5",
                icon: "w-5 h-5",
                label: "text-sm",
                padding: {
                    left:
                        icon && iconPosition === "left"
                            ? "pl-10"
                            : prefix
                            ? "pl-10"
                            : "",
                    right:
                        (type === "password" && showPasswordToggle) ||
                        suffix ||
                        showClearButton
                            ? "pr-10"
                            : icon && iconPosition === "right"
                            ? "pr-10"
                            : "",
                },
            },
            lg: {
                container: "h-12",
                input: "text-base py-3 px-4",
                icon: "w-6 h-6",
                label: "text-base",
                padding: {
                    left:
                        icon && iconPosition === "left"
                            ? "pl-12"
                            : prefix
                            ? "pl-12"
                            : "",
                    right:
                        (type === "password" && showPasswordToggle) ||
                        suffix ||
                        showClearButton
                            ? "pr-12"
                            : icon && iconPosition === "right"
                            ? "pr-12"
                            : "",
                },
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
                            <Leaf className="w-3 h-3 text-emerald-500" />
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
                            ${loading ? "animate-pulse" : ""}
                        `}
                        whileHover={!disabled ? { scale: 1.01 } : {}}
                        whileTap={!disabled ? { scale: 0.99 } : {}}
                    >
                        {/* Left Icon */}
                        <AnimatePresence>
                            {icon && iconPosition === "left" && (
                                <motion.div
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="absolute left-3 flex items-center pointer-events-none z-10"
                                >
                                    <span
                                        className={`${
                                            error
                                                ? "text-red-500"
                                                : "text-emerald-500"
                                        } ${currentSize.icon}`}
                                    >
                                        {icon}
                                    </span>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Prefix */}
                        {prefix && !icon && (
                            <div className="absolute left-3 flex items-center pointer-events-none z-10">
                                <span
                                    className={`${
                                        error
                                            ? "text-red-500"
                                            : "text-emerald-600"
                                    } font-medium`}
                                >
                                    {prefix}
                                </span>
                            </div>
                        )}

                        {/* Input Field */}
                        <input
                            ref={ref}
                            id={inputId}
                            name={name}
                            type={getInputType()}
                            value={value || ""}
                            onChange={onChange}
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            disabled={disabled}
                            readOnly={readOnly}
                            placeholder={placeholder}
                            autoComplete={autoComplete}
                            required={required}
                            min={min}
                            max={max}
                            step={step}
                            maxLength={maxLength}
                            pattern={pattern}
                            className={`
                                block w-full font-medium text-gray-800 
                                bg-transparent border-0 focus:outline-none focus:ring-0
                                placeholder:text-gray-400 placeholder:font-normal
                                disabled:bg-transparent disabled:text-gray-500 disabled:cursor-not-allowed
                                ${currentSize.input}
                                ${currentSize.padding.left}
                                ${currentSize.padding.right}
                                ${inputClassName}
                            `}
                            {...props}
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

                            {/* Password toggle */}
                            {type === "password" && showPasswordToggle && (
                                <motion.button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="p-1 text-emerald-500 hover:text-emerald-700 rounded-full hover:bg-emerald-50 transition-colors"
                                    tabIndex={-1}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    {showPassword ? (
                                        <EyeOff className={currentSize.icon} />
                                    ) : (
                                        <Eye className={currentSize.icon} />
                                    )}
                                </motion.button>
                            )}

                            {/* Right Icon */}
                            {icon &&
                                iconPosition === "right" &&
                                !showClearButton &&
                                !(
                                    type === "password" && showPasswordToggle
                                ) && (
                                    <span
                                        className={`${
                                            error
                                                ? "text-red-500"
                                                : "text-emerald-500"
                                        }`}
                                    >
                                        {icon}
                                    </span>
                                )}

                            {/* Suffix */}
                            {suffix &&
                                !showClearButton &&
                                !(
                                    type === "password" && showPasswordToggle
                                ) && (
                                    <span
                                        className={`${
                                            error
                                                ? "text-red-500"
                                                : "text-emerald-600"
                                        } font-medium`}
                                    >
                                        {suffix}
                                    </span>
                                )}

                            {/* Success icon */}
                            {hasContent &&
                                !error &&
                                !showClearButton &&
                                !(type === "password" && showPasswordToggle) &&
                                !suffix &&
                                !icon && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="pointer-events-none"
                                    >
                                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                                    </motion.div>
                                )}
                        </div>
                    </motion.div>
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

TextInput.displayName = "TextInput";
export default TextInput;
