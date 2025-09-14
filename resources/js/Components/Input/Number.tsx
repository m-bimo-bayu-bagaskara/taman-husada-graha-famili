import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, AlertCircle, Leaf, Hash } from "lucide-react";
import { NumberInputProps } from "./types";

const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
    (
        {
            id,
            name,
            label,
            value,
            placeholder = "Enter number...",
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
            min,
            max,
            step = 1,
            precision = 0,
            controls = true,
            size = "md",
            prefix,
            suffix,
            formatter,
            parser,
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [internalValue, setInternalValue] = useState<string>(
            value !== undefined ? String(value) : ""
        );

        const inputId = id || `number-input-${name}`;
        const hasContent =
            value !== undefined && value !== null && !isNaN(value);

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(false);
            onBlur?.(e);
        };

        const parseValue = useCallback(
            (val: string): number | undefined => {
                if (parser) {
                    return parser(val);
                }

                const parsed = parseFloat(val);
                if (isNaN(parsed)) {
                    return undefined;
                }

                if (precision > 0) {
                    return parseFloat(parsed.toFixed(precision));
                }

                return parsed;
            },
            [parser, precision]
        );

        const formatValue = useCallback(
            (val: number): string => {
                if (formatter) {
                    return formatter(val);
                }

                if (precision > 0) {
                    return val.toFixed(precision);
                }

                return String(val);
            },
            [formatter, precision]
        );

        const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const inputVal = e.target.value;
            setInternalValue(inputVal);

            const parsed = parseValue(inputVal);
            if (parsed !== undefined) {
                // Validate against min/max
                if (min !== undefined && parsed < min) return;
                if (max !== undefined && parsed > max) return;
            }

            onChange?.(parsed);
        };

        const handleIncrement = () => {
            if (disabled || readOnly) return;

            const currentVal = value || 0;
            const newVal = currentVal + step;

            if (max !== undefined && newVal > max) return;

            onChange?.(newVal);
            setInternalValue(formatValue(newVal));
        };

        const handleDecrement = () => {
            if (disabled || readOnly) return;

            const currentVal = value || 0;
            const newVal = currentVal - step;

            if (min !== undefined && newVal < min) return;

            onChange?.(newVal);
            setInternalValue(formatValue(newVal));
        };

        // Update internal value when external value changes
        React.useEffect(() => {
            if (value !== undefined) {
                setInternalValue(formatValue(value));
            } else {
                setInternalValue("");
            }
        }, [value, formatValue]);

        // Size configurations
        const sizeConfig = {
            sm: {
                container: "h-9",
                input: "text-sm py-1.5 px-3",
                control: "w-6 h-6",
                controlIcon: "w-3 h-3",
                label: "text-xs",
            },
            md: {
                container: "h-11",
                input: "text-sm py-2.5 px-3.5",
                control: "w-8 h-8",
                controlIcon: "w-4 h-4",
                label: "text-sm",
            },
            lg: {
                container: "h-12",
                input: "text-base py-3 px-4",
                control: "w-10 h-10",
                controlIcon: "w-5 h-5",
                label: "text-base",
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
                            <Hash className="w-3 h-3 text-emerald-500" />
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
                        {/* Prefix */}
                        {prefix && (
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
                            type="text"
                            inputMode="numeric"
                            value={internalValue}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            disabled={disabled}
                            readOnly={readOnly}
                            placeholder={placeholder}
                            required={required}
                            className={`
                                block w-full font-medium text-gray-800 
                                bg-transparent border-0 focus:outline-none focus:ring-0
                                placeholder:text-gray-400 placeholder:font-normal
                                disabled:bg-transparent disabled:text-gray-500 disabled:cursor-not-allowed
                                ${currentSize.input}
                                ${prefix ? "pl-10" : ""}
                                ${controls ? "pr-20" : suffix ? "pr-10" : ""}
                                ${inputClassName}
                            `}
                            {...props}
                        />

                        {/* Controls */}
                        {controls && (
                            <div className="absolute right-3 flex items-center gap-1">
                                <motion.button
                                    type="button"
                                    onClick={handleDecrement}
                                    disabled={
                                        disabled ||
                                        readOnly ||
                                        (min !== undefined &&
                                            (value || 0) <= min)
                                    }
                                    className={`
                                        flex items-center justify-center rounded-lg
                                        transition-all duration-200
                                        ${currentSize.control}
                                        ${
                                            disabled ||
                                            readOnly ||
                                            (min !== undefined &&
                                                (value || 0) <= min)
                                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                                : "bg-emerald-100 text-emerald-600 hover:bg-emerald-200 hover:text-emerald-700"
                                        }
                                    `}
                                    whileHover={
                                        !disabled && !readOnly
                                            ? { scale: 1.05 }
                                            : {}
                                    }
                                    whileTap={
                                        !disabled && !readOnly
                                            ? { scale: 0.95 }
                                            : {}
                                    }
                                >
                                    <Minus
                                        className={currentSize.controlIcon}
                                    />
                                </motion.button>

                                <motion.button
                                    type="button"
                                    onClick={handleIncrement}
                                    disabled={
                                        disabled ||
                                        readOnly ||
                                        (max !== undefined &&
                                            (value || 0) >= max)
                                    }
                                    className={`
                                        flex items-center justify-center rounded-lg
                                        transition-all duration-200
                                        ${currentSize.control}
                                        ${
                                            disabled ||
                                            readOnly ||
                                            (max !== undefined &&
                                                (value || 0) >= max)
                                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                                : "bg-emerald-100 text-emerald-600 hover:bg-emerald-200 hover:text-emerald-700"
                                        }
                                    `}
                                    whileHover={
                                        !disabled && !readOnly
                                            ? { scale: 1.05 }
                                            : {}
                                    }
                                    whileTap={
                                        !disabled && !readOnly
                                            ? { scale: 0.95 }
                                            : {}
                                    }
                                >
                                    <Plus className={currentSize.controlIcon} />
                                </motion.button>
                            </div>
                        )}

                        {/* Suffix */}
                        {suffix && !controls && (
                            <div className="absolute right-3 flex items-center pointer-events-none">
                                <span
                                    className={`${
                                        error
                                            ? "text-red-500"
                                            : "text-emerald-600"
                                    } font-medium`}
                                >
                                    {suffix}
                                </span>
                            </div>
                        )}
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

NumberInput.displayName = "NumberInput";
export default NumberInput;
