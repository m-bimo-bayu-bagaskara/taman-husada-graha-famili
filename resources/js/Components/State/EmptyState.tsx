import React from "react";
import { EmptyStateProps } from "./types";
import { Inbox, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const EmptyState: React.FC<EmptyStateProps> = ({
    title = "No data available",
    description = "There's nothing to show here yet.",
    icon,
    action,
    image,
    size = "md",
    variant = "default",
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
            iconContainer: "w-20 h-20",
            title: "text-lg font-semibold",
            description: "text-sm",
            maxWidth: "max-w-xs",
        },
        md: {
            container: "py-12 px-6",
            icon: "w-16 h-16",
            iconContainer: "w-28 h-28",
            title: "text-xl font-bold",
            description: "text-base",
            maxWidth: "max-w-sm",
        },
        lg: {
            container: "py-16 px-8",
            icon: "w-20 h-20",
            iconContainer: "w-36 h-36",
            title: "text-2xl font-bold",
            description: "text-lg",
            maxWidth: "max-w-md",
        },
        xl: {
            container: "py-20 px-8",
            icon: "w-24 h-24",
            iconContainer: "w-40 h-40",
            title: "text-3xl font-bold",
            description: "text-xl",
            maxWidth: "max-w-lg",
        },
    };

    const variantClasses = {
        default: {
            background: "bg-gray-50/80",
            border: "border-gray-200",
            iconBg: "bg-gray-100",
            iconColor: "text-gray-400",
            titleColor: "text-gray-900",
            descColor: "text-gray-500",
            decorColor: "from-gray-100 to-gray-200",
        },
        primary: {
            background: "bg-emerald-50/80",
            border: "border-emerald-200",
            iconBg: "bg-emerald-100",
            iconColor: "text-emerald-500",
            titleColor: "text-emerald-900",
            descColor: "text-emerald-600",
            decorColor: "from-emerald-100 to-emerald-200",
        },
        secondary: {
            background: "bg-blue-50/80",
            border: "border-blue-200",
            iconBg: "bg-blue-100",
            iconColor: "text-blue-500",
            titleColor: "text-blue-900",
            descColor: "text-blue-600",
            decorColor: "from-blue-100 to-blue-200",
        },
        warning: {
            background: "bg-amber-50/80",
            border: "border-amber-200",
            iconBg: "bg-amber-100",
            iconColor: "text-amber-500",
            titleColor: "text-amber-900",
            descColor: "text-amber-600",
            decorColor: "from-amber-100 to-amber-200",
        },
        danger: {
            background: "bg-red-50/80",
            border: "border-red-200",
            iconBg: "bg-red-100",
            iconColor: "text-red-500",
            titleColor: "text-red-900",
            descColor: "text-red-600",
            decorColor: "from-red-100 to-red-200",
        },
        success: {
            background: "bg-green-50/80",
            border: "border-green-200",
            iconBg: "bg-green-100",
            iconColor: "text-green-500",
            titleColor: "text-green-900",
            descColor: "text-green-600",
            decorColor: "from-green-100 to-green-200",
        },
        minimal: {
            background: "bg-transparent",
            border: "border-transparent",
            iconBg: "bg-transparent",
            iconColor: "text-gray-400",
            titleColor: "text-gray-900",
            descColor: "text-gray-500",
            decorColor: "from-transparent to-transparent",
        },
    };

    const currentSize = sizeClasses[size];
    const currentVariant = variantClasses[variant];

    const defaultIcon = (
        <Inbox className={`${currentSize.icon} ${currentVariant.iconColor}`} />
    );

    // Animation variantsx
    const containerVariants = {
        hidden: {
            opacity: 0,
            y: 20,
            scale: 0.95,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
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

    const floatingVariants = {
        animate: {
            y: [-5, 5, -5],
            transition: {
                duration: 3,
                repeat: Infinity,
            },
        },
    };

    const sparkleVariants = {
        animate: {
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            transition: {
                duration: 4,
                repeat: Infinity,
            },
        },
    };

    const MotionWrapper = animated ? motion.div : "div";
    const motionProps = animated
        ? {
              variants: containerVariants,
              initial: "hidden",
              animate: "visible",
          }
        : {};

    return (
        <div
            className={cn(
                "relative flex flex-col items-center justify-center text-center overflow-hidden",
                currentSize.container,
                containerClassName
            )}
        >
            {/* Background Decorations */}
            {showBackground && variant !== "minimal" && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {/* Main background */}
                    <div
                        className={cn(
                            "absolute inset-0 rounded-3xl backdrop-blur-sm border-2 border-dashed",
                            currentVariant.background,
                            currentVariant.border
                        )}
                    />

                    {/* Floating decorations */}
                    <motion.div
                        variants={floatingVariants}
                        animate="animate"
                        className="absolute top-6 right-8 opacity-30"
                    >
                        <div
                            className={cn(
                                "w-16 h-16 rounded-full bg-gradient-to-br blur-xl",
                                currentVariant.decorColor
                            )}
                        />
                    </motion.div>

                    <motion.div
                        variants={floatingVariants}
                        animate="animate"
                        style={{ animationDelay: "1s" }}
                        className="absolute bottom-8 left-6 opacity-20"
                    >
                        <div
                            className={cn(
                                "w-12 h-12 rounded-full bg-gradient-to-br blur-lg",
                                currentVariant.decorColor
                            )}
                        />
                    </motion.div>

                    <motion.div
                        variants={floatingVariants}
                        animate="animate"
                        style={{ animationDelay: "2s" }}
                        className="absolute top-1/3 left-8 opacity-25"
                    >
                        <div
                            className={cn(
                                "w-8 h-8 rounded-full bg-gradient-to-br blur-md",
                                currentVariant.decorColor
                            )}
                        />
                    </motion.div>

                    {/* Sparkle decorations */}
                    {animated && (
                        <>
                            <motion.div
                                variants={sparkleVariants}
                                animate="animate"
                                className="absolute top-12 right-16 opacity-40"
                            >
                                <Sparkles className="w-4 h-4 text-yellow-400" />
                            </motion.div>
                            <motion.div
                                variants={sparkleVariants}
                                animate="animate"
                                style={{ animationDelay: "2s" }}
                                className="absolute bottom-16 left-12 opacity-30"
                            >
                                <Sparkles className="w-3 h-3 text-yellow-300" />
                            </motion.div>
                        </>
                    )}
                </div>
            )}

            {/* Content */}
            <MotionWrapper
                {...motionProps}
                className={cn("relative z-10 space-y-6", className)}
            >
                {/* Icon or Image */}
                <motion.div
                    variants={itemVariants}
                    className="flex justify-center"
                >
                    <div className="relative">
                        <div
                            className={cn(
                                "flex items-center justify-center rounded-3xl shadow-lg backdrop-blur-sm border",
                                currentSize.iconContainer,
                                currentVariant.iconBg,
                                currentVariant.border,
                                "hover:scale-105 transition-transform duration-300"
                            )}
                        >
                            {image ? (
                                <img
                                    src={image}
                                    alt="Empty state"
                                    className={cn(
                                        "object-contain rounded-2xl",
                                        currentSize.icon
                                    )}
                                />
                            ) : (
                                icon || defaultIcon
                            )}
                        </div>

                        {/* Icon decoration */}
                        {variant !== "minimal" && (
                            <div
                                className={cn(
                                    "absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-md",
                                    currentVariant.iconBg,
                                    currentVariant.border,
                                    "border"
                                )}
                            >
                                <div
                                    className={cn(
                                        "w-2 h-2 rounded-full",
                                        currentVariant.iconColor.replace(
                                            "text-",
                                            "bg-"
                                        )
                                    )}
                                />
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Title */}
                <motion.div variants={itemVariants} className="space-y-2">
                    <h3
                        className={cn(
                            currentSize.title,
                            currentVariant.titleColor,
                            "leading-tight"
                        )}
                    >
                        {title}
                    </h3>

                    {/* Description */}
                    {description && (
                        <div
                            className={cn(
                                currentSize.description,
                                currentVariant.descColor,
                                currentSize.maxWidth,
                                "mx-auto leading-relaxed"
                            )}
                        >
                            {typeof description === "string" ? (
                                <p>{description}</p>
                            ) : (
                                description
                            )}
                        </div>
                    )}
                </motion.div>

                {/* Action */}
                {action && (
                    <motion.div variants={itemVariants} className="pt-2">
                        {action}
                    </motion.div>
                )}

                {/* Custom children */}
                {children && (
                    <motion.div variants={itemVariants} className="pt-2">
                        {children}
                    </motion.div>
                )}
            </MotionWrapper>
        </div>
    );
};

export default EmptyState;
