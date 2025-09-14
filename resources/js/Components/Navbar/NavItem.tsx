import React from "react";
import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";
import { LucideIcon } from "lucide-react";

interface NavItemProps {
    href: string;
    label: string;
    icon: LucideIcon;
    delay?: number;
}

export const NavItem: React.FC<NavItemProps> = ({
    href,
    label,
    icon: Icon,
    delay = 0,
}) => (
    <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: delay * 0.1, duration: 0.3 }}
        whileHover={{ y: -2 }}
    >
        <Link href={href} className="nav-item group">
            <div className="flex items-center space-x-2 py-2">
                <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                >
                    <Icon className="w-4 h-4 text-green-600" />
                </motion.div>
                <span className="font-medium tracking-wide text-green-800 group-hover:text-green-600">
                    {label}
                </span>
            </div>
            <motion.div
                className="h-0.5 w-0 group-hover:w-full bg-green-500 transition-all duration-300 ease-out"
                whileHover={{ width: "100%" }}
            />
        </Link>
    </motion.div>
);
