import React from "react";
import { motion } from "framer-motion";
import { Link, router } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { User, LogOut, LogIn, LayoutDashboard } from "lucide-react";
import { User as UserType } from "@/types";

interface AuthButtonsProps {
    user?: UserType | null;
}

const handleLogout = () => {
    router.post(route("logout"));
};

export const AuthButtons: React.FC<AuthButtonsProps> = ({ user }) => {
    if (!user) {
        return (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href={route("login")}>
                    <Button
                        variant="outline"
                        className="flex items-center space-x-2 px-5 py-2.5 rounded-full 
                        text-green-600 hover:text-white 
                        border-2 border-green-200 hover:border-green-500
                        hover:bg-green-500 
                        transition-all duration-300"
                    >
                        <LogIn className="w-4 h-4" />
                        <span className="font-medium">Login</span>
                    </Button>
                </Link>
            </motion.div>
        );
    }

    const isAdmin = user.role === "admin" || user.role === "garden_owner";
    const ProfileIcon = isAdmin ? LayoutDashboard : User;
    const profileLabel = isAdmin ? "Dashboard" : "Profile";

    return (
        <>
            <motion.div whileHover={{ y: -2 }}>
                <Link href={route("dashboard")} className="nav-item group">
                    <div className="flex items-center space-x-2 py-2">
                        <ProfileIcon className="w-4 h-4 text-green-600" />
                        <span className="font-medium tracking-wide text-green-800 group-hover:text-green-600">
                            {profileLabel}
                        </span>
                    </div>
                    <motion.div className="h-0.5 w-0 group-hover:w-full bg-green-500 transition-all duration-300 ease-out" />
                </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="flex items-center space-x-2 px-5 py-2.5 rounded-full 
                    text-red-600 hover:text-white 
                    border-2 border-red-200 hover:border-red-500
                    hover:bg-red-500 
                    transition-all duration-300"
                >
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                </Button>
            </motion.div>
        </>
    );
};
