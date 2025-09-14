"use client";
import type React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Sparkles,
    Leaf,
    TreePine,
    Calendar,
    Users,
    Heart,
} from "lucide-react";
import { Link, router } from "@inertiajs/react";
import type { Tag } from "@/types";
import CloudSection, { type CloudTag } from "./CloudSection";

interface TagCloudProps {
    tagPlants: Tag[];
    tagEvents: Tag[];
}

const TagCloud: React.FC<TagCloudProps> = ({ tagPlants, tagEvents }) => {
    const [cloudTagsPlants, setCloudTagsPlants] = useState<CloudTag[]>([]);
    const [cloudTagsEvents, setCloudTagsEvents] = useState<CloudTag[]>([]);
    const [hoveredTag, setHoveredTag] = useState<number | null>(null);

    // Plant-themed color palette
    const plantColors = [
        "#059669", // emerald-600
        "#047857", // emerald-700
        "#10b981", // emerald-500
        "#34d399", // emerald-400
        "#065f46", // emerald-800
        "#6ee7b7", // emerald-300
        "#22c55e", // green-500
        "#16a34a", // green-600
        "#15803d", // green-700
        "#166534", // green-800
        "#84cc16", // lime-500
        "#65a30d", // lime-600
    ];

    // Event-themed color palette (warmer tones)
    const eventColors = [
        "#dc2626", // red-600
        "#b91c1c", // red-700
        "#ef4444", // red-500
        "#f87171", // red-400
        "#991b1b", // red-800
        "#fca5a5", // red-300
        "#ea580c", // orange-600
        "#c2410c", // orange-700
        "#f97316", // orange-500
        "#fb923c", // orange-400
        "#eab308", // yellow-500
        "#ca8a04", // yellow-600
    ];

    // Helper function to ensure valid numbers
    const ensureValidNumber = (value: number, fallback = 0): number => {
        return typeof value === "number" && !isNaN(value) && isFinite(value)
            ? value
            : fallback;
    };

    // Generate positioned tags for plants
    useEffect(() => {
        if (!tagPlants || tagPlants.length === 0) {
            setCloudTagsPlants([]);
            return;
        }
        const generatePlantTags = () => {
            // Get valid counts and handle edge cases
            const validTags = tagPlants.filter(
                (tag) => tag && typeof tag.id !== "undefined"
            );
            if (validTags.length === 0) {
                return [];
            }
            const counts = validTags.map((tag) =>
                ensureValidNumber(tag.plants_count, 1)
            );
            const maxCount = Math.max(...counts);
            const minCount = Math.min(...counts);
            // Prevent division by zero
            const countRange = maxCount - minCount || 1;
            return validTags.map((tag, index) => {
                const count = ensureValidNumber(tag.plants_count, 1);
                const normalizedSize =
                    ((count - minCount) / countRange) * 0.7 + 0.3;
                const size = ensureValidNumber(
                    Math.max(normalizedSize * 40 + 14, 18),
                    18
                );
                // Create a more organic distribution within the right section
                const angle = ensureValidNumber(
                    (index / validTags.length) * Math.PI * 2 +
                        Math.random() * 0.5,
                    0
                );
                const radius = ensureValidNumber(80 + Math.random() * 60, 80);
                const x = ensureValidNumber(Math.cos(angle) * radius, 0);
                const y = ensureValidNumber(Math.sin(angle) * radius, 0);
                return {
                    id: tag.id,
                    name: tag.name || "Unknown",
                    count,
                    x,
                    y,
                    size,
                    color: plantColors[index % plantColors.length],
                    rotation: ensureValidNumber((Math.random() - 0.5) * 30, 0),
                    type: "plant" as const,
                };
            });
        };
        setCloudTagsPlants(generatePlantTags());
    }, [tagPlants]);

    useEffect(() => {
        if (!tagEvents || tagEvents.length === 0) {
            setCloudTagsEvents([]);
            return;
        }
        const generateEventTags = () => {
            // Get valid counts and handle edge cases
            const validTags = tagEvents.filter(
                (tag) => tag && typeof tag.id !== "undefined"
            );
            if (validTags.length === 0) {
                return [];
            }
            const counts = validTags.map((tag) =>
                ensureValidNumber(tag.events_count, 1)
            );
            const maxCount = Math.max(...counts);
            const minCount = Math.min(...counts);
            // Prevent division by zero
            const countRange = maxCount - minCount || 1;
            return validTags.map((tag, index) => {
                const count = ensureValidNumber(tag.events_count, 1);
                const normalizedSize =
                    ((count - minCount) / countRange) * 0.7 + 0.3;
                const size = ensureValidNumber(
                    Math.max(normalizedSize * 40 + 14, 18),
                    18
                );
                // Create a more organic distribution within the left section
                const angle = ensureValidNumber(
                    (index / validTags.length) * Math.PI * 2 +
                        Math.random() * 0.5,
                    0
                );
                const radius = ensureValidNumber(80 + Math.random() * 60, 80);
                const x = ensureValidNumber(Math.cos(angle) * radius, 0);
                const y = ensureValidNumber(Math.sin(angle) * radius, 0);
                return {
                    id: tag.id,
                    name: tag.name || "Unknown",
                    count,
                    x,
                    y,
                    size,
                    color: eventColors[index % eventColors.length],
                    rotation: ensureValidNumber((Math.random() - 0.5) * 30, 0),
                    type: "event" as const,
                };
            });
        };
        setCloudTagsEvents(generateEventTags());
    }, [tagEvents]);

    const handleTagClick = (tagName: string, type: "plant" | "event") => {
        if (type === "plant") {
            router.get(route("plants"), { tags: [tagName] });
        } else {
            router.get(route("events"), { tags: [tagName] });
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.1,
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

    return (
        <motion.section
            className="relative py-32 overflow-hidden bg-gradient-to-b from-green-50/80 via-emerald-25/40 to-white"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Enhanced Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated plant icons */}
                <motion.div
                    className="absolute top-16 left-16"
                    animate={{
                        y: [0, -25, 0],
                        rotate: [0, 8, 0],
                        opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                    }}
                >
                    <Leaf className="w-12 h-12 text-green-500/30" />
                </motion.div>
                <motion.div
                    className="absolute top-1/4 right-16"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, -12, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <Calendar className="w-12 h-12 text-red-400/25" />
                </motion.div>
                <motion.div
                    className="absolute bottom-20 left-1/4"
                    animate={{
                        x: [0, 15, 0],
                        y: [0, -18, 0],
                        opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: 4,
                    }}
                >
                    <TreePine className="w-10 h-10 text-lime-400/40" />
                </motion.div>
                <motion.div
                    className="absolute top-1/3 right-1/3"
                    animate={{
                        rotate: [0, 360],
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <Users className="w-8 h-8 text-orange-400/35" />
                </motion.div>
                {/* Enhanced Gradient Blobs */}
                <motion.div
                    className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-emerald-200/20 to-green-300/15 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 25, 0],
                        y: [0, -30, 0],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-red-200/20 to-orange-200/15 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        x: [0, -35, 0],
                        y: [0, 25, 0],
                        rotate: [0, -120, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: 3,
                    }}
                />
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div variants={itemVariants}>
                    {/* Enhanced Section Badge */}
                    <motion.div
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100/90 to-green-100/90 backdrop-blur-sm text-emerald-800 font-semibold px-6 py-3 rounded-full mb-8 shadow-lg border border-emerald-200/50"
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{
                                duration: 3,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "linear",
                            }}
                        >
                            <Search className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span>Topik Populer</span>
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{
                                duration: 2,
                                repeat: Number.POSITIVE_INFINITY,
                            }}
                        >
                            <Sparkles className="w-4 h-4 text-emerald-600" />
                        </motion.div>
                    </motion.div>
                    {/* Enhanced Main Heading */}
                    <motion.h2
                        className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-green-900 leading-tight mb-6 drop-shadow-sm"
                        variants={itemVariants}
                    >
                        Eksplorasi{" "}
                        <span className="relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">
                                Tanaman & Event
                            </span>
                            <motion.div
                                className="absolute -bottom-3 left-0 w-full h-2 bg-gradient-to-r from-emerald-400/60 to-green-400/60 rounded-full"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                            />
                        </span>
                    </motion.h2>
                    {/* Enhanced Description */}
                    <motion.p
                        className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-4"
                        variants={itemVariants}
                    >
                        Jelajahi berbagai khasiat tanaman berdasarkan keluhan
                        kesehatan dan temukan event menarik seputar tanaman
                        obat. Semakin besar teks, semakin banyak konten yang
                        tersedia.
                    </motion.p>
                    {/* Collaboration Info */}
                    <motion.div
                        className="flex items-center justify-center bg-gradient-to-r from-green-50/90 to-emerald-50/90 backdrop-blur-sm rounded-2xl p-4 mb-12 border border-green-100/50 max-w-md mx-auto"
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                    >
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                                <Heart className="w-5 h-5 text-white" />
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-medium text-green-800">
                                    Berdasarkan Riset Ilmiah
                                </p>
                                <p className="text-xs text-green-600">
                                    UNAIR × Intiland Development
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
                {/* Dual Tag Cloud Sections */}
                <motion.div
                    className="flex flex-col lg:flex-row gap-8 mb-12"
                    variants={itemVariants}
                >
                    {/* Events Section (Left) */}
                    <CloudSection
                        tags={cloudTagsEvents}
                        title="Event & Kegiatan"
                        subtitle="Temukan berbagai event menarik seputar tanaman obat"
                        icon={Calendar}
                        bgGradient="bg-gradient-to-r from-red-600 to-orange-600"
                        type="event"
                        hoveredTag={hoveredTag}
                        setHoveredTag={setHoveredTag}
                        onTagClick={handleTagClick}
                        ensureValidNumber={ensureValidNumber}
                    />
                    {/* Plants Section (Right) */}
                    <CloudSection
                        tags={cloudTagsPlants}
                        title="Tanaman Obat"
                        subtitle="Jelajahi khasiat berbagai tanaman berdasarkan manfaat kesehatan"
                        icon={Leaf}
                        bgGradient="bg-gradient-to-r from-emerald-600 to-green-600"
                        type="plant"
                        hoveredTag={hoveredTag}
                        setHoveredTag={setHoveredTag}
                        onTagClick={handleTagClick}
                        ensureValidNumber={ensureValidNumber}
                    />
                </motion.div>
                {/* Enhanced Call-to-Action */}
                <motion.div className="mt-12 space-y-6" variants={itemVariants}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.div
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Link
                                href={route("plants")}
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-600 to-green-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 group"
                            >
                                <Leaf className="w-5 h-5" />
                                <span>Lihat Tanaman</span>
                                <motion.span
                                    className="transform transition-transform duration-300"
                                    whileHover={{ x: 5 }}
                                >
                                    →
                                </motion.span>
                            </Link>
                        </motion.div>
                        <motion.div
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <Link
                                href={route("events")}
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-red-500/30 transition-all duration-300 group"
                            >
                                <Calendar className="w-5 h-5" />
                                <span>Lihat Event</span>
                                <motion.span
                                    className="transform transition-transform duration-300"
                                    whileHover={{ x: 5 }}
                                >
                                    →
                                </motion.span>
                            </Link>
                        </motion.div>
                    </div>
                    {/* Statistics */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-6 text-sm text-gray-600"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 }}
                    >
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            <span>Lebih dari 200 tanaman obat</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            <span>Event edukatif berkualitas</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-lime-500 rounded-full"></div>
                            <span>Riset berbasis ilmiah</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
            {/* Additional Decorative Floating Elements */}
            <motion.div
                className="absolute top-1/3 right-8 w-4 h-4 bg-emerald-400/60 rounded-full"
                animate={{
                    y: [0, -15, 0],
                    scale: [1, 1.3, 1],
                    opacity: [0.6, 1, 0.6],
                }}
                transition={{
                    duration: 4,
                    repeat: Number.POSITIVE_INFINITY,
                }}
            />
            <motion.div
                className="absolute bottom-1/3 left-8 w-3 h-3 bg-red-400/50 rounded-full"
                animate={{
                    x: [0, 12, 0],
                    rotate: [0, 180, 360],
                    opacity: [0.5, 0.9, 0.5],
                }}
                transition={{
                    duration: 6,
                    repeat: Number.POSITIVE_INFINITY,
                    delay: 1,
                }}
            />
        </motion.section>
    );
};

export default TagCloud;
