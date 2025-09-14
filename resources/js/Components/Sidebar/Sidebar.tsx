import React from "react";
import { Home, Layers, Leaf, User, Calendar } from "lucide-react";
import { router } from "@inertiajs/react";
import MobileSidebar from "./MobileSidebar";
import DesktopSidebar from "./DesktopSidebar";
import { SidebarProps, NavLink } from "./types";

const Sidebar: React.FC<SidebarProps> = ({
    isCollapsed,
    showMobileMenu,
    onMobileMenuClose,
}) => {
    const navLinks: NavLink[] = [
        {
            route: "dashboard",
            icon: Home,
            label: "Dashboard",
            exact: true,
        },
        {
            route: "profile.*",
            icon: User,
            label: "Profile",
        },
        {
            route: "zones.*",
            icon: Layers,
            label: "Zona Tanaman",
        },
        {
            route: "events.*",
            icon: Calendar,
            label: "Events",
        },
        {
            route: "plants.*",
            icon: Leaf,
            label: "Plants",
        },
    ];

    const isActive = (routeName: string, exact = false) => {
        if (exact) {
            return route().current() === routeName;
        }
        return route().current(routeName);
    };

    const handleLogout = () => {
        router.post(route("logout"));
    };

    return (
        <>
            <DesktopSidebar
                isCollapsed={isCollapsed}
                navLinks={navLinks}
                handleLogout={handleLogout}
                isActive={isActive}
            />
            <MobileSidebar
                showMobileMenu={showMobileMenu}
                onMobileMenuClose={onMobileMenuClose}
                navLinks={navLinks}
                handleLogout={handleLogout}
                isActive={isActive}
            />
        </>
    );
};

export default Sidebar;
