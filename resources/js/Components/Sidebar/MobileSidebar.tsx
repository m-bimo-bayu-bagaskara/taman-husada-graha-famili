import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, X, TreePine } from "lucide-react";
import { MobileSidebarProps } from "./types";
import SidebarLink from "./SidebarLink";

const MobileSidebar: React.FC<MobileSidebarProps> = ({
    showMobileMenu,
    onMobileMenuClose,
    navLinks,
    handleLogout,
    isActive,
}) => {
    return (
        <AnimatePresence>
            {showMobileMenu && (
                <motion.aside
                    className="lg:hidden fixed left-0 top-0 h-full w-80 z-50"
                    initial={{ x: -320 }}
                    animate={{ x: 0 }}
                    exit={{ x: -320 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                    {/* Background */}
                    <div className="absolute inset-0 bg-gradient-to-b from-green-900 via-emerald-800 to-green-900" />

                    <div className="relative flex flex-col h-full">
                        {/* Mobile Header */}
                        <div className="flex items-center justify-between p-6 border-b border-green-600/40">
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-white via-green-50 to-emerald-100 rounded-2xl flex items-center justify-center shadow-lg border border-green-200">
                                    <img
                                        src="/assets/images/logo.png"
                                        alt="Taman Husada Graha Famili Logo"
                                        className="h-8 w-8 object-contain"
                                    />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold text-white">
                                        Taman Husada
                                    </h1>
                                    <div className="flex items-center space-x-1">
                                        <TreePine className="w-3 h-3 text-green-200" />
                                        <p className="text-xs text-green-200">
                                            Graha Famili
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={onMobileMenuClose}
                                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Mobile Navigation */}
                        <nav className="flex-1 px-6 py-6 space-y-2 overflow-y-auto">
                            {/* Regular Navigation */}
                            {navLinks.map((link) => (
                                <SidebarLink
                                    key={link.route}
                                    href={route(
                                        link.route.replace(".*", ".index")
                                    )}
                                    icon={link.icon}
                                    label={link.label}
                                    isActive={isActive(link.route, link.exact)}
                                    onClick={onMobileMenuClose}
                                />
                            ))}
                        </nav>

                        {/* Mobile Logout */}
                        <div className="p-6 border-t border-green-600/40">
                            <motion.button
                                onClick={handleLogout}
                                className="group w-full flex items-center px-4 py-3 rounded-2xl bg-red-500/20 border border-red-400/30 text-red-200 hover:bg-red-500/30 hover:border-red-400/50 hover:text-white transition-all duration-300"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <LogOut className="w-5 h-5 mr-3" />
                                <span className="font-semibold">Logout</span>
                            </motion.button>
                        </div>
                    </div>
                </motion.aside>
            )}
        </AnimatePresence>
    );
};

export default MobileSidebar;
