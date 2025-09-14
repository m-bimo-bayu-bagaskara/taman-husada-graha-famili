import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";
import { Input } from "@/Components/ui/input";
import { Button } from "@/Components/ui/button";

interface SearchFormProps {
    className?: string;
}

export const SearchForm: React.FC<SearchFormProps> = ({ className }) => {
    const [searchFocused, setSearchFocused] = useState(false);
    const searchRef = useRef<HTMLInputElement>(null);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Logika pencarian Anda di sini
    };

    return (
        <motion.form
            onSubmit={handleSearchSubmit}
            className={`relative group ${className}`}
            whileHover={{ scale: 1.02 }}
        >
            <div className="relative">
                <Input
                    ref={searchRef}
                    type="text"
                    name="keyword"
                    placeholder="Cari tanaman obat..."
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => setSearchFocused(false)}
                    className={`
                        px-4 py-2.5 pl-11 pr-10 rounded-full 
                        bg-white/80 backdrop-blur-md
                        border-2 border-green-100 
                        focus:border-green-300 focus:outline-none focus:ring-2 focus:ring-green-200 
                        placeholder-green-400 text-green-800 shadow-inner
                        transition-all duration-500 ease-out
                        ${searchFocused ? "w-80" : "w-64"}
                    `}
                />
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-green-500" />
                </div>
                <Button
                    type="submit"
                    variant="ghost"
                    size="sm"
                    className="absolute inset-y-0 right-0 flex items-center px-3 rounded-r-full hover:bg-green-50 transition-colors duration-300"
                >
                    <span className="sr-only">Search</span>
                    <ArrowRight className="h-5 w-5 text-green-600" />
                </Button>
            </div>
            <motion.div
                className="absolute inset-0 rounded-full bg-green-200 opacity-0 group-hover:opacity-10 group-focus-within:opacity-10 transition-opacity duration-300 -z-10"
                whileHover={{ opacity: 0.1 }}
            />
        </motion.form>
    );
};
