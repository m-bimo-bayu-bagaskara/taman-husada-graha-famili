import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, Leaf, RotateCcw, Circle } from "lucide-react";
import { RadioGroupProps } from "./types";

const RadioGroup = React.forwardRef<HTMLInputElement, RadioGroupProps>(
    (
        {
            id,
            name,
            label,
            value,
            onChange,
            options = [],
            disabled = false,
            readOnly = false,
            required = false,
            error,
            hint,
            description,
            className = "",
            containerClassName = "",
            labelClassName = "",
            inputClassName = "",
            direction = "vertical",
            size = "md",
            color = "primary",
            ...props
        },
        ref
    ) => {
        const [focusedIndex, setFocusedIndex] = useState<number>(-1);
        const groupId = id || `radio-group-${name}`;

        const handleChange = (optionValue: string | number) => {
            if (!disabled && !readOnly) {
                onChange?.(optionValue);
            }
        };

        const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
            switch (e.key) {
                case "ArrowDown":
                case "ArrowRight":
                    e.preventDefault();
                    const nextIndex =
                        index < options.length - 1 ? index + 1 : 0;
                    setFocusedIndex(nextIndex);
                    if (!options[nextIndex].disabled) {
                        handleChange(options[nextIndex].value);
                    }
                    break;
                case "ArrowUp":
                case "ArrowLeft":
                    e.preventDefault();
                    const prevIndex =
                        index > 0 ? index - 1 : options.length - 1;
                    setFocusedIndex(prevIndex);
                    if (!options[prevIndex].disabled) {
                        handleChange(options[prevIndex].value);
                    }
                    break;
                case "Space":
                    e.preventDefault();
                    if (!options[index].disabled) {
                        handleChange(options[index].value);
                    }
                    break;
            }
        };

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "gap-3",
                radio: "w-4 h-4",
                dot: "w-1.5 h-1.5",
                label: "text-sm",
                groupLabel: "text-sm",
                ring: "ring-2",
            },
            md: {
                container: "gap-4",
                radio: "w-5 h-5",
                dot: "w-2 h-2",
                label: "text-sm",
                groupLabel: "text-base",
                ring: "ring-2",
            },
            lg: {
                container: "gap-5",
                radio: "w-6 h-6",
                dot: "w-2.5 h-2.5",
                label: "text-base",
                groupLabel: "text-lg",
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
                className={`${containerClassName} ${className}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                {/* Group Label */}
                {label && (
                    <motion.div
                        className="mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                    >
                        <label
                            className={`
                                block font-semibold transition-colors duration-200
                                ${currentSize.groupLabel}
                                ${error ? "text-red-700" : "text-gray-800"}
                                ${labelClassName}
                            `}
                        >
                            <span className="flex items-center gap-2">
                                <RotateCcw className="w-4 h-4 text-emerald-500" />
                                {label}
                                {required && (
                                    <span className="text-red-500">*</span>
                                )}
                            </span>
                        </label>

                        {description && (
                            <motion.p
                                className="mt-1 text-sm text-gray-600"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                {description}
                            </motion.p>
                        )}
                    </motion.div>
                )}

                {/* Radio Options */}
                <div
                    className={`
                        ${
                            direction === "horizontal"
                                ? "flex flex-wrap gap-x-6 gap-y-3"
                                : `space-y-3`
                        }
                        ${currentSize.container}
                    `}
                    role="radiogroup"
                    aria-labelledby={label ? `${groupId}-label` : undefined}
                    aria-required={required}
                    aria-invalid={!!error}
                >
                    {options.map((option, index) => {
                        const optionId = `${groupId}-${option.value}`;
                        const isChecked = value === option.value;
                        const isDisabled =
                            disabled || option.disabled || readOnly;
                        const isFocused = focusedIndex === index;

                        return (
                            <motion.div
                                key={option.value}
                                className="flex items-start group"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {/* Hidden Input */}
                                <input
                                    ref={index === 0 ? ref : undefined}
                                    id={optionId}
                                    name={name}
                                    type="radio"
                                    value={option.value}
                                    checked={isChecked}
                                    onChange={() => handleChange(option.value)}
                                    onFocus={() => setFocusedIndex(index)}
                                    onBlur={() => setFocusedIndex(-1)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    disabled={isDisabled}
                                    required={required && index === 0}
                                    className="sr-only"
                                    aria-describedby={
                                        option.description
                                            ? `${optionId}-desc`
                                            : undefined
                                    }
                                    {...props}
                                />

                                {/* Custom Radio Button */}
                                <motion.div
                                    className={`
                                        flex-shrink-0 flex items-center justify-center
                                        rounded-full border-2 transition-all duration-200 cursor-pointer
                                        ${currentSize.radio}
                                        ${
                                            isChecked
                                                ? currentColor.checked
                                                : error
                                                ? "border-red-400 bg-red-50"
                                                : currentColor.unchecked
                                        }
                                        ${
                                            isFocused && !error
                                                ? `${currentColor.focus} ${currentSize.ring}`
                                                : error && isFocused
                                                ? "ring-red-200 ring-2"
                                                : ""
                                        }
                                        ${
                                            isDisabled
                                                ? "opacity-50 cursor-not-allowed bg-gray-100 border-gray-300"
                                                : "hover:shadow-md group-hover:scale-105"
                                        }
                                        ${inputClassName}
                                    `}
                                    onClick={() =>
                                        !isDisabled &&
                                        handleChange(option.value)
                                    }
                                    whileHover={
                                        !isDisabled ? { scale: 1.05 } : {}
                                    }
                                    whileTap={
                                        !isDisabled ? { scale: 0.95 } : {}
                                    }
                                    role="radio"
                                    aria-checked={isChecked}
                                    tabIndex={
                                        isDisabled ? -1 : isFocused ? 0 : -1
                                    }
                                >
                                    <AnimatePresence>
                                        {isChecked && (
                                            <motion.div
                                                initial={{
                                                    opacity: 0,
                                                    scale: 0,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    scale: 1,
                                                }}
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

                                {/* Label and Description */}
                                <div className="ml-3 flex-1 min-w-0">
                                    <motion.label
                                        htmlFor={optionId}
                                        className={`
                                            block font-medium transition-colors duration-200 cursor-pointer select-none
                                            ${currentSize.label}
                                            ${
                                                error
                                                    ? "text-red-700"
                                                    : isChecked
                                                    ? "text-emerald-700"
                                                    : "text-gray-700 group-hover:text-emerald-600"
                                            }
                                            ${
                                                isDisabled
                                                    ? "opacity-50 cursor-not-allowed"
                                                    : ""
                                            }
                                        `}
                                        onClick={() =>
                                            !isDisabled &&
                                            handleChange(option.value)
                                        }
                                    >
                                        <span className="flex items-center gap-1">
                                            <Circle className="w-3 h-3 text-emerald-500 opacity-60" />
                                            {option.label}
                                        </span>
                                    </motion.label>

                                    {option.description && (
                                        <motion.p
                                            id={`${optionId}-desc`}
                                            className={`
                                                mt-1 text-xs text-gray-500
                                                ${
                                                    isDisabled
                                                        ? "opacity-50"
                                                        : ""
                                                }
                                            `}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{
                                                delay: 0.2 + index * 0.05,
                                            }}
                                        >
                                            {option.description}
                                        </motion.p>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Error/Hint Message */}
                <AnimatePresence>
                    {(error || hint) && (
                        <motion.div
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="mt-3"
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

RadioGroup.displayName = "RadioGroup";
export default RadioGroup;
