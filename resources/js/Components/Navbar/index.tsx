"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Home, Leaf, Calendar, BookOpen, Menu } from "lucide-react";
import { Button } from "@/Components/ui/button";

import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { User, Zone } from "@/types";

interface NavbarProps {
    user?: User | null;
    zones?: Zone[] | null;
}

const Navbar: React.FC<NavbarProps> = ({ user = null, zones = null }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigationItems = [
        { href: "/", label: "Beranda", icon: Home },
        { href: "/about", label: "Tentang", icon: BookOpen },
        { href: "/plants", label: "Tanaman", icon: Leaf },
        { href: "/events", label: "Acara", icon: Calendar },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed w-full bg-gradient-to-r from-green-50 via-green-100 to-green-50 px-6 py-4 shadow-lg z-50 border-b border-green-200 backdrop-blur-sm"
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <div className="flex items-center space-x-8">
                    <Logo />
                </div>

                <DesktopNav
                    navigationItems={navigationItems}
                    user={user}
                    zones={zones}
                />

                {/* Mobile Menu Button */}
                <div className="lg:hidden">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 rounded-lg text-green-800 hover:text-green-600 hover:bg-green-100"
                    >
                        <Menu className="h-6 w-6" />
                    </Button>
                </div>
            </div>

            {/* Mobile Menu Component */}
            <MobileMenu
                isOpen={isMobileMenuOpen}
                navigationItems={navigationItems}
                user={user}
                zones={zones}
            />
        </motion.nav>
    );
};

export default Navbar;
