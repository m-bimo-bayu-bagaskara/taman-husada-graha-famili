import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Lock,
    Eye,
    EyeOff,
    CheckCircle,
    AlertCircle,
    Leaf,
    Shield,
} from "lucide-react";
import { PasswordInputProps } from "./types";

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
    (
        {
            id,
            name,
            label,
            value = "",
            placeholder = "Enter your password...",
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
            size = "md",
            showStrengthIndicator = false,
            strengthRules = {
                minLength: 8,
                requireUppercase: true,
                requireLowercase: true,
                requireNumbers: true,
                requireSymbols: false,
            },
            onStrengthChange,
            ...props
        },
        ref
    ) => {
        const [focused, setFocused] = useState(false);
        const [showPassword, setShowPassword] = useState(false);
        const inputId = id || `password-input-${name}`;

        const hasContent =
            value !== undefined && value !== "" && value !== null;

        // Password strength calculation
        const passwordStrength = useMemo(() => {
            if (!showStrengthIndicator || !value) {
                return { score: 0, checks: [], level: "none" as const };
            }

            const checks = [
                {
                    label: `At least ${strengthRules.minLength} characters`,
                    passed:
                        String(value).length >= (strengthRules.minLength || 8),
                    required: true,
                },
                {
                    label: "Contains uppercase letter",
                    passed: /[A-Z]/.test(String(value)),
                    required: strengthRules.requireUppercase,
                },
                {
                    label: "Contains lowercase letter",
                    passed: /[a-z]/.test(String(value)),
                    required: strengthRules.requireLowercase,
                },
                {
                    label: "Contains number",
                    passed: /\d/.test(String(value)),
                    required: strengthRules.requireNumbers,
                },
                {
                    label: "Contains special character",
                    passed: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\?]/.test(
                        String(value)
                    ),
                    required: strengthRules.requireSymbols,
                },
            ].filter((check) => check.required);

            const passedCount = checks.filter((check) => check.passed).length;
            const score = Math.round((passedCount / checks.length) * 100);

            let level: "weak" | "fair" | "good" | "strong" = "weak";
            if (score >= 80) level = "strong";
            else if (score >= 60) level = "good";
            else if (score >= 40) level = "fair";

            return { score, checks, level };
        }, [value, showStrengthIndicator, strengthRules]);

        // Notify parent of strength changes
        React.useEffect(() => {
            if (showStrengthIndicator && onStrengthChange) {
                onStrengthChange(passwordStrength.score);
            }
        }, [passwordStrength.score, showStrengthIndicator, onStrengthChange]);

        const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(true);
            onFocus?.(e);
        };

        const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
            setFocused(false);
            onBlur?.(e);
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

        // Strength level colors
        const strengthColors = {
            none: "bg-gray-200",
            weak: "bg-red-500",
            fair: "bg-yellow-500",
            good: "bg-blue-500",
            strong: "bg-emerald-500",
        };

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
                            <Shield className="w-3 h-3 text-emerald-500" />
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
                        {/* Lock Icon */}
                        <div className="absolute left-3 flex items-center pointer-events-none z-10">
                            <Lock
                                className={`
                                ${currentSize.icon}
                                ${
                                    error
                                        ? "text-red-500"
                                        : focused || hasContent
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
                            type={showPassword ? "text" : "password"}
                            value={value || ""}
                            onChange={onChange}
                            onBlur={handleBlur}
                            onFocus={handleFocus}
                            disabled={disabled}
                            readOnly={readOnly}
                            placeholder={placeholder}
                            required={required}
                            autoComplete="current-password"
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
                                    ([key]) =>
                                        !["prefix", "suffix"].includes(key)
                                )
                            )}
                        />

                        {/* Toggle Password Visibility */}
                        <motion.button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 p-1 text-emerald-500 hover:text-emerald-700 rounded-full hover:bg-emerald-50 transition-colors"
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
                    </motion.div>

                    {/* Password Strength Indicator */}
                    <AnimatePresence>
                        {showStrengthIndicator && hasContent && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3 space-y-2"
                            >
                                {/* Strength Bar */}
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-medium text-gray-600 min-w-16">
                                        Strength:
                                    </span>
                                    <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                                        <motion.div
                                            className={`h-full ${
                                                strengthColors[
                                                    passwordStrength.level
                                                ]
                                            } transition-all duration-500`}
                                            initial={{ width: 0 }}
                                            animate={{
                                                width: `${passwordStrength.score}%`,
                                            }}
                                        />
                                    </div>
                                    <span
                                        className={`
                                        text-xs font-medium capitalize min-w-12
                                        ${
                                            passwordStrength.level === "strong"
                                                ? "text-emerald-600"
                                                : passwordStrength.level ===
                                                  "good"
                                                ? "text-blue-600"
                                                : passwordStrength.level ===
                                                  "fair"
                                                ? "text-yellow-600"
                                                : "text-red-600"
                                        }
                                    `}
                                    >
                                        {passwordStrength.level}
                                    </span>
                                </div>

                                {/* Requirements Checklist */}
                                <div className="space-y-1">
                                    {passwordStrength.checks.map(
                                        (check, index) => (
                                            <motion.div
                                                key={index}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{
                                                    delay: index * 0.1,
                                                }}
                                                className="flex items-center gap-2 text-xs"
                                            >
                                                {check.passed ? (
                                                    <CheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                                                ) : (
                                                    <div className="w-3 h-3 rounded-full border border-gray-300 flex-shrink-0" />
                                                )}
                                                <span
                                                    className={
                                                        check.passed
                                                            ? "text-emerald-600"
                                                            : "text-gray-500"
                                                    }
                                                >
                                                    {check.label}
                                                </span>
                                            </motion.div>
                                        )
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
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

PasswordInput.displayName = "PasswordInput";
export default PasswordInput;
