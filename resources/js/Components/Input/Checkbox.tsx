import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Minus, AlertCircle, Leaf, Square } from "lucide-react";
import { CheckboxProps } from "./types";

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    (
        {
            id,
            name,
            label,
            checked = false,
            onChange,
            value,
            indeterminate = false,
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
            color = "primary",
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const inputRef = useRef<HTMLInputElement>(null);
        const inputId = id || `checkbox-${name}`;

        // Merge refs
        React.useImperativeHandle(ref, () => inputRef.current!);

        const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (!disabled && !readOnly) {
                onChange?.(e);
            }
        };

        const handleKeyDown = (e: React.KeyboardEvent) => {
            if (e.key === " ") {
                e.preventDefault();
                if (!disabled && !readOnly) {
                    const syntheticEvent = {
                        target: {
                            checked: !checked,
                            value: value || inputId,
                            name: name,
                        },
                    } as React.ChangeEvent<HTMLInputElement>;
                    onChange?.(syntheticEvent);
                }
            }
        };

        const handleLabelClick = () => {
            if (!disabled && !readOnly) {
                inputRef.current?.click();
            }
        };

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "gap-2",
                checkbox: "w-4 h-4",
                icon: "w-2.5 h-2.5",
                label: "text-sm",
                ring: "ring-2",
            },
            md: {
                container: "gap-2.5",
                checkbox: "w-5 h-5",
                icon: "w-3 h-3",
                label: "text-sm",
                ring: "ring-2",
            },
            lg: {
                container: "gap-3",
                checkbox: "w-6 h-6",
                icon: "w-3.5 h-3.5",
                label: "text-base",
                ring: "ring-4",
            },
        };

        // Color configurations
        const colorConfig = {
            primary: {
                checked: "bg-emerald-500 border-emerald-500",
                unchecked: "border-emerald-300 hover:border-emerald-400",
                focus: "ring-emerald-200",
                icon: "text-white",
            },
            secondary: {
                checked: "bg-gray-500 border-gray-500",
                unchecked: "border-gray-300 hover:border-gray-400",
                focus: "ring-gray-200",
                icon: "text-white",
            },
            success: {
                checked: "bg-green-500 border-green-500",
                unchecked: "border-green-300 hover:border-green-400",
                focus: "ring-green-200",
                icon: "text-white",
            },
            danger: {
                checked: "bg-red-500 border-red-500",
                unchecked: "border-red-300 hover:border-red-400",
                focus: "ring-red-200",
                icon: "text-white",
            },
            warning: {
                checked: "bg-amber-500 border-amber-500",
                unchecked: "border-amber-300 hover:border-amber-400",
                focus: "ring-amber-200",
                icon: "text-white",
            },
            info: {
                checked: "bg-blue-500 border-blue-500",
                unchecked: "border-blue-300 hover:border-blue-400",
                focus: "ring-blue-200",
                icon: "text-white",
            },
        };

        const currentSize = sizeConfig[size];
        const currentColor = colorConfig[color];

        return (
            <motion.div
                className={`relative flex items-start ${currentSize.container} ${containerClassName} ${className}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
            >
                {/* Hidden Input */}
                <input
                    ref={inputRef}
                    id={inputId}
                    name={name}
                    type="checkbox"
                    checked={checked}
                    onChange={handleInputChange}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    required={required}
                    value={value}
                    className="sr-only"
                    {...props}
                />

                {/* Custom Checkbox */}
                <motion.div
                    className={`
                        flex-shrink-0 flex items-center justify-center
                        rounded-lg border-2 transition-all duration-200 cursor-pointer
                        ${currentSize.checkbox}
                        ${
                            checked || indeterminate
                                ? currentColor.checked
                                : error
                                ? "border-red-400 bg-red-50"
                                : currentColor.unchecked + " bg-white"
                        }
                        ${
                            focused && !error
                                ? `${currentColor.focus} ${currentSize.ring}`
                                : error && focused
                                ? "ring-red-200 ring-2"
                                : ""
                        }
                        ${
                            disabled
                                ? "opacity-50 cursor-not-allowed bg-gray-100 border-gray-300"
                                : "hover:shadow-md"
                        }
                        ${inputClassName}
                    `}
                    onClick={handleLabelClick}
                    whileHover={!disabled ? { scale: 1.05 } : {}}
                    whileTap={!disabled ? { scale: 0.95 } : {}}
                    role="checkbox"
                    aria-checked={indeterminate ? "mixed" : checked}
                    aria-labelledby={label ? `${inputId}-label` : undefined}
                    tabIndex={disabled ? -1 : 0}
                >
                    <AnimatePresence mode="wait">
                        {indeterminate ? (
                            <motion.div
                                key="indeterminate"
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                transition={{ duration: 0.15 }}
                            >
                                <Minus
                                    className={`${currentSize.icon} ${currentColor.icon}`}
                                />
                            </motion.div>
                        ) : checked ? (
                            <motion.div
                                key="checked"
                                initial={{
                                    opacity: 0,
                                    scale: 0.5,
                                    rotate: -10,
                                }}
                                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
                                transition={{
                                    duration: 0.15,
                                    type: "spring",
                                    stiffness: 300,
                                }}
                            >
                                <Check
                                    className={`${currentSize.icon} ${currentColor.icon}`}
                                />
                            </motion.div>
                        ) : null}
                    </AnimatePresence>
                </motion.div>

                {/* Label */}
                {label && (
                    <motion.label
                        id={`${inputId}-label`}
                        htmlFor={inputId}
                        className={`
                            font-medium transition-colors duration-200 cursor-pointer select-none
                            ${currentSize.label}
                            ${
                                error
                                    ? "text-red-700"
                                    : checked
                                    ? "text-emerald-700"
                                    : "text-gray-700 hover:text-emerald-600"
                            }
                            ${disabled ? "opacity-50 cursor-not-allowed" : ""}
                            ${labelClassName}
                        `}
                        onClick={handleLabelClick}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <span className="flex items-center gap-1">
                            {typeof label === "string" ? (
                                <>
                                    <Square className="w-3 h-3 text-emerald-500 opacity-60" />
                                    {label}
                                </>
                            ) : (
                                label
                            )}
                            {required && (
                                <span className="text-red-500 ml-1">*</span>
                            )}
                        </span>
                    </motion.label>
                )}

                {/* Error/Hint Message */}
                <AnimatePresence>
                    {(error || hint) && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="absolute top-full left-0 mt-1 w-full"
                        >
                            {error ? (
                                <div className="flex items-center gap-1.5 text-sm text-red-600">
                                    <AlertCircle className="w-3 h-3 flex-shrink-0" />
                                    <span>{error}</span>
                                </div>
                            ) : hint ? (
                                <div className="flex items-center gap-1.5 text-sm text-emerald-600/80">
                                    <Leaf className="w-2 h-2 flex-shrink-0" />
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

Checkbox.displayName = "Checkbox";
export default Checkbox;
