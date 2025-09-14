import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/react";
import { PropsWithChildren, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "@/Components/Sidebar";
import { SidebarProvider, useSidebar } from "@/Contexts/SidebarContext";
import { Menu, Leaf, TreePine, Clock } from "lucide-react";
import { formatDate, formatTime } from "@/lib/utils";

interface AuthenticatedLayoutProps {
    header?: ReactNode;
    title?: string;
    showHeader?: boolean;
}
const CurrentTime: React.FC = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="text-right">
            <div className="flex items-center justify-end space-x-2 text-green-800">
                <Clock className="w-4 h-4" />
                <span className="font-semibold">
                    {formatTime(currentTime.toISOString())}
                </span>
            </div>
            <div className="text-xs text-green-600 mt-1">
                {formatDate(currentTime.toISOString())}
            </div>
        </div>
    );
};

// Main Layout Component
const AuthenticatedLayoutContent: React.FC<
    PropsWithChildren<AuthenticatedLayoutProps>
> = ({ header, title, showHeader = true, children }) => {
    const user = usePage().props.auth.user as any;
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const { isCollapsed, toggleSidebar } = useSidebar();

    const toggleMobileMenu = () => {
        setShowMobileMenu(!showMobileMenu);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50/30 via-emerald-50/20 to-teal-50/30 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-20 right-20"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, 0],
                        opacity: [0.05, 0.15, 0.05],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <TreePine className="w-40 h-40 text-green-400/10" />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 left-20"
                    animate={{
                        x: [0, 15, 0],
                        rotate: [0, -8, 0],
                        opacity: [0.03, 0.12, 0.03],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 5,
                    }}
                >
                    <Leaf className="w-32 h-32 text-emerald-400/10" />
                </motion.div>

                <motion.div
                    className="absolute top-1/3 right-10"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.02, 0.08, 0.02],
                    }}
                    transition={{
                        duration: 18,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 8,
                    }}
                >
                    <Leaf className="w-24 h-24 text-teal-400/10 rotate-45" />
                </motion.div>
            </div>

            {/* Mobile Menu Backdrop */}
            <AnimatePresence>
                {showMobileMenu && (
                    <motion.div
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setShowMobileMenu(false)}
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <Sidebar
                isCollapsed={isCollapsed}
                showMobileMenu={showMobileMenu}
                onMobileMenuClose={() => setShowMobileMenu(false)}
            />

            {/* Main Content */}
            <div
                className={`transition-all duration-300 ease-in-out ${
                    isCollapsed ? "lg:ml-20" : "lg:ml-80"
                }`}
            >
                {/* Simple Header */}
                {showHeader && (
                    <motion.header
                        className="bg-white/90 backdrop-blur-xl shadow-sm border-b border-green-100/50 sticky top-0 z-30"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="px-4 sm:px-6 lg:px-8">
                            <div className="flex items-center justify-between h-16">
                                {/* Left Section - Greeting */}
                                <div className="flex items-center space-x-4">
                                    {/* Mobile Menu Button */}
                                    <button
                                        onClick={toggleMobileMenu}
                                        className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors duration-200"
                                    >
                                        <Menu className="w-6 h-6" />
                                    </button>

                                    {/* Desktop Sidebar Toggle */}
                                    <button
                                        onClick={toggleSidebar}
                                        className="hidden lg:block p-2 rounded-lg text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors duration-200"
                                    >
                                        <Menu className="w-5 h-5" />
                                    </button>

                                    {/* Greeting */}
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                                            <span className="text-white font-semibold text-sm">
                                                {user?.name
                                                    ?.charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                        </div>
                                        <div>
                                            <h1 className="text-lg font-semibold text-green-900">
                                                Hai, {user?.name}!
                                            </h1>
                                            <p className="text-sm text-green-600">
                                                Selamat datang di Taman Husada
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Right Section - Current Time */}
                                <CurrentTime />
                            </div>
                        </div>
                    </motion.header>
                )}

                {/* Page Header */}
                {header && (
                    <motion.div
                        className="bg-white/60 backdrop-blur-sm shadow-sm border-b border-green-100/50"
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <div className="px-4 sm:px-6 lg:px-8 py-6">
                            {header}
                        </div>
                    </motion.div>
                )}

                {/* Main Content */}
                <motion.main
                    className="flex-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {children}
                </motion.main>
            </div>
        </div>
    );
};

// Export dengan Provider wrapper
export default function AuthenticatedLayout(
    props: PropsWithChildren<AuthenticatedLayoutProps>
) {
    return (
        <SidebarProvider>
            <AuthenticatedLayoutContent {...props} />
        </SidebarProvider>
    );
}
