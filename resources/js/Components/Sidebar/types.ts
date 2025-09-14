import { LucideIcon } from "lucide-react";

export interface NavLink {
    route: string;
    icon: LucideIcon;
    label: string;
    exact?: boolean;
}

export interface SidebarProps {
    isCollapsed: boolean;
    showMobileMenu: boolean;
    onMobileMenuClose: () => void;
}

export interface DesktopSidebarProps {
    isCollapsed: boolean;
    navLinks: NavLink[];
    handleLogout: () => void;
    isActive: (routeName: string, exact?: boolean) => boolean;
}

export interface MobileSidebarProps {
    showMobileMenu: boolean;
    onMobileMenuClose: () => void;
    navLinks: NavLink[];
    handleLogout: () => void;
    isActive: (routeName: string, exact?: boolean) => boolean;
}

export interface SidebarLinkProps {
    href: string;
    icon: LucideIcon;
    label: string;
    isActive: boolean;
    onClick?: () => void;
    isCollapsed?: boolean;
}
