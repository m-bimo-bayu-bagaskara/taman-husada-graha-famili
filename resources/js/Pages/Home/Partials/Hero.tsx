"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Plus, Leaf, Flower2 } from "lucide-react";
import { Button } from "@/Components/ui/button";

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

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.8, x: 50 },
        visible: {
            opacity: 1,
            scale: 1,
            x: 0,
            transition: { duration: 0.8 },
        },
    };

    return (
        <motion.section
            className="relative bg-gradient-to-b from-green-50 via-green-50/80 to-white py-24 overflow-hidden"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Floating Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated plant icons */}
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
                    <Leaf className="w-6 h-6 text-green-600/30" />
                </motion.div>
                <motion.div
                    className="absolute top-40 right-20"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, -5, 0],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        repeatType: "reverse",
                    }}
                >
                    <Flower2 className="w-8 h-8 text-green-500/20" />
                </motion.div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between space-y-12 lg:space-y-0 lg:space-x-12">
                    {/* Text Content */}
                    <motion.div
                        className="w-full lg:w-1/2 text-center lg:text-left"
                        variants={itemVariants}
                    >
                        <div className="relative inline-block">
                            <motion.span
                                className="absolute -top-6 -left-6 w-12 h-12 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.7, 1, 0.7],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            <motion.h1
                                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-900 leading-tight font-serif relative"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                Taman Tanaman <br className="hidden sm:block" />
                                <span className="relative inline-block">
                                    Obat Pertama
                                    <motion.div
                                        className="absolute -right-12 -bottom-1"
                                        animate={{ rotate: 0 }}
                                        whileHover={{ rotate: 15, scale: 1.2 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Flower2 className="w-10 h-10 text-green-600/50" />
                                    </motion.div>
                                </span>
                                <br />
                                di Surabaya
                            </motion.h1>
                        </div>

                        <motion.p
                            className="mt-8 text-lg sm:text-xl text-gray-700 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed"
                            variants={itemVariants}
                        >
                            Jelajahi koleksi tanaman obat tradisional Indonesia
                            di taman inovatif hasil kolaborasi{" "}
                            <span className="text-green-700 font-semibold">
                                Universitas Airlangga
                            </span>{" "}
                            dan{" "}
                            <span className="text-green-700 font-semibold">
                                Intiland Development
                            </span>
                            .
                        </motion.p>

                        {/* Partnership Badge */}
                        <motion.div
                            className="mt-6 flex flex-wrap justify-center lg:justify-start gap-4"
                            variants={itemVariants}
                        >
                            <div className="flex items-center bg-green-100/80 backdrop-blur-sm rounded-full px-4 py-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                <span className="text-sm font-medium text-green-800">
                                    @univ_airlangga
                                </span>
                            </div>
                            <div className="flex items-center bg-blue-100/80 backdrop-blur-sm rounded-full px-4 py-2">
                                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                                <span className="text-sm font-medium text-blue-800">
                                    @intilanddev
                                </span>
                            </div>
                        </motion.div>

                        <motion.div
                            className="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6"
                            variants={itemVariants}
                        >
                            <motion.div
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Button
                                    asChild
                                    size="lg"
                                    className="group px-8 py-4 bg-gradient-to-r from-green-600 to-green-500 text-white font-semibold rounded-full shadow-lg hover:shadow-green-500/30 transition-all duration-300"
                                >
                                    <a href="/welcome">
                                        <span className="flex items-center justify-center space-x-2">
                                            <span>Jelajahi Taman</span>
                                            <motion.div
                                                whileHover={{ x: 5 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <ArrowRight className="w-5 h-5" />
                                            </motion.div>
                                        </span>
                                    </a>
                                </Button>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="group px-8 py-4 border-2 border-green-600 text-green-700 font-semibold rounded-full hover:bg-green-50/80 transition-all duration-300"
                                    asChild
                                >
                                    <a href="/welcome">
                                        <span className="flex items-center justify-center space-x-2">
                                            <span>Koleksi Tanaman</span>
                                            <motion.div
                                                whileHover={{ rotate: 45 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <Plus className="w-5 h-5" />
                                            </motion.div>
                                        </span>
                                    </a>
                                </Button>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        className="w-full lg:w-1/2 flex justify-center lg:justify-end"
                        variants={imageVariants}
                    >
                        <div className="relative">
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-green-200/40 via-green-100/20 to-transparent rounded-t-full" />

                            {/* Main Image Container */}
                            <motion.div
                                className="relative overflow-hidden rounded-t-full border-8 border-white shadow-2xl"
                                style={{ width: 400, height: 600 }}
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.7, ease: "easeOut" }}
                            >
                                <motion.img
                                    src="assets/images/garden.jpg"
                                    alt="Taman Husada Graha Famili - Taman Tanaman Obat Pertama di Surabaya"
                                    className="object-cover w-full h-full"
                                    whileHover={{ scale: 1.1 }}
                                    transition={{
                                        duration: 1,
                                        ease: "easeInOut",
                                    }}
                                />

                                {/* Image Overlay Effects */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent"
                                    initial={{ opacity: 0 }}
                                    whileHover={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </motion.div>

                            {/* Floating Decorative Elements */}
                            <motion.div
                                className="absolute -top-4 -left-4 w-20 h-20 bg-green-400/70 rounded-full mix-blend-multiply filter blur-xl"
                                animate={{
                                    x: [0, 30, -20, 0],
                                    y: [0, -50, 20, 0],
                                    scale: [1, 1.1, 0.9, 1],
                                }}
                                transition={{
                                    duration: 7,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            <motion.div
                                className="absolute -bottom-4 left-20 w-24 h-24 bg-emerald-400/70 rounded-full mix-blend-multiply filter blur-xl"
                                animate={{
                                    x: [0, -30, 20, 0],
                                    y: [0, 30, -20, 0],
                                    scale: [1, 0.9, 1.1, 1],
                                }}
                                transition={{
                                    duration: 7,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 2,
                                }}
                            />
                            <motion.div
                                className="absolute top-1/2 -right-4 w-16 h-16 bg-lime-300/70 rounded-full mix-blend-multiply filter blur-xl"
                                animate={{
                                    x: [0, 20, -30, 0],
                                    y: [0, -40, 10, 0],
                                    scale: [1, 1.2, 0.8, 1],
                                }}
                                transition={{
                                    duration: 7,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: 4,
                                }}
                            />

                            {/* Additional Decorative Elements */}
                            <motion.div
                                className="absolute -right-8 top-1/4"
                                animate={{ rotate: 0 }}
                                whileHover={{ rotate: 15, scale: 1.2 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Leaf className="w-16 h-16 text-green-600/20" />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Enhanced Background Decorations */}
            <motion.div
                className="absolute top-0 left-0 w-40 h-40 bg-green-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
                animate={{
                    x: [0, 30, -20, 0],
                    y: [0, -50, 20, 0],
                    scale: [1, 1.1, 0.9, 1],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.div
                className="absolute top-0 right-0 w-40 h-40 bg-emerald-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
                animate={{
                    x: [0, -30, 20, 0],
                    y: [0, 30, -20, 0],
                    scale: [1, 0.9, 1.1, 1],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />
            <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-40 h-40 bg-lime-200/40 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
                animate={{
                    x: [0, 20, -30, 0],
                    y: [0, -40, 10, 0],
                    scale: [1, 1.2, 0.8, 1],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 4,
                }}
            />
        </motion.section>
    );
};

export default Hero;
