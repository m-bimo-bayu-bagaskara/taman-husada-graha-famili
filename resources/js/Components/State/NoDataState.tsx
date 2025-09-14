import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FolderOpen, Plus, RefreshCw, AlertCircle, Search } from "lucide-react";
import Button from "@/Components/Button/Button";
import { NoDataStateProps } from "./types";

const NoDataState: React.FC<NoDataStateProps> = ({
    title = "No data found",
    description = "Get started by creating your first item.",
    icon,
    action,
    createAction,
    createText = "Create new",
    refreshAction,
    refreshText = "Refresh",
    searchAction,
    searchText = "Search again",
    variant = "default",
    size = "md",
    animated = true,
    showBackground = true,
    className = "",
    containerClassName = "",
    children,
}) => {
    const sizeClasses = {
        sm: {
            container: "py-8 px-4",
            icon: "w-12 h-12",
            title: "text-lg font-medium",
            description: "text-sm",
            spacing: "space-y-3",
            maxWidth: "max-w-xs",
        },
        md: {
            container: "py-12 px-6",
            icon: "w-16 h-16",
            title: "text-xl font-semibold",
            description: "text-base",
            spacing: "space-y-4",
            maxWidth: "max-w-sm",
        },
        lg: {
            container: "py-16 px-8",
            icon: "w-20 h-20",
            title: "text-2xl font-bold",
            description: "text-lg",
            spacing: "space-y-6",
            maxWidth: "max-w-md",
        },
    };

    const variantConfig = {
        default: {
            background: "bg-gray-50/50",
            iconColor: "text-gray-400",
            titleColor: "text-gray-900",
            descriptionColor: "text-gray-500",
            borderColor: "border-gray-200",
        },
        empty: {
            background: "bg-blue-50/30",
            iconColor: "text-blue-400",
            titleColor: "text-blue-900",
            descriptionColor: "text-blue-600",
            borderColor: "border-blue-200",
        },
        error: {
            background: "bg-red-50/30",
            iconColor: "text-red-400",
            titleColor: "text-red-900",
            descriptionColor: "text-red-600",
            borderColor: "border-red-200",
        },
        search: {
            background: "bg-amber-50/30",
            iconColor: "text-amber-400",
            titleColor: "text-amber-900",
            descriptionColor: "text-amber-600",
            borderColor: "border-amber-200",
        },
    };

    const currentSize = sizeClasses[size];
    const currentVariant = variantConfig[variant];

    const getDefaultIcon = () => {
        switch (variant) {
            case "error":
                return (
                    <AlertCircle
                        className={`${currentSize.icon} ${currentVariant.iconColor}`}
                    />
                );
            case "search":
                return (
                    <Search
                        className={`${currentSize.icon} ${currentVariant.iconColor}`}
                    />
                );
            default:
                return (
                    <FolderOpen
                        className={`${currentSize.icon} ${currentVariant.iconColor}`}
                    />
                );
        }
    };

    const containerVariants = {
        hidden: {
            opacity: 0,
            scale: 0.95,
            y: 20,
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 20,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    const iconVariants = {
        hidden: {
            opacity: 0,
            scale: 0.8,
            rotate: -10,
        },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: {
                duration: 0.6,
            },
        },
        hover: {
            scale: 1.1,
            rotate: 5,
            transition: {
                duration: 0.3,
            },
        },
    };

    const floatingElements = Array.from({ length: 3 }, (_, i) => (
        <motion.div
            key={i}
            className={`absolute w-2 h-2 ${currentVariant.iconColor.replace(
                "text-",
                "bg-"
            )} rounded-full opacity-20`}
            animate={{
                y: [0, -20, 0],
                x: [0, 10 * (i % 2 === 0 ? 1 : -1), 0],
                scale: [1, 1.2, 1],
                opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
            }}
            style={{
                top: `${20 + i * 15}%`,
                [i % 2 === 0 ? "left" : "right"]: `${10 + i * 5}%`,
            }}
        />
    ));

    const Component = animated ? motion.div : "div";
    const componentProps = animated
        ? {
              initial: "hidden",
              animate: "visible",
              variants: containerVariants,
          }
        : {};

    return (
        <div className={`relative overflow-hidden ${containerClassName}`}>
            {/* Background decorations */}
            {showBackground && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Floating elements */}
                    <AnimatePresence>{floatingElements}</AnimatePresence>

                    {/* Background gradients */}
                    <motion.div
                        className={`absolute top-1/4 left-1/4 w-32 h-32 ${currentVariant.background} rounded-full mix-blend-multiply filter blur-xl opacity-30`}
                        animate={{
                            scale: [1, 1.2, 1],
                            x: [0, 20, 0],
                            y: [0, -10, 0],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className={`absolute bottom-1/4 right-1/4 w-24 h-24 ${currentVariant.background} rounded-full mix-blend-multiply filter blur-xl opacity-25`}
                        animate={{
                            scale: [1.2, 1, 1.2],
                            x: [0, -15, 0],
                            y: [0, 15, 0],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 2,
                        }}
                    />
                </div>
            )}

            <Component
                {...componentProps}
                className={`
                    relative flex flex-col items-center justify-center text-center z-10
                    ${currentSize.container}
                    ${showBackground ? currentVariant.background : ""}
                    ${
                        showBackground
                            ? `border ${currentVariant.borderColor} rounded-2xl`
                            : ""
                    }
                `}
            >
                <div
                    className={`${currentSize.spacing} ${currentSize.maxWidth} mx-auto ${className}`}
                >
                    {/* Icon */}
                    <motion.div
                        className="flex justify-center"
                        variants={animated ? itemVariants : {}}
                        whileHover={animated ? "hover" : {}}
                    >
                        <motion.div
                            variants={animated ? iconVariants : {}}
                            className="relative"
                        >
                            {icon || getDefaultIcon()}

                            {/* Icon glow effect */}
                            {animated && (
                                <motion.div
                                    className={`absolute inset-0 ${currentVariant.iconColor.replace(
                                        "text-",
                                        "bg-"
                                    )} rounded-full opacity-20 blur-lg`}
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.2, 0.3, 0.2],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                />
                            )}
                        </motion.div>
                    </motion.div>

                    {/* Title */}
                    <motion.h3
                        className={`${currentSize.title} ${currentVariant.titleColor}`}
                        variants={animated ? itemVariants : {}}
                    >
                        {title}
                    </motion.h3>

                    {/* Description */}
                    {description && (
                        <motion.div
                            className={`${currentSize.description} ${currentVariant.descriptionColor} leading-relaxed`}
                            variants={animated ? itemVariants : {}}
                        >
                            {typeof description === "string" ? (
                                <p>{description}</p>
                            ) : (
                                description
                            )}
                        </motion.div>
                    )}

                    {/* Actions */}
                    <motion.div
                        className="flex flex-col sm:flex-row gap-3 justify-center items-center mt-6"
                        variants={animated ? itemVariants : {}}
                    >
                        {/* Primary Create Action */}
                        {createAction && (
                            <Button
                                variant="primary"
                                size={size === "sm" ? "sm" : "md"}
                                gradient={true}
                                leftIcon={<Plus />}
                                onClick={createAction}
                                animateOnHover={true}
                                ripple={true}
                                shape="rounded"
                                shadow={true}
                                tooltip="Create your first item"
                            >
                                {createText}
                            </Button>
                        )}

                        {/* Refresh Action */}
                        {refreshAction && (
                            <Button
                                variant="outline"
                                size={size === "sm" ? "sm" : "md"}
                                leftIcon={<RefreshCw />}
                                onClick={refreshAction}
                                animateOnHover={true}
                                ripple={true}
                                shape="rounded"
                                tooltip="Refresh data"
                            >
                                {refreshText}
                            </Button>
                        )}

                        {/* Search Action */}
                        {searchAction && (
                            <Button
                                variant="ghost"
                                size={size === "sm" ? "sm" : "md"}
                                leftIcon={<Search />}
                                onClick={searchAction}
                                animateOnHover={true}
                                ripple={true}
                                shape="rounded"
                                tooltip="Try different search terms"
                            >
                                {searchText}
                            </Button>
                        )}

                        {/* Custom Action */}
                        {action}
                    </motion.div>

                    {/* Custom children */}
                    {children && (
                        <motion.div
                            className="mt-6"
                            variants={animated ? itemVariants : {}}
                        >
                            {children}
                        </motion.div>
                    )}
                </div>
            </Component>

            {/* Bottom decorative line */}
            {showBackground && animated && (
                <motion.div
                    className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-1 ${currentVariant.iconColor.replace(
                        "text-",
                        "bg-"
                    )} rounded-full`}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "60%", opacity: 0.3 }}
                    transition={{ duration: 1, delay: 0.5 }}
                />
            )}
        </div>
    );
};

export default NoDataState;
