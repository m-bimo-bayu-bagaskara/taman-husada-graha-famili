"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ChevronLeft,
    ChevronRight,
    Leaf,
    Sparkles,
    Award,
    Play,
    Pause,
    Star,
    MapPin,
    ArrowRight,
    Zap,
} from "lucide-react";
import type { Plant } from "@/types";
import Button from "@/Components/Button/Button";

interface FeaturedPlantsProps {
    plants: Plant[];
    onScrollToAllPlants?: () => void;
}

export default function FeaturedPlants({
    plants,
    onScrollToAllPlants,
}: FeaturedPlantsProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const [itemsPerView, setItemsPerView] = useState(4);

    useEffect(() => {
        const updateItemsPerView = () => {
            if (window.innerWidth < 640) {
                setItemsPerView(1);
            } else if (window.innerWidth < 768) {
                setItemsPerView(2);
            } else if (window.innerWidth < 1024) {
                setItemsPerView(3);
            } else {
                setItemsPerView(4);
            }
        };

        updateItemsPerView();
        window.addEventListener("resize", updateItemsPerView);
        return () => window.removeEventListener("resize", updateItemsPerView);
    }, []);

    // Auto-play functionality
    useEffect(() => {
        if (isAutoPlaying && plants.length > itemsPerView) {
            intervalRef.current = setInterval(() => {
                setCurrentIndex(
                    (prev) =>
                        (prev + 1) %
                        Math.max(1, plants.length - itemsPerView + 1)
                );
            }, 5000); // Increased from 4000ms to 5000ms for better UX
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isAutoPlaying, plants.length, itemsPerView]);

    if (!plants || plants.length === 0) {
        return null;
    }

    const maxIndex = Math.max(0, plants.length - itemsPerView);

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
        setIsAutoPlaying(false);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
        setIsAutoPlaying(false);
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
        setIsAutoPlaying(false);
    };

    const handleScrollToAllPlants = () => {
        if (onScrollToAllPlants) {
            onScrollToAllPlants();
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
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
            className="py-20 bg-gradient-to-b from-white via-emerald-50/30 to-green-50/20 relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Enhanced Background Decorations */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                    className="absolute top-10 right-10 w-32 h-32 bg-emerald-200/20 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
                <motion.div
                    className="absolute bottom-20 left-10 w-24 h-24 bg-green-200/25 rounded-full blur-2xl"
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.25, 0.5, 0.25],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                />

                {/* Floating Icons */}
                <motion.div
                    className="absolute top-32 left-20"
                    animate={{
                        y: [0, -15, 0],
                        rotate: [0, 10, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Leaf className="w-12 h-12 text-emerald-300/30" />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 right-16"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <Sparkles className="w-10 h-10 text-green-300/40" />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 right-8"
                    animate={{
                        rotate: [0, 360],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <Zap className="w-8 h-8 text-emerald-200/50" />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                {/* Enhanced Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    {/* Badge */}
                    <motion.div
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-100/80 to-green-100/80 backdrop-blur-sm text-emerald-800 font-semibold px-6 py-3 rounded-full mb-6 shadow-lg border border-emerald-200/50"
                        whileHover={{ scale: 1.05, y: -2 }}
                    >
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        >
                            <Award className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span>Koleksi Pilihan</span>
                        <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                            }}
                        >
                            <Sparkles className="w-4 h-4 text-emerald-600" />
                        </motion.div>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h2
                        className="text-5xl md:text-6xl font-serif font-bold text-emerald-900 mb-4"
                        variants={itemVariants}
                    >
                        Tanaman{" "}
                        <span className="relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-green-600">
                                Unggulan
                            </span>
                            <motion.div
                                className="absolute -bottom-2 left-0 w-full h-2 bg-gradient-to-r from-emerald-400/60 to-green-400/60 rounded-full"
                                initial={{ scaleX: 0 }}
                                whileInView={{ scaleX: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 0.5 }}
                            />
                        </span>
                    </motion.h2>

                    {/* Subtitle */}
                    <motion.p
                        className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                        variants={itemVariants}
                    >
                        Temukan tanaman obat terpopuler dengan khasiat terbaik
                        yang telah dipercaya turun-temurun
                    </motion.p>

                    {/* Stats */}
                    <motion.div
                        className="flex items-center justify-center gap-8 mt-8"
                        variants={itemVariants}
                    >
                        <div className="text-center">
                            <div className="text-2xl font-bold text-emerald-600">
                                {plants.length}+
                            </div>
                            <div className="text-sm text-gray-500">
                                Tanaman Unggulan
                            </div>
                        </div>
                        <div className="w-px h-10 bg-gray-200"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-emerald-600">
                                100%
                            </div>
                            <div className="text-sm text-gray-500">
                                Kualitas Terjamin
                            </div>
                        </div>
                        <div className="w-px h-10 bg-gray-200"></div>
                        <div className="text-center">
                            <div className="text-2xl font-bold text-emerald-600">
                                24/7
                            </div>
                            <div className="text-sm text-gray-500">
                                Informasi Tersedia
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Enhanced Carousel Container */}
                <motion.div className="relative" variants={itemVariants}>
                    {/* Enhanced Navigation */}
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
                        <div className="flex items-center gap-4">
                            <Button
                                onClick={goToPrevious}
                                disabled={plants.length <= itemsPerView}
                                variant="ghost"
                                size="lg"
                                shape="pill"
                                leftIcon={<ChevronLeft className="w-5 h-5" />}
                                className="bg-white/80 backdrop-blur-sm border-2 border-emerald-200/50 hover:bg-emerald-50 hover:border-emerald-300"
                                shadow
                                animateOnHover
                                tooltip="Tanaman Sebelumnya"
                                tooltipPosition="top"
                                onMouseEnter={() => setIsAutoPlaying(false)}
                            >
                                <span className="sr-only">Sebelumnya</span>
                            </Button>

                            <Button
                                onClick={goToNext}
                                disabled={plants.length <= itemsPerView}
                                variant="ghost"
                                size="lg"
                                shape="pill"
                                leftIcon={<ChevronRight className="w-5 h-5" />}
                                className="bg-white/80 backdrop-blur-sm border-2 border-emerald-200/50 hover:bg-emerald-50 hover:border-emerald-300"
                                shadow
                                animateOnHover
                                tooltip="Tanaman Selanjutnya"
                                tooltipPosition="top"
                                onMouseEnter={() => setIsAutoPlaying(false)}
                            >
                                <span className="sr-only">Selanjutnya</span>
                            </Button>

                            <div className="hidden sm:block w-px h-8 bg-gray-200 mx-2"></div>
                        </div>

                        {/* Enhanced Auto-play Toggle */}
                        <div className="flex items-center gap-4">
                            <Button
                                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                                variant={
                                    isAutoPlaying ? "primary" : "secondary"
                                }
                                size="sm"
                                leftIcon={
                                    isAutoPlaying ? (
                                        <Pause className="w-4 h-4" />
                                    ) : (
                                        <Play className="w-4 h-4" />
                                    )
                                }
                                gradient={isAutoPlaying}
                                className="min-w-32"
                                animateOnHover
                                tooltip={
                                    isAutoPlaying
                                        ? "Pause Auto Play"
                                        : "Start Auto Play"
                                }
                                tooltipPosition="top"
                            >
                                {isAutoPlaying ? "Auto Play" : "Manual"}
                            </Button>

                            {/* Progress indicator */}
                            {isAutoPlaying && plants.length > itemsPerView && (
                                <div className="flex items-center gap-1">
                                    <div className="w-20 h-1 bg-gray-200 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-emerald-500 to-green-500"
                                            initial={{ width: "0%" }}
                                            animate={{ width: "100%" }}
                                            transition={{
                                                duration: 5,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                            key={currentIndex}
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Enhanced Carousel */}
                    <div className="overflow-hidden rounded-3xl">
                        <motion.div
                            className="flex transition-transform duration-500 ease-out"
                            style={{
                                transform: `translateX(-${
                                    currentIndex * (100 / itemsPerView)
                                }%)`,
                            }}
                            onMouseEnter={() => setIsAutoPlaying(false)}
                            onMouseLeave={() => setIsAutoPlaying(true)}
                        >
                            {plants.map((plant, index) => (
                                <motion.div
                                    key={plant.id}
                                    className="flex-shrink-0 px-3"
                                    style={{ width: `${100 / itemsPerView}%` }}
                                    onMouseEnter={() =>
                                        setHoveredCard(plant.id)
                                    }
                                    onMouseLeave={() => setHoveredCard(null)}
                                >
                                    <motion.div
                                        className="group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-emerald-100/50"
                                        whileHover={{ y: -12, scale: 1.02 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        {/* Enhanced Image Container */}
                                        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-emerald-100 to-green-100">
                                            {/* Featured Badge */}
                                            <motion.div
                                                className="absolute top-4 left-4 z-20"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{
                                                    delay: index * 0.1,
                                                }}
                                            >
                                                <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                                                    <Star className="w-3 h-3" />
                                                    Featured
                                                </div>
                                            </motion.div>

                                            {/* Plant Image */}
                                            {plant.thumbnail ? (
                                                <img
                                                    src={`/storage/images/plants/${plant.thumbnail}`}
                                                    alt={plant.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center">
                                                    <Leaf className="w-16 h-16 text-emerald-400" />
                                                </div>
                                            )}

                                            {/* Enhanced Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                            {/* Hover Info Overlay */}
                                            <motion.div
                                                className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                                initial={{ y: 20 }}
                                                whileHover={{ y: 0 }}
                                            >
                                                <div className="text-white space-y-2">
                                                    {plant.zone && (
                                                        <div className="flex items-center gap-2 text-sm">
                                                            <MapPin className="w-4 h-4" />
                                                            <span>
                                                                {
                                                                    plant.zone
                                                                        .name
                                                                }
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.div>
                                        </div>

                                        {/* Enhanced Content */}
                                        <div className="p-6 space-y-4">
                                            {/* Plant Name & Scientific Name */}
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-800 mb-1 group-hover:text-emerald-700 transition-colors line-clamp-1">
                                                    {plant.name}
                                                </h3>
                                                {plant.scientific_name && (
                                                    <p className="text-sm text-gray-500 italic font-medium">
                                                        {plant.scientific_name}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Plant Info Tags */}
                                            <div className="flex flex-wrap gap-2">
                                                {plant.zone && (
                                                    <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-lg text-xs font-medium">
                                                        {plant.zone.name}
                                                    </span>
                                                )}
                                                <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg text-xs font-medium">
                                                    Herbal
                                                </span>
                                            </div>

                                            {/* Description */}
                                            {plant.description && (
                                                <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                                                    {plant.description}
                                                </p>
                                            )}

                                            {/* Enhanced Action Buttons */}
                                            <div className="flex gap-2 pt-2">
                                                <Button
                                                    href={route(
                                                        "plants.detail",
                                                        plant.qr_uuid
                                                    )}
                                                    variant="primary"
                                                    size="md"
                                                    fullWidth
                                                    rightIcon={
                                                        <ArrowRight className="w-4 h-4" />
                                                    }
                                                    gradient
                                                    shadow
                                                    animateOnHover
                                                    className="flex-1"
                                                >
                                                    Lihat Detail
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Enhanced Hover Effect Overlay */}
                                        <AnimatePresence>
                                            {hoveredCard === plant.id && (
                                                <motion.div
                                                    className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5 pointer-events-none"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{
                                                        duration: 0.3,
                                                    }}
                                                />
                                            )}
                                        </AnimatePresence>

                                        {/* Floating Sparkles Effect */}
                                        {hoveredCard === plant.id && (
                                            <motion.div
                                                className="absolute inset-0 pointer-events-none"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                            >
                                                {[...Array(3)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        className="absolute"
                                                        initial={{
                                                            x:
                                                                Math.random() *
                                                                    100 +
                                                                "%",
                                                            y:
                                                                Math.random() *
                                                                    100 +
                                                                "%",
                                                            scale: 0,
                                                        }}
                                                        animate={{
                                                            y: "-100%",
                                                            scale: [0, 1, 0],
                                                        }}
                                                        transition={{
                                                            duration: 2,
                                                            delay: i * 0.2,
                                                            repeat: Infinity,
                                                        }}
                                                    >
                                                        <Sparkles className="w-4 h-4 text-emerald-400" />
                                                    </motion.div>
                                                ))}
                                            </motion.div>
                                        )}
                                    </motion.div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Enhanced Dots Indicator */}
                    {plants.length > itemsPerView && (
                        <div className="flex justify-center mt-8 gap-2">
                            {Array.from({ length: maxIndex + 1 }).map(
                                (_, index) => (
                                    <Button
                                        key={index}
                                        onClick={() => goToSlide(index)}
                                        variant="ghost"
                                        size="xs"
                                        shape="pill"
                                        className={`
                                        w-3 h-3 p-0 transition-all duration-300
                                        ${
                                            index === currentIndex
                                                ? "bg-emerald-500 w-8"
                                                : "bg-emerald-200 hover:bg-emerald-300"
                                        }
                                    `}
                                        animateOnHover={false}
                                        tooltip={`Slide ${index + 1}`}
                                        tooltipPosition="top"
                                    >
                                        <span className="sr-only">
                                            Slide {index + 1}
                                        </span>
                                    </Button>
                                )
                            )}
                        </div>
                    )}

                    {/* View All Section */}
                    <motion.div
                        className="text-center mt-12"
                        variants={itemVariants}
                    >
                        <div className="inline-flex items-center gap-4 bg-white/80 backdrop-blur-sm px-6 py-4 rounded-2xl shadow-lg border border-emerald-100/50">
                            <div className="text-gray-600">
                                Tertarik melihat koleksi lengkap tanaman obat
                                kami?
                            </div>
                            <Button
                                onClick={handleScrollToAllPlants}
                                variant="primary"
                                size="lg"
                                rightIcon={<ArrowRight className="w-5 h-5" />}
                                gradient
                                shadow
                                animateOnHover
                                className="whitespace-nowrap"
                                tooltip="Scroll ke semua tanaman"
                                tooltipPosition="top"
                            >
                                Jelajahi Semua Tanaman
                            </Button>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </motion.section>
    );
}
