import { Link } from "@inertiajs/react";
import { AnimatePresence, motion } from "framer-motion";
import { MoreHorizontal } from "lucide-react";
import React from "react";
import { useState } from "react";
import { ActionDropdownProps } from "./types";

const ActionDropdown = <T,>({ actions, record }: ActionDropdownProps<T>) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                title="More actions"
            >
                <MoreHorizontal className="w-4 h-4" />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="absolute right-0 z-20 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.1 }}
                    >
                        {actions.map((action) => {
                            const label =
                                typeof action.label === "function"
                                    ? action.label(record)
                                    : action.label;
                            const href =
                                typeof action.href === "function"
                                    ? action.href(record)
                                    : action.href;

                            const content = (
                                <div className="flex items-center space-x-2">
                                    {action.icon && (
                                        <span className="w-4 h-4">
                                            {action.icon}
                                        </span>
                                    )}
                                    <span>{label}</span>
                                </div>
                            );

                            if (href) {
                                return (
                                    <Link
                                        key={action.key}
                                        href={href}
                                        method={action.method}
                                        className={`block px-4 py-2 text-sm transition-colors duration-200 ${
                                            action.variant === "danger"
                                                ? "text-red-600 hover:bg-red-50"
                                                : "text-gray-700 hover:bg-gray-50"
                                        }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {content}
                                    </Link>
                                );
                            }

                            return (
                                <button
                                    key={action.key}
                                    onClick={() => {
                                        action.onClick?.(record);
                                        setIsOpen(false);
                                    }}
                                    className={`block w-full text-left px-4 py-2 text-sm transition-colors duration-200 ${
                                        action.variant === "danger"
                                            ? "text-red-600 hover:bg-red-50"
                                            : "text-gray-700 hover:bg-gray-50"
                                    }`}
                                >
                                    {content}
                                </button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ActionDropdown;
