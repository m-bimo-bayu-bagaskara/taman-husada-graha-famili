import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    MapPin,
    Mountain,
    Trees,
    Waves,
    Sun,
    CloudRain,
    Droplets,
    Compass,
    Globe,
    Info,
    Clock,
    ChevronRight,
    Leaf,
    Map,
    Plus,
    Minus,
    Hash,
    CheckCircle,
    Calendar,
    BookOpen,
} from "lucide-react";
import type { Plant } from "@/types";
import Button from "@/Components/Button/Button";

interface HabitatsProps {
    plant: Plant;
}

export default function Habitats({ plant }: HabitatsProps) {
    const [expandedHabitats, setExpandedHabitats] = useState<Set<number>>(
        new Set()
    );

    // Toggle habitat expansion
    const toggleHabitat = (habitatId: number) => {
        const newExpanded = new Set(expandedHabitats);
        if (newExpanded.has(habitatId)) {
            newExpanded.delete(habitatId);
        } else {
            newExpanded.add(habitatId);
        }
        setExpandedHabitats(newExpanded);
    };

    // Expand all habitats
    const expandAll = () => {
        if (plant.habitats) {
            setExpandedHabitats(
                new Set(plant.habitats.map((habitat) => habitat.id))
            );
        }
    };

    // Collapse all habitats
    const collapseAll = () => {
        setExpandedHabitats(new Set());
    };

    // Function to get appropriate icon based on habitat name
    const getHabitatIcon = (habitatName: string) => {
        const name = habitatName.toLowerCase();
        if (name.includes("hutan") || name.includes("forest")) return Trees;
        if (
            name.includes("gunung") ||
            name.includes("mountain") ||
            name.includes("pegunungan")
        )
            return Mountain;
        if (
            name.includes("pantai") ||
            name.includes("beach") ||
            name.includes("laut")
        )
            return Waves;
        if (
            name.includes("rawa") ||
            name.includes("wetland") ||
            name.includes("basah")
        )
            return Droplets;
        if (
            name.includes("padang") ||
            name.includes("savana") ||
            name.includes("grassland")
        )
            return Sun;
        if (name.includes("tropis") || name.includes("tropical"))
            return CloudRain;
        return MapPin; // default icon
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

    const habitats = plant.habitats || [];

    if (!plant.habitats || plant.habitats.length === 0) {
        return (
            <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-12 h-12 text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Belum Ada Data Habitat
                </h3>
                <p className="text-gray-600 max-w-md mx-auto">
                    Informasi tentang habitat alami tanaman ini belum tersedia.
                    Habitat mencakup berbagai lingkungan tempat tanaman dapat
                    tumbuh optimal.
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
                            <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                                Habitat Alami
                            </h3>
                            <p className="text-blue-700 font-medium">
                                {habitats.length} habitat terdokumentasi
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-blue-200">
                            <span className="text-sm font-medium text-blue-700">
                                Total: {habitats.length}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Zone Information */}
                {plant.zone && (
                    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 mb-4 border border-blue-200/50">
                        <div className="flex items-start gap-3">
                            <Compass className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold text-blue-800 mb-1">
                                    Lokasi di Taman
                                </h4>
                                <p className="text-sm text-blue-700 leading-relaxed">
                                    Tanaman ini dapat ditemukan di zona{" "}
                                    <span className="font-semibold">
                                        {plant.zone.name}
                                    </span>{" "}
                                    dalam koleksi taman obat kami.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Habitat Disclaimer */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <Info className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <h4 className="font-semibold text-green-800 mb-1">
                                Informasi Habitat
                            </h4>
                            <p className="text-sm text-green-700 leading-relaxed">
                                Habitat alami menentukan karakteristik
                                pertumbuhan dan kandungan senyawa aktif tanaman.
                                Kondisi lingkungan mempengaruhi kualitas tanaman
                                obat.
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

            {/* Habitat List */}
            <motion.div className="space-y-4" variants={itemVariants}>
                {habitats.map((habitat, index) => {
                    const isExpanded = expandedHabitats.has(habitat.id);
                    const IconComponent = getHabitatIcon(habitat.name);

                    return (
                        <motion.div
                            key={habitat.id}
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
                            {/* Habitat Header */}
                            <button
                                onClick={() => toggleHabitat(habitat.id)}
                                className="w-full flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50 transition-all duration-200"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl group-hover:bg-blue-200 transition-colors">
                                        <IconComponent className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div className="text-left">
                                        <h4 className="text-lg font-bold text-gray-900 mb-1">
                                            {habitat.name}
                                        </h4>
                                        <div className="flex items-center gap-4 text-sm text-gray-600">
                                            <div className="flex items-center gap-1">
                                                <Hash className="w-3 h-3" />
                                                <span>ID: {habitat.id}</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                <span>
                                                    {new Date(
                                                        habitat.created_at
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
                                    {habitat.description && (
                                        <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                                            Deskripsi tersedia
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

                            {/* Habitat Content */}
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
                                            {habitat.description ? (
                                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 mb-4">
                                                    <div className="flex items-start gap-3">
                                                        <div className="flex items-center justify-center w-8 h-8 bg-blue-100 rounded-lg flex-shrink-0 mt-0.5">
                                                            <Map className="w-4 h-4 text-blue-600" />
                                                        </div>
                                                        <div>
                                                            <h5 className="font-semibold text-blue-900 mb-2">
                                                                Deskripsi
                                                                Habitat
                                                            </h5>
                                                            <p className="text-blue-800 leading-relaxed">
                                                                {
                                                                    habitat.description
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
                                                            Deskripsi habitat
                                                            belum tersedia untuk
                                                            lokasi ini.
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Additional Info */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {/* Environmental Conditions */}
                                                <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                                                    <div className="flex items-start gap-3">
                                                        <Globe className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                                                        <div>
                                                            <h6 className="font-semibold text-green-800 mb-1">
                                                                Kondisi
                                                                Lingkungan
                                                            </h6>
                                                            <p className="text-sm text-green-700">
                                                                Suhu,
                                                                kelembaban, dan
                                                                jenis tanah di
                                                                habitat ini
                                                                mendukung
                                                                pertumbuhan
                                                                optimal.
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Conservation Status */}
                                                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                                                    <div className="flex items-start gap-3">
                                                        <CheckCircle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                                                        <div>
                                                            <h6 className="font-semibold text-yellow-800 mb-1">
                                                                Status
                                                                Konservasi
                                                            </h6>
                                                            <p className="text-sm text-yellow-700">
                                                                Habitat alami
                                                                yang perlu
                                                                dijaga untuk
                                                                kelestarian
                                                                tanaman obat
                                                                tradisional.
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
                                                                    habitat.created_at
                                                                ).toLocaleDateString(
                                                                    "id-ID"
                                                                )}
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                                        <span>
                                                            Habitat Alami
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
