import React from "react";
import { router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { PerPageSelectorProps } from "./types";

const PerPageSelector: React.FC<PerPageSelectorProps> = ({
    currentPerPage,
    options = [10, 25, 50, 100],
    className = "",
}) => {
    const handlePerPageChange = (perPage: number) => {
        router.get(
            window.location.pathname,
            {
                ...Object.fromEntries(
                    new URLSearchParams(window.location.search)
                ),
                per_page: perPage,
                page: 1, // Reset to first page
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    return (
        <motion.div
            className={`flex items-center space-x-2 ${className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <label className="text-sm font-medium text-gray-700">Show:</label>
            <select
                value={currentPerPage}
                onChange={(e) => handlePerPageChange(Number(e.target.value))}
                className="block w-20 rounded-md border-gray-300 text-sm focus:border-green-500 focus:ring-green-500 bg-white shadow-sm"
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
            <span className="text-sm text-gray-700">entries</span>
        </motion.div>
    );
};

export default PerPageSelector;
