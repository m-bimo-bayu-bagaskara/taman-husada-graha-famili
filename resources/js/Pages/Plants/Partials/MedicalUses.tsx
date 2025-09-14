"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Heart,
    Pill,
    Shield,
    Activity,
    Zap,
    Calendar,
    Info,
    AlertTriangle,
    CheckCircle,
    BookOpen,
    Stethoscope,
    Plus,
    Minus,
    ChevronRight,
    Hash,
    Clock,
} from "lucide-react";
import type { Plant, MedicalUse } from "@/types";
import Button from "@/Components/Button/Button";

interface MedicalUsesProps {
    plant: Plant;
}

const MedicalUses: React.FC<MedicalUsesProps> = ({ plant }) => {
    const [expandedUses, setExpandedUses] = useState<Set<number>>(new Set());

    // Toggle medical use expansion
    const toggleUse = (useId: number) => {
        const newExpanded = new Set(expandedUses);
        if (newExpanded.has(useId)) {
            newExpanded.delete(useId);
        } else {
            newExpanded.add(useId);
        }
        setExpandedUses(newExpanded);
    };

    // Expand all uses
    const expandAll = () => {
        if (plant.medical_uses) {
            setExpandedUses(new Set(plant.medical_uses.map((use) => use.id)));
        }
    };

    // Collapse all uses
    const collapseAll = () => {
        setExpandedUses(new Set());
    };

    // Get medical category icon
    const getCategoryIcon = (name: string) => {
        const lowerName = name.toLowerCase();
        if (lowerName.includes("demam") || lowerName.includes("panas"))
            return Activity;
        if (lowerName.includes("batuk") || lowerName.includes("flu"))
            return Shield;
        if (lowerName.includes("luka") || lowerName.includes("sakit"))
            return Heart;
        if (lowerName.includes("pencernaan") || lowerName.includes("perut"))
            return Pill;
        if (lowerName.includes("darah") || lowerName.includes("tekanan"))
            return Stethoscope;
        return Zap;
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

    if (!plant.medical_uses || plant.medical_uses.length === 0) {
        return (
            <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-24 h-24 bg-gradient-to-br from-red-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-12 h-12 text-red-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Belum Ada Data Kegunaan Medis
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                    Informasi tentang kegunaan medis tanaman ini belum tersedia.
                    Kegunaan medis mencakup berbagai manfaat pengobatan
                    tradisional.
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
                className="bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl p-6 border border-red-200/50"
                variants={itemVariants}
            >
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-12 h-12 bg-red-500 rounded-xl">
                            <Heart className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                Kegunaan Medis & Pengobatan
                            </h3>
                            <p className="text-red-700 font-medium">
                                {plant.medical_uses.length} kegunaan medis
                                terdokumentasi
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-red-200">
                            <span className="text-sm font-medium text-red-700">
                                Total: {plant.medical_uses.length}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Medical Disclaimer */}
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <h4 className="font-semibold text-amber-800 mb-1">
                                Perhatian Medis
                            </h4>
                            <p className="text-sm text-amber-700 leading-relaxed">
                                Informasi ini hanya untuk tujuan edukasi.
                                Konsultasikan dengan tenaga medis profesional
                                sebelum menggunakan tanaman ini untuk
                                pengobatan. Tidak semua kegunaan tradisional
                                telah teruji secara klinis.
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
                    className="text-red-600 hover:bg-red-50"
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

            {/* Medical Uses List */}
            <motion.div className="space-y-4" variants={itemVariants}>
                {plant.medical_uses.map((medicalUse, index) => {
                    const isExpanded = expandedUses.has(medicalUse.id);
                    const IconComponent = getCategoryIcon(medicalUse.name);

                    return (
                        <motion.div
                            key={medicalUse.id}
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
                            {/* Medical Use Header */}
                            <button
                                onClick={() => toggleUse(medicalUse.id)}
                                className="w-full flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-red-50/30 hover:from-red-50 hover:to-red-100/50 transition-all duration-200"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-xl group-hover:bg-red-200 transition-colors">
                                        <IconComponent className="w-6 h-6 text-red-600" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">
                                            {medicalUse.name}
                                        </h4>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <Hash className="w-3 h-3" />
                                                <span>ID: {medicalUse.id}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                <span>
                                                    {new Date(
                                                        medicalUse.created_at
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
                                    {medicalUse.description && (
                                        <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                            Detail tersedia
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

                            {/* Medical Use Content */}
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
                                            {/* Description */}
                                            {medicalUse.description ? (
                                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 mb-4">
                                                    <div className="flex items-start gap-3">
                                                        <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg flex-shrink-0 mt-0.5">
                                                            <BookOpen className="w-4 h-4 text-blue-600" />
                                                        </div>
                                                        <div>
                                                            <h5 className="font-semibold text-blue-900 mb-2">
                                                                Deskripsi
                                                                Penggunaan
                                                            </h5>
                                                            <p className="text-blue-800 leading-relaxed">
                                                                {
                                                                    medicalUse.description
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                                                    <div className="flex items-center gap-3">
                                                        <Info className="w-5 h-5 text-gray-400" />
                                                        <p className="text-gray-600 italic">
                                                            Deskripsi detail
                                                            belum tersedia untuk
                                                            kegunaan medis ini.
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
                                                                Gunakan sesuai
                                                                dosis yang
                                                                dianjurkan.
                                                                Konsultasi
                                                                dengan ahli
                                                                herbal.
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
                                                                Telah digunakan
                                                                dalam pengobatan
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
                                                                    medicalUse.created_at
                                                                ).toLocaleDateString(
                                                                    "id-ID"
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                                                        <span>
                                                            Kegunaan Medis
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
};

export default MedicalUses;
