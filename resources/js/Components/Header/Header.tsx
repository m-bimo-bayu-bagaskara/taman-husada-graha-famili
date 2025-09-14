import React from "react";
import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import {
    Leaf,
    Star,
    Sparkles,
    TreePine,
    Flower,
    Mountain,
    Sun,
    ChevronRight,
    Loader2,
} from "lucide-react";
import { HeaderProps, HeaderAction } from "@/Components/Header/types";

const Header: React.FC<HeaderProps> = ({
    title,
    description,
    icon,
    actions = [],
    breadcrumbs = [],
    variant = "emerald",
    size = "md",
    showBackground = true,
    className = "",
    children,
}) => {
    const getVariantClasses = () => {
        const variants = {
            default: "from-gray-600 via-gray-700 to-gray-800",
            emerald: "from-emerald-600 via-green-700 to-teal-700",
            blue: "from-blue-600 via-indigo-700 to-purple-700",
            purple: "from-purple-600 via-violet-700 to-fuchsia-700",
            orange: "from-orange-600 via-red-700 to-pink-700",
            red: "from-red-600 via-rose-700 to-pink-700",
            indigo: "from-indigo-600 via-blue-700 to-cyan-700",
        };
        return variants[variant];
    };

    const getSizeClasses = () => {
        const sizes = {
            sm: "p-4 mb-4",
            md: "p-6 mb-6",
            lg: "p-8 mb-8",
        };
        return sizes[size];
    };

    const getTitleSizeClasses = () => {
        const sizes = {
            sm: "text-xl sm:text-2xl",
            md: "text-2xl sm:text-3xl",
            lg: "text-3xl sm:text-4xl",
        };
        return sizes[size];
    };

    const getActionVariantClasses = (
        actionVariant: HeaderAction["variant"] = "primary"
    ) => {
        const actionVariants = {
            primary:
                "text-emerald-700 bg-white/90 hover:bg-white focus:ring-white focus:ring-offset-emerald-600 shadow-lg hover:shadow-xl",
            secondary:
                "text-white bg-white/20 hover:bg-white/30 focus:ring-white/50 focus:ring-offset-emerald-600 backdrop-blur-sm",
            danger: "text-red-700 bg-red-100/90 hover:bg-red-100 focus:ring-red-500 focus:ring-offset-emerald-600 shadow-lg hover:shadow-xl",
            success:
                "text-green-700 bg-green-100/90 hover:bg-green-100 focus:ring-green-500 focus:ring-offset-emerald-600 shadow-lg hover:shadow-xl",
            warning:
                "text-yellow-700 bg-yellow-100/90 hover:bg-yellow-100 focus:ring-yellow-500 focus:ring-offset-emerald-600 shadow-lg hover:shadow-xl",
        };
        return actionVariants[actionVariant];
    };

    // Random nature elements for animation
    const natureElements = [
        { icon: Leaf, size: "w-6 h-6", position: "top-6 right-8", delay: 0 },
        { icon: Star, size: "w-5 h-5", position: "top-12 left-12", delay: 1 },
        {
            icon: Sparkles,
            size: "w-4 h-4",
            position: "bottom-8 right-16",
            delay: 2,
        },
        {
            icon: TreePine,
            size: "w-8 h-8",
            position: "bottom-6 left-6",
            delay: 0.5,
        },
        {
            icon: Flower,
            size: "w-5 h-5",
            position: "top-16 right-20",
            delay: 1.5,
        },
        {
            icon: Mountain,
            size: "w-6 h-6",
            position: "bottom-12 right-8",
            delay: 3,
        },
        { icon: Sun, size: "w-7 h-7", position: "top-8 left-20", delay: 2.5 },
    ];

    const renderActionButton = (action: HeaderAction, index: number) => {
        const baseClasses = `group inline-flex items-center justify-center px-4 sm:px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105 focus:ring-2 focus:ring-offset-2 focus:outline-none ${getActionVariantClasses(
            action.variant
        )}`;

        const buttonContent = (
            <>
                {action.loading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : action.icon ? (
                    <span className="mr-2 group-hover:rotate-12 transition-transform duration-300">
                        {action.icon}
                    </span>
                ) : null}
                {action.label}
            </>
        );

        if (action.href) {
            return (
                <Link
                    key={index}
                    href={action.href}
                    method={action.method}
                    as={
                        action.method && action.method !== "get"
                            ? "button"
                            : undefined
                    }
                    className={`${baseClasses} ${action.className || ""} ${
                        action.disabled ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                    disabled={action.disabled || action.loading}
                >
                    {buttonContent}
                </Link>
            );
        }

        return (
            <button
                key={index}
                onClick={action.onClick}
                disabled={action.disabled || action.loading}
                className={`${baseClasses} ${action.className || ""} ${
                    action.disabled ? "opacity-50 cursor-not-allowed" : ""
                }`}
            >
                {buttonContent}
            </button>
        );
    };

    return (
        <motion.div
            className={`${
                showBackground
                    ? `bg-gradient-to-r ${getVariantClasses()}`
                    : "bg-white border border-gray-200"
            } rounded-2xl shadow-xl ${getSizeClasses()} relative overflow-hidden ${className}`}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Animated Background Pattern - Only if showBackground is true */}
            {showBackground && (
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    {/* Main decorative elements */}
                    <motion.div
                        className="absolute top-4 right-4"
                        animate={{
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Leaf className="w-16 h-16 text-white" />
                    </motion.div>

                    <motion.div
                        className="absolute bottom-4 left-4"
                        animate={{
                            y: [0, -10, 0],
                            rotate: [0, 180, 360],
                        }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Star className="w-12 h-12 text-white" />
                    </motion.div>

                    {/* Additional floating elements */}
                    {natureElements.slice(0, 5).map((element, index) => {
                        const IconComponent = element.icon;
                        return (
                            <motion.div
                                key={index}
                                className={`absolute ${element.position}`}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{
                                    opacity: [0.3, 0.6, 0.3],
                                    scale: [0.8, 1.2, 0.8],
                                    rotate:
                                        index % 2 === 0 ? [0, 360] : [360, 0],
                                }}
                                transition={{
                                    duration: 4 + index,
                                    repeat: Infinity,
                                    delay: element.delay,
                                    ease: "easeInOut",
                                }}
                            >
                                <IconComponent
                                    className={`${element.size} text-white/30`}
                                />
                            </motion.div>
                        );
                    })}
                </div>
            )}

            {/* Content */}
            <div className="relative z-10">
                {/* Breadcrumbs */}
                {breadcrumbs.length > 0 && (
                    <motion.nav
                        className="mb-4"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <ol className="flex items-center space-x-2 text-sm">
                            {breadcrumbs.map((crumb, index) => (
                                <li key={index} className="flex items-center">
                                    {index > 0 && (
                                        <ChevronRight className="w-4 h-4 mx-2 text-white/60" />
                                    )}
                                    {crumb.href && !crumb.active ? (
                                        <Link
                                            href={crumb.href}
                                            className="text-white/80 hover:text-white transition-colors duration-200"
                                        >
                                            {crumb.label}
                                        </Link>
                                    ) : (
                                        <span
                                            className={
                                                crumb.active
                                                    ? "text-white font-medium"
                                                    : "text-white/60"
                                            }
                                        >
                                            {crumb.label}
                                        </span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </motion.nav>
                )}

                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
                    {/* Left Section - Title & Description */}
                    <motion.div
                        className="flex items-center space-x-4 flex-1 min-w-0"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        {icon && (
                            <motion.div
                                className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl shadow-lg flex-shrink-0"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <div
                                    className={`${
                                        size === "lg"
                                            ? "w-10 h-10"
                                            : size === "sm"
                                            ? "w-6 h-6"
                                            : "w-8 h-8"
                                    } text-white flex items-center justify-center`}
                                >
                                    {icon}
                                </div>
                            </motion.div>
                        )}
                        <div className="min-w-0 flex-1">
                            <h1
                                className={`${getTitleSizeClasses()} font-bold ${
                                    showBackground
                                        ? "text-white"
                                        : "text-gray-900"
                                } truncate`}
                            >
                                {title}
                            </h1>
                            {description && (
                                <p
                                    className={`${
                                        showBackground
                                            ? "text-emerald-100"
                                            : "text-gray-600"
                                    } text-sm sm:text-base mt-1 line-clamp-2`}
                                >
                                    {description}
                                </p>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Section - Actions */}
                    {(actions.length > 0 || children) && (
                        <motion.div
                            className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            {actions.map((action, index) =>
                                renderActionButton(action, index)
                            )}
                            {children}
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Header;
