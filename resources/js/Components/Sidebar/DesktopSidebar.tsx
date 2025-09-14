import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Leaf,
    LogOut,
    Heart,
    Sparkles,
    TreePine,
    Flower2,
    Sprout,
    Sun,
} from "lucide-react";
import { DesktopSidebarProps } from "./types";
import SidebarLink from "./SidebarLink";

const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
    isCollapsed,
    navLinks,
    handleLogout,
    isActive,
}) => {
    const sidebarVariants = {
        collapsed: { width: 100 },
        expanded: { width: 320 },
    };

    const linkVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.3 },
        },
    };

    return (
        <motion.aside
            className="hidden lg:block fixed left-0 top-0 h-full z-40 overflow-hidden"
            variants={sidebarVariants}
            animate={isCollapsed ? "collapsed" : "expanded"}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
            {/* Main Sidebar Container */}
            <div className="relative h-full">
                {/* Background with Dark Green Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-green-900 via-emerald-800 to-green-900" />
                {/* Border Effect */}
                <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-green-400/40 to-transparent" />

                {/* Floating Nature Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                        className="absolute top-20 right-4"
                        animate={{
                            y: [0, -15, 0],
                            rotate: [0, 10, 0],
                            opacity: [0.15, 0.25, 0.15],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Leaf className="w-8 h-8 text-green-300/30" />
                    </motion.div>

                    <motion.div
                        className="absolute top-40 left-4"
                        animate={{
                            x: [0, 10, 0],
                            rotate: [0, -8, 0],
                            opacity: [0.1, 0.2, 0.1],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 3,
                        }}
                    >
                        <Sprout className="w-6 h-6 text-green-200/25" />
                    </motion.div>

                    <motion.div
                        className="absolute bottom-32 right-6"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.12, 0.22, 0.12],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 5,
                        }}
                    >
                        <Flower2 className="w-7 h-7 text-pink-200/30" />
                    </motion.div>
                </div>

                {/* Main Content */}
                <div className="relative flex flex-col h-full">
                    {/* Enhanced Logo Section */}
                    <div className="relative py-8 border-b border-green-600/40">
                        <motion.div
                            className="flex items-center justify-center"
                            animate={{
                                scale: isCollapsed ? 0.8 : 1,
                            }}
                            transition={{
                                duration: 0.4,
                                ease: [0.4, 0, 0.2, 1],
                            }}
                        >
                            <div className="relative">
                                <motion.div
                                    className="w-12 h-12 bg-gradient-to-br from-white via-green-50 to-emerald-100 rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden border border-green-200"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <motion.div
                                        animate={{
                                            rotate: [0, 5, -5, 0],
                                        }}
                                        transition={{
                                            duration: 4,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                    >
                                        <img
                                            src="/assets/images/logo.png"
                                            alt="Taman Husada Graha Famili Logo"
                                            className="h-8 w-8 object-contain"
                                        />
                                    </motion.div>

                                    <motion.div
                                        className="absolute -top-1 -right-1"
                                        animate={{
                                            scale: [0, 1, 0],
                                            rotate: [0, 180, 360],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                    >
                                        <Sparkles className="w-4 h-4 text-yellow-500" />
                                    </motion.div>
                                </motion.div>

                                {/* Outer Glow Ring */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl bg-white/30 blur-md"
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.3, 0.6, 0.3],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                />
                            </div>

                            {/* Text with Better Contrast */}
                            <AnimatePresence>
                                {!isCollapsed && (
                                    <motion.div
                                        className="ml-4 overflow-hidden"
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: "auto" }}
                                        exit={{ opacity: 0, width: 0 }}
                                        transition={{
                                            duration: 0.4,
                                            ease: [0.4, 0, 0.2, 1],
                                        }}
                                    >
                                        <h1 className="text-2xl font-bold text-white whitespace-nowrap tracking-tight drop-shadow-lg">
                                            Taman Husada
                                        </h1>
                                        <div className="flex items-center space-x-1 mt-1">
                                            <TreePine className="w-3 h-3 text-green-200" />
                                            <p className="text-xs text-green-200 font-medium whitespace-nowrap">
                                                Graha Famili
                                            </p>
                                            <div className="w-1 h-1 bg-green-300 rounded-full" />
                                            <p className="text-xs text-green-300 whitespace-nowrap">
                                                Admin
                                            </p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-6 py-8 space-y-3 overflow-y-auto custom-scrollbar">
                        {/* Welcome Message */}
                        <AnimatePresence>
                            {!isCollapsed && (
                                <motion.div
                                    className="mb-6 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <div className="flex items-center space-x-3">
                                        <motion.div
                                            animate={{
                                                rotate: [0, 360],
                                            }}
                                            transition={{
                                                duration: 20,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                        >
                                            <Sun className="w-5 h-5 text-yellow-300" />
                                        </motion.div>
                                        <div>
                                            <p className="text-sm font-semibold text-white">
                                                Selamat datang!
                                            </p>
                                            <p className="text-xs text-green-200">
                                                Kelola taman herbal Anda
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Regular Navigation */}
                        <div className="space-y-2">
                            {navLinks.map((link, index) => (
                                <motion.div
                                    key={link.route}
                                    variants={linkVariants}
                                    initial="hidden"
                                    animate="visible"
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <SidebarLink
                                        href={route(
                                            link.route.replace(".*", ".index")
                                        )}
                                        icon={link.icon}
                                        label={link.label}
                                        isActive={isActive(
                                            link.route,
                                            link.exact
                                        )}
                                        isCollapsed={isCollapsed}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </nav>

                    {/* Logout Button */}
                    <div className="p-6 border-t border-green-600/40">
                        <motion.button
                            onClick={handleLogout}
                            className="group w-full flex items-center px-4 py-3 rounded-2xl bg-red-500/20 border border-red-400/30 text-red-200 hover:bg-red-500/30 hover:border-red-400/50 hover:text-white transition-all duration-300 relative overflow-hidden"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <LogOut
                                className={`w-5 h-5 transition-all duration-300 group-hover:scale-110 relative z-10 ${
                                    isCollapsed ? "mx-auto" : "mr-3"
                                }`}
                            />
                            <AnimatePresence>
                                {!isCollapsed && (
                                    <motion.span
                                        className="font-semibold whitespace-nowrap relative z-10"
                                        initial={{ opacity: 0, width: 0 }}
                                        animate={{ opacity: 1, width: "auto" }}
                                        exit={{ opacity: 0, width: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        Logout
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </motion.button>
                    </div>

                    {/* Footer */}
                    <AnimatePresence>
                        {!isCollapsed && (
                            <motion.div
                                className="p-6 border-t border-green-600/40 text-center"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="flex items-center justify-center space-x-2 text-green-200">
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.2, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        }}
                                    >
                                        <Heart className="w-4 h-4 text-pink-300" />
                                    </motion.div>
                                    <span className="text-xs font-medium">
                                        Made with nature
                                    </span>
                                </div>
                                <p className="text-xs text-green-300 mt-2">
                                    © 2024 Taman Husada
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.aside>
    );
};

export default DesktopSidebar;
