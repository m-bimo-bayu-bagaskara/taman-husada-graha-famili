"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, router } from "@inertiajs/react";
import { Input } from "@/Components/ui/input";
import {
    Search,
    LogIn,
    LogOut,
    LayoutDashboard,
    User,
    LucideIcon,
    MapPin,
    ChevronDown,
} from "lucide-react";
import { User as UserType, Zone } from "@/types";

interface MobileMenuProps {
    isOpen: boolean;
    navigationItems: Array<{ href: string; label: string; icon: LucideIcon }>;
    user?: UserType | null;
    zones?: Zone[] | null;
}

const handleLogout = () => {
    router.post(route("logout"));
};

export const MobileMenu: React.FC<MobileMenuProps> = ({
    isOpen,
    navigationItems,
    user,
    zones = null,
}) => {
    const [isZoneAccordionOpen, setZoneAccordionOpen] = useState(false);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="lg:hidden mt-4 p-4 bg-white/90 backdrop-blur-lg rounded-xl shadow-xl border border-green-100 mx-2"
                >
                    <div className="flex flex-col space-y-3">
                        {navigationItems.map((item, index) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="flex items-center space-x-3 px-4 py-3 rounded-xl text-green-800 hover:bg-green-50 transition-colors"
                            >
                                <item.icon className="w-5 h-5" />
                                <span>{item.label}</span>
                            </Link>
                        ))}

                        {zones && zones.length > 0 && (
                            <div>
                                <button
                                    onClick={() =>
                                        setZoneAccordionOpen(
                                            !isZoneAccordionOpen
                                        )
                                    }
                                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-green-100"
                                >
                                    <div className="flex items-center gap-3 font-semibold text-green-800">
                                        <MapPin className="..." /> Zona
                                    </div>
                                    <ChevronDown
                                        className={`transition-transform ${
                                            isZoneAccordionOpen && "rotate-180"
                                        }`}
                                    />
                                </button>
                                {isZoneAccordionOpen && (
                                    <div className="pl-6 pt-2 space-y-1">
                                        {zones.map((zone) => (
                                            <Link
                                                key={zone.id}
                                                href={`/search?zones[]=${zone.id}`}
                                                className="block p-2 rounded-lg hover:bg-green-100 text-green-700"
                                            >
                                                {zone.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                        {user ? (
                            <>
                                <Link
                                    href={route("dashboard")}
                                    className="flex items-center space-x-3 px-4 py-3 rounded-xl text-green-800 hover:bg-green-50 transition-colors"
                                >
                                    {user.role === "admin" ||
                                    user.role === "garden_owner" ? (
                                        <LayoutDashboard className="w-5 h-5" />
                                    ) : (
                                        <User className="w-5 h-5" />
                                    )}
                                    <span>
                                        {user.role === "admin" ||
                                        user.role === "garden_owner"
                                            ? "Dashboard"
                                            : "Profile"}
                                    </span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Logout</span>
                                </button>
                            </>
                        ) : (
                            <Link
                                href={route("login")}
                                className="flex items-center space-x-3 px-4 py-3 rounded-xl text-green-800 hover:bg-green-50 transition-colors"
                            >
                                <LogIn className="w-5 h-5" />
                                <span>Login</span>
                            </Link>
                        )}
                    </div>
                    <div className="mt-4 relative">
                        <Input
                            type="text"
                            placeholder="Cari tanaman..."
                            className="w-full pl-11 ..."
                        />
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
