"use client";

import React from "react";
import { NavItem } from "./NavItem";
import { AuthButtons } from "./AuthButtons";
import type { LucideIcon } from "lucide-react";
import type { User, Zone } from "@/types";
import { ZoneDropdown } from "./ZoneDropdown";

interface DesktopNavProps {
    navigationItems: Array<{ href: string; label: string; icon: LucideIcon }>;
    user?: User | null;
    zones?: Zone[] | null;
}

export const DesktopNav: React.FC<DesktopNavProps> = ({
    navigationItems,
    user,
    zones = null,
}) => (
    <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
        {navigationItems.map((item, index) => (
            <NavItem key={item.label} {...item} delay={index} />
        ))}

        {zones && zones.length > 0 && <ZoneDropdown zones={zones} />}

        {/* Pemisah visual */}
        <div className="w-px h-6 bg-green-200/80"></div>

        <AuthButtons user={user} />
    </div>
);
