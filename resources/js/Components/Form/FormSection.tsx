"use client";

import { cn } from "@/lib/utils";

import type React from "react";
import { useState } from "react";
import type { FormSectionProps } from "./types";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronDown,
    AlertCircle,
    Info,
    CheckCircle,
    AlertTriangle,
} from "lucide-react";

const FormSection: React.FC<FormSectionProps> = ({
    title,
    description,
    className = "",
    children,
    collapsible = false,
    defaultOpen = true,
    variant = "default",
    status,
    icon,
    badge,
    actions,
    required = false,
    disabled = false,
    loading = false,
    size = "md",
    headerClassName = "",
    contentClassName = "",
    showDivider = true,
}) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    const sizeClasses = {
        sm: {
            container: "p-4",
            title: "text-base font-medium",
            description: "text-xs",
            spacing: "space-y-4",
        },
        md: {
            container: "p-6",
            title: "text-lg font-medium",
            description: "text-sm",
            spacing: "space-y-6",
        },
        lg: {
            container: "p-8",
            title: "text-xl font-semibold",
            description: "text-base",
            spacing: "space-y-8",
        },
    };

    const variantClasses = {
        default: "border border-gray-200 bg-white",
        outlined: "border border-gray-300 bg-white shadow-sm",
        filled: "border border-gray-200 bg-gray-50",
        elevated: "border border-gray-200 bg-white shadow-md",
        success: "border border-green-200 bg-green-50",
        warning: "border border-yellow-200 bg-yellow-50",
        error: "border border-red-200 bg-red-50",
        info: "border border-blue-200 bg-blue-50",
    };

    const statusIcons = {
        success: <CheckCircle className="w-5 h-5 text-green-500" />,
        warning: <AlertTriangle className="w-5 h-5 text-yellow-500" />,
        error: <AlertCircle className="w-5 h-5 text-red-500" />,
        info: <Info className="w-5 h-5 text-blue-500" />,
    };

    const statusColors = {
        success: "text-green-700",
        warning: "text-yellow-700",
        error: "text-red-700",
        info: "text-blue-700",
    };

    const handleToggle = () => {
        if (!disabled && !loading) {
            setIsOpen(!isOpen);
        }
    };

    return (
        <div
            className={cn(
                variantClasses[variant],
                "rounded-lg relative", // Added relative positioning
                disabled ? "opacity-60 cursor-not-allowed" : "",
                className
            )}
            // Ensure form sections don't interfere with dropdown z-index
            style={{ zIndex: "auto" }}
        >
            {/* Header */}
            {title && (
                <div
                    className={cn(
                        sizeClasses[size].container,
                        showDivider && isOpen && children
                            ? "border-b border-gray-200"
                            : "",
                        headerClassName
                    )}
                >
                    <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3">
                                {/* Status Icon */}
                                {status && statusIcons[status]}
                                {/* Custom Icon */}
                                {icon && !status && (
                                    <div className="flex-shrink-0">{icon}</div>
                                )}
                                {/* Title */}
                                <h3
                                    className={cn(
                                        sizeClasses[size].title,
                                        status
                                            ? statusColors[status]
                                            : "text-gray-900",
                                        required
                                            ? "flex items-center gap-1"
                                            : ""
                                    )}
                                >
                                    {title}
                                    {required && (
                                        <span className="text-red-500">*</span>
                                    )}
                                </h3>
                                {/* Badge */}
                                {badge && (
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                        {badge}
                                    </span>
                                )}
                                {/* Loading Indicator */}
                                {loading && (
                                    <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
                                )}
                            </div>
                            {/* Description */}
                            {description && (
                                <p
                                    className={cn(
                                        sizeClasses[size].description,
                                        status
                                            ? statusColors[status]
                                            : "text-gray-600",
                                        "mt-1"
                                    )}
                                >
                                    {description}
                                </p>
                            )}
                        </div>
                        {/* Right side actions */}
                        <div className="flex items-center gap-2 ml-4">
                            {/* Custom Actions */}
                            {actions && (
                                <div className="flex items-center gap-2">
                                    {actions}
                                </div>
                            )}
                            {/* Collapse Toggle */}
                            {collapsible && (
                                <button
                                    type="button"
                                    onClick={handleToggle}
                                    disabled={disabled || loading}
                                    className={cn(
                                        "p-1 rounded-md transition-colors",
                                        disabled || loading
                                            ? "cursor-not-allowed text-gray-400"
                                            : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                                    )}
                                    aria-expanded={isOpen}
                                    aria-label={
                                        isOpen
                                            ? "Collapse section"
                                            : "Expand section"
                                    }
                                >
                                    <motion.div
                                        animate={{ rotate: isOpen ? 0 : -90 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ChevronDown className="w-5 h-5" />
                                    </motion.div>
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Content */}
            {children && (
                <AnimatePresence mode="wait">
                    {(!collapsible || isOpen) && (
                        <motion.div
                            key="content"
                            initial={
                                collapsible
                                    ? { height: 0, opacity: 0 }
                                    : { opacity: 1 }
                            }
                            animate={{
                                height: "auto",
                                opacity: 1,
                            }}
                            exit={
                                collapsible
                                    ? { height: 0, opacity: 0 }
                                    : { opacity: 0 }
                            }
                            transition={{
                                duration: collapsible ? 0.3 : 0,
                                ease: "easeInOut",
                                opacity: { duration: collapsible ? 0.2 : 0 },
                            }}
                            className="overflow-visible" // Changed from overflow-hidden to overflow-visible
                        >
                            <div
                                className={cn(
                                    sizeClasses[size].container,
                                    sizeClasses[size].spacing,
                                    contentClassName
                                )}
                            >
                                {children}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            )}
        </div>
    );
};

export default FormSection;
