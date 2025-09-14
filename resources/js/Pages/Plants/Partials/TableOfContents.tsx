"use client";

import type React from "react";
import { motion } from "framer-motion";
import { List } from "lucide-react";

interface SectionItem {
    id: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    count?: number;
    hasData: boolean;
}

interface TableOfContentsProps {
    sections: SectionItem[];
    activeSection: string;
    scrollToSection: (sectionId: string) => void;
}

export default function TableOfContents({
    sections,
    activeSection,
    scrollToSection,
}: TableOfContentsProps) {
    return (
        <motion.section
            className="container mx-auto px-4 py-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 p-8">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                    <div className="flex items-center justify-center w-10 h-10 bg-emerald-100 rounded-lg">
                        <List className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900">
                            Daftar Isi
                        </h3>
                        <p className="text-sm text-gray-500">
                            {sections.length} bagian tersedia
                        </p>
                    </div>
                </div>
                <nav className="space-y-2">
                    {sections.map((section, index) => {
                        const Icon = section.icon;
                        const isActive = activeSection === section.id;

                        return (
                            <button
                                key={section.id}
                                onClick={() => scrollToSection(section.id)}
                                className={`group relative flex items-center w-full text-left py-2 px-3 rounded-lg transition-colors duration-200 ${
                                    isActive
                                        ? "bg-emerald-50 text-emerald-700 font-semibold"
                                        : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                                } `}
                            >
                                <span
                                    className={`flex-shrink-0 w-5 h-5 mr-3 ${
                                        isActive
                                            ? "text-emerald-600"
                                            : "text-gray-500 group-hover:text-emerald-600"
                                    }`}
                                >
                                    <Icon className="w-full h-full" />
                                </span>
                                <span className="flex-1 truncate">
                                    {section.label}
                                    {section.count !== undefined &&
                                        section.count > 0 && (
                                            <span className="ml-2 text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                                                {section.count}
                                            </span>
                                        )}
                                </span>
                                {/* Garis putus-putus dan nomor halaman */}
                                <span className="flex-grow border-b border-dotted border-gray-300 mx-2" />
                                <span
                                    className={`flex-shrink-0 text-sm font-medium ${
                                        isActive
                                            ? "text-emerald-800"
                                            : "text-gray-600 group-hover:text-emerald-800"
                                    }`}
                                >
                                    {index + 1}
                                </span>
                            </button>
                        );
                    })}
                </nav>
            </div>
        </motion.section>
    );
}
