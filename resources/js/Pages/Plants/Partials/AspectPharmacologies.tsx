"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Microscope,
    Atom,
    Activity,
    Shield,
    Zap,
    Beaker,
    TestTube,
    Pill,
    ChevronRight,
    Info,
    BookOpen,
    Hash,
    Calendar,
    Plus,
    Minus,
} from "lucide-react";
import type { Plant, PharmacologyAspect, PharmacologyType } from "@/types";
import Button from "@/Components/Button/Button";

interface AspectPharmacologiesProps {
    plant: Plant;
}

const AspectPharmacologies: React.FC<AspectPharmacologiesProps> = ({
    plant,
}) => {
    const [expandedAspects, setExpandedAspects] = useState<Set<number>>(
        new Set()
    );

    // Group pharmacology aspects by type
    const groupedAspects = useMemo(() => {
        if (!plant.pharmacology_aspects) return {};

        return plant.pharmacology_aspects.reduce((acc, aspect) => {
            const typeName = aspect.pharmacology_type.name;
            if (!acc[typeName]) {
                acc[typeName] = {
                    type: aspect.pharmacology_type,
                    aspects: [],
                };
            }
            acc[typeName].aspects.push(aspect);
            return acc;
        }, {} as Record<string, { type: PharmacologyType; aspects: PharmacologyAspect[] }>);
    }, [plant.pharmacology_aspects]);

    // Get unique pharmacology types count
    const pharmacologyTypesCount = useMemo(() => {
        if (!plant.pharmacology_aspects) return 0;
        const types = new Set(
            plant.pharmacology_aspects.map(
                (aspect) => aspect.pharmacology_type.name
            )
        );
        return types.size;
    }, [plant.pharmacology_aspects]);

    // Toggle aspect expansion
    const toggleAspect = (aspectId: number) => {
        const newExpanded = new Set(expandedAspects);
        if (newExpanded.has(aspectId)) {
            newExpanded.delete(aspectId);
        } else {
            newExpanded.add(aspectId);
        }
        setExpandedAspects(newExpanded);
    };

    // Expand all aspects
    const expandAll = () => {
        if (plant.pharmacology_aspects) {
            setExpandedAspects(
                new Set(plant.pharmacology_aspects.map((aspect) => aspect.id))
            );
        }
    };

    // Collapse all aspects
    const collapseAll = () => {
        setExpandedAspects(new Set());
    };

    // Get pharmacology type icon
    const getPharmacologyIcon = (typeName: string) => {
        const lowerName = typeName.toLowerCase();
        if (lowerName.includes("kandungan") || lowerName.includes("senyawa"))
            return Atom;
        if (
            lowerName.includes("aktivitas") ||
            lowerName.includes("farmakologi")
        )
            return Activity;
        if (lowerName.includes("toksisitas") || lowerName.includes("keamanan"))
            return Shield;
        if (lowerName.includes("dosis") || lowerName.includes("penggunaan"))
            return Pill;
        if (lowerName.includes("mekanisme") || lowerName.includes("kerja"))
            return Zap;
        if (lowerName.includes("uji") || lowerName.includes("penelitian"))
            return TestTube;
        return Beaker;
    };

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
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

    if (
        !plant.pharmacology_aspects ||
        plant.pharmacology_aspects.length === 0
    ) {
        return (
            <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Microscope className="w-12 h-12 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Belum Ada Data Farmakologi
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                    Informasi aspek farmakologi untuk tanaman ini belum
                    tersedia. Aspek farmakologi mencakup kandungan kimia,
                    aktivitas biologis, dan keamanan penggunaan.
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
                className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200/50"
                variants={itemVariants}
            >
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-xl">
                            <Microscope className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                Aspek Farmakologi
                            </h3>
                            <p className="text-blue-700 font-medium">
                                {plant.pharmacology_aspects.length} aspek
                                farmakologi dalam {pharmacologyTypesCount}{" "}
                                kategori
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-blue-200">
                            <span className="text-sm font-medium text-blue-700">
                                Total: {plant.pharmacology_aspects.length}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-200/50">
                    <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className="text-sm text-gray-700 leading-relaxed">
                                Aspek farmakologi mencakup kandungan kimia
                                aktif, mekanisme kerja, aktivitas biologis,
                                dosis penggunaan, dan profil keamanan tanaman.
                                Informasi ini penting untuk memahami cara kerja
                                dan keamanan penggunaan tanaman.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* View Controls */}
            <motion.div
                className="flex items-center justify-end gap-2"
                variants={itemVariants}
            >
                <Button
                    onClick={expandAll}
                    variant="ghost"
                    size="sm"
                    leftIcon={<Plus className="w-4 h-4" />}
                    className="text-blue-600 hover:bg-blue-50"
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

            {/* Pharmacology Aspects Groups */}
            <motion.div className="space-y-6" variants={itemVariants}>
                {Object.entries(groupedAspects)
                    .sort(([a], [b]) => a.localeCompare(b))
                    .map(([typeName, { type, aspects }]) => {
                        const IconComponent = getPharmacologyIcon(typeName);

                        return (
                            <motion.div
                                key={typeName}
                                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
                                variants={cardVariants}
                                layout
                            >
                                {/* Type Header */}
                                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 border-b border-gray-200">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center justify-center w-12 h-12 bg-blue-500 rounded-xl">
                                                <IconComponent className="w-6 h-6 text-white" />
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-bold text-gray-900 mb-1">
                                                    {type.name}
                                                </h4>
                                                {type.description && (
                                                    <p className="text-blue-700 text-sm">
                                                        {type.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                            {aspects.length} aspek
                                        </div>
                                    </div>
                                </div>

                                {/* Aspects List */}
                                <div className="p-6">
                                    <div className="space-y-4">
                                        {aspects.map((aspect, index) => {
                                            const isExpanded =
                                                expandedAspects.has(aspect.id);

                                            return (
                                                <motion.div
                                                    key={aspect.id}
                                                    className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-200 overflow-hidden"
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
                                                        delay: index * 0.05,
                                                    }}
                                                >
                                                    {/* Aspect Header */}
                                                    <button
                                                        onClick={() =>
                                                            toggleAspect(
                                                                aspect.id
                                                            )
                                                        }
                                                        className="w-full flex items-center justify-between p-4 hover:bg-blue-50 transition-all duration-200"
                                                    >
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg">
                                                                <Hash className="w-4 h-4 text-blue-600" />
                                                            </div>
                                                            <div className="text-left">
                                                                <div className="flex items-center gap-2 mb-1">
                                                                    <span className="font-semibold text-gray-900">
                                                                        Aspek #
                                                                        {
                                                                            aspect.id
                                                                        }
                                                                    </span>
                                                                    <span className="text-xs text-gray-500 bg-white px-2 py-1 rounded">
                                                                        {
                                                                            typeName
                                                                        }
                                                                    </span>
                                                                </div>
                                                                <div className="flex items-center gap-3 text-sm text-gray-600">
                                                                    <div className="flex items-center gap-1">
                                                                        <Calendar className="w-3 h-3" />
                                                                        <span>
                                                                            {new Date(
                                                                                aspect.created_at
                                                                            ).toLocaleDateString(
                                                                                "id-ID",
                                                                                {
                                                                                    year: "numeric",
                                                                                    month: "short",
                                                                                    day: "numeric",
                                                                                }
                                                                            )}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-3">
                                                            {aspect.description && (
                                                                <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                                                                    Detail
                                                                    tersedia
                                                                </div>
                                                            )}
                                                            <motion.div
                                                                animate={{
                                                                    rotate: isExpanded
                                                                        ? 90
                                                                        : 0,
                                                                }}
                                                                transition={{
                                                                    duration: 0.2,
                                                                }}
                                                            >
                                                                <ChevronRight className="w-5 h-5 text-gray-400" />
                                                            </motion.div>
                                                        </div>
                                                    </button>

                                                    {/* Aspect Content */}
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
                                                                exit={{
                                                                    height: 0,
                                                                    opacity: 0,
                                                                }}
                                                                transition={{
                                                                    duration: 0.3,
                                                                }}
                                                                className="overflow-hidden"
                                                            >
                                                                <div className="p-4 pt-0 border-t border-gray-200">
                                                                    {aspect.description ? (
                                                                        <div className="bg-white rounded-xl p-4">
                                                                            <div className="flex items-start gap-3">
                                                                                <div className="flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-lg flex-shrink-0 mt-0.5">
                                                                                    <BookOpen className="w-4 h-4 text-indigo-600" />
                                                                                </div>
                                                                                <div>
                                                                                    <h6 className="font-semibold text-indigo-900 mb-2">
                                                                                        Deskripsi
                                                                                        Detail
                                                                                    </h6>
                                                                                    <p className="text-gray-700 leading-relaxed">
                                                                                        {
                                                                                            aspect.description
                                                                                        }
                                                                                    </p>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    ) : (
                                                                        <div className="bg-gray-50 rounded-xl p-4">
                                                                            <div className="flex items-center gap-3">
                                                                                <Info className="w-5 h-5 text-gray-400" />
                                                                                <p className="text-gray-600 italic">
                                                                                    Deskripsi
                                                                                    detail
                                                                                    belum
                                                                                    tersedia
                                                                                    untuk
                                                                                    aspek
                                                                                    farmakologi
                                                                                    ini.
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                    )}

                                                                    {/* Metadata */}
                                                                    <div className="mt-4 pt-4 border-t border-gray-100">
                                                                        <div className="flex items-center justify-between text-sm text-gray-500">
                                                                            <div className="flex items-center gap-4">
                                                                                <div className="flex items-center gap-2">
                                                                                    <Calendar className="w-4 h-4" />
                                                                                    <span>
                                                                                        Ditambahkan:{" "}
                                                                                        {new Date(
                                                                                            aspect.created_at
                                                                                        ).toLocaleDateString(
                                                                                            "id-ID"
                                                                                        )}
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="flex items-center gap-2">
                                                                                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                                                                <span>
                                                                                    Farmakologi
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
            </motion.div>
        </motion.div>
    );
};

export default AspectPharmacologies;
