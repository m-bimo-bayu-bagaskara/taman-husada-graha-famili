"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Leaf,
    TreePine,
    Flower2,
    Sprout,
    Eye,
    QrCode,
    FlaskConical,
    ExternalLink,
    BookOpen,
} from "lucide-react";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge";
import { Plant as PlantType } from "@/types";
import { Link } from "@inertiajs/react";

interface PlantProps {
    plants: PlantType[];
}

const Plant: React.FC<PlantProps> = ({ plants }) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    const getPlantIcon = (index: number) => {
        const icons = [Leaf, TreePine, Flower2, Sprout];
        return icons[index % icons.length];
    };

    const getGradientColors = (index: number) => {
        const gradients = [
            "from-green-400 to-emerald-600",
            "from-emerald-400 to-teal-600",
            "from-teal-400 to-green-600",
            "from-lime-400 to-green-600",
        ];
        return gradients[index % gradients.length];
    };

    return (
        <motion.section
            className="relative bg-gradient-to-b from-white via-green-50/20 to-emerald-50/30 py-24 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated botanical elements */}
                <motion.div
                    className="absolute top-40 left-12"
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 12, 0],
                        opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Leaf className="w-32 h-32 text-green-400/15" />
                </motion.div>

                <motion.div
                    className="absolute top-20 right-1/4"
                    animate={{
                        x: [0, 20, 0],
                        y: [0, -25, 0],
                        rotate: [0, -8, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <TreePine className="w-24 h-24 text-emerald-400/20" />
                </motion.div>

                <motion.div
                    className="absolute bottom-40 right-16"
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 15, 0],
                        opacity: [0.15, 0.4, 0.15],
                    }}
                    transition={{
                        duration: 14,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 4,
                    }}
                >
                    <Flower2 className="w-28 h-28 text-teal-400/25" />
                </motion.div>

                <motion.div
                    className="absolute bottom-20 left-1/3"
                    animate={{
                        x: [0, -15, 0],
                        y: [0, 20, 0],
                        opacity: [0.2, 0.45, 0.2],
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <Sprout className="w-20 h-20 text-lime-400/30" />
                </motion.div>

                {/* Animated blob backgrounds */}
                <motion.div
                    className="absolute top-32 right-20 w-96 h-96 bg-green-300/8 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.4, 1],
                        x: [0, -50, 0],
                        y: [0, 40, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute bottom-32 left-20 w-80 h-80 bg-emerald-200/12 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1.3, 1, 1.3],
                        x: [0, 60, 0],
                        y: [0, -50, 0],
                    }}
                    transition={{
                        duration: 13,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 3,
                    }}
                />

                <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-teal-200/10 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.5, 1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    {/* Section Badge */}
                    <motion.div
                        className="flex items-center justify-center space-x-2 mb-6"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                    >
                        <motion.div
                            className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Leaf className="w-5 h-5 text-green-600" />
                        </motion.div>
                        <span className="text-green-600 font-medium text-lg">
                            Koleksi Tanaman
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h2
                        className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-green-900 leading-tight mb-6"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Tanaman Obat <br className="hidden sm:block" />
                        <span className="relative inline-block text-emerald-700">
                            Pilihan Terbaik
                            <motion.div
                                className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            />
                        </span>
                    </motion.h2>

                    {/* Description */}
                    <motion.p
                        className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto"
                        variants={itemVariants}
                    >
                        Jelajahi koleksi tanaman obat terpilih dengan khasiat
                        yang telah terbukti secara ilmiah. Setiap tanaman
                        dilengkapi dengan informasi lengkap mengenai kandungan
                        kimia dan manfaatnya.
                    </motion.p>
                </motion.div>

                {/* Plants Grid */}
                {plants.length > 0 ? (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
                        variants={containerVariants}
                    >
                        {plants.map((plant, index) => {
                            const IconComponent = getPlantIcon(index);
                            const gradientClass = getGradientColors(index);

                            return (
                                <motion.div
                                    key={plant.id}
                                    className="group relative"
                                    variants={cardVariants}
                                    whileHover={{
                                        y: -10,
                                        transition: { duration: 0.3 },
                                    }}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: index * 0.2,
                                        duration: 0.6,
                                    }}
                                >
                                    {/* Card Background with Glass Effect */}
                                    <div className="absolute inset-0 bg-white/85 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/60 group-hover:shadow-3xl group-hover:bg-white/90 transition-all duration-500" />

                                    {/* Card Glow Effect */}
                                    <motion.div
                                        className={`absolute inset-0 bg-gradient-to-br ${gradientClass} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}
                                    />

                                    {/* Card Content */}
                                    <div className="relative p-8 h-full flex flex-col">
                                        {/* Plant Image */}
                                        <div className="relative mb-6 overflow-hidden rounded-2xl">
                                            <motion.img
                                                src={
                                                    "storage/images/plants/" +
                                                        plant.thumbnail ||
                                                    "/assets/images/default-plant.jpg"
                                                }
                                                alt={plant.name}
                                                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                                            />

                                            {/* Image Overlay */}
                                            <motion.div className="absolute inset-0 bg-gradient-to-t from-green-900/40 via-green-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                            {/* QR Code Badge */}
                                            {plant.qr_image && (
                                                <motion.div
                                                    className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-2"
                                                    initial={{
                                                        opacity: 0,
                                                        scale: 0.8,
                                                    }}
                                                    whileInView={{
                                                        opacity: 1,
                                                        scale: 1,
                                                    }}
                                                    transition={{
                                                        delay:
                                                            0.3 + index * 0.1,
                                                    }}
                                                    whileHover={{ scale: 1.1 }}
                                                >
                                                    <QrCode className="w-5 h-5 text-green-700" />
                                                </motion.div>
                                            )}

                                            {/* Species Badge */}
                                            <motion.div
                                                className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-full px-3 py-1"
                                                initial={{
                                                    opacity: 0,
                                                    scale: 0.8,
                                                }}
                                                whileInView={{
                                                    opacity: 1,
                                                    scale: 1,
                                                }}
                                                transition={{
                                                    delay: 0.4 + index * 0.1,
                                                }}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <IconComponent className="w-4 h-4 text-green-600" />
                                                    <span className="text-xs font-medium text-green-800">
                                                        {plant.species.name}
                                                    </span>
                                                </div>
                                            </motion.div>
                                        </div>

                                        {/* Plant Content */}
                                        <div className="flex-1 flex flex-col">
                                            {/* Plant Names */}
                                            <div className="mb-4">
                                                <h3 className="text-2xl font-bold text-green-900 mb-2 group-hover:text-emerald-700 transition-colors duration-300">
                                                    {plant.name}
                                                </h3>
                                                {plant.scientific_name && (
                                                    <p className="text-gray-600 italic text-sm">
                                                        {plant.scientific_name}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Plant Description */}
                                            <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                                                {plant.description ||
                                                    "Informasi deskripsi akan segera tersedia."}
                                            </p>

                                            {/* Plant Details */}
                                            <div className="space-y-2 mb-6">
                                                {plant.chemical_compounds && (
                                                    <div className="flex items-center text-sm text-emerald-600">
                                                        <FlaskConical className="w-4 h-4 mr-2 flex-shrink-0" />
                                                        <span className="line-clamp-1">
                                                            {
                                                                plant.chemical_compounds
                                                            }
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Plant Tags */}
                                            {plant.tags &&
                                                plant.tags.length > 0 && (
                                                    <div className="flex flex-wrap gap-2 mb-6">
                                                        {plant.tags
                                                            .slice(0, 3)
                                                            .map((tag) => (
                                                                <Link
                                                                    key={tag.id}
                                                                    href={`/tags/${tag.slug}`}
                                                                >
                                                                    <Badge
                                                                        key={
                                                                            tag.id
                                                                        }
                                                                        variant="secondary"
                                                                        className="bg-green-100 text-green-700 hover:bg-green-200 text-xs px-2 py-1"
                                                                    >
                                                                        {
                                                                            tag.name
                                                                        }
                                                                    </Badge>
                                                                </Link>
                                                            ))}
                                                        {plant.tags.length >
                                                            3 && (
                                                            <Badge
                                                                variant="secondary"
                                                                className="bg-gray-100 text-gray-600 text-xs px-2 py-1"
                                                            >
                                                                +
                                                                {plant.tags
                                                                    .length - 3}
                                                            </Badge>
                                                        )}
                                                    </div>
                                                )}

                                            {/* Action Buttons */}
                                            <div className="flex gap-3">
                                                <motion.button
                                                    className="flex-1"
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                >
                                                    <Link
                                                        href={`/plants/${plant.qr_uuid}`}
                                                        className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-green-500/30"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                        <span>Detail</span>
                                                    </Link>
                                                </motion.button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Decorative Corner Elements */}
                                    <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-green-300/50 rounded-tl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-green-300/50 rounded-br-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </motion.div>
                            );
                        })}
                    </motion.div>
                ) : (
                    /* No Plants State */
                    <motion.div
                        className="text-center py-16"
                        variants={itemVariants}
                    >
                        <motion.div
                            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                            whileHover={{ scale: 1.1, rotate: 10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <Leaf className="w-12 h-12 text-green-600" />
                        </motion.div>
                        <h3 className="text-2xl font-semibold text-green-800 mb-4">
                            Koleksi Tanaman Sedang Dipersiapkan
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Kami sedang menyiapkan koleksi tanaman obat terbaik
                            untuk Anda. Pantau terus untuk update terbaru.
                        </p>
                    </motion.div>
                )}

                {/* CTA Section */}
                <motion.div className="text-center" variants={itemVariants}>
                    {plants.length > 0 && (
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
                            variants={itemVariants}
                        >
                            <motion.div
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Button
                                    asChild
                                    size="lg"
                                    className="group px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-full shadow-lg hover:shadow-green-500/30 transition-all duration-300"
                                >
                                    <a href="/plants">
                                        <span className="flex items-center justify-center space-x-2">
                                            <span>Jelajahi Semua Tanaman</span>
                                            <motion.div
                                                whileHover={{ x: 5 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <ExternalLink className="w-5 h-5" />
                                            </motion.div>
                                        </span>
                                    </a>
                                </Button>
                            </motion.div>
                        </motion.div>
                    )}
                </motion.div>
            </div>

            {/* Additional Decorative Elements */}
            <motion.div
                className="absolute top-20 right-12 w-6 h-6 bg-green-400 rounded-full opacity-30"
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-32 left-12 w-5 h-5 bg-emerald-400 rounded-full opacity-25"
                animate={{
                    y: [0, -30, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />

            <motion.div
                className="absolute top-3/4 right-1/3 w-4 h-4 bg-teal-400 rounded-full opacity-40"
                animate={{
                    x: [0, 20, 0],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
            />
        </motion.section>
    );
};

export default Plant;
