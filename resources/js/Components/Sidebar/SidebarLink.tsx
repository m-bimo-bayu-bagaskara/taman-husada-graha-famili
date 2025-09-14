import React from "react";
import { Link } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import { SidebarLinkProps } from "./types";
import { Sparkles } from "lucide-react";

const SidebarLink: React.FC<SidebarLinkProps> = ({
    href,
    icon: Icon,
    label,
    isActive,
    onClick,
    isCollapsed = false,
}) => {
    return (
        <motion.div
            whileHover={{ scale: 1.02, x: isCollapsed ? 0 : 4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
        >
            <Link
                href={href}
                onClick={onClick}
                className={`group relative flex items-center px-4 py-3 rounded-2xl transition-all duration-300 overflow-hidden ${
                    isActive
                        ? "bg-gradient-to-r from-emerald-500/20 via-green-500/20 to-teal-500/20 border border-emerald-400/30 text-emerald-200 shadow-lg shadow-emerald-500/10"
                        : "text-emerald-300/70 hover:text-emerald-200 hover:bg-emerald-500/10 hover:border-emerald-400/20 border border-transparent"
                }`}
            >
                {/* Background Glow Effect */}
                {isActive && (
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 via-green-400/10 to-teal-400/10 rounded-2xl"
                        animate={{
                            scale: [1, 1.02, 1],
                            opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                )}

                {/* Active Indicator */}
                {isActive && !isCollapsed && (
                    <motion.div
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-emerald-400 to-green-500 rounded-r-full"
                        layoutId="activeIndicator"
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    />
                )}

                {/* Icon with Enhanced Effects */}
                <div className="relative">
                    <Icon
                        className={`w-5 h-5 transition-all duration-300 relative z-10 ${
                            isCollapsed ? "mx-auto" : "mr-4"
                        } ${
                            isActive
                                ? "text-emerald-300 drop-shadow-lg"
                                : "group-hover:text-emerald-300 group-hover:scale-110"
                        }`}
                    />

                    {/* Icon Glow for Active State */}
                    {isActive && (
                        <motion.div
                            className="absolute inset-0 text-emerald-400/50 blur-sm"
                            animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.3, 0.6, 0.3],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <Icon className="w-5 h-5" />
                        </motion.div>
                    )}
                </div>

                {/* Label with Enhanced Typography */}
                <AnimatePresence>
                    {!isCollapsed && (
                        <motion.div
                            className="flex items-center justify-between flex-1 relative z-10"
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            transition={{
                                duration: 0.3,
                                ease: [0.4, 0, 0.2, 1],
                            }}
                        >
                            <span
                                className={`font-semibold whitespace-nowrap tracking-wide ${
                                    isActive
                                        ? "text-emerald-200"
                                        : "group-hover:text-emerald-200"
                                }`}
                            >
                                {label}
                            </span>

                            {/* Active Sparkle */}
                            {isActive && (
                                <motion.div
                                    animate={{
                                        rotate: [0, 180, 360],
                                        scale: [0.8, 1, 0.8],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <Sparkles className="w-4 h-4 text-yellow-400/60" />
                                </motion.div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Hover Effect Overlay */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-400/0 to-green-400/0 rounded-2xl group-hover:from-emerald-400/5 group-hover:to-green-400/5 transition-all duration-300"
                    initial={false}
                />
            </Link>
        </motion.div>
    );
};

export default SidebarLink;
