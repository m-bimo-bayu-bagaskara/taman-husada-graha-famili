"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    ArrowRight,
    Info,
    Leaf,
    Flower2,
    TreePine,
    Sprout,
    Plus,
    ChevronDown,
    Sparkles,
} from "lucide-react";
import { Button } from "@/Components/ui/button";

const Catalog: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                duration: 0.8,
                staggerChildren: 0.15,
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
        hidden: { opacity: 0, scale: 0.9 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.8 },
        },
    };

    const categories = [
        { name: "Tanaman Obat", icon: Leaf, color: "green" },
        { name: "Herbal Tradisional", icon: Sprout, color: "emerald" },
        { name: "Tanaman Aromatik", icon: Flower2, color: "teal" },
        { name: "Rempah Nusantara", icon: TreePine, color: "lime" },
        { name: "Tanaman Hias", icon: Sparkles, color: "green" },
        { name: "Koleksi Langka", icon: Plus, color: "emerald" },
    ];

    return (
        <motion.section
            className="relative min-h-screen bg-gradient-to-b from-white via-green-50/30 to-green-100/50 py-24 overflow-hidden"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Animated leaf patterns */}
                <motion.div
                    className="absolute top-20 left-20"
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 10, 0],
                        opacity: [0.3, 0.6, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Leaf className="w-16 h-16 text-green-400/30" />
                </motion.div>

                <motion.div
                    className="absolute top-1/3 right-10"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, -15, 0],
                        opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    <Flower2 className="w-20 h-20 text-emerald-400/20" />
                </motion.div>

                <motion.div
                    className="absolute bottom-1/4 left-1/3"
                    animate={{
                        x: [0, 20, 0],
                        y: [0, -25, 0],
                        opacity: [0.4, 0.7, 0.4],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 4,
                    }}
                >
                    <TreePine className="w-12 h-12 text-lime-400/40" />
                </motion.div>

                {/* Animated blob backgrounds */}
                <motion.div
                    className="absolute top-1/4 left-1/4 w-72 h-72 bg-green-300/20 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 30, -20, 0],
                        y: [0, -50, 20, 0],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />

                <motion.div
                    className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-emerald-200/20 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        x: [0, -30, 20, 0],
                        y: [0, 30, -20, 0],
                    }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                />

                <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-lime-200/15 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, 180, 360],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 3,
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        className="space-y-8 order-2 lg:order-1"
                        variants={itemVariants}
                    >
                        <div className="space-y-4">
                            {/* Section Badge */}
                            <motion.div
                                className="flex items-center space-x-2"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.2 }}
                            >
                                <motion.div
                                    className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                                    whileHover={{ rotate: 90 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <Plus className="w-4 h-4 text-green-600" />
                                </motion.div>
                                <span className="text-green-600 font-medium text-lg">
                                    Koleksi Kami
                                </span>
                            </motion.div>

                            {/* Main Heading */}
                            <motion.h2
                                className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-green-900 leading-tight"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                            >
                                Temukan Keajaiban{" "}
                                <br className="hidden sm:block" />
                                <span className="relative inline-block text-green-700">
                                    Alam Indonesia
                                    <motion.div
                                        className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{
                                            duration: 0.8,
                                            delay: 0.5,
                                        }}
                                    />
                                </span>
                            </motion.h2>

                            {/* Description */}
                            <motion.p
                                className="text-lg sm:text-xl text-gray-700 leading-relaxed max-w-xl"
                                variants={itemVariants}
                            >
                                Jelajahi koleksi tanaman obat tradisional yang
                                dikurasi dengan teliti. Dari spesies langka
                                hingga herbal klasik, setiap tanaman
                                menceritakan kisah unik tentang{" "}
                                <span className="text-green-700 font-semibold">
                                    kearifan lokal Indonesia
                                </span>
                                .
                            </motion.p>

                            {/* Partnership Info */}
                            <motion.div
                                className="flex items-center bg-green-50/80 backdrop-blur-sm rounded-2xl p-4 border border-green-100"
                                variants={itemVariants}
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                                        <Sparkles className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-green-800">
                                            Hasil Riset Kolaboratif
                                        </p>
                                        <p className="text-xs text-green-600">
                                            UNAIR × Intiland Development
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* CTA Buttons */}
                        <motion.div
                            className="flex flex-col sm:flex-row gap-4 mt-8"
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
                                    <a href="/welcome">
                                        <span className="flex items-center justify-center space-x-2">
                                            <span>Jelajahi Koleksi</span>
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
                                            <span>Pelajari Lebih Lanjut</span>
                                            <motion.div
                                                whileHover={{ rotate: 12 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <Info className="w-5 h-5" />
                                            </motion.div>
                                        </span>
                                    </a>
                                </Button>
                            </motion.div>
                        </motion.div>

                        {/* Featured Categories */}
                        <motion.div className="mt-12" variants={itemVariants}>
                            <h3 className="text-xl font-semibold text-green-800 mb-6 flex items-center">
                                <Leaf className="w-5 h-5 mr-2 text-green-600" />
                                Kategori Unggulan
                            </h3>
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                                {categories.map((category, index) => (
                                    <motion.a
                                        key={category.name}
                                        href="/welcome"
                                        className={`group bg-white/60 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-${category.color}-50 transition-all duration-300 text-${category.color}-700 hover:text-${category.color}-900 shadow-md hover:shadow-lg border border-${category.color}-100/50`}
                                        whileHover={{
                                            scale: 1.05,
                                            y: -2,
                                        }}
                                        whileTap={{ scale: 0.98 }}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            delay: index * 0.1,
                                            duration: 0.4,
                                        }}
                                    >
                                        <motion.div
                                            whileHover={{ rotate: 12 }}
                                            transition={{ duration: 0.3 }}
                                            className="mb-2"
                                        >
                                            <category.icon className="w-6 h-6 mx-auto text-green-600 group-hover:text-green-700" />
                                        </motion.div>
                                        <span className="text-sm font-medium">
                                            {category.name}
                                        </span>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Image Grid */}
                    <motion.div
                        className="space-y-6 order-1 lg:order-2"
                        variants={imageVariants}
                    >
                        <div className="grid grid-cols-2 gap-6">
                            {/* First Image */}
                            <motion.div
                                className="relative"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="rounded-2xl overflow-hidden shadow-xl h-64 relative group">
                                    <motion.img
                                        src="assets/images/medicinal-herbs.jpg"
                                        alt="Koleksi tanaman obat tradisional"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                                        whileHover={{ scale: 1.1 }}
                                    />

                                    {/* Image Overlay */}
                                    <motion.div className="absolute inset-0 bg-gradient-to-t from-green-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Floating Badge */}
                                    <motion.div
                                        className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-green-800"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        50+ Spesies
                                    </motion.div>
                                </div>
                            </motion.div>

                            {/* Second Image */}
                            <motion.div
                                className="relative mt-12"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="rounded-2xl overflow-hidden shadow-xl h-64 relative group">
                                    <motion.img
                                        src="assets/images/garden-collection.jpg"
                                        alt="Taman koleksi tanaman outdoor"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                                        whileHover={{ scale: 1.1 }}
                                    />

                                    {/* Image Overlay */}
                                    <motion.div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Floating Badge */}
                                    <motion.div
                                        className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-medium text-emerald-800"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.7 }}
                                    >
                                        Taman Outdoor
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>

                        {/* View All Link */}
                        <motion.div
                            className="text-center pt-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            <motion.a
                                href="/welcome"
                                className="inline-flex items-center text-green-600 hover:text-green-700 font-medium group"
                                whileHover={{ y: -1 }}
                                transition={{ duration: 0.2 }}
                            >
                                <span>Lihat Semua Kategori</span>
                                <motion.div
                                    className="ml-2"
                                    whileHover={{ y: 2 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <ChevronDown className="w-4 h-4 group-hover:text-green-700" />
                                </motion.div>
                            </motion.a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Additional Decorative Elements */}
            <motion.div
                className="absolute top-10 right-20 w-6 h-6 bg-green-400 rounded-full opacity-40"
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            <motion.div
                className="absolute bottom-20 right-1/3 w-4 h-4 bg-emerald-500 rounded-full opacity-30"
                animate={{
                    y: [0, -20, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
            />

            <motion.div
                className="absolute top-1/3 left-10 w-3 h-3 bg-lime-400 rounded-full opacity-50"
                animate={{
                    x: [0, 20, 0],
                    rotate: [0, 180, 360],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2,
                }}
            />
        </motion.section>
    );
};

export default Catalog;
