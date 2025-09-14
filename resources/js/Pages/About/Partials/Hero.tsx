"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, TreePine, Flower2, Sparkles, Heart } from "lucide-react";

const Hero: React.FC = () => {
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

    return (
        <motion.section
            className="relative bg-gradient-to-b from-green-50 via-emerald-50/80 to-white py-32 overflow-hidden"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-20 left-16"
                    animate={{
                        y: [0, -25, 0],
                        rotate: [0, 8, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Leaf className="w-24 h-24 text-green-400/20" />
                </motion.div>

                <motion.div
                    className="absolute top-32 right-20"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, -10, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <TreePine className="w-20 h-20 text-emerald-400/25" />
                </motion.div>

                <motion.div
                    className="absolute bottom-40 left-1/4"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.15, 0.35, 0.15],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 4,
                    }}
                >
                    <Flower2 className="w-28 h-28 text-teal-400/20" />
                </motion.div>

                {/* Animated blobs */}
                <motion.div
                    className="absolute top-1/4 right-1/3 w-96 h-96 bg-green-200/15 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -40, 0],
                        y: [0, 30, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">
                    {/* Badge */}
                    <motion.div
                        className="flex items-center justify-center space-x-2 mb-8"
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                    >
                        <motion.div
                            className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Heart className="w-5 h-5 text-green-600" />
                        </motion.div>
                        <span className="text-green-600 font-medium text-lg">
                            Tentang Kami
                        </span>
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-green-900 leading-tight mb-8"
                        variants={itemVariants}
                    >
                        Taman Husada <br className="hidden sm:block" />
                        <span className="relative inline-block text-emerald-700">
                            Graha Famili
                            <motion.div
                                className="absolute -bottom-3 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 1, delay: 0.5 }}
                            />
                        </span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        className="text-xl sm:text-2xl text-gray-700 leading-relaxed mb-8"
                        variants={itemVariants}
                    >
                        Taman tanaman obat pertama di Surabaya yang
                        menggabungkan{" "}
                        <span className="text-green-700 font-semibold">
                            konservasi, edukasi, dan penelitian
                        </span>{" "}
                        untuk melestarikan kekayaan alam Indonesia.
                    </motion.p>

                    {/* Vision Quote */}
                    <motion.div
                        className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-green-100 shadow-lg max-w-3xl mx-auto"
                        variants={itemVariants}
                        whileHover={{
                            y: -5,
                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                        }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.div
                            className="flex items-center justify-center mb-4"
                            animate={{
                                scale: [1, 1.1, 1],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <Sparkles className="w-8 h-8 text-emerald-600" />
                        </motion.div>
                        <blockquote className="text-xl italic text-green-800 mb-4">
                            "A family medicinal garden of national renown"
                        </blockquote>
                        <cite className="text-emerald-600 font-medium">
                            — Sebuah taman husada terkenal di Indonesia —
                        </cite>
                    </motion.div>
                </div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute top-16 right-12 w-6 h-6 bg-green-400 rounded-full opacity-30"
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-24 left-16 w-5 h-5 bg-emerald-400 rounded-full opacity-25"
                animate={{
                    y: [0, -20, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />
        </motion.section>
    );
};

export default Hero;
