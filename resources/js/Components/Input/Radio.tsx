import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Leaf, Circle } from "lucide-react";
import { RadioProps } from "./types";

const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
    (
        {
            id,
            name,
            label,
            checked = false,
            onChange,
            value,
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
        const inputId = id || `radio-${name}-${value}`;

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
                            checked: true,
                            value: value,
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
                radio: "w-4 h-4",
                dot: "w-1.5 h-1.5",
                label: "text-sm",
                ring: "ring-2",
            },
            md: {
                container: "gap-2.5",
                radio: "w-5 h-5",
                dot: "w-2 h-2",
                label: "text-sm",
                ring: "ring-2",
            },
            lg: {
                container: "gap-3",
                radio: "w-6 h-6",
                dot: "w-2.5 h-2.5",
                label: "text-base",
                ring: "ring-4",
            },
        };

        // Color configurations
        const colorConfig = {
            primary: {
                checked: "border-emerald-500 bg-emerald-50",
                unchecked:
                    "border-emerald-300 hover:border-emerald-400 bg-white",
                focus: "ring-emerald-200",
                dot: "bg-emerald-500",
            },
            secondary: {
                checked: "border-gray-500 bg-gray-50",
                unchecked: "border-gray-300 hover:border-gray-400 bg-white",
                focus: "ring-gray-200",
                dot: "bg-gray-500",
            },
            success: {
                checked: "border-green-500 bg-green-50",
                unchecked: "border-green-300 hover:border-green-400 bg-white",
                focus: "ring-green-200",
                dot: "bg-green-500",
            },
            danger: {
                checked: "border-red-500 bg-red-50",
                unchecked: "border-red-300 hover:border-red-400 bg-white",
                focus: "ring-red-200",
                dot: "bg-red-500",
            },
            warning: {
                checked: "border-amber-500 bg-amber-50",
                unchecked: "border-amber-300 hover:border-amber-400 bg-white",
                focus: "ring-amber-200",
                dot: "bg-amber-500",
            },
            info: {
                checked: "border-blue-500 bg-blue-50",
                unchecked: "border-blue-300 hover:border-blue-400 bg-white",
                focus: "ring-blue-200",
                dot: "bg-blue-500",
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
                    type="radio"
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

                {/* Custom Radio */}
                <motion.div
                    className={`
                        flex-shrink-0 flex items-center justify-center
                        rounded-full border-2 transition-all duration-200 cursor-pointer
                        ${currentSize.radio}
                        ${
                            checked
                                ? currentColor.checked
                                : error
                                ? "border-red-400 bg-red-50"
                                : currentColor.unchecked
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
                    role="radio"
                    aria-checked={checked}
                    aria-labelledby={label ? `${inputId}-label` : undefined}
                    tabIndex={disabled ? -1 : 0}
                >
                    <AnimatePresence>
                        {checked && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0 }}
                                transition={{
                                    duration: 0.15,
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 25,
                                }}
                                className={`
                                    rounded-full
                                    ${currentSize.dot}
                                    ${currentColor.dot}
                                `}
                            />
                        )}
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
                                    <Circle className="w-3 h-3 text-emerald-500 opacity-60" />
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

Radio.displayName = "Radio";
export default Radio;
