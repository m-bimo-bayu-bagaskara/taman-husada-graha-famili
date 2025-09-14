import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Leaf,
    Flower,
    TreePine,
    Sprout,
    Cherry,
    Target,
    Info,
    Clock,
    ChevronRight,
    BookOpen,
    Plus,
    Minus,
    Hash,
    Shield,
    CheckCircle,
    Calendar,
} from "lucide-react";
import type { Plant } from "@/types";
import Button from "@/Components/Button/Button";

interface PartUsedsProps {
    plant: Plant;
}

export default function PartUseds({ plant }: PartUsedsProps) {
    const [expandedParts, setExpandedParts] = useState<Set<number>>(new Set());

    // Toggle part expansion
    const togglePart = (partId: number) => {
        const newExpanded = new Set(expandedParts);
        if (newExpanded.has(partId)) {
            newExpanded.delete(partId);
        } else {
            newExpanded.add(partId);
        }
        setExpandedParts(newExpanded);
    };

    // Expand all parts
    const expandAll = () => {
        if (plant.part_useds) {
            setExpandedParts(new Set(plant.part_useds.map((part) => part.id)));
        }
    };

    // Collapse all parts
    const collapseAll = () => {
        setExpandedParts(new Set());
    };

    // Function to get appropriate icon based on plant part
    const getPartIcon = (part: string) => {
        const partLower = part.toLowerCase();
        if (partLower.includes("daun") || partLower.includes("leaf"))
            return Leaf;
        if (partLower.includes("bunga") || partLower.includes("flower"))
            return Flower;
        if (
            partLower.includes("batang") ||
            partLower.includes("stem") ||
            partLower.includes("bark")
        )
            return TreePine;
        if (partLower.includes("akar") || partLower.includes("root"))
            return Sprout;
        if (partLower.includes("buah") || partLower.includes("fruit"))
            return Cherry;
        if (partLower.includes("biji") || partLower.includes("seed"))
            return Target;
        return Leaf; // default icon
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

    const partUseds = plant.part_useds || [];

    if (!plant.part_useds || plant.part_useds.length === 0) {
        return (
            <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Leaf className="w-12 h-12 text-emerald-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Belum Ada Data Bagian yang Digunakan
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                    Informasi tentang bagian tanaman yang digunakan untuk
                    pengobatan belum tersedia. Bagian yang digunakan mencakup
                    berbagai organ tanaman yang bermanfaat.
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
                            <Leaf className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                Bagian yang Digunakan
                            </h3>
                            <p className="text-emerald-700 font-medium">
                                {partUseds.length} bagian tanaman terdokumentasi
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-emerald-200">
                            <span className="text-sm font-medium text-emerald-700">
                                Total: {partUseds.length}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Usage Disclaimer */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <h4 className="font-semibold text-blue-800 mb-1">
                                Informasi Penggunaan
                            </h4>
                            <p className="text-sm text-blue-700 leading-relaxed">
                                Setiap bagian tanaman memiliki cara penggunaan
                                dan manfaat yang berbeda. Pastikan menggunakan
                                bagian yang tepat sesuai dengan tujuan
                                pengobatan yang diinginkan.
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

            {/* Part Used List */}
            <motion.div className="space-y-4" variants={itemVariants}>
                {partUseds.map((partUsed, index) => {
                    const isExpanded = expandedParts.has(partUsed.id);
                    const IconComponent = getPartIcon(partUsed.part);

                    return (
                        <motion.div
                            key={partUsed.id}
                            className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-all duration-200"
                            variants={cardVariants}
                            layout
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.3,
                                delay: index * 0.05,
                            }}
                        >
                            {/* Part Header */}
                            <button
                                onClick={() => togglePart(partUsed.id)}
                                className="w-full flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-emerald-50/30 hover:from-emerald-50 hover:to-emerald-100/50 transition-all duration-200"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-emerald-100 rounded-xl group-hover:bg-emerald-200 transition-colors">
                                        <IconComponent className="w-6 h-6 text-emerald-600" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">
                                            {partUsed.part}
                                        </h4>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <Hash className="w-3 h-3" />
                                                <span>ID: {partUsed.id}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                <span>
                                                    {new Date(
                                                        partUsed.created_at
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
                                    {partUsed.usage && (
                                        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                            Panduan tersedia
                                        </div>
                                    )}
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

                            {/* Part Content */}
                            <AnimatePresence>
                                {isExpanded && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{
                                            height: "auto",
                                            opacity: 1,
                                        }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 pt-0 border-t border-gray-100">
                                            {/* Usage Description */}
                                            {partUsed.usage ? (
                                                <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 mb-4">
                                                    <div className="flex items-start gap-3">
                                                        <div className="flex items-center justify-center w-8 h-8 bg-emerald-100 rounded-lg flex-shrink-0 mt-0.5">
                                                            <BookOpen className="w-4 h-4 text-emerald-600" />
                                                        </div>
                                                        <div>
                                                            <h5 className="font-semibold text-emerald-900 mb-2">
                                                                Cara Penggunaan
                                                            </h5>
                                                            <p className="text-emerald-800 leading-relaxed">
                                                                {partUsed.usage}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <Info className="w-5 h-5 text-gray-400" />
                                                        <p className="text-gray-600 italic">
                                                            Panduan penggunaan
                                                            belum tersedia untuk
                                                            bagian tanaman ini.
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Additional Info */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {/* Safety Notice */}
                                                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                                                    <div className="flex items-start gap-3">
                                                        <Shield className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                                                        <div>
                                                            <h6 className="font-semibold text-yellow-800 mb-1">
                                                                Keamanan
                                                            </h6>
                                                            <p className="text-sm text-yellow-700">
                                                                Pastikan bagian
                                                                tanaman yang
                                                                digunakan sudah
                                                                teridentifikasi
                                                                dengan benar.
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Traditional Use Badge */}
                                                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                                                    <div className="flex items-start gap-3">
                                                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                                        <div>
                                                            <h6 className="font-semibold text-green-800 mb-1">
                                                                Penggunaan
                                                                Tradisional
                                                            </h6>
                                                            <p className="text-sm text-green-700">
                                                                Bagian ini telah
                                                                digunakan dalam
                                                                pengobatan
                                                                tradisional
                                                                secara turun
                                                                temurun.
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Metadata */}
                                            <div className="mt-4 pt-4 border-t border-gray-100">
                                                <div className="flex items-center justify-between text-sm text-gray-500">
                                                    <div className="flex items-center gap-4">
                                                        <div className="flex items-center gap-2">
                                                            <Calendar className="w-4 h-4" />
                                                            <span>
                                                                Ditambahkan:{" "}
                                                                {new Date(
                                                                    partUsed.created_at
                                                                ).toLocaleDateString(
                                                                    "id-ID"
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                                        <span>
                                                            Bagian Tanaman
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
            </motion.div>
        </motion.div>
    );
}
