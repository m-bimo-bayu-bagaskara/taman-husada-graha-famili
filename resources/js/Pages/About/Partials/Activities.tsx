"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    FlaskConical,
    Users,
    BookOpen,
    Microscope,
    MessageCircle,
    Presentation,
    Award,
    Beaker,
    Leaf,
    Search,
    GraduationCap,
    Calendar,
} from "lucide-react";

const Activities: React.FC = () => {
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

    const researchActivities = [
        {
            icon: Award,
            title: "Uji Aktivitas Anti Kanker",
            description:
                "Penelitian mendalam mengenai aktivitas anti kanker dari berbagai tanaman obat yang dikoleksi",
            progress: 85,
            color: "red",
            category: "Farmakologi",
        },
        {
            icon: Leaf,
            title: "Studi Biosistematika Famili Zingiberaceae",
            description:
                "Studi komprehensif tentang klasifikasi dan karakteristik famili jahe-jahean",
            progress: 70,
            color: "green",
            category: "Botani",
        },
        {
            icon: Microscope,
            title: "Penelitian Fitokimia",
            description:
                "Analisis kandungan senyawa aktif dalam tanaman obat tradisional",
            progress: 60,
            color: "blue",
            category: "Kimia",
        },
    ];

    const forumActivities = [
        {
            icon: Presentation,
            title: "Talk Show Herbal",
            description:
                "Sesi diskusi rutin dengan menghadirkan ahli tanaman obat dan praktisi herbal",
            frequency: "Bulanan",
            color: "emerald",
        },
        {
            icon: MessageCircle,
            title: "Diskusi Ilmiah",
            description:
                "Forum diskusi tentang pemanfaatan dan penelitian tanaman obat terkini",
            frequency: "Mingguan",
            color: "teal",
        },
        {
            icon: GraduationCap,
            title: "Workshop Edukasi",
            description:
                "Pelatihan praktis tentang identifikasi dan penggunaan tanaman obat",
            frequency: "Triwulan",
            color: "indigo",
        },
    ];

    return (
        <motion.section
            className="relative bg-gradient-to-b from-emerald-50/30 via-white to-green-50/20 py-24 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-20 left-16"
                    animate={{
                        rotate: [0, 360],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <FlaskConical className="w-40 h-40 text-blue-300/15" />
                </motion.div>

                <motion.div
                    className="absolute bottom-32 right-20"
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Users className="w-32 h-32 text-emerald-400/20" />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-200/8 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, -60, 0],
                        y: [0, 40, 0],
                    }}
                    transition={{
                        duration: 16,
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
                            className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.5 }}
                        >
                            <FlaskConical className="w-5 h-5 text-blue-600" />
                        </motion.div>
                        <span className="text-blue-600 font-medium text-lg">
                            Kegiatan & Penelitian
                        </span>
                    </motion.div>

                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-green-900 leading-tight mb-6">
                        Aktivitas <span className="text-blue-700">Ilmiah</span>
                    </h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                        Taman Husada Graha Famili bukan hanya sebagai tempat
                        konservasi, tetapi juga pusat kegiatan penelitian dan
                        edukasi yang aktif mengembangkan ilmu pengetahuan
                        tanaman obat.
                    </p>
                </motion.div>

                {/* Research Section */}
                <motion.div className="mb-20" variants={itemVariants}>
                    <div className="text-center mb-12">
                        <motion.div
                            className="flex items-center justify-center mb-6"
                            whileHover={{ scale: 1.1 }}
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                                <Search className="w-8 h-8 text-white" />
                            </div>
                        </motion.div>
                        <h3 className="text-3xl font-bold text-green-900 mb-4">
                            Penelitian
                        </h3>
                        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                            Penelitian yang dilakukan terkait dengan Taman
                            Husada Graha Famili meliputi berbagai bidang ilmu
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {researchActivities.map((research, index) => (
                            <motion.div
                                key={index}
                                className="group relative"
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.2,
                                    duration: 0.6,
                                }}
                            >
                                {/* Card Background */}
                                <div className="absolute inset-0 bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 group-hover:shadow-2xl group-hover:bg-white transition-all duration-500" />

                                {/* Card Glow Effect */}
                                <motion.div
                                    className={`absolute inset-0 bg-gradient-to-br from-${research.color}-400/10 to-${research.color}-600/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                                />

                                {/* Card Content */}
                                <div className="relative p-8 h-full">
                                    {/* Research Icon & Category */}
                                    <div className="flex items-center justify-between mb-6">
                                        <motion.div
                                            className={`w-16 h-16 bg-gradient-to-br from-${research.color}-400 to-${research.color}-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 1 }}
                                        >
                                            <research.icon className="w-8 h-8 text-white" />
                                        </motion.div>
                                        <span
                                            className={`text-sm font-medium text-${research.color}-600 bg-${research.color}-50 px-3 py-1 rounded-full`}
                                        >
                                            {research.category}
                                        </span>
                                    </div>

                                    {/* Research Content */}
                                    <h4
                                        className={`text-xl font-bold text-${research.color}-800 mb-4 group-hover:text-${research.color}-600 transition-colors duration-300`}
                                    >
                                        {research.title}
                                    </h4>
                                    <p className="text-gray-700 leading-relaxed mb-6">
                                        {research.description}
                                    </p>

                                    {/* Progress Bar */}
                                    <div className="mb-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-600">
                                                Progress
                                            </span>
                                            <span
                                                className={`text-sm font-bold text-${research.color}-600`}
                                            >
                                                {research.progress}%
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <motion.div
                                                className={`h-2 bg-gradient-to-r from-${research.color}-400 to-${research.color}-600 rounded-full`}
                                                initial={{ width: 0 }}
                                                whileInView={{
                                                    width: `${research.progress}%`,
                                                }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 1.5,
                                                    delay: 0.5 + index * 0.2,
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Research Status */}
                                    <div
                                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-${research.color}-100 text-${research.color}-700`}
                                    >
                                        <div
                                            className={`w-2 h-2 bg-${research.color}-500 rounded-full mr-2`}
                                        />
                                        Sedang Berlangsung
                                    </div>
                                </div>

                                {/* Decorative Corner */}
                                <div
                                    className={`absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-${research.color}-300/50 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Forum Section */}
                <motion.div variants={itemVariants}>
                    <div className="text-center mb-12">
                        <motion.div
                            className="flex items-center justify-center mb-6"
                            whileHover={{ scale: 1.1 }}
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
                                <Users className="w-8 h-8 text-white" />
                            </div>
                        </motion.div>
                        <h3 className="text-3xl font-bold text-green-900 mb-4">
                            Herbal Forum
                        </h3>
                        <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
                            Kegiatan rutin yang membahas tentang pemanfaatan
                            tanaman obat dengan menghadirkan ahli yang kompeten
                            di bidangnya.
                        </p>

                        {/* Forum Description Card */}
                        <motion.div
                            className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100 max-w-4xl mx-auto mb-12"
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                <div className="text-left">
                                    <h4 className="text-xl font-bold text-emerald-800 mb-3">
                                        Format Kegiatan
                                    </h4>
                                    <ul className="space-y-2 text-emerald-700">
                                        <li className="flex items-center">
                                            <Presentation className="w-4 h-4 mr-2" />
                                            Talk show dengan ahli
                                        </li>
                                        <li className="flex items-center">
                                            <MessageCircle className="w-4 h-4 mr-2" />
                                            Diskusi interaktif
                                        </li>
                                        <li className="flex items-center">
                                            <BookOpen className="w-4 h-4 mr-2" />
                                            Sharing pengalaman
                                        </li>
                                    </ul>
                                </div>
                                <div className="text-left">
                                    <h4 className="text-xl font-bold text-emerald-800 mb-3">
                                        Narasumber
                                    </h4>
                                    <ul className="space-y-2 text-emerald-700">
                                        <li className="flex items-center">
                                            <GraduationCap className="w-4 h-4 mr-2" />
                                            Dosen & Peneliti UNAIR
                                        </li>
                                        <li className="flex items-center">
                                            <Award className="w-4 h-4 mr-2" />
                                            Praktisi herbal berpengalaman
                                        </li>
                                        <li className="flex items-center">
                                            <Beaker className="w-4 h-4 mr-2" />
                                            Ahli farmasi dan fitokimia
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Forum Activities Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {forumActivities.map((activity, index) => (
                            <motion.div
                                key={index}
                                className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-emerald-100 shadow-lg hover:shadow-xl transition-all duration-300"
                                variants={itemVariants}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02,
                                }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                            >
                                <motion.div
                                    className={`w-14 h-14 bg-gradient-to-br from-${activity.color}-400 to-${activity.color}-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <activity.icon className="w-7 h-7 text-white" />
                                </motion.div>

                                <h4
                                    className={`text-xl font-bold text-${activity.color}-800 mb-4 group-hover:text-${activity.color}-600 transition-colors duration-300`}
                                >
                                    {activity.title}
                                </h4>

                                <p className="text-gray-700 leading-relaxed mb-6">
                                    {activity.description}
                                </p>

                                <div className="flex items-center justify-between">
                                    <span
                                        className={`text-sm font-medium text-${activity.color}-600 bg-${activity.color}-50 px-3 py-1 rounded-full flex items-center`}
                                    >
                                        <Calendar className="w-3 h-3 mr-1" />
                                        {activity.frequency}
                                    </span>
                                    <motion.div
                                        className={`w-3 h-3 bg-${activity.color}-500 rounded-full`}
                                        animate={{
                                            scale: [1, 1.5, 1],
                                            opacity: [1, 0.5, 1],
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                            delay: index * 0.5,
                                        }}
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    className="text-center mt-16"
                    variants={itemVariants}
                >
                    <motion.div
                        className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-3xl p-8 border border-blue-100 max-w-4xl mx-auto"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.3 }}
                    >
                        <motion.div
                            className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6"
                            animate={{
                                scale: [1, 1.1, 1],
                                rotate: [0, 5, -5, 0],
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                        >
                            <FlaskConical className="w-8 h-8 text-white" />
                        </motion.div>
                        <h3 className="text-2xl font-bold text-green-900 mb-4">
                            Bergabung dalam Kegiatan Kami
                        </h3>
                        <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
                            Ikuti berbagai kegiatan penelitian dan forum diskusi
                            untuk memperdalam pengetahuan tentang tanaman obat
                            tradisional Indonesia.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <motion.button
                                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-emerald-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-emerald-700 transition-all duration-300"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Daftar Forum
                            </motion.button>
                            <motion.button
                                className="px-8 py-3 border-2 border-emerald-600 text-emerald-700 font-semibold rounded-full hover:bg-emerald-50 transition-all duration-300"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Info Penelitian
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute top-40 right-8 w-6 h-6 bg-blue-400 rounded-full opacity-30"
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
                className="absolute bottom-24 left-12 w-5 h-5 bg-emerald-400 rounded-full opacity-25"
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

export default Activities;
