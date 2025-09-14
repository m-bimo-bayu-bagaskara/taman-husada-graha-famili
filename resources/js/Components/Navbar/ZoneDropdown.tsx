"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MapPin, ArrowRight } from "lucide-react";
import { Zone } from "@/types";
import { Link } from "@inertiajs/react";
import { cn } from "@/lib/utils";

interface ZoneDropdownProps {
    zones: Zone[];
}

// Varian animasi untuk Framer Motion
const menuVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.2 },
    },
    exit: {
        opacity: 0,
        y: -10,
        scale: 0.95,
        transition: { duration: 0.15 },
    },
};

export const ZoneDropdown: React.FC<ZoneDropdownProps> = ({ zones }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <Link href={route("zones")}>
                <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-green-800 hover:bg-green-100/50 transition-colors font-semibold">
                    <MapPin className="w-5 h-5 text-green-700" />
                    Zona
                    <ChevronDown
                        className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            isOpen && "rotate-180"
                        )}
                    />
                </button>
            </Link>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute left-0 top-full mt-2 w-64  rounded-xl bg-white shadow-xl border border-green-200 z-40 overflow-hidden"
                    >
                        {zones.map((zone) => (
                            <Link
                                key={zone.id}
                                href={route("zones.detail", zone.slug)}
                                className="group flex items-start gap-3 p-3 rounded-lg hover:bg-green-50 transition-colors"
                            >
                                <div className="p-2 bg-green-100 rounded-md">
                                    <MapPin className="w-4 h-4 text-green-700" />
                                </div>
                                <div>
                                    <p className="font-semibold text-green-900">
                                        {zone.name}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
