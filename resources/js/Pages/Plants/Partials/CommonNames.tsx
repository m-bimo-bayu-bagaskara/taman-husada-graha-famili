"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Globe,
    MapPin,
    Calendar,
    ChevronRight,
    Info,
    Star,
    Hash,
    Plus,
    Minus,
} from "lucide-react";
import type { Plant, CommonName } from "@/types";
import Button from "@/Components/Button/Button";

interface CommonNamesProps {
    plant: Plant;
}

interface GroupedCommonNames {
    [location: string]: CommonName[];
}

const CommonNames: React.FC<CommonNamesProps> = ({ plant }) => {
    const [expandedGroups, setExpandedGroups] = useState<Set<string>>(
        new Set()
    );

    // Group common names by location
    const groupedNames = useMemo(() => {
        if (!plant.common_names) return {};

        return plant.common_names.reduce<GroupedCommonNames>(
            (acc, commonName) => {
                const location = commonName.location || "Umum";
                if (!acc[location]) {
                    acc[location] = [];
                }
                acc[location].push(commonName);
                return acc;
            },
            {}
        );
    }, [plant.common_names]);

    // Get unique locations count
    const locationsCount = useMemo(() => {
        return Object.keys(groupedNames).length;
    }, [groupedNames]);

    // Toggle group expansion
    const toggleGroup = (location: string) => {
        const newExpanded = new Set(expandedGroups);
        if (newExpanded.has(location)) {
            newExpanded.delete(location);
        } else {
            newExpanded.add(location);
        }
        setExpandedGroups(newExpanded);
    };

    // Expand all groups
    const expandAll = () => {
        setExpandedGroups(new Set(Object.keys(groupedNames)));
    };

    // Collapse all groups
    const collapseAll = () => {
        setExpandedGroups(new Set());
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.3,
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.3 },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.3 },
        },
    };

    if (!plant.common_names || plant.common_names.length === 0) {
        return (
            <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-12 h-12 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Belum Ada Nama Umum
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                    Nama umum untuk tanaman ini belum tersedia. Nama umum
                    biasanya adalah sebutan lokal atau regional untuk tanaman
                    ini.
                </p>
            </motion.div>
        );
    }

    return (
        <motion.div
            className="space-y-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Header Section */}
            <motion.div
                className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200/50"
                variants={itemVariants}
            >
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-emerald-500 rounded-xl">
                            <Globe className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                Nama Umum & Regional
                            </h3>
                            <p className="text-emerald-700 font-medium">
                                {plant.common_names.length} nama ditemukan di{" "}
                                {locationsCount} wilayah
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-emerald-200">
                            <span className="text-sm font-medium text-emerald-700">
                                Total: {plant.common_names.length}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-emerald-200/50">
                    <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Nama umum adalah sebutan lokal atau regional
                                yang digunakan masyarakat untuk menyebut tanaman
                                ini. Setiap daerah mungkin memiliki nama yang
                                berbeda untuk tanaman yang sama.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Controls */}
            <motion.div
                className="flex items-center justify-end gap-2"
                variants={itemVariants}
            >
                <Button
                    onClick={expandAll}
                    variant="ghost"
                    size="sm"
                    leftIcon={<Plus className="w-4 h-4" />}
                    className="text-emerald-600 hover:bg-emerald-50"
                >
                    Buka Semua
                </Button>
                <Button
                    onClick={collapseAll}
                    variant="ghost"
                    size="sm"
                    leftIcon={<Minus className="w-4 h-4" />}
                    className="text-gray-600 hover:bg-gray-50"
                >
                    Tutup Semua
                </Button>
            </motion.div>

            {/* Common Names Groups */}
            <motion.div className="space-y-6" variants={itemVariants}>
                {Object.entries(groupedNames)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([location, names]) => {
                        const isExpanded = expandedGroups.has(location);

                        return (
                            <motion.div
                                key={location}
                                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                                variants={cardVariants}
                                layout
                            >
                                {/* Group Header */}
                                <button
                                    onClick={() => toggleGroup(location)}
                                    className="w-full flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-gray-100/50 hover:from-emerald-50 hover:to-green-50 transition-all duration-200"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center justify-center w-10 h-10 bg-emerald-100 rounded-lg">
                                            <MapPin className="w-5 h-5 text-emerald-600" />
                                        </div>
                                        <div className="text-left">
                                            <h4 className="text-lg font-semibold text-gray-900">
                                                {location}
                                            </h4>
                                            <p className="text-sm text-gray-600">
                                                {names.length} nama umum
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                                            {names.length}
                                        </div>
                                        <motion.div
                                            animate={{
                                                rotate: isExpanded ? 90 : 0,
                                            }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ChevronRight className="w-5 h-5 text-gray-400" />
                                        </motion.div>
                                    </div>
                                </button>

                                {/* Group Content */}
                                <AnimatePresence>
                                    {isExpanded && (
                                        <motion.div
                                            initial={{
                                                height: 0,
                                                opacity: 0,
                                            }}
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                            }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-6 pt-0">
                                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                                    {names.map(
                                                        (commonName, index) => (
                                                            <motion.div
                                                                key={
                                                                    commonName.id
                                                                }
                                                                className="group bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200 hover:border-emerald-200 hover:shadow-md transition-all duration-200"
                                                                initial={{
                                                                    opacity: 0,
                                                                    y: 10,
                                                                }}
                                                                animate={{
                                                                    opacity: 1,
                                                                    y: 0,
                                                                }}
                                                                transition={{
                                                                    duration: 0.3,
                                                                    delay:
                                                                        index *
                                                                        0.05,
                                                                }}
                                                                whileHover={{
                                                                    scale: 1.02,
                                                                }}
                                                            >
                                                                <div className="flex items-start justify-between mb-3">
                                                                    <div className="flex items-center gap-2">
                                                                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                                                                            <Hash className="w-4 h-4 text-emerald-600" />
                                                                        </div>
                                                                        <span className="text-xs text-gray-500 font-medium">
                                                                            #
                                                                            {
                                                                                commonName.id
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                    <Star className="w-4 h-4 text-yellow-400 group-hover:text-yellow-500 transition-colors" />
                                                                </div>

                                                                <h5 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">
                                                                    {
                                                                        commonName.name
                                                                    }
                                                                </h5>

                                                                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                                                                    <MapPin className="w-3 h-3" />
                                                                    <span>
                                                                        {commonName.location ||
                                                                            "Umum"}
                                                                    </span>
                                                                </div>

                                                                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                                                    <div className="flex items-center gap-2">
                                                                        <Calendar className="w-3 h-3 text-gray-400" />
                                                                        <span className="text-xs text-gray-500">
                                                                            {new Date(
                                                                                commonName.created_at
                                                                            ).toLocaleDateString(
                                                                                "id-ID",
                                                                                {
                                                                                    year: "numeric",
                                                                                    month: "short",
                                                                                }
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                    <div className="w-2 h-2 bg-emerald-400 rounded-full group-hover:bg-emerald-500 transition-colors"></div>
                                                                </div>
                                                            </motion.div>
                                                        )
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
            </motion.div>
        </motion.div>
    );
};

export default CommonNames;
