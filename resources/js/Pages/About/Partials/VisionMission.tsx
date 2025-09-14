"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Eye,
    Target,
    Leaf,
    BookOpen,
    FlaskConical,
    Users,
    Search,
    Share2,
} from "lucide-react";

const VisionMission: React.FC = () => {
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

    const missions = [
        {
            icon: Leaf,
            title: "Koleksi Tanaman Obat",
            description:
                "Melakukan koleksi tanaman obat berdasarkan konsep botanical garden",
            color: "green",
        },
        {
            icon: BookOpen,
            title: "Informasi Ilmiah",
            description:
                "Memberikan informasi ilmiah mengenai tumbuhan yang dikoleksi",
            color: "emerald",
        },
        {
            icon: Search,
            title: "Bobot Ilmiah",
            description: "Memperkuat bobot ilmiah tanaman yang dikoleksi",
            color: "teal",
        },
        {
            icon: FlaskConical,
            title: "Penelitian",
            description:
                "Melakukan penelitian di bidang botani, fitokimia, dan farmasi",
            color: "green",
        },
        {
            icon: Share2,
            title: "Penyebaran Informasi",
            description:
                "Melakukan penyebaran informasi mengenai pemanfaatan tanaman obat kepada masyarakat",
            color: "emerald",
        },
    ];

    return (
        <motion.section
            className="relative bg-gradient-to-b from-emerald-50/50 via-green-50/30 to-white py-24 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-20 right-20"
                    animate={{
                        rotate: [0, 360],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <Target className="w-40 h-40 text-emerald-300/15" />
                </motion.div>

                <motion.div
                    className="absolute bottom-40 left-16"
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Eye className="w-24 h-24 text-green-400/20" />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 left-1/4 w-96 h-96 bg-green-200/8 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-16"
                    variants={itemVariants}
                >
                    <motion.div
                        className="flex items-center justify-center space-x-2 mb-6"
                        whileHover={{ scale: 1.05 }}
                    >
                        <motion.div
                            className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Target className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span className="text-emerald-600 font-medium text-lg">
                            Visi & Misi
                        </span>
                    </motion.div>

                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-green-900 leading-tight">
                        Arah & Tujuan{" "}
                        <span className="text-emerald-700">Kami</span>
                    </h2>
                </motion.div>

                {/* Vision Section */}
                <motion.div className="mb-20" variants={itemVariants}>
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden"
                            whileHover={{
                                scale: 1.02,
                                boxShadow:
                                    "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Background Pattern */}
                            <div className="absolute inset-0 opacity-10">
                                <motion.div
                                    className="absolute top-8 right-8"
                                    animate={{ rotate: 360 }}
                                    transition={{
                                        duration: 20,
                                        repeat: Infinity,
                                        ease: "linear",
                                    }}
                                >
                                    <Eye className="w-32 h-32" />
                                </motion.div>
                                <motion.div
                                    className="absolute bottom-8 left-8"
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        opacity: [0.5, 1, 0.5],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <Leaf className="w-24 h-24" />
                                </motion.div>
                            </div>

                            <div className="relative z-10 text-center">
                                <motion.div
                                    className="flex items-center justify-center mb-6"
                                    animate={{
                                        scale: [1, 1.1, 1],
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                >
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                                        <Eye className="w-8 h-8 text-white" />
                                    </div>
                                </motion.div>

                                <h3 className="text-3xl font-bold mb-6">
                                    VISI
                                </h3>

                                <motion.blockquote
                                    className="text-2xl sm:text-3xl font-serif italic mb-4"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.2 }}
                                >
                                    "A family medicinal garden of national
                                    renown"
                                </motion.blockquote>

                                <motion.p
                                    className="text-xl text-emerald-100"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                >
                                    "Sebuah taman husada terkenal di Indonesia"
                                </motion.p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Mission Section */}
                <motion.div variants={itemVariants}>
                    <div className="text-center mb-12">
                        <motion.div
                            className="flex items-center justify-center mb-6"
                            whileHover={{ scale: 1.1 }}
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                                <Target className="w-8 h-8 text-white" />
                            </div>
                        </motion.div>
                        <h3 className="text-3xl font-bold text-green-900 mb-4">
                            MISI
                        </h3>
                        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                            Lima misi utama yang kami jalankan untuk mewujudkan
                            visi Taman Husada Graha Famili
                        </p>
                    </div>

                    {/* Mission Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {missions.map((mission, index) => (
                            <motion.div
                                key={index}
                                className="group relative"
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.1,
                                    duration: 0.6,
                                }}
                            >
                                {/* Card Background */}
                                <div className="absolute inset-0 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-green-100 group-hover:shadow-xl group-hover:bg-white transition-all duration-300" />

                                {/* Card Glow Effect */}
                                <motion.div
                                    className={`absolute inset-0 bg-gradient-to-br from-${mission.color}-400/10 to-${mission.color}-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                />

                                {/* Card Content */}
                                <div className="relative p-8 h-full">
                                    {/* Mission Number & Icon */}
                                    <div className="flex items-center justify-between mb-6">
                                        <motion.div
                                            className={`w-12 h-12 bg-gradient-to-br from-${mission.color}-400 to-${mission.color}-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 0.8 }}
                                        >
                                            <mission.icon className="w-6 h-6 text-white" />
                                        </motion.div>
                                        <motion.div
                                            className={`text-3xl font-bold text-${mission.color}-200 group-hover:text-${mission.color}-300 transition-colors duration-300`}
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                delay: 0.5 + index * 0.1,
                                                type: "spring",
                                            }}
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </motion.div>
                                    </div>

                                    {/* Mission Content */}
                                    <h4
                                        className={`text-xl font-bold text-${mission.color}-800 mb-4 group-hover:text-${mission.color}-600 transition-colors duration-300`}
                                    >
                                        {mission.title}
                                    </h4>
                                    <p className="text-gray-700 leading-relaxed">
                                        {mission.description}
                                    </p>
                                </div>

                                {/* Decorative Corner */}
                                <div
                                    className={`absolute top-3 right-3 w-4 h-4 border-r-2 border-t-2 border-${mission.color}-300/50 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute top-32 left-12 w-6 h-6 bg-emerald-400 rounded-full opacity-30"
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
                className="absolute bottom-20 right-20 w-5 h-5 bg-green-400 rounded-full opacity-25"
                animate={{
                    y: [0, -25, 0],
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

export default VisionMission;
