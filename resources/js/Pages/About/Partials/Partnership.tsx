"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Handshake,
    Building2,
    GraduationCap,
    Target,
    Users,
    Award,
    BookOpen,
    TreePine,
    FlaskConical,
    Globe,
    Heart,
    Lightbulb,
} from "lucide-react";

const Partnership: React.FC = () => {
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

    const partners = [
        {
            name: "Universitas Airlangga",
            role: "Mitra Akademik",
            faculty: "Fakultas Sains dan Teknologi",
            icon: GraduationCap,
            color: "blue",
            contributions: [
                "Keahlian penelitian botani",
                "Laboratorium fitokimia",
                "Sumber daya akademik",
                "Publikasi ilmiah",
            ],
            logo: "/assets/images/unair-logo.png",
        },
        {
            name: "PT. Intiland Grande",
            role: "Mitra Industri",
            faculty: "Pengembang Properti",
            icon: Building2,
            color: "emerald",
            contributions: [
                "Penyediaan lahan",
                "Dukungan infrastruktur",
                "Pemeliharaan taman",
                "Akses publik",
            ],
            logo: "/assets/images/intiland-logo.png",
        },
    ];

    const collaborationAreas = [
        {
            icon: TreePine,
            title: "Konservasi",
            description:
                "Pelestarian keanekaragaman hayati tanaman obat Indonesia",
            color: "green",
        },
        {
            icon: BookOpen,
            title: "Edukasi",
            description:
                "Program pendidikan dan peningkatan awareness masyarakat",
            color: "blue",
        },
        {
            icon: FlaskConical,
            title: "Penelitian",
            description:
                "Riset kolaboratif bidang botani, fitokimia, dan farmasi",
            color: "purple",
        },
        {
            icon: Users,
            title: "Komunitas",
            description: "Membangun jaringan pecinta tanaman obat tradisional",
            color: "teal",
        },
    ];

    const achievements = [
        {
            icon: Award,
            title: "Botanical Garden Pertama",
            description: "Di Surabaya dengan konsep tanaman obat",
            color: "yellow",
        },
        {
            icon: Globe,
            title: "Model Kemitraan",
            description: "Contoh kolaborasi akademik-industri yang berhasil",
            color: "indigo",
        },
        {
            icon: Heart,
            title: "Kontribusi Sosial",
            description: "Memberikan manfaat langsung untuk masyarakat",
            color: "rose",
        },
    ];

    return (
        <motion.section
            className="relative bg-gradient-to-b from-green-50/20 via-emerald-50/30 to-blue-50/20 py-24 overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                    className="absolute top-32 right-20"
                    animate={{
                        rotate: [0, 360],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                >
                    <Handshake className="w-40 h-40 text-emerald-300/15" />
                </motion.div>

                <motion.div
                    className="absolute bottom-40 left-16"
                    animate={{
                        y: [0, -25, 0],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Building2 className="w-32 h-32 text-blue-400/20" />
                </motion.div>

                <motion.div
                    className="absolute top-1/2 left-1/3 w-96 h-96 bg-emerald-200/8 rounded-full mix-blend-multiply filter blur-3xl"
                    animate={{
                        scale: [1, 1.3, 1],
                        x: [0, 50, 0],
                        y: [0, -30, 0],
                    }}
                    transition={{
                        duration: 18,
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
                            <Handshake className="w-5 h-5 text-emerald-600" />
                        </motion.div>
                        <span className="text-emerald-600 font-medium text-lg">
                            Kemitraan Strategis
                        </span>
                    </motion.div>

                    <h2 className="text-4xl sm:text-5xl font-serif font-bold text-green-900 leading-tight mb-6">
                        Kolaborasi{" "}
                        <span className="text-emerald-700">
                            UNAIR × Intiland
                        </span>
                    </h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                        Sinergi antara dunia akademik dan industri yang
                        menciptakan model kemitraan ideal untuk konservasi,
                        penelitian, dan edukasi tanaman obat tradisional.
                    </p>
                </motion.div>

                {/* Partners Section */}
                <motion.div className="mb-20" variants={itemVariants}>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {partners.map((partner, index) => (
                            <motion.div
                                key={index}
                                className="group relative"
                                variants={itemVariants}
                                whileHover={{ y: -8 }}
                                initial={{
                                    opacity: 0,
                                    x: index === 0 ? -50 : 50,
                                }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.3,
                                    duration: 0.8,
                                }}
                            >
                                {/* Card Background */}
                                <div className="absolute inset-0 bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-100 group-hover:shadow-2xl group-hover:bg-white transition-all duration-500" />

                                {/* Card Glow Effect */}
                                <motion.div
                                    className={`absolute inset-0 bg-gradient-to-br from-${partner.color}-400/10 to-${partner.color}-600/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                                />

                                {/* Card Content */}
                                <div className="relative p-8 h-full">
                                    {/* Partner Header */}
                                    <div className="flex items-start justify-between mb-8">
                                        <div className="flex-1">
                                            <motion.div
                                                className={`w-16 h-16 bg-gradient-to-br from-${partner.color}-400 to-${partner.color}-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                                                whileHover={{ rotate: 360 }}
                                                transition={{ duration: 1 }}
                                            >
                                                <partner.icon className="w-8 h-8 text-white" />
                                            </motion.div>
                                            <span
                                                className={`text-sm font-medium text-${partner.color}-600 bg-${partner.color}-50 px-3 py-1 rounded-full`}
                                            >
                                                {partner.role}
                                            </span>
                                        </div>

                                        {/* Logo Placeholder */}
                                        <motion.div
                                            className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center"
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <span className="text-xs text-gray-500 text-center">
                                                Logo
                                            </span>
                                        </motion.div>
                                    </div>

                                    {/* Partner Info */}
                                    <h3
                                        className={`text-2xl font-bold text-${partner.color}-800 mb-2 group-hover:text-${partner.color}-600 transition-colors duration-300`}
                                    >
                                        {partner.name}
                                    </h3>
                                    <p className="text-gray-600 mb-6 font-medium">
                                        {partner.faculty}
                                    </p>

                                    {/* Contributions */}
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                                            <Target className="w-4 h-4 mr-2 text-gray-600" />
                                            Kontribusi Utama
                                        </h4>
                                        <ul className="space-y-3">
                                            {partner.contributions.map(
                                                (contribution, idx) => (
                                                    <motion.li
                                                        key={idx}
                                                        className="flex items-center text-gray-700"
                                                        initial={{
                                                            opacity: 0,
                                                            x: -20,
                                                        }}
                                                        whileInView={{
                                                            opacity: 1,
                                                            x: 0,
                                                        }}
                                                        viewport={{
                                                            once: true,
                                                        }}
                                                        transition={{
                                                            delay: 0.1 * idx,
                                                        }}
                                                        whileHover={{ x: 5 }}
                                                    >
                                                        <div
                                                            className={`w-2 h-2 bg-${partner.color}-500 rounded-full mr-3`}
                                                        />
                                                        {contribution}
                                                    </motion.li>
                                                )
                                            )}
                                        </ul>
                                    </div>
                                </div>

                                {/* Decorative Corner */}
                                <div
                                    className={`absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-${partner.color}-300/50 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                                />
                            </motion.div>
                        ))}
                    </div>

                    {/* Partnership Connection */}
                    <motion.div
                        className="flex items-center justify-center mt-12"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                    >
                        <motion.div
                            className="bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500 rounded-full p-4"
                            animate={{
                                backgroundPosition: [
                                    "0% 50%",
                                    "100% 50%",
                                    "0% 50%",
                                ],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            style={{
                                backgroundSize: "200% 200%",
                            }}
                        >
                            <Handshake className="w-8 h-8 text-white" />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Collaboration Areas */}
                <motion.div className="mb-20" variants={itemVariants}>
                    <div className="text-center mb-12">
                        <motion.div
                            className="flex items-center justify-center mb-6"
                            whileHover={{ scale: 1.1 }}
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full flex items-center justify-center">
                                <Lightbulb className="w-8 h-8 text-white" />
                            </div>
                        </motion.div>
                        <h3 className="text-3xl font-bold text-green-900 mb-4">
                            Area Kolaborasi
                        </h3>
                        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                            Empat bidang utama dalam kemitraan strategis ini
                            yang saling mendukung dan memperkuat
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {collaborationAreas.map((area, index) => (
                            <motion.div
                                key={index}
                                className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                                variants={itemVariants}
                                whileHover={{
                                    y: -10,
                                    scale: 1.03,
                                }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <motion.div
                                    className={`w-14 h-14 bg-gradient-to-br from-${area.color}-400 to-${area.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.8 }}
                                >
                                    <area.icon className="w-7 h-7 text-white" />
                                </motion.div>

                                <h4
                                    className={`text-lg font-bold text-${area.color}-800 mb-3 group-hover:text-${area.color}-600 transition-colors duration-300`}
                                >
                                    {area.title}
                                </h4>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {area.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Achievements Section */}
                <motion.div variants={itemVariants}>
                    <div className="text-center mb-12">
                        <motion.div
                            className="flex items-center justify-center mb-6"
                            whileHover={{ scale: 1.1 }}
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center">
                                <Award className="w-8 h-8 text-white" />
                            </div>
                        </motion.div>
                        <h3 className="text-3xl font-bold text-green-900 mb-4">
                            Pencapaian Bersama
                        </h3>
                        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                            Hasil nyata dari kolaborasi strategis yang
                            memberikan dampak positif bagi masyarakat
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {achievements.map((achievement, index) => (
                            <motion.div
                                key={index}
                                className="group bg-white/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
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
                                    className={`w-16 h-16 bg-gradient-to-br from-${achievement.color}-400 to-${achievement.color}-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 1 }}
                                >
                                    <achievement.icon className="w-8 h-8 text-white" />
                                </motion.div>

                                <h4
                                    className={`text-xl font-bold text-${achievement.color}-800 mb-4 group-hover:text-${achievement.color}-600 transition-colors duration-300`}
                                >
                                    {achievement.title}
                                </h4>
                                <p className="text-gray-700 leading-relaxed">
                                    {achievement.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    className="mt-20 text-center bg-gradient-to-r from-emerald-50 to-blue-50 rounded-3xl p-12 border border-emerald-100"
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                >
                    <motion.div
                        className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-8"
                        animate={{
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        <Heart className="w-10 h-10 text-white" />
                    </motion.div>
                    <h3 className="text-3xl font-bold text-green-900 mb-6">
                        Masa Depan Berkelanjutan
                    </h3>
                    <p className="text-lg text-gray-700 max-w-4xl mx-auto mb-8">
                        Kemitraan strategis antara UNAIR dan Intiland ini
                        menjadi model kolaborasi yang dapat diadaptasi untuk
                        pengembangan taman botani serupa di berbagai wilayah
                        Indonesia. Bersama-sama, kami berkomitmen untuk terus
                        melestarikan kekayaan alam Indonesia dan memberikan
                        manfaat terbaik bagi generasi mendatang.
                    </p>
                    <motion.div
                        className="flex items-center justify-center space-x-4 text-emerald-700"
                        whileHover={{ scale: 1.05 }}
                    >
                        <Users className="w-6 h-6" />
                        <span className="font-semibold">
                            Kolaborasi untuk Indonesia yang Lebih Hijau
                        </span>
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <motion.div
                className="absolute top-24 left-16 w-6 h-6 bg-emerald-400 rounded-full opacity-30"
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
                className="absolute bottom-32 right-20 w-5 h-5 bg-blue-400 rounded-full opacity-25"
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

            <motion.div
                className="absolute top-3/4 left-1/4 w-4 h-4 bg-emerald-400 rounded-full opacity-40"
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

export default Partnership;
