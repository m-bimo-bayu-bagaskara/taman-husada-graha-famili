"use client";

import { motion } from "framer-motion";
import {
    Leaf,
    Flower2,
    Sparkles,
    TreePine,
    Sprout,
    ArrowRight,
    Eye,
} from "lucide-react";
import Button from "@/Components/Button/Button";

// Enhanced animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.8,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
        },
    },
};

interface HeroProps {
    onScrollToAllPlants?: () => void;
}

export default function Hero({ onScrollToAllPlants }: HeroProps) {
    const handleScrollToAllPlants = () => {
        if (onScrollToAllPlants) {
            onScrollToAllPlants();
        }
    };

    return (
        <motion.section
            className="relative bg-gradient-to-br from-emerald-50 via-green-50/80 to-teal-50/60 pt-24 pb-32 overflow-hidden min-h-[90vh] flex items-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Enhanced Background Decorations */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Floating Plants */}
                <motion.div
                    className="absolute top-20 left-10"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 5, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Leaf className="w-24 h-24 text-emerald-300/20" />
                </motion.div>

                <motion.div
                    className="absolute top-40 right-20"
                    animate={{
                        y: [0, -15, 0],
                        rotate: [0, -10, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    <Flower2 className="w-20 h-20 text-green-300/25" />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 left-1/4"
                    animate={{
                        y: [0, -25, 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <TreePine className="w-16 h-16 text-emerald-300/30" />
                </motion.div>

                <motion.div
                    className="absolute bottom-20 right-1/3"
                    animate={{
                        y: [0, -10, 0],
                        rotate: [0, 15, 0],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.5,
                    }}
                >
                    <Sprout className="w-18 h-18 text-green-300/25" />
                </motion.div>

                {/* Floating Sparkles */}
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            opacity: [0.3, 0.8, 0.3],
                            scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                            duration: 4 + Math.random() * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: Math.random() * 2,
                        }}
                    >
                        <Sparkles className="w-4 h-4 text-emerald-400/40" />
                    </motion.div>
                ))}

                {/* Gradient Blobs */}
                <motion.div
                    className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-emerald-200/30 to-green-200/30 rounded-full blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-teal-200/25 to-emerald-200/25 rounded-full blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Enhanced Badge */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-3 mb-8 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-emerald-200/50 hover:shadow-xl transition-all duration-300"
                        whileHover={{ scale: 1.05, y: -2 }}
                    >
                        <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{
                                duration: 3,
                                repeat: Number.POSITIVE_INFINITY,
                                ease: "linear",
                            }}
                        >
                            <Sparkles className="w-5 h-5 text-emerald-500" />
                        </motion.div>
                        <span className="text-emerald-700 font-semibold text-base">
                            Koleksi Tanaman Obat Terlengkap
                        </span>
                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                    </motion.div>

                    {/* Enhanced Main Title */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-6xl md:text-7xl lg:text-8xl font-bold text-emerald-900 mb-6 font-serif leading-tight"
                    >
                        <span className="block">Jelajahi</span>
                        <span className="relative inline-block">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600">
                                Kekayaan Alam
                            </span>
                            <motion.div
                                className="absolute -bottom-4 left-0 w-full h-3 bg-gradient-to-r from-emerald-400/60 to-green-400/60 rounded-full"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 1.5, delay: 1 }}
                            />
                        </span>
                    </motion.h1>

                    {/* Enhanced Subtitle */}
                    <motion.p
                        variants={itemVariants}
                        className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        Temukan informasi lengkap mengenai{" "}
                        <span className="font-semibold text-emerald-700">
                            manfaat
                        </span>
                        ,{" "}
                        <span className="font-semibold text-emerald-700">
                            habitat
                        </span>
                        , dan{" "}
                        <span className="font-semibold text-emerald-700">
                            klasifikasi
                        </span>{" "}
                        dari ratusan tanaman obat tradisional Indonesia.
                    </motion.p>

                    {/* Call to Action Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-lg mx-auto"
                    >
                        <Button
                            onClick={handleScrollToAllPlants}
                            variant="primary"
                            size="xl"
                            leftIcon={<Eye className="w-6 h-6" />}
                            rightIcon={<ArrowRight className="w-5 h-5" />}
                            gradient
                            shadow
                            animateOnHover
                            className="w-full sm:w-auto px-8 py-4 text-lg font-semibold"
                            tooltip="Scroll ke koleksi tanaman lengkap"
                            tooltipPosition="top"
                        >
                            Lihat Selengkapnya
                        </Button>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
